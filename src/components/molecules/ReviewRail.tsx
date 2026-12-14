'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const SPEED = 34 // pixels a second: slow enough to read while it moves
const REST = 2200 // wait this long after a swipe or an arrow before moving on

/**
 * A row of cards that keeps moving on its own and starts again without a jump.
 * It waits while someone is reading (mouse or keyboard on it) or swiping, has a pause
 * button, and stays still for people who ask their device for less motion.
 */
export function ReviewRail({ children, label }: { children: ReactNode; label: string }) {
  const rail = useRef<HTMLDivElement>(null)
  const restUntil = useRef(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = rail.current
    if (!el || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, last = 0, at = el.scrollLeft, over = false, held = false, focused = false
    const lists = el.children as HTMLCollectionOf<HTMLElement>

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const passed = Math.min(now - last, 60)
      last = now
      const lap = lists[1].offsetLeft - lists[0].offsetLeft
      if (over || held || focused || now < restUntil.current || lap <= 0) { at = el.scrollLeft; return }
      // Browsers round scrollLeft, so the exact place is kept here
      if (Math.abs(el.scrollLeft - at) > 2) at = el.scrollLeft
      at = (at + (SPEED * passed) / 1000) % lap
      el.scrollLeft = at
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) frame = requestAnimationFrame((now) => { last = now; tick(now) })
    })
    seen.observe(el)

    const rest = () => { restUntil.current = performance.now() + REST }
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') over = true }
    const leave = () => { over = false }
    const down = () => { held = true }
    const up = () => { held = false; rest() }
    const onFocus = () => { focused = el.matches(':focus-visible') }
    const onBlur = () => { focused = false }
    const on: [string, EventListener][] = [
      ['pointerenter', enter as EventListener], ['pointerleave', leave], ['touchstart', down], ['touchend', up], ['touchcancel', up],
      ['wheel', rest], ['focus', onFocus], ['blur', onBlur],
    ]
    on.forEach(([name, fn]) => el.addEventListener(name, fn, { passive: true }))
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      on.forEach(([name, fn]) => el.removeEventListener(name, fn))
    }
  }, [paused])

  const step = (way: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const [one, two] = Array.from(el.children[0].children) as HTMLElement[]
    const card = two.offsetLeft - one.offsetLeft
    const lap = (el.children[1] as HTMLElement).offsetLeft
    restUntil.current = performance.now() + REST * 2
    // Every lap looks the same, so a quiet jump by one makes room to go back
    if (way < 0 && lap > 0 && el.scrollLeft < card) el.scrollLeft += lap
    el.scrollBy({ left: way * card, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const button = 'w-11 h-11 flex items-center justify-center rounded-full border border-[#1e5f2e]/30 text-[#1e5f2e] hover:bg-[#1e5f2e] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2 transition-colors'

  return (
    <>
      <div ref={rail} role="region" aria-label={label} tabIndex={0} className="review-rail focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2e7a3a]">
        <ul>{children}</ul>
        {/* Two more laps, so even a very wide screen never runs out of cards */}
        <ul aria-hidden="true">{children}</ul>
        <ul aria-hidden="true">{children}</ul>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-6 flex items-center gap-2.5">
        <button type="button" onClick={() => step(-1)} aria-label="Previous review" className={button}><ChevronLeft className="w-5 h-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play reviews' : 'Pause reviews'} className={`${button} motion-reduce:hidden`}>
          {paused ? <Play className="w-[18px] h-[18px]" aria-hidden="true" /> : <Pause className="w-[18px] h-[18px]" aria-hidden="true" />}
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next review" className={button}><ChevronRight className="w-5 h-5" aria-hidden="true" /></button>
      </div>
    </>
  )
}
