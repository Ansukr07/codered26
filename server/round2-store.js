import { randomUUID } from 'node:crypto'
import { MongoClient } from 'mongodb'
import { getDuplicateTeamLeaders, getRound2PanelIdsForDay, retiredRound2PanelIds, round2PanelIds } from '../src/round2Panels.js'

export const eventId = 'round2'
export const panelIdPattern = /^[a-z0-9][a-z0-9-]{0,39}$/
export const usernamePattern = /^[a-z0-9][a-z0-9._-]{2,63}$/
let connection

export const panelFieldByDay = Object.freeze({ 1: 'panels', 2: 'day2Panels' })

export function getActiveDay(event) {
  return event?.roundStarted === true ? (event.activeDay ?? 1) : null
}

export async function queueDb(uri = process.env.CODERED_MONGODB_URI) {
  if (!uri) throw new Error('CODERED_MONGODB_URI is missing')
  if (!connection) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
    connection = client.connect().catch((error) => {
      connection = undefined
      throw error
    })
  }
  return (await connection).db('codered26_round2')
}

export async function closeQueueDb() {
  const client = await connection
  if (client) await client.close()
  connection = undefined
}

export function preparePanels(input, day = 1) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Provide a JSON object keyed by panel ID.')
  }
  const unknown = Object.keys(input).filter((id) => !round2PanelIds.includes(id) && !retiredRound2PanelIds.includes(id))
  if (unknown.length) throw new Error(`Unknown panel IDs: ${unknown.join(', ')}`)

  const panelIds = getRound2PanelIdsForDay(day)
  const unavailable = Object.keys(input).filter((id) => round2PanelIds.includes(id) && !panelIds.includes(id))
  if (unavailable.length) throw new Error(`Panels unavailable on Day ${day}: ${unavailable.join(', ')}`)

  return panelIds.map((id) => {
    const teams = Object.hasOwn(input, id) ? input[id] : []
    if (!Array.isArray(teams) || teams.length > 200 ||
      teams.some((team) => typeof team !== 'string' || !team.trim() || team.trim().length > 120)) {
      throw new Error(`${id} needs an array of up to 200 team names of at most 120 characters each.`)
    }
    return { id, teams: teams.map((team) => team.trim()), position: null, version: randomUUID() }
  })
}

export function publicPanel({ id, teams, position }) {
  const status = !teams.length ? 'unscheduled' : position === null ? 'waiting' : position >= teams.length ? 'complete' : 'live'
  const upcoming = position === null ? 0 : position + 1
  const leaders = getDuplicateTeamLeaders({ id, teams })
  function teamAt(index) {
    return { name: teams[index], number: index + 1, leader: leaders[index] }
  }
  return {
    id,
    status,
    current: status === 'live' ? teamAt(position) : null,
    next: teams.slice(upcoming, upcoming + 2).map((_, index) => teamAt(upcoming + index)),
  }
}
