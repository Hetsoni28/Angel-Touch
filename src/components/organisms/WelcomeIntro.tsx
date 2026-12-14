'use client'

import { useEffect, useState, type ComponentType } from 'react'
import { INTRO_REVEAL_EVENT, INTRO_STYLE_ID } from '@/lib/intro'

/**
 * Loads the welcome intro only when it is going to play: the gate script (lib/intro.ts)
 * has already decided that, and shows this plain cover until the scene is ready.
 */
export function WelcomeIntro() {
  const [Scene, setScene] = useState<ComponentType | null>(null)

  useEffect(() => {
    if (!document.getElementById(INTRO_STYLE_ID)) return
    let here = true
    import('./WelcomeAnimation')
      .then((m) => { if (here) setScene(() => m.WelcomeAnimation) })
      .catch(() => {
        // Connection dropped: open the page without the intro
        document.getElementById(INTRO_STYLE_ID)?.remove()
        window.dispatchEvent(new Event(INTRO_REVEAL_EVENT))
      })
    return () => { here = false }
  }, [])

  if (Scene) return <Scene />
  return <div aria-hidden="true" className="at-intro fixed inset-0 z-[100] bg-[#faf8f2]" style={{ display: 'none' }} />
}
