'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { createButterfly, type Butterfly } from '@/lib/butterfly'
import { AuthWindow, Doorway, type Scene } from './AuthWindow'

/*
 * The pond fills the screen, the form stands in front of it in a carved doorway, and the
 * butterfly goes between them. It lives in the layout, so moving between login, register
 * and the password pages keeps the same picture and only changes the time of day.
 */

const START: Record<string, Scene> = {
  '/login': { mood: 'morning', open: 0.3, rise: 1, sun: 0.72, sent: false },
  '/register': { mood: 'day', open: 0, rise: 0.1, sun: 0.95, sent: false },
  '/forgot-password': { mood: 'night', open: 0, rise: 0.82, sun: 0.9, sent: false },
  '/reset-password': { mood: 'dawn', open: 0, rise: 0.82, sun: 0.12, sent: false },
}

type Moves = Partial<Omit<Scene, 'mood'>>
type Stage = { move: (path: string, moves: Moves) => void; startle: () => void; email: string; setEmail: (email: string) => void }
const StageContext = createContext<Stage | null>(null)

/** Lets a form move the picture. `moves` is what the picture should look like now. */
export function useScene(path: string, moves: Moves) {
  const move = useContext(StageContext)?.move
  const { open, rise, sun, sent } = moves
  useEffect(() => move?.(path, { open, rise, sun, sent }), [move, path, open, rise, sun, sent])
}

/** The email is kept here, so it is still filled in when someone changes to another of these pages. */
export function useStage() {
  const stage = useContext(StageContext)
  if (!stage) throw new Error('useStage must be used inside AuthStage')
  return stage
}

function ButterflyDrawing() {
  const wing = (
    <>
      <path d="M-2 -2C-8 -22 -30 -34 -46 -28C-52 -16 -40 -2 -2 1Z" fill="#2a803f" stroke="#1e5f2e" strokeWidth="2" />
      <path d="M-4 -2C-16 -10 -30 -18 -42 -24M-14 -7C-20 -4 -28 -4 -34 -8" fill="none" stroke="#f6e7c8" strokeWidth="1.800" />
      <path d="M-2 2C-14 2 -34 8 -36 22C-34 30 -18 28 -2 6Z" fill="#edc179" stroke="#1e5f2e" strokeWidth="2" />
    </>
  )
  return (
    <svg viewBox="-52 -40 104 80" className="block w-full overflow-visible" strokeLinecap="round" strokeLinejoin="round">
      <g data-wing="left">{wing}</g>
      <g data-wing="right" transform="scale(-1 1)">{wing}</g>
      <path d="M-1 -15C-4 -24 -8 -28 -12 -30M1 -15C4 -24 8 -28 12 -30" fill="none" stroke="#1e5f2e" strokeWidth="2" />
      <ellipse cx="0" cy="3" rx="3" ry="14" fill="#1e5f2e" />
      <circle cx="0" cy="-12.500" r="3.800" fill="#1e5f2e" />
    </svg>
  )
}

export function AuthStage({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [moved, setMoved] = useState<{ path: string; moves: Moves } | null>(null)
  const [email, setEmail] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const fly = useRef<HTMLDivElement>(null)
  const butterfly = useRef<Butterfly | null>(null)

  const start = START[pathname] ?? START['/login']
  const own = moved?.path === pathname ? moved.moves : {}
  const scene: Scene = {
    mood: start.mood,
    open: own.open ?? start.open,
    rise: own.rise ?? start.rise,
    sun: own.sun ?? start.sun,
    sent: own.sent ?? start.sent,
  }

  const move = useCallback((path: string, moves: Moves) => setMoved({ path, moves }), [])
  const startle = useCallback(() => butterfly.current?.startle(), [])
  const stage = useMemo(() => ({ move, startle, email, setEmail }), [move, startle, email])

  // The butterfly follows the box in use
  useEffect(() => {
    const page = root.current
    if (!page || !fly.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const b = (butterfly.current = createButterfly(page, fly.current))
    const follow = (target: EventTarget | null) => b.perch(target instanceof Element ? target.closest('[data-perch="field"]') : null)
    const onIn = (e: FocusEvent) => follow(e.target)
    const onOut = (e: FocusEvent) => { if (!e.relatedTarget) b.perch(null) }
    page.addEventListener('focusin', onIn)
    page.addEventListener('focusout', onOut)
    follow(document.activeElement)
    return () => {
      page.removeEventListener('focusin', onIn)
      page.removeEventListener('focusout', onOut)
      b.stop()
      butterfly.current = null
    }
  }, [])

  // With a mouse, near and far things slide past each other a little
  useEffect(() => {
    const page = root.current
    if (!page || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => page.style.setProperty('--look', (e.clientX / window.innerWidth - 0.5).toFixed(3)))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <StageContext.Provider value={stage}>
      <div ref={root} className="aw-page" data-mood={scene.mood}>
        <AuthWindow scene={scene} />
        <Doorway>{children}</Doorway>
        <div ref={fly} aria-hidden="true" className="aw-butterfly"><div><ButterflyDrawing /></div></div>
      </div>
    </StageContext.Provider>
  )
}
