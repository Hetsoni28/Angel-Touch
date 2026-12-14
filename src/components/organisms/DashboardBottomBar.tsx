'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PortalMark } from '@/components/atoms/PortalArt'
import { createPond, leafTurn, liftAt, pondPaths, SURFACE_H, SURFACE_Y } from '@/lib/pond'
import { getDashboardNavItems, isNavActive } from './DashboardSidebar'

/**
 * Phone tab bar for the customer portal: the lotus pond from the welcome card, seen at
 * the waterline. A leaf floats under the current tab; tap another and it drifts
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
        <svg viewBox="-40 -24 80 48" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* its shadow in the water, then the sunlit side and the shaded side */}
          <path d="M-31 7.5C-27 -11 -8 -20.5 11 -18.5C22 -17.3 28 -11 38.5 -10C33 2 21 19 -3 19C-17 19 -27 14.5 -31 7.5Z" fill="#143f1e" transform="translate(0 3)" />
          <path d="M-31 7.5C-27 -11 -8 -20.5 11 -18.5C22 -17.3 28 -11 38.5 -10C33 2 21 19 -3 19C-17 19 -27 14.5 -31 7.5Z" fill="#b5dbac" />
          <path d="M-31 7.5C-12 2.5 12 -3.5 38.5 -10C33 2 21 19 -3 19C-17 19 -27 14.5 -31 7.5Z" fill="#8ec288" />
          <path d="M-17 3.8C-16 -3 -13 -8 -8 -12M15 -4.2C18 -8 21 -10.5 25 -12M-19 4.3C-15 9 -11 12 -6 14M15 -4.2C18 -1 20 .5 23 1.5" stroke="#68a568" strokeWidth="1.1" />
          <path d="M-39 10.5C-37 9.5 -34 8.3 -31 7.5C-12 2.5 12 -3.5 38.5 -10" stroke="#5c9a5f" strokeWidth="1.3" />
          <path d="M-31 7.5C-27 -11 -8 -20.5 11 -18.5C22 -17.3 28 -11 38.5 -10C33 2 21 19 -3 19C-17 19 -27 14.5 -31 7.5ZM-39 10.5C-37 9.5 -34 8.3 -31 7.5" stroke="#174f26" strokeWidth="1.6" />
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
