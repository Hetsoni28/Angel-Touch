'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * The services down the side of the menu (a strip under the header on phones and tablets).
 * Marks the one being read. Links like /treatments?category=facial go to that part.
 */
export function MenuIndex({ items }: { items: { id: string; name: string }[] }) {
  const [at, setAt] = useState(items[0]?.id)
  const strip = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category')
    if (!wanted) return
    const frame = requestAnimationFrame(() => document.getElementById(`menu-${wanted}`)?.scrollIntoView({ block: 'start', behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  // The last service that has passed a line a third down the screen is the one being read
  useEffect(() => {
    const parts = items.map(({ id }) => document.getElementById(id)).filter((p): p is HTMLElement => p !== null)
    if (parts.length === 0) return
    const seen = new IntersectionObserver(
      () => setAt((parts.findLast((p) => p.getBoundingClientRect().top <= window.innerHeight * 0.31) ?? parts[0]).id),
      { rootMargin: '-30% 0px -69% 0px' },
    )
    parts.forEach((p) => seen.observe(p))
    return () => seen.disconnect()
  }, [items])

  // On phones, keep the marked name in view. Only the strip moves, never the page.
  useEffect(() => {
    const ul = strip.current
    const link = ul?.querySelector<HTMLElement>('[aria-current]')
    if (ul && link && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' })
  }, [at])

  return (
    <nav aria-label="Services on the menu" className="sticky z-30 top-[68px] sm:top-[76px] -mx-6 md:-mx-10 lg:mx-0 lg:top-[116px] lg:self-start bg-[#faf8f2] border-b border-[#dde7dd] lg:border-0">
      <ul ref={strip} className="relative flex lg:block overflow-x-auto [scrollbar-width:none] px-3 md:px-7 lg:px-0">
        {items.map(({ id, name }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={at === id ? 'true' : undefined}
              className="relative flex items-center min-h-[52px] lg:min-h-[44px] px-3 lg:px-0 lg:pl-5 text-[15px] lg:text-[16px] whitespace-nowrap text-[#5c5a58] hover:text-[#1e5f2e] aria-[current]:text-[#1e5f2e] aria-[current]:font-semibold transition-colors duration-200 before:absolute before:bg-[#2e7a3a] before:opacity-0 aria-[current]:before:opacity-100 before:transition-opacity max-lg:before:inset-x-3 max-lg:before:bottom-0 max-lg:before:h-[2px] lg:before:left-0 lg:before:inset-y-2 lg:before:w-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2e7a3a]"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
