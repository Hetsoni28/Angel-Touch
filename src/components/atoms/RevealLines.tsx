'use client'

import type { CSSProperties, ReactNode } from 'react'
import { revealRef } from '@/lib/reveal'

interface RevealLinesProps {
  /** One entry per visual line — each slides up from behind its own mask. */
  lines: ReactNode[]
  as?: 'p' | 'h1' | 'h2' | 'span'
  className?: string
  style?: CSSProperties
  delay?: number
  /** 'load' for above-the-fold text, 'view' to start when scrolled into view. */
  trigger?: 'load' | 'view'
}

/**
 * Editorial headline reveal: each line rises out of a clipped mask, slightly
 * staggered. The text is real text in the HTML (good for SEO and screen readers);
 * only its position animates, in CSS (.reveal-lines in globals.css).
 */
export function RevealLines({ lines, as = 'p', className = '', style, delay = 0, trigger = 'view' }: RevealLinesProps) {
  const Tag = as
  return (
    <Tag ref={trigger === 'view' ? revealRef : undefined} className={`reveal-lines ${trigger === 'load' ? 'is-load' : ''} ${className}`} style={style}>
      {lines.map((line, i) => (
        // pb/-mb give descenders (g, y, p) room inside the mask without changing line spacing
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <span className="block" style={{ '--d': `${(delay + i * 0.11).toFixed(2)}s` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}
