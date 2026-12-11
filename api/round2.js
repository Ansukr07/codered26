import { createHash, randomUUID } from 'node:crypto'
import { endSession, passwordMatches, readSession, startSession } from '../server/round2-auth.js'
import { eventId, panelIdPattern, publicPanel, queueDb, usernamePattern } from '../server/round2-store.js'
import { round2PanelIds } from '../src/round2Panels.js'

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

function currentPanels(event) {
  return (event?.panels ?? []).filter((panel) => round2PanelIds.includes(panel.id))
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
    const staffRequest = method === 'GET' && new URL(req.url, `${protocol}://localhost`).searchParams.has('staff')
    if (staffRequest && !sessionId) return reply(res, 401, { message: 'Sign in to manage the queue.' })

    try {
      const db = await getDb()
      const events = db.collection('events')

      if (method === 'GET' && !staffRequest) {
        const event = await events.findOne({ _id: eventId })
        const roundStarted = event?.roundStarted === true
        return reply(res, 200, { roundStarted, panels: roundStarted ? currentPanels(event).map(publicPanel) : [] })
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

      if (method === 'GET') {
        const event = await events.findOne({ _id: eventId })
        const panels = currentPanels(event)
        return reply(res, 200, {
          role: user.role,
          roundStarted: event?.roundStarted === true,
          panels: panels.filter((panel) => user.role === 'admin' || panel.id === user.panelId),
        })
      }

      if (body?.action === 'start-round' || body?.action === 'hide-round') {
        if (user.role !== 'admin') return reply(res, 403, { message: 'Only an admin can change round visibility.' })
        const roundStarted = body.action === 'start-round'
        const result = await events.updateOne(
          roundStarted ? { _id: eventId, panels: { $elemMatch: { id: { $in: round2PanelIds }, 'teams.0': { $exists: true } } } } : { _id: eventId },
          { $set: { roundStarted, revision: randomUUID() } },
        )
        if (!result.matchedCount) return reply(res, 409, { message: 'Import a panel schedule before starting Round 2.' })
        return reply(res, 200, { roundStarted })
      }

      const { panelId, position, version } = body ?? {}
      const validPosition = position === null || (Number.isInteger(position) && position >= 0)
      if (typeof panelId !== 'string' || !panelIdPattern.test(panelId) || !validPosition ||
        typeof version !== 'string' || !/^[a-f0-9-]{36}$/.test(version)) {
        return reply(res, 400, { message: 'Select a valid panel and team.' })
      }
      if (user.role !== 'admin' && panelId !== user.panelId) {
        return reply(res, 403, { message: 'You can update only your assigned panel.' })
      }
      if (!round2PanelIds.includes(panelId)) return reply(res, 404, { message: 'Panel not found.' })

      const event = await events.findOne({ _id: eventId, 'panels.id': panelId }, { projection: { 'panels.$': 1 } })
      const panel = event?.panels[0]
      if (!panel) return reply(res, 404, { message: 'Panel not found.' })
      if (!panel.teams.length || (position !== null && position > panel.teams.length)) return reply(res, 400, { message: 'Team is outside this queue.' })
      const nextVersion = randomUUID()
      const hasStarted = panel.hasStarted === true || panel.position !== null || position !== null
      const result = await events.updateOne(
        { _id: eventId, panels: { $elemMatch: { id: panelId, version } } },
        { $set: { revision: randomUUID(), 'panels.$.position': position, 'panels.$.version': nextVersion, 'panels.$.hasStarted': hasStarted } },
      )
      if (!result.matchedCount) return reply(res, 409, { message: 'This queue changed. Reload it before publishing.' })
      return reply(res, 200, { panel: { ...panel, position, version: nextVersion } })
    } catch (error) {
      console.error('Round 2 queue request failed', error.name)
      return reply(res, 503, { message: 'The queue service is temporarily unavailable.' })
    }
  }
}

export default createRound2Handler()
