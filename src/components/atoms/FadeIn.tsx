'use client'

import type { CSSProperties, ReactNode } from 'react'
import { revealRef } from '@/lib/reveal'

interface FadeInProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  fullWidth?: boolean
  className?: string
}

// A short travel distance and a long, soft ease read as calm rather than "animated".
const DISTANCE = '14px'
const offsets: Record<string, Record<string, string>> = {
  up: { '--y': DISTANCE },
  down: { '--y': `-${DISTANCE}` },
  left: { '--x': DISTANCE },
  right: { '--x': `-${DISTANCE}` },
  none: {},
}

/**
 * Fades content in: on the first screen as the page opens, further down as it scrolls
 * into view. See lib/reveal.ts and .reveal in globals.css.
 */
export function FadeIn({ children, delay = 0, direction = 'up', fullWidth = false, className = '' }: FadeInProps) {
  return (
    <div ref={revealRef} className={`reveal ${fullWidth ? 'w-full' : ''} ${className}`} style={{ ...offsets[direction], ...(delay ? { '--d': `${delay}s` } : {}) } as CSSProperties}>
      {children}
    </div>
  )
}
