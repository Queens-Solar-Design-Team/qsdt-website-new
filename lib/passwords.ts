import { cookies } from 'next/headers'
import crypto from 'crypto'

// Admin login sessions.
//
// Logging in sets an httpOnly cookie holding "<expiry>.<signature>": the time the
// session ends, and an HMAC (keyed with AUTH_SECRET) of that time plus the current
// ADMIN_PASSWORD. So a session stops working when:
//   - it expires (SESSION_SECONDS after logging in), even if someone copied the cookie,
//   - the admin logs out (the cookie is deleted),
//   - ADMIN_PASSWORD or AUTH_SECRET is changed (every session, at once).
// Nothing is stored on the server, so there's no session table to clean up.

export const SESSION_COOKIE = 'qsdt_admin'
export const SESSION_SECONDS = 60 * 60 * 8 // 8 hours

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: process.env.NODE_ENV === 'production',
}

function secrets() {
  const secret = process.env.AUTH_SECRET
  const password = process.env.ADMIN_PASSWORD
  return secret && password ? { secret, password } : null
}

// False when ADMIN_PASSWORD or AUTH_SECRET is missing: the admin is then switched off
export const isConfigured = () => secrets() !== null

function sign(exp: number, secret: string, password: string) {
  return crypto.createHmac('sha256', secret).update(`qsdt-admin:${exp}:${password}`).digest('base64url')
}

// Constant-time comparison, so response times don't leak how much of a guess was right.
// Hashing first makes both sides the same length, which timingSafeEqual requires.
function safeEqual(a: string, b: string) {
  const ha = crypto.createHash('sha256').update(a).digest()
  const hb = crypto.createHash('sha256').update(b).digest()
  return crypto.timingSafeEqual(ha, hb)
}

export function checkPassword(input: unknown) {
  const s = secrets()
  return Boolean(s && typeof input === 'string' && safeEqual(input, s.password))
}

export function createSessionToken() {
  const s = secrets()
  if (!s) throw new Error('Admin login is not configured')
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS
  return `${exp}.${sign(exp, s.secret, s.password)}`
}

export function verifySessionToken(token: string | undefined) {
  const s = secrets()
  if (!s || !token) return false
  const [expPart, sig] = token.split('.')
  const exp = Number(expPart)
  const now = Date.now() / 1000
  // Expired, or further in the future than a real session could be
  if (!Number.isInteger(exp) || !sig || exp < now || exp > now + SESSION_SECONDS + 60) return false
  return safeEqual(sig, sign(exp, s.secret, s.password))
}

export async function isAuthed() {
  const store = await cookies()
  return verifySessionToken(store.get(SESSION_COOKIE)?.value)
}

// Admin changes (save, delete) only count if they come from this site's own pages.
// The SameSite cookie already blocks most cross-site requests; this is a second check.
export function isSameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return true // same-origin fetches from older browsers may omit it
  try {
    return new URL(origin).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host'))
  } catch {
    return false
  }
}
