import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const deriveKey = promisify(scrypt)
const sessionAge = 12 * 60 * 60
const cookieName = 'codered_round2_session'
const keyOptions = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const key = await deriveKey(password, salt, 32, keyOptions)
  return `${salt}:${key.toString('hex')}`
}

export async function passwordMatches(password, storedHash) {
  const [salt, expected] = (storedHash || `${'0'.repeat(32)}:${'0'.repeat(64)}`).split(':')
  const result = await deriveKey(password, salt, 32, keyOptions)
  return timingSafeEqual(result, Buffer.from(expected, 'hex')) && Boolean(storedHash)
}

function tokenId(token) {
  return createHash('sha256').update(token).digest('hex')
}

function sessionCookie(token, age, secure) {
  return `${cookieName}=${token}; HttpOnly; Path=/api/round2; SameSite=Strict; Max-Age=${age}${secure ? '; Secure' : ''}`
}

export function readSession(req) {
  const match = req.headers.cookie?.match(/(?:^|;\s*)codered_round2_session=([a-f0-9]{64})(?:;|$)/)
  return match ? tokenId(match[1]) : undefined
}

export async function startSession(db, username, secure) {
  const token = randomBytes(32).toString('hex')
  await db.collection('sessions').insertOne({
    _id: tokenId(token), username, expiresAt: new Date(Date.now() + sessionAge * 1000),
  })
  return sessionCookie(token, sessionAge, secure)
}

export async function endSession(db, sessionId, secure) {
  if (sessionId) await db.collection('sessions').deleteOne({ _id: sessionId })
  return sessionCookie('', 0, secure)
}
