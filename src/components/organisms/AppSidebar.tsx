'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PortalMark, type PortalMarkName } from '@/components/atoms/PortalArt'
import { logoutAction } from '@/app/actions/auth'
import { initialsOf } from '@/lib/adminNav'

const heading = { fontFamily: 'var(--font-heading)' }

export type AppNavItem = { label: string; href: string; mark: PortalMarkName }

/** Where the sidebar starts showing. Full class names, so Tailwind finds them. */
const FROM = {
  md: 'hidden md:flex md:w-[232px] lg:w-[264px]',
  lg: 'hidden lg:flex lg:w-[264px]',
}

const row = 'group relative flex items-center gap-3 min-h-[46px] px-4 rounded-xl text-[15px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]'

/**
 * The left sidebar of the admin console and of the customer's account.
 * A pale green card with a gold edge sits under the open screen. Click another
 * screen and the card slides there straight away, before the screen has loaded.
 * `links` go elsewhere (the website, Sanity); they never get the card.
 */
export function AppSidebar({
  label, home, tagline, name, role, groups, links, isActive, from,
}: {
  label: string
  home: string
  tagline: string
  name: string
  role: string
  groups: { label: string; items: AppNavItem[] }[]
  links: AppNavItem[]
  isActive: (pathname: string, href: string) => boolean
  from: keyof typeof FROM
}) {
  const pathname = usePathname()
  const [tapped, setTapped] = useState<{ from: string; href: string } | null>(null)
  const goingTo = tapped?.from === pathname ? tapped.href : pathname
  const current = groups.flatMap((g) => g.items).find((i) => isActive(goingTo, i.href))?.href

  const nav = useRef<HTMLElement>(null)
  const [card, setCard] = useState<{ top: number; height: number; moved: boolean } | null>(null)

  // Measure where the open screen's link is; the card follows it.
  useLayoutEffect(() => {
    const box = nav.current
    const link = current ? box?.querySelector<HTMLElement>(`[data-href="${current}"]`) : null
    if (!box || !link) return setCard(null)
    // from the screen, not offsetTop: the rows' entrance animation makes each row its own frame
    const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
    setCard((was) => ({ top, height: link.offsetHeight, moved: was !== null }))
  }, [current])

  let n = 0
  const step = () => ({ '--i': n++ }) as CSSProperties

  return (
    <aside aria-label={label} className={`${FROM[from]} fixed inset-y-0 left-0 z-40 flex-col bg-white border-r border-[#dde7dd]`}>
      <div className="px-6 pt-6 pb-5">
        <Link href={home} aria-label={`${label}: start`} className="at-admin-rail inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-4" style={step()}>
          <Image src="/logo.svg" alt="Angel Touch" width={186} height={100} className="h-[50px] w-auto" priority />
        </Link>
        <p className="at-admin-rail mt-3 text-[14px] text-[#6b6e68]" style={step()}>{tagline}</p>
      </div>

      <nav ref={nav} aria-label={`${label} screens`} className="relative flex-1 overflow-y-auto px-3 pb-4">
        {card && (
          <span
            aria-hidden="true"
            className={`absolute left-3 right-3 rounded-xl bg-[#e9f3e9] ${card.moved ? 'at-admin-card' : ''}`}
            style={{ transform: `translateY(${card.top}px)`, height: card.height, top: 0 }}
          >
            <span className="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full bg-[#edc179]" />
          </span>
        )}

        {groups.map((group) => (
          <div key={group.label} className="mt-4 first-of-type:mt-0">
            <p className="at-admin-rail relative px-4 pb-1.5 text-[14px] italic text-[#8a8d87]" style={{ ...heading, ...step() }}>
              {group.label}
            </p>
            <ul>
              {group.items.map((item) => {
                const on = item.href === current
                return (
                  <li key={item.href} className="at-admin-rail" style={step()}>
                    <Link
                      href={item.href}
                      data-href={item.href}
                      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                      onNavigate={() => setTapped({ from: pathname, href: item.href })}
                      className={`${row} ${on ? 'text-[#1e5f2e] font-semibold' : 'text-[#4a4e4d] font-medium hover:text-[#1e2228] hover:bg-[#faf8f2]'}`}
                    >
                      <PortalMark name={item.mark} className={`at-admin-mark w-[22px] h-[22px] shrink-0 ${on ? 'text-[#2e7a3a]' : 'text-[#6b6e68] group-hover:text-[#2e7a3a]'}`} />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        {links.length > 0 && (
          <div className="mt-4">
            <p className="at-admin-rail relative px-4 pb-1.5 text-[14px] italic text-[#8a8d87]" style={{ ...heading, ...step() }}>
              Website
            </p>
            <ul>
              {links.map((item) => (
                <li key={item.href} className="at-admin-rail" style={step()}>
                  <Link href={item.href} className={`${row} font-medium text-[#4a4e4d] hover:text-[#1e2228] hover:bg-[#faf8f2]`}>
                    <PortalMark name={item.mark} className="at-admin-mark w-[22px] h-[22px] shrink-0 text-[#6b6e68] group-hover:text-[#2e7a3a]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      <div className="at-admin-rail border-t border-[#dde7dd] p-3" style={step()}>
        <div className="flex items-center gap-3 px-3 py-2">
          <span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full bg-[#1e5f2e] text-[#f6e7c8] flex items-center justify-center text-[14px] font-semibold tracking-wide">
            {initialsOf(name)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] text-[#1e2228] font-medium truncate">{name || role}</span>
            <span className="block text-[14px] text-[#6b6e68] leading-tight">{role}</span>
          </span>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 min-h-[44px] px-4 rounded-xl text-[15px] font-medium text-[#5c5a58] hover:bg-red-50 hover:text-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            <PortalMark name="signout" className="w-[22px] h-[22px] shrink-0" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  )
}
