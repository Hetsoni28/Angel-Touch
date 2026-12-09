/**
 * Angel Touch — Next.js Middleware
 * ─────────────────────────────────────────────────────────────────────────────
 * Runs on EVERY request before it reaches any page or API route.
 *
 * Protection Rules:
 *   /dashboard/*  → Authenticated users only. Redirect unauthenticated → /login
 *   /admin/*      → Admin users only. Non-admins → /403. Unauthenticated → /login
 *
 * IMPORTANT: Admin role is NOT checked here (middleware only has anon key).
 *            Role check is a double-lock — done server-side inside /admin pages
 *            via requireAdmin() which uses get_my_role() DB function.
 *            Middleware only handles the session/authentication layer.
 */

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Routes that read the signed-in user (pages, server actions and API routes).
 * Everything else (home, treatments, services, academy, contact, …) is public:
 * it skips Supabase entirely, so those pages stay fast even if Supabase is slow
 * or down (e.g. a 526 from its auth service once froze every page for ~30s).
 */
const AUTH_PATHS = [
  '/admin',
  '/customer',
  '/account',
  '/login',
  '/register',
  '/auth',
  '/reset-password',
  '/forgot-password',
  '/api',
  '/classes',
  '/membership',
  '/recordings',
]

/** Max time the middleware waits for Supabase before treating the visitor as signed out. */
const AUTH_TIMEOUT_MS = 5000

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (!AUTH_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next()
  }

  // ── Build Supabase client ──────────────────────────────────────────────────
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      // Never let one Supabase request hang the page
      global: {
        fetch: (input: RequestInfo | URL, init?: RequestInit) =>
          fetch(input, { ...init, signal: AbortSignal.timeout(AUTH_TIMEOUT_MS) }),
      },
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // ── Refresh session — DO NOT REMOVE ───────────────────────────────────────
  // Capped in total too: supabase-js retries failed auth calls, which can add up.
  const user = await Promise.race([
    supabase.auth.getUser().then((r) => r.data.user).catch(() => null),
    new Promise<null>((resolve) => setTimeout(() => resolve(null), AUTH_TIMEOUT_MS + 1000)),
  ])

  // ── Server Actions (form buttons, e.g. Sign out) ─────────────────────────
  // Never redirect these: the browser expects an action result, and an HTML
  // redirect to /login crashes the page ("unexpected response from the server")
  // when the session has already expired. Each action checks auth itself.
  if (request.method === 'POST' && request.headers.has('next-action')) {
    return supabaseResponse
  }

  // ── Route: /admin/* ────────────────────────────────────────────────────────
  // Layer 1: Not logged in at all → redirect to login
  // Layer 2: Logged in but not admin → handled server-side inside the page via requireAdmin()
  if (pathname.startsWith('/admin')) {
    if (!user) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      loginUrl.searchParams.set('reason', 'unauthenticated')
      return NextResponse.redirect(loginUrl)
    }
    // Authenticated — let the page-level requireAdmin() do role verification
    return supabaseResponse
  }

  // ── Route: /customer/* ───────────────────────────────────────────────────
  // Not logged in → redirect to login with return URL
  if (pathname.startsWith('/customer')) {
    if (!user) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return supabaseResponse
  }

  // ── Route: /account/* ────────────────────────────────────────────────────
  if (pathname.startsWith('/account')) {
    if (!user) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return supabaseResponse
  }

  // ── All other routes — pass through ──────────────────────────────────────
  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image  (image optimization)
     * - favicon.ico, icon.svg
     * - static image files (.svg, .png, .jpg, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
