'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PortalMark } from '@/components/atoms/PortalArt'
import { logoutAction } from '@/app/actions/auth'
import { ADMIN_ITEMS, SANITY_ITEM, adminTrail, initialsOf, isAdminActive } from '@/lib/adminNav'
import { StudioClock } from './AdminTopBar'

const heading = { fontFamily: 'var(--font-heading)' }

// Four screens get a tab; the rest live under "More".
const TABS = ['/admin', '/admin/customers', '/admin/enrollments', '/admin/recordings'].map((h) => ADMIN_ITEMS.find((i) => i.href === h)!)
const MORE = ADMIN_ITEMS.filter((i) => !TABS.includes(i))

// Like a phone app: the big title is on the page; the small one joins the bar once it scrolls away.
const onScroll = (tell: () => void) => {
  addEventListener('scroll', tell, { passive: true })
  return () => removeEventListener('scroll', tell)
}
const pastTitle = () => scrollY > 72
const atTop = () => false

/**
 * Phones and tablets: an app bar on top, four tabs and "More" at the bottom.
 * A pale green pill slides under the open tab the moment it is tapped.
 * "More" opens a sheet from the bottom with the other screens and Sign out.
 */
export function AdminPhoneNav({ name }: { name: string }) {
  const pathname = usePathname()
  const [tapped, setTapped] = useState<{ from: string; href: string } | null>(null)
  const goingTo = tapped?.from === pathname ? tapped.href : pathname
  const tab = TABS.findIndex((t) => isAdminActive(goingTo, t.href))
  const index = tab === -1 ? TABS.length : tab

  const sheet = useRef<HTMLDialogElement>(null)
  const open = () => sheet.current?.showModal()
  const close = () => sheet.current?.close()

  const trail = adminTrail(pathname)
  const scrolled = useSyncExternalStore(onScroll, pastTitle, atTop)

  return (
    <>
      <header className="lg:hidden sticky top-0 z-40 bg-[#faf8f2]/90 backdrop-blur-md border-b border-[#dde7dd]" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="flex items-center gap-3 h-[60px] px-4 sm:px-6">
          <Link href="/admin" aria-label="Admin overview" className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
            <Image src="/logo.svg" alt="" width={186} height={100} className="h-9 w-auto" priority />
          </Link>
          <span aria-hidden="true" className="h-7 w-px bg-[#dde7dd] shrink-0" />
          <p className={`min-w-0 flex-1 truncate text-[18px] text-[#1e2228] transition-[opacity,transform] duration-300 ${scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'}`} style={heading} aria-hidden={!scrolled}>
            {trail[trail.length - 1]}
          </p>
          <button
            type="button"
            onClick={open}
            aria-label="Open the menu"
            aria-haspopup="dialog"
            className="w-11 h-11 shrink-0 rounded-full bg-[#1e5f2e] text-[#f6e7c8] flex items-center justify-center text-[14px] font-semibold tracking-wide active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2"
          >
            {initialsOf(name)}
          </button>
        </div>
      </header>

      <nav aria-label="Admin screens" className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#dde7dd]" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="relative max-w-xl mx-auto">
          <span
            aria-hidden="true"
            className="at-admin-pill absolute top-[7px] h-8 w-14 rounded-full bg-[#e9f3e9]"
            style={{ left: `calc(${(index + 0.5) * 20}% - 28px)` }}
          />
          <ul className="relative grid grid-cols-5">
            {TABS.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isAdminActive(pathname, item.href) ? 'page' : undefined}
                  onNavigate={() => setTapped({ from: pathname, href: item.href })}
                  className="at-admin-tab"
                  data-on={i === index || undefined}
                >
                  <PortalMark name={item.mark} className="w-6 h-6" />
                  <span>{item.short}</span>
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={open} aria-haspopup="dialog" className="at-admin-tab w-full" data-on={index === TABS.length || undefined}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="w-6 h-6">
                  <path d="M4.5 7.5C8 6.8 15 6.6 19.5 7.2M4.5 12.2C9 11.8 14.5 12.4 19.5 12M4.5 16.8C8.5 17.3 15.5 16.6 19.5 16.9" />
                </svg>
                <span>More</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <dialog
        ref={sheet}
        aria-label="Menu"
        className="at-admin-sheet"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="mx-auto max-w-xl rounded-t-[22px] bg-white px-4 pt-3 pb-[calc(16px+env(safe-area-inset-bottom))]">
          <span aria-hidden="true" className="block mx-auto mb-4 h-1 w-10 rounded-full bg-[#dde7dd]" />

          <div className="flex items-center gap-3 px-2 pb-4 border-b border-[#dde7dd]">
            <span aria-hidden="true" className="w-11 h-11 shrink-0 rounded-full bg-[#1e5f2e] text-[#f6e7c8] flex items-center justify-center text-[14px] font-semibold tracking-wide">
              {initialsOf(name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[17px] text-[#1e2228] truncate" style={heading}>{name || 'Admin'}</span>
              <StudioClock className="text-[14px] text-[#5c5a58]" />
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close the menu"
              className="w-11 h-11 shrink-0 rounded-full border border-[#dde7dd] flex items-center justify-center text-[#1e2228] active:bg-[#e9f3e9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" className="w-5 h-5">
                <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" />
              </svg>
            </button>
          </div>

          <ul className="py-2">
            {[...MORE, SANITY_ITEM, { label: 'View website', short: '', href: '/', mark: 'home' as const }].map((item, i) => {
              const on = isAdminActive(pathname, item.href) && item.href.startsWith('/admin')
              return (
                <li key={item.href} className="at-admin-sheet-row" style={{ animationDelay: `${80 + i * 40}ms` }}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={on ? 'page' : undefined}
                    className={`flex items-center gap-4 min-h-[52px] px-3 rounded-xl text-[16px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] ${
                      on ? 'bg-[#e9f3e9] text-[#1e5f2e] font-semibold' : 'text-[#1e2228] active:bg-[#faf8f2]'
                    }`}
                  >
                    <PortalMark name={item.mark} className={`w-6 h-6 shrink-0 ${on ? 'text-[#2e7a3a]' : 'text-[#6b6e68]'}`} />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <form action={logoutAction} className="border-t border-[#dde7dd] pt-2">
            <button
              type="submit"
              className="w-full flex items-center gap-4 min-h-[52px] px-3 rounded-xl text-[16px] text-[#5c5a58] active:bg-red-50 hover:text-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <PortalMark name="signout" className="w-6 h-6 shrink-0" />
              Sign out
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}
