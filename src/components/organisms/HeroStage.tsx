'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { PourRenderer } from '@/lib/pourRenderer'
import { INTRO_REVEAL_EVENT, INTRO_STYLE_ID } from '@/lib/intro'

export type HeroSlide = {
  slug: string
  name: string
  src: string
  alt: string
  /** Point of the photo the oil lands on, and the crop is kept around (0–1) */
  at: [number, number]
  /** How far right the photo sits, so its subject clears the headline (0–1 of the width) */
  shift: number
}

/** How long a photo stays after the oil has cleared. */
const HOLD_MS = 5200

const CALM = '(prefers-reduced-motion: reduce)'

/** Runs `start` when the welcome intro opens the page, or right away if it isn't playing. */
function whenPageOpens(start: () => void) {
  if (!document.getElementById(INTRO_STYLE_ID)) {
    start()
    return () => {}
  }
  window.addEventListener(INTRO_REVEAL_EVENT, start, { once: true })
  return () => window.removeEventListener(INTRO_REVEAL_EVENT, start)
}

/**
 * The home hero's moving parts: the full-screen photo where oil is poured from one
 * treatment to the next, and the list of treatments that drives it.
 * The text comes in from the server as `headline` and `body`.
 *
 * Without WebGL the photos cross-fade; with "reduce motion" nothing moves on its
 * own and the list simply swaps the photo.
 */
