'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import { SITE_INFO } from '@/lib/siteInfo'
import { useStudioNow } from '@/lib/useStudioNow'
import { generateWhatsAppLink } from '@/utils/whatsapp'

/**
 * The studio's doorstep with the words in its sky. The sky is the one over Ahmedabad
 * right now, and the door is open when the studio is.
 */
export function ContactHero({ scene }: { scene: ReactNode }) {
  const now = useStudioNow()
  const section = useRef<HTMLElement>(null)

  // The street stands still while it is off screen
  useEffect(() => {
    const el = section.current
    if (!el) return
    const seen = new IntersectionObserver(([e]) => {
      el.dataset.away = String(!e.isIntersecting)
    })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  return (
    <section ref={section} className="at-doorstep" data-sky={now?.sky ?? 'day'} data-open={now ? now.open : true}>
      {scene}
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-8 sm:pt-10 lg:pt-12">
        <div className="ds-crumbs -mb-3 sm:-mb-5">
          <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
        </div>
        <div className="max-w-[35rem]">
          <p
            className="text-[2.7rem] sm:text-[3.8rem] xl:text-[4.6rem] font-medium leading-[1.02]"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.025em' }}
          >
            Come by, call or <em className="ds-accent font-normal">write</em>.
          </p>
          <h1 className="mt-5 text-[16px] md:text-[17px] font-semibold leading-[1.5]" style={{ fontFamily: 'var(--font-sans)', color: 'inherit' }}>
            Contact Angel Touch in Satellite, Ahmedabad
          </h1>
          <p className="mt-2 min-h-[26px] text-[16px]" aria-live="polite">{now?.says}</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={generateWhatsAppLink({ type: 'GENERAL' })}
              target="_blank"
              rel="noopener noreferrer"
              className="at-btn at-hero-book"
              aria-label="Message Angel Touch on WhatsApp (opens in a new tab)"
            >
              Message on WhatsApp
            </a>
            <a href={SITE_INFO.phoneHref} className="at-btn-ghost !bg-white !border-white tabular">Call {SITE_INFO.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
