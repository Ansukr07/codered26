import { createHash, randomUUID } from 'node:crypto'
import { endSession, passwordMatches, readSession, startSession } from '../server/round2-auth.js'
import { eventId, getActiveDay, panelFieldByDay, panelIdPattern, publicPanel, queueDb, usernamePattern } from '../server/round2-store.js'
import { getRound2PanelIdsForDay, resolveRound2PanelId, round2PanelIds } from '../src/round2Panels.js'

function reply(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

async function readJson(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  const chunks = []
  let size = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > 4096) throw new Error('Request body is too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

async function signedInUser(db, sessionId) {
  if (!sessionId) return null
  const session = await db.collection('sessions').findOne({ _id: sessionId, expiresAt: { $gt: new Date() } })
  if (!session) return null
  return db.collection('staff').findOne({ _id: session.username }, { projection: { passwordHash: 0 } })
}

function currentPanels(event, day) {
  const panelIds = getRound2PanelIdsForDay(day)
  return (event?.[panelFieldByDay[day]] ?? []).filter((panel) => panelIds.includes(panel.id))
}

export function createRound2Handler(getDb = queueDb, { secure = true } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store')
    const { method } = req
    if (!['GET', 'POST', 'PUT', 'DELETE'].includes(method)) {
      res.setHeader('Allow', 'GET, POST, PUT, DELETE')
      return reply(res, 405, { message: 'Method not allowed.' })
    }
    const { origin, host } = req.headers
    const protocol = secure ? 'https' : 'http'
    if (method !== 'GET' && (req.headers['sec-fetch-site'] === 'cross-site' || (origin && origin !== `${protocol}://${host}`))) {
      return reply(res, 403, { message: 'This action requires a same-origin request.' })
    }

    let body
    if (method === 'POST' || method === 'PUT') {
      if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return reply(res, 415, { message: 'Expected a JSON request.' })
      }
      try { body = await readJson(req) } catch { return reply(res, 400, { message: 'Invalid JSON request.' }) }
    }

    const sessionId = readSession(req)
    const params = new URL(req.url, `${protocol}://localhost`).searchParams
    const staffRequest = method === 'GET' && params.has('staff')
    const requestedDay = staffRequest ? params.get('day') : body?.day
    if (requestedDay != null && ![1, 2, '1', '2'].includes(requestedDay)) {
      return reply(res, 400, { message: 'Choose Day 1 or Day 2.' })
    }
    if (staffRequest && !sessionId) return reply(res, 401, { message: 'Sign in to manage the queue.' })

    try {
      const db = await getDb()
      const events = db.collection('events')

      if (method === 'GET' && !staffRequest) {
        const event = await events.findOne({ _id: eventId })
        const activeDay = getActiveDay(event)
        return reply(res, 200, { roundStarted: activeDay !== null, activeDay, panels: activeDay ? currentPanels(event, activeDay).map(publicPanel) : [] })
      }

      if (method === 'POST') {
        const username = typeof body?.username === 'string' ? body.username.trim().toLowerCase() : ''
        const password = body?.password
        if (!usernamePattern.test(username) || typeof password !== 'string' || !password || password.length > 128) {
          return reply(res, 401, { message: 'Invalid username or password.' })
        }
        const address = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown'
        const windowMs = 10 * 60 * 1000
        const windowStart = Math.floor(Date.now() / windowMs) * windowMs
        const key = createHash('sha256').update(`${address}:${username}:${windowStart}`).digest('hex')
        const attempt = await db.collection('loginAttempts').findOneAndUpdate(
          { _id: key }, { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(windowStart + windowMs) } },
          { returnDocument: 'after', upsert: true },
        )
        if (attempt.count > 10) return reply(res, 429, { message: 'Too many attempts. Try again in a few minutes.' })
        const user = await db.collection('staff').findOne({ _id: username })
        if (!(await passwordMatches(password, user?.passwordHash))) {
          return reply(res, 401, { message: 'Invalid username or password.' })
        }
        if (sessionId) await endSession(db, sessionId, secure)
        res.setHeader('Set-Cookie', await startSession(db, username, secure))
        return reply(res, 200, { signedIn: true })
      }

      if (method === 'DELETE') {
        res.setHeader('Set-Cookie', await endSession(db, sessionId, secure))
        return reply(res, 200, { signedIn: false })
      }

      const user = await signedInUser(db, sessionId)
      if (!user) return reply(res, 401, { message: 'Sign in to manage the queue.' })
      const assignedPanelId = resolveRound2PanelId(user.panelId)

      if (method === 'GET') {
        const event = await events.findOne({ _id: eventId })
        const activeDay = getActiveDay(event)
        const preferredDay = Number(requestedDay ?? activeDay ?? 1)
        const panelsByDay = { 1: currentPanels(event, 1), 2: currentPanels(event, 2) }
        const panelIds = user.role === 'admin' ? round2PanelIds : round2PanelIds.filter((id) => id === assignedPanelId)
        const panelDays = Object.fromEntries(panelIds.map((id) => [
          id,
          [1, 2].filter((day) => panelsByDay[day].some((panel) => panel.id === id && panel.teams.length > 0)),
        ]))
        const requestedPanel = resolveRound2PanelId(params.get('panel'))
        const panelId = panelIds.includes(requestedPanel) ? requestedPanel
          : panelIds.find((id) => panelDays[id].includes(preferredDay))
            ?? panelIds.find((id) => panelDays[id].length)
            ?? panelIds[0]
        const availableDays = panelDays[panelId] ?? []
        const day = availableDays.includes(preferredDay) ? preferredDay : (availableDays[0] ?? preferredDay)
        return reply(res, 200, {
          role: user.role,
          panelId,
          panelDays,
          day,
          activeDay,
          roundStarted: activeDay === day,
          panels: panelsByDay[day].filter((panel) => user.role === 'admin' || panel.id === assignedPanelId),
        })
      }

      const day = Number(requestedDay ?? 1)
      const panelField = panelFieldByDay[day]
      const panelIds = getRound2PanelIdsForDay(day)
      const liveDayFilter = { roundStarted: true, activeDay: day === 1 ? { $in: [1, null] } : day }
      if (body?.action === 'start-round' || body?.action === 'hide-round') {
        if (user.role !== 'admin') return reply(res, 403, { message: 'Only an admin can change round visibility.' })
        const roundStarted = body.action === 'start-round'
        const activeDay = roundStarted ? day : null
        const filter = roundStarted
          ? {
              roundStarted: { $ne: true },
              [panelField]: { $elemMatch: { id: { $in: panelIds }, 'teams.0': { $exists: true } } },
            }
          : liveDayFilter
        const result = await events.updateOne(
          { _id: eventId, ...filter },
          { $set: { roundStarted, activeDay, revision: randomUUID() } },
        )
        if (!result.matchedCount) {
          if (!roundStarted) return reply(res, 409, { message: 'The public queue changed. Check which day is live.' })
          const liveDay = getActiveDay(await events.findOne({ _id: eventId }))
          const message = liveDay === day ? `Day ${day} is already live.`
            : liveDay ? `Hide Day ${liveDay} before starting Day ${day}.`
              : `Day ${day} could not start. Check its schedule and try again.`
          return reply(res, 409, { message })
        }
        return reply(res, 200, { roundStarted, activeDay })
      }

      const { panelId, position, version } = body ?? {}
      const validPosition = position === null || (Number.isInteger(position) && position >= 0)
      if (typeof panelId !== 'string' || !panelIdPattern.test(panelId) || !validPosition ||
        typeof version !== 'string' || !/^[a-f0-9-]{36}$/.test(version)) {
        return reply(res, 400, { message: 'Select a valid panel and team.' })
      }
      if (user.role !== 'admin' && panelId !== assignedPanelId) {
        return reply(res, 403, { message: 'You can update only your assigned panel.' })
      }
      if (!panelIds.includes(panelId)) return reply(res, 404, { message: 'Panel not scheduled for this day.' })

      const event = await events.findOne({ _id: eventId, [`${panelField}.id`]: panelId }, { projection: { [`${panelField}.$`]: 1 } })
      const panel = event?.[panelField]?.[0]
      if (!panel) return reply(res, 404, { message: 'Panel not found.' })
      if (!panel.teams.length || (position !== null && position > panel.teams.length)) return reply(res, 400, { message: 'Team is outside this queue.' })
      const nextVersion = randomUUID()
      const hasStarted = panel.hasStarted === true || panel.position !== null || position !== null
      const result = await events.updateOne(
        {
          _id: eventId,
          [panelField]: { $elemMatch: { id: panelId, version } },
          ...(user.role === 'admin' ? {} : liveDayFilter),
        },
        { $set: { revision: randomUUID(), [`${panelField}.$.position`]: position, [`${panelField}.$.version`]: nextVersion, [`${panelField}.$.hasStarted`]: hasStarted } },
      )
      if (!result.matchedCount) {
        if (user.role !== 'admin' && getActiveDay(await events.findOne({ _id: eventId })) !== day) {
          return reply(res, 409, { message: `An admin must start Day ${day} before you can publish.` })
        }
        return reply(res, 409, { message: 'This queue changed. Reload it before publishing.' })
      }
      return reply(res, 200, { panel: { ...panel, position, version: nextVersion } })
    } catch (error) {
      console.error('Round 2 queue request failed', error.name)
      return reply(res, 503, { message: 'The queue service is temporarily unavailable.' })
    }
  }
}

export default createRound2Handler()
