'use client'

import Image from 'next/image'
import { useEffect, useRef, type ReactNode } from 'react'
import { revealRef } from '@/lib/reveal'

interface CinematicImageProps {
  src: string
  alt: string
  sizes: string
  /** Classes for the frame (size / aspect ratio / background). */
  className?: string
  /** Classes for the <img> itself (object-position etc.). */
  imageClassName?: string
  priority?: boolean
  /**
   * Parallax travel as a % of the frame height (0 = off). The photo drifts a
   * little slower than the page, which reads as depth rather than movement.
   */
  parallax?: number
  /** Wipe the photo in from the bottom the first time it scrolls into view. */
  reveal?: boolean
  children?: ReactNode
}

/**
 * Photo with optional scroll parallax and a one-time wipe-in.
 * With "reduce motion" the photo simply stays still.
 */
export function CinematicImage({
  src,
  alt,
  sizes,
  className = '',
  imageClassName = 'object-cover',
  priority = false,
  parallax = 6,
  reveal = false,
  children,
}: CinematicImageProps) {
  const frame = useRef<HTMLDivElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  // Scale just enough that the parallax travel never exposes the frame's edge.
  const scale = 1 + (parallax * 2) / 100

  useEffect(() => {
    const box = frame.current, img = photo.current
    if (!box || !img || !parallax || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let waiting = 0
    const move = () => {
      waiting = 0
      const { top, height } = box.getBoundingClientRect()
      // 0 as the frame enters at the bottom of the screen, 1 as it leaves at the top
      const through = Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight + height)))
      img.style.transform = `translateY(${((through * 2 - 1) * parallax).toFixed(2)}%) scale(${scale})`
    }
    const onScroll = () => { waiting ||= requestAnimationFrame(move) }
    // Only photos near the screen do any work
    const near = new IntersectionObserver(([e]) => {
      window.removeEventListener('scroll', onScroll)
      if (!e.isIntersecting) return
      window.addEventListener('scroll', onScroll, { passive: true })
      onScroll()
    }, { rootMargin: '20% 0px' })
    near.observe(box)
    return () => {
      near.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(waiting)
    }
  }, [parallax, scale])

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div ref={reveal ? revealRef : undefined} className={`absolute inset-0 overflow-hidden ${reveal ? 'reveal-wipe' : ''}`}>
        <div ref={photo} className="absolute inset-0" style={parallax ? { transform: `scale(${scale})` } : undefined}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className={imageClassName}
          />
        </div>
      </div>
      {children}
    </div>
  )
}
