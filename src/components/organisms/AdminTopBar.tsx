'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { adminTrail } from '@/lib/adminNav'
import { studioNow } from '@/lib/studioHours'
import { fmtDayMonth, fmtWeekday } from '@/lib/portalFormat'

/** The minute we are in, re-read every 20 seconds. Null on the server, so the time is never baked into the HTML. */
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 20_000)
  return () => clearInterval(id)
}
const thisMinute = () => Math.floor(Date.now() / 60_000)
const noMinute = () => null

export function useMinute() {
  return useSyncExternalStore(subscribe, thisMinute, noMinute)
}

/** Sun by day, moon by night, drawn like the other marks. */
function Sky({ night }: { night: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="at-admin-sky w-[18px] h-[18px] text-[#b88a3e]">
      {night ? (
        <path d="M15.5 4.5C12 5.5 9.8 8.7 10.2 12.3C10.6 15.9 13.6 18.6 17.3 18.6C18.4 18.6 19.4 18.4 20.3 17.9C18.8 20.3 16.1 21.6 13.2 21.4C8.6 21.1 5 17.2 5.2 12.6C5.4 8 9.3 4.3 13.9 4.4C14.4 4.4 15 4.4 15.5 4.5Z" />
      ) : (
        <g className="at-admin-rays">
          <circle cx="12" cy="12" r="3.8" />
          <path d="M12 3V5.2M12 18.8V21M3 12H5.2M18.8 12H21M5.6 5.6L7.2 7.2M16.8 16.8L18.4 18.4M5.6 18.4L7.2 16.8M16.8 7.2L18.4 5.6" />
        </g>
      )}
    </svg>
  )
}

/** "Open now, until 8:00 PM" with the sun or moon, live. Empty until the page is running in the browser. */
export function StudioClock({ className = '' }: { className?: string }) {
  const minute = useMinute()
  if (minute === null) return <span className={className} />
  const now = new Date(minute * 60_000)
  const studio = studioNow(now)
  return (
    <span className={`at-admin-fade inline-flex items-center gap-2 ${className}`}>
      <Sky night={studio.sky === 'night'} />
      <span>{studio.says.replace('. Opens', ', opens')}</span>
    </span>
  )
}

/** Today's date in India, live. Empty on the server. */
export function Today() {
  const minute = useMinute()
  if (minute === null) return null
  const now = new Date(minute * 60_000)
  return <span className="at-admin-fade tabular">{fmtWeekday(now)}, {fmtDayMonth(now)}</span>
}

/** The slim bar above each screen: where you are on the left, `children` on the right. */
export function AppTopBar({ root, rootHref, trail, from, children }: {
  root: string
  rootHref: string
  trail: string[]
  from: 'md' | 'lg'
  children: React.ReactNode
}) {
  const pathname = usePathname()
  return (
    <header className={`${from === 'md' ? 'hidden md:block' : 'hidden lg:block'} sticky top-0 z-30 bg-[#faf8f2]/85 backdrop-blur-md border-b border-[#dde7dd]/80`}>
      <div className="flex items-center justify-between gap-6 h-16 px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-2 text-[15px] whitespace-nowrap">
            <li>
              <Link href={rootHref} className="text-[#6b6e68] hover:text-[#1e5f2e] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
                {root}
              </Link>
            </li>
            {trail.map((part, i) => (
              <li key={`${part}${i}`} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-[#c4cbc0]">/</span>
                <span key={pathname} className="at-admin-crumb text-[#1e2228] font-medium" aria-current={i === trail.length - 1 ? 'page' : undefined}>
                  {part}
                </span>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex items-center gap-5 text-[14px] text-[#4a4e4d] shrink-0">{children}</div>
      </div>
    </header>
  )
}

/** Admin, laptop and up: the day and the studio on the right. */
export function AdminTopBar() {
  const pathname = usePathname()
  return (
    <AppTopBar root="Admin" rootHref="/admin" trail={adminTrail(pathname)} from="lg">
      <Today />
      <span aria-hidden="true" className="h-5 w-px bg-[#dde7dd]" />
      <StudioClock />
    </AppTopBar>
  )
}
