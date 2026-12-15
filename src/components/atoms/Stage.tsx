'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/** A section with a moving drawing in it. The drawing stands still while it is off screen. */
export function Stage({ className, children }: { className: string; children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = section.current
    if (!el) return
    const seen = new IntersectionObserver(([e]) => {
      el.dataset.away = String(!e.isIntersecting)
    })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])
  return <section ref={section} className={className}>{children}</section>
}
