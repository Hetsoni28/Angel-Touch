'use client'

import Link, { useLinkStatus } from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [['/login', 'Sign in'], ['/register', 'Create account']] as const

/** Marks the tab that was just clicked, so the switch moves before the page has loaded. */
function Label({ children }: { children: string }) {
  const { pending } = useLinkStatus()
  return <span data-pending={pending}>{children}</span>
}

/** The small print: joining means agreeing, so only that page says so. */
export function AuthFoot() {
  const a = 'underline underline-offset-4 hover:text-[#1e5f2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm'
  const home = <Link href="/" className={`${a} font-medium text-[#4a4846]`}>Back to the website</Link>
  if (usePathname() === '/register') {
    return (
      <p className="text-[13.5px] leading-normal text-[#5c5a58]">
        By creating an account you agree to our <Link href="/terms" className={a}>Terms</Link> and <Link href="/privacy" className={a}>Privacy Policy</Link>. {home}
      </p>
    )
  }
  return (
    <p className="flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] leading-normal text-[#5c5a58]">
      {home}
      <Link href="/terms" className={a}>Terms</Link>
      <Link href="/privacy" className={a}>Privacy Policy</Link>
    </p>
  )
}

/** "Sign in" and "Create account" side by side, at the top of both pages. */
export function AuthSwitch() {
  const path = usePathname()
  if (!TABS.some(([href]) => href === path)) return null

  return (
    <nav aria-label="Sign in or create an account" className="au-switch">
      <span aria-hidden="true" className="au-switch-thumb" />
      {TABS.map(([href, label]) => (
        <Link key={href} href={href} replace scroll={false} aria-current={path === href ? 'page' : undefined}><Label>{label}</Label></Link>
      ))}
    </nav>
  )
}
