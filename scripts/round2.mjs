import { randomBytes, randomUUID } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { getTrackResults } from '../src/resultsData.js'
import { allTracks } from '../src/trackData.js'
import { round2PanelGroups, round2PanelIds } from '../src/round2Panels.js'
import { hashPassword } from '../server/round2-auth.js'
import { closeQueueDb, eventId, preparePanels, queueDb, usernamePattern } from '../server/round2-store.js'

function draftSchedule() {
  const schedule = {}
  for (const track of round2PanelGroups) {
    const source = allTracks.find((item) => item.slug === track.id)
    const teams = getTrackResults(source)?.rounds['round-1']?.teams ?? []
    for (const panel of track.panels) schedule[panel.id] = []
    for (const team of teams) {
      const psNumber = team.ps?.match(/^PS\s+(\d+)\b/)?.[1]
      const panel = psNumber ? track.panels.find((item) => item.number === psNumber)
        : (track.panels.length === 1 ? track.panels[0] : undefined)
      if (!panel) throw new Error(`Missing problem-statement assignment in ${track.title}.`)
      schedule[panel.id].push(team.name)
    }
  }
  return schedule
}

async function importSchedule(filename) {
  if (!filename) throw new Error('Provide the path to the approved panel schedule JSON.')
  const content = (await readFile(filename, 'utf8')).replace(/^\uFEFF/, '')
  const schedule = JSON.parse(content)
  const incoming = preparePanels(schedule)
  const db = await queueDb()
  const events = db.collection('events')
  const existing = await events.findOne({ _id: eventId })
  const previous = new Map(existing?.panels.map((panel) => [panel.id, panel]))
  const retired = existing?.panels.filter((panel) => !round2PanelIds.includes(panel.id)) ?? []
  const panels = incoming.map((panel) => {
    const saved = previous.get(panel.id)
    if (!saved) return panel
    if (!Object.hasOwn(schedule, panel.id) || JSON.stringify(saved.teams) === JSON.stringify(panel.teams)) return saved
    if (saved.hasStarted || saved.position !== null) throw new Error(`${panel.id} has started and its speaking order cannot be replaced.`)
    return panel
  })
  if (!panels.some((panel) => panel.teams.length)) throw new Error('The schedule must list at least one team.')

  try {
    const revision = randomUUID()
    if (!existing) await events.insertOne({ _id: eventId, revision, panels })
    else {
      const result = await events.updateOne({ _id: eventId, revision: existing.revision }, { $set: { revision, panels: [...panels, ...retired] } })
      if (!result.matchedCount) throw new Error('A queue changed during import. Retry with the latest schedule.')
    }
  } catch (error) {
    if (error.code === 11000) throw new Error('The schedule changed during import. Check its current state before retrying.')
    throw error
  }
  console.log(`Imported ${panels.reduce((total, panel) => total + panel.teams.length, 0)} teams across ${panels.length} panels.`)
}

async function createStaff(role, username, panelId) {
  if (!['admin', 'volunteer'].includes(role) || !usernamePattern.test(username ?? '') ||
    (role === 'admin' && panelId) || (role === 'volunteer' && !round2PanelIds.includes(panelId))) {
    throw new Error('Use admin <username> or volunteer <username> <panel-id>. Usernames must be lowercase and at least three characters.')
  }
  const db = await queueDb()
  await Promise.all([
    db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection('loginAttempts').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ])
  const password = randomBytes(18).toString('base64url')
  const passwordHash = await hashPassword(password)
  try {
    await db.collection('staff').insertOne({ _id: username, role, panelId: panelId ?? null, passwordHash })
  } catch (error) {
    if (error.code === 11000) throw new Error('This username already exists.')
    throw error
  }
  console.log(`Created ${role} account ${username}. Copy its generated password now:`)
  console.log(password)
}

try {
  const [command, ...args] = process.argv.slice(2)
  if (command === 'draft') {
    const draft = `${JSON.stringify(draftSchedule(), null, 2)}\n`
    if (args[0]) await writeFile(args[0], draft, { flag: 'wx' })
    else process.stdout.write(draft)
  }
  else if (command === 'import') await importSchedule(...args)
  else if (command === 'staff') await createStaff(...args)
  else throw new Error('Choose draft, import, or staff.')
} catch (error) {
  console.error(error.name === 'Error' ? error.message : `Round 2 setup failed (${error.name}).`)
  process.exitCode = 1
} finally {
  await closeQueueDb()
}
