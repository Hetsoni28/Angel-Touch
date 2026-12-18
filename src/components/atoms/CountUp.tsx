'use client'

import { useEffect, useRef } from 'react'

/**
 * A number that counts up from 0 when it first shows. The real number is in the
 * HTML from the start; people who ask for less motion just see it.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const text = ref.current?.firstChild
    if (!text || value <= 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now() + 250
    const length = Math.min(1400, 600 + value * 6)
    let frame = 0
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / length))
      text.nodeValue = String(Math.round(value * (1 - (1 - p) ** 3)))
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frame)
      text.nodeValue = String(value)
    }
  }, [value])

  return <span ref={ref}>{value}</span>
}