export function HeroStage({ slides, headline, body }: { slides: HeroSlide[]; headline: ReactNode; body: ReactNode }) {
  const [active, setActive] = useState(0)
  /** Has the list moved yet? (the marker drops in once, then slides) */
  const [moved, setMoved] = useState(false)
  const [calm, setCalm] = useState(false)
  /** 'wait' until we know; then the canvas, or plain photos */
  const [view, setView] = useState<'wait' | 'canvas' | 'photos'>('wait')
  /** The other photos load once the first one has been poured */
  const [loadAll, setLoadAll] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const photoCanvas = useRef<HTMLCanvasElement>(null)
  const pourRef = useRef<PourRenderer | null>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const imgs = useRef<(HTMLImageElement | null)[]>([])
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const state = useRef({ active: 0, playing: true, held: false, onScreen: true })

  const addPhoto = useCallback(async (i: number) => {
    const img = imgs.current[i]
    const pour = pourRef.current
    if (!img || !pour || pour.has(i)) return
    try {
      await img.decode()
      if (pourRef.current === pour) pour.addPhoto(i, img, slides[i].at, slides[i].shift)
    } catch { /* a photo that fails to load is skipped */ }
  }, [slides])

  const goTo = useCallback((i: number, quick: boolean) => {
    clearTimeout(timer.current)
    const pour = pourRef.current
    if (pour && !pour.has(i) && !quick) return
    state.current.active = i
    setActive(i)
    setMoved(true)
    pour?.pour(i, quick)
  }, [])

  const queueNext = useCallback(() => {
    clearTimeout(timer.current)
    const s = state.current
    if (!s.playing || s.held || !s.onScreen || document.hidden || slides.length < 2) return
    const tick = () => {
      const next = (s.active + 1) % slides.length
      // Not loaded yet on a slow connection: wait another round
      if (pourRef.current && !pourRef.current.has(next)) timer.current = setTimeout(tick, HOLD_MS)
      else goTo(next, false)
    }
    timer.current = setTimeout(tick, HOLD_MS)
  }, [goTo, slides.length])

  useEffect(() => {
    const canvas = photoCanvas.current
    const panel = panelRef.current
    if (!canvas || !panel) return
    const reduce = matchMedia(CALM).matches
    const pour = reduce ? null : PourRenderer.create(canvas)
    const frame = requestAnimationFrame(() => {
      setCalm(reduce)
      if (!pour) { setView('photos'); setLoadAll(true) }
    })
    if (!pour) {
      if (reduce) state.current.playing = false
      return () => cancelAnimationFrame(frame)
    }
    pourRef.current = pour

    // Very slow start: the photo has already been shown by CSS, so don't hide it again
    const first = imgs.current[0]
    const alreadyShown = !!first && Number(getComputedStyle(first).opacity) > 0.1
    let opened = false
    let ready = false
    const begin = () => {
      if (!opened || !ready) return
      if (alreadyShown) { pour.show(0); setLoadAll(true); queueNext() } else pour.pour(0)
    }
    const stopWaiting = whenPageOpens(() => { opened = true; begin() })
    if (!alreadyShown) requestAnimationFrame(() => setView('canvas'))
    void addPhoto(0).then(() => {
      ready = true
      begin()
      if (alreadyShown) setView('canvas')
    })

    pour.onSettled = () => { setLoadAll(true); queueNext() }

    const onLost = (e: Event) => { e.preventDefault(); pourRef.current = null; setView('photos') }
    canvas.addEventListener('webglcontextlost', onLost)
    const ro = new ResizeObserver(() => pour.resize())
    ro.observe(panel)
    const io = new IntersectionObserver(([e]) => {
      state.current.onScreen = e.isIntersecting
      pour.setVisible(e.isIntersecting)
      if (e.isIntersecting) queueNext()
      else clearTimeout(timer.current)
    })
    io.observe(panel)
    const onTab = () => (document.hidden ? clearTimeout(timer.current) : queueNext())
    document.addEventListener('visibilitychange', onTab)

    return () => {
      cancelAnimationFrame(frame)
      stopWaiting()
      clearTimeout(timer.current)
      clearTimeout(hoverTimer.current)
      canvas.removeEventListener('webglcontextlost', onLost)
      document.removeEventListener('visibilitychange', onTab)
      ro.disconnect()
      io.disconnect()
      pour.destroy()
      pourRef.current = null
    }
  }, [addPhoto, queueNext])

  // Phones: the list is a row that scrolls sideways; keep the current treatment in view
  useEffect(() => {
    const list = listRef.current
    const row = list?.querySelectorAll<HTMLElement>('.at-hero-row')[active]
    if (!moved || !list || !row || list.scrollWidth <= list.clientWidth) return
    // Scrolling under a mouse would slide the next name beneath it and pour that one too
    if (state.current.held) return
    list.scrollTo({ left: row.offsetLeft - 24, behavior: calm ? 'auto' : 'smooth' })
  }, [active, moved, calm])

  // Plain-photo view has no pour to wait for
  useEffect(() => {
    if (view === 'photos') queueNext()
  }, [view, active, queueNext])

  const choose = (i: number) => {
    state.current.held = true
    clearTimeout(timer.current)
    clearTimeout(hoverTimer.current)
    setLoadAll(true)
    // Moving down the list shouldn't pour every treatment on the way
    hoverTimer.current = setTimeout(() => { if (i !== state.current.active) goTo(i, true) }, 110)
  }
  const release = () => {
    clearTimeout(hoverTimer.current)
    state.current.held = false
    queueNext()
  }

  const stir = (e: PointerEvent<HTMLElement>, r: PourRenderer | null, strength: number) => {
    if (!r) return
    const box = e.currentTarget.getBoundingClientRect()
    r.ripple((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height, strength)
  }

  return (
    <div
      className="relative"
      onPointerDown={(e) => stir(e, pourRef.current, 1.1)}
      onPointerMove={(e) => { if (e.pointerType === 'mouse') stir(e, pourRef.current, 0.8) }}
    >
      {/* ── Photo: the whole hero on wide screens; on phones and tablets the upper part, fading into the dark ── */}
      <div ref={panelRef} data-view={view} className="absolute inset-0 overflow-hidden bg-[#17120e]">
        {slides.map((s, i) =>
          i === 0 || loadAll ? (
            <Image
              key={s.slug}
              ref={(el) => { imgs.current[i] = el }}
              src={s.src}
              alt={i === active ? s.alt : ''}
              aria-hidden={i === active ? undefined : true}
              fill
              // Below lg only the middle of these wide photos is visible, so they are drawn wider than the screen
              sizes="(max-width: 639px) 200vw, (max-width: 1023px) 130vw, 100vw"
              quality={90}
              loading="eager"
              fetchPriority={i === 0 ? 'high' : 'low'}
              onLoad={() => { if (i > 0) void addPhoto(i) }}
              className={`at-hero-photo object-cover ${i === 0 ? 'at-hero-first' : ''} ${i === active ? 'is-active' : ''}`}
              style={{ objectPosition: `${s.at[0] * 100}% ${s.at[1] * 100}%`, ['--shift' as string]: `${s.shift * 100}%` }}
            />
          ) : null
        )}
        {/* The same light as the canvas, for browsers that show the plain photos */}
        <div className="at-hero-shade absolute inset-0" aria-hidden="true" />
        <canvas
          ref={photoCanvas}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full ${view === 'canvas' ? '' : 'invisible'}`}
        />
      </div>

      {/* ── Words ── */}
      <div className="relative max-w-7xl w-full mx-auto min-h-[max(34rem,min(calc(100svh-69px),62rem))] md:min-h-[max(34rem,min(calc(100svh-113px),62rem))] flex flex-col justify-end lg:justify-start">
        <div className="px-6 md:px-10 pt-[min(52vw,36svh)] sm:pt-[38svh] lg:pt-6 lg:pb-5 lg:my-auto lg:max-w-[40rem]">
          {headline}
          <div className="mt-5 lg:mt-6">{body}</div>
        </div>

        {slides.length > 1 && (
          <nav
            aria-label="Treatments"
            className="mt-5 pb-5 lg:mt-0 lg:pb-0 lg:px-10"
            onPointerLeave={release}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) release() }}
          >
            <ul
              ref={listRef}
              className="at-hero-list relative flex gap-7 px-6 md:px-10 lg:px-0 overflow-x-auto lg:overflow-visible lg:grid lg:gap-0 lg:border-t lg:border-white/25"
              style={{ ['--at' as string]: active, ['--n' as string]: slides.length }}
            >
              {/* Desktop: the drop hangs from the line and slides to the treatment being shown */}
              <li aria-hidden="true" className="at-hero-marker hidden lg:block">
                <Drop key={moved ? active : 'first'} className={moved ? 'at-hero-drop' : 'at-hero-drop-in'} />
              </li>
              {slides.map((s, i) => (
                <li key={s.slug} style={{ ['--i' as string]: i }} className="at-hero-row shrink-0 lg:shrink">
                  <Link
                    href={`/services/${s.slug}`}
                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') choose(i) }}
                    onFocus={() => choose(i)}
                    className={`flex items-center gap-2.5 h-12 lg:h-[4.5rem] lg:pr-6 text-[1.12rem] leading-tight whitespace-nowrap lg:whitespace-normal transition-colors duration-500 hover:text-white focus-visible:outline-none focus-visible:underline underline-offset-4 decoration-[#edc179] ${
                      i === active ? 'text-white' : 'text-white/65'
                    }`}
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {i === active && <Drop className={`lg:hidden w-[8px] shrink-0 ${moved ? 'at-hero-drop' : 'at-hero-drop-in'}`} />}
                    {s.name}
                  </Link>
                </li>
              ))}
              {/* Room to bring the last name to the left edge, clear of the WhatsApp button */}
              <li aria-hidden="true" className="lg:hidden shrink-0 w-[38vw]" />
            </ul>
          </nav>
        )}
      </div>
    </div>
  )
}

/** A drop of oil: marks the treatment being shown. */
function Drop({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 12 18" className={className} aria-hidden="true">
      <path d="M6 .5C6 .5 1 7.6 1 12a5 5 0 0 0 10 0C11 7.6 6 .5 6 .5Z" fill="#edc179" />
      <path d="M3.6 11.6c0 1.5.8 2.6 2 3" fill="none" stroke="#fff6e2" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}
