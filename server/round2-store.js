import { randomUUID } from 'node:crypto'
import { MongoClient } from 'mongodb'
import { round2PanelIds } from '../src/round2Panels.js'

export const eventId = 'round2'
export const panelIdPattern = /^[a-z0-9][a-z0-9-]{0,39}$/
export const usernamePattern = /^[a-z0-9][a-z0-9._-]{2,63}$/
let connection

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

export function preparePanels(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Provide a JSON object keyed by panel ID.')
  }
  const unknown = Object.keys(input).filter((id) => !round2PanelIds.includes(id))
  if (unknown.length) throw new Error(`Unknown panel IDs: ${unknown.join(', ')}`)

  return round2PanelIds.map((id) => {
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
  return {
    id,
    status,
    current: status === 'live' ? { name: teams[position], number: position + 1 } : null,
    next: teams.slice(upcoming, upcoming + 2).map((name, index) => ({ name, number: upcoming + index + 1 })),
  }
}
