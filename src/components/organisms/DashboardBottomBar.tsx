'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PortalMark } from '@/components/atoms/PortalArt'
import { createPond, leafTurn, liftAt, pondPaths, SURFACE_H, SURFACE_Y } from '@/lib/pond'
import { getDashboardNavItems, isNavActive } from './DashboardSidebar'

/**
 * Phone tab bar for the customer portal: the lotus pond from the welcome card, seen at
 * the waterline. A lotus leaf floats under the current tab; tap another and it drifts
 * over, pushing the water ahead of it. The movement lives in lib/pond.ts.
 * Five large targets, labels always visible, room for the iPhone home indicator.
 * Sign out lives on the Profile tab.
 */
export function DashboardBottomBar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname()
  // Five tabs on phones; the admin Studio link stays on desktop.
  const items = getDashboardNavItems(isAdmin).filter((i) => i.href !== '/studio')
  const centre = (i: number) => ((i + 0.5) / items.length) * 100

  // The leaf leaves as soon as a tab is tapped, not when the next screen has loaded.
  const [tapped, setTapped] = useState<{ from: string; href: string } | null>(null)
  const heading = tapped?.from === pathname ? tapped.href : pathname
  const index = Math.max(0, items.findIndex((i) => isNavActive(heading, i.href)))

  // Where things are in the first HTML; after that the pond moves them.
  const [start] = useState(() => centre(index))
  const [paths] = useState(() => pondPaths(start))

  const root = useRef<HTMLElement>(null)
  const pond = useRef<ReturnType<typeof createPond> | null>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const one = <T extends Element>(name: string) => el.querySelector<T>(`[data-pond="${name}"]`)!
    pond.current = createPond(
      {
        root: el,
        edge: one<SVGPathElement>('edge'),
        water: one<SVGPathElement>('water'),
        under: one<SVGPathElement>('under'),
        leaf: one<HTMLElement>('leaf'),
        tabs: [...el.querySelectorAll<HTMLElement>('[data-pond="tab"]')],
      },
      start,
    )
    return () => pond.current?.stop()
  }, [start])

  const target = centre(index)
  useEffect(() => pond.current?.go(target), [target])

  return (
    <nav ref={root} aria-label="Account tabs" className="at-pond md:hidden fixed inset-x-0 bottom-0 z-50 pointer-events-none">
      {/* the page fades out behind the leaf; below the surface it is all water */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-7 h-12 bg-gradient-to-t from-[#faf8f2] via-[#faf8f2]/80 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-[#1e5f2e]" style={{ top: SURFACE_H - 1 }} />

      <svg
        viewBox={`0 0 100 ${SURFACE_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className="relative block w-full"
        style={{ height: SURFACE_H }}
      >
        <path data-pond="water" d={paths.water} fill="#1e5f2e" />
        <path data-pond="under" d={paths.under} fill="none" stroke="#f3ead6" strokeOpacity="0.2" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <path data-pond="edge" d={paths.edge} fill="none" stroke="#edc179" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      </svg>

      <div
        data-pond="leaf"
        aria-hidden="true"
        className="at-pond-leaf"
        style={{ '--x': (start / 100).toFixed(4), '--turn': leafTurn(start).toFixed(2), top: SURFACE_Y } as CSSProperties}
      >
        <svg viewBox="-30 -30 60 60" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* tint printed off the line, as in the other drawings */}
          <path d="M0 -9.5L4.0 -25.1Q11.5 -25.2 16.4 -19.4Q22.5 -15.4 24.5 -8.3Q28.0 -1.6 25.0 5.4Q24.3 12.8 18.8 17.7Q14.4 23.9 6.8 24.4Q0.0 27.1 -6.9 24.8Q-14.4 23.8 -18.8 17.7Q-24.8 13.1 -24.9 5.4Q-27.3 -1.6 -24.3 -8.3Q-22.8 -15.6 -16.3 -19.4Q-11.3 -24.7 -4.0 -25.4Z" fill="#edc179" transform="translate(1.3 1.6)" />
          <path d="M0 -9.5L4.0 -25.1Q11.5 -25.2 16.4 -19.4Q22.5 -15.4 24.5 -8.3Q28.0 -1.6 25.0 5.4Q24.3 12.8 18.8 17.7Q14.4 23.9 6.8 24.4Q0.0 27.1 -6.9 24.8Q-14.4 23.8 -18.8 17.7Q-24.8 13.1 -24.9 5.4Q-27.3 -1.6 -24.3 -8.3Q-22.8 -15.6 -16.3 -19.4Q-11.3 -24.7 -4.0 -25.4Z" fill="#e3efe0" stroke="#1e5f2e" strokeWidth="1.6" />
          <path d="M2.6 -5.4Q5.3 -10.8 7.5 -15.8L7.3 -22.0M7.5 -15.8L12.5 -19.3M4.8 -3.6Q9.3 -7.5 14.1 -10.4L16.9 -15.9M14.1 -10.4L20.1 -11.1M6.0 -0.0Q12.0 0.6 17.5 -0.1L23.0 -3.0M17.5 -0.1L22.8 2.8M5.3 2.8Q10.7 5.4 15.5 8.1L21.7 8.1M15.5 8.1L18.9 13.2M2.9 5.2Q5.4 10.7 8.5 15.3L13.7 18.7M8.5 15.3L8.5 21.4M0.3 6.0Q1.3 11.9 0.9 17.5L3.9 22.9M0.9 17.5L-1.9 22.9M-3.2 5.1Q-6.7 10.0 -9.3 14.8L-9.9 21.0M-9.3 14.8L-14.7 17.7M-5.4 2.6Q-11.1 4.6 -15.8 7.5L-19.6 12.4M-15.8 7.5L-21.9 7.1M-6.0 -0.2Q-12.0 0.1 -17.5 -0.5L-23.1 2.2M-17.5 -0.5L-22.7 -3.7M-4.9 -3.4Q-9.8 -6.9 -14.4 -10.0L-20.5 -10.8M-14.4 -10.0L-17.0 -15.5M-2.7 -5.3Q-6.0 -10.4 -7.9 -15.6L-13.0 -19.2M-7.9 -15.6L-7.7 -21.7" stroke="#b4d2b3" strokeWidth="1" />
        </svg>
      </div>

      <ul
        className="relative grid pointer-events-auto"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {items.map((item, i) => {
          const active = i === index
          return (
            <li key={item.href} data-pond="tab" style={{ '--lift': liftAt(centre(i), start).toFixed(3) } as CSSProperties}>
              <Link
                href={item.href}
                aria-current={isNavActive(pathname, item.href) ? 'page' : undefined}
                onPointerDown={() => pond.current?.touch(centre(i))}
                onNavigate={() => setTapped({ from: pathname, href: item.href })}
                className="at-pond-tab"
              >
                <PortalMark name={item.mark} className="at-pond-mark" />
                <span className={`text-[11.5px] leading-none transition-colors duration-300 ${active ? 'text-[#f6d59c] font-semibold' : 'text-white/90 font-medium'}`}>
                  {item.short}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
