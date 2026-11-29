import { NextResponse } from 'next/server'
import {
  SESSION_COOKIE,
  SESSION_SECONDS,
  checkPassword,
  createSessionToken,
  isAuthed,
  isConfigured,
  sessionCookieOptions,
} from '@/lib/passwords'
import { clearFailures, clientIp, recordFailure, retryAfterSeconds } from '@/lib/login-limit'

export const dynamic = 'force-dynamic'

const fail = (error: string, status: number, headers?: Record<string, string>) =>
  NextResponse.json({ error }, { status, headers })

// Is this browser logged in?
export async function GET() {
  return NextResponse.json({ authed: await isAuthed() })
}

// Log in with { password }
export async function POST(req: Request) {
  if (!isConfigured()) {
    return fail("Admin login isn't set up on this server (ADMIN_PASSWORD or AUTH_SECRET is missing).", 503)
  }

  const ip = clientIp(req)
  const wait = await retryAfterSeconds(ip)
  if (wait > 0) {
    const minutes = Math.ceil(wait / 60)
    return fail(`Too many wrong passwords. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`, 429, {
      'Retry-After': String(wait),
    })
  }

  let password: unknown
  try {
    ;({ password } = await req.json())
  } catch {
    return fail('Bad request', 400)
  }

  if (!checkPassword(password)) {
    await recordFailure(ip)
    return fail('Wrong password', 401)
  }

  await clearFailures(ip)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, createSessionToken(), { ...sessionCookieOptions, maxAge: SESSION_SECONDS })
  return res
}

// Log out
export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, '', { ...sessionCookieOptions, maxAge: 0 })
  return res
}
