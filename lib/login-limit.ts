import crypto from 'crypto'
import { getDb } from '@/lib/content'

// Slows down password guessing on /api/login.
//
// After MAX_FAILURES wrong passwords from one IP address within WINDOW_MINUTES, that
// address gets "429 Too many attempts" until its oldest failure in the window is
// WINDOW_MINUTES old. A correct password clears the count.
//
// Failures are kept in MongoDB (collection `login_failures`, deleted automatically after
// WINDOW_MINUTES by a TTL index), so the limit holds across all of Vercel's server
// instances. If the database is slow or down, a per-instance memory count is used
// instead, so logging in never depends on the database. IPs are stored hashed.

export const MAX_FAILURES = 10
export const WINDOW_MINUTES = 15
const WINDOW_MS = WINDOW_MINUTES * 60 * 1000
const DB_TIMEOUT_MS = 2500

const memory = new Map<string, number[]>()

// The visitor's IP. On Vercel these headers are set by Vercel itself and can't be faked
// by the visitor; elsewhere they depend on the proxy in front of the app.
export function clientIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || req.headers.get('x-real-ip') || 'unknown'
}

const keyFor = (ip: string) =>
  crypto.createHash('sha256').update(`qsdt-login:${process.env.AUTH_SECRET ?? ''}:${ip}`).digest('hex').slice(0, 32)

function withTimeout<T>(p: Promise<T>): Promise<T> {
  return Promise.race([p, new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), DB_TIMEOUT_MS))])
}

let indexReady: Promise<unknown> | undefined
async function collection() {
  const col = (await getDb()).collection<{ key: string; at: Date }>('login_failures')
  indexReady ??= col.createIndex({ at: 1 }, { expireAfterSeconds: WINDOW_MS / 1000 }).catch((err) => {
    indexReady = undefined
    throw err
  })
  await indexReady
  return col
}

function memoryRecent(key: string) {
  const since = Date.now() - WINDOW_MS
  const recent = (memory.get(key) ?? []).filter((t) => t > since)
  memory.set(key, recent)
  return recent
}

// Seconds until this IP may try again; 0 means go ahead
export async function retryAfterSeconds(ip: string): Promise<number> {
  const key = keyFor(ip)
  let times: number[]
  try {
    const col = await withTimeout(collection())
    const docs = await withTimeout(
      col.find({ key, at: { $gt: new Date(Date.now() - WINDOW_MS) } }).sort({ at: -1 }).limit(MAX_FAILURES).toArray(),
    )
    times = docs.map((d) => d.at.getTime())
  } catch {
    times = memoryRecent(key).slice(-MAX_FAILURES).reverse()
  }
  if (times.length < MAX_FAILURES) return 0
  const oldest = Math.min(...times)
  return Math.max(1, Math.ceil((oldest + WINDOW_MS - Date.now()) / 1000))
}

export async function recordFailure(ip: string) {
  const key = keyFor(ip)
  memoryRecent(key).push(Date.now())
  try {
    await withTimeout((await withTimeout(collection())).insertOne({ key, at: new Date() }))
  } catch {
    // memory count above still applies
  }
}

export async function clearFailures(ip: string) {
  const key = keyFor(ip)
  memory.delete(key)
  try {
    await withTimeout((await withTimeout(collection())).deleteMany({ key }))
  } catch {
    // expires on its own
  }
}
