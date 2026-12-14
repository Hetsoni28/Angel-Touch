'use client'

import type { ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'

export type ClassTab = 'upcoming' | 'past' | 'explore'

const TABS: { key: ClassTab; label: string }[] = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
  { key: 'explore', label: 'Explore' },
]

/**
 * Upcoming / Past / Explore switch for the Classes screen. All three lists arrive with
 * the page, so switching is instant (no server round trip). The URL is the state, so
 * links such as /customer/classes?tab=explore open straight onto that list.
 */
export function ClassListTabs({ fallback, counts, panels }: {
  /** Shown when the address doesn't name a tab */
  fallback: ClassTab
  counts: Record<ClassTab, number>
  panels: Record<ClassTab, ReactNode>
}) {
  const asked = useSearchParams().get('tab')
  const tab = TABS.find((t) => t.key === asked)?.key ?? fallback

  const select = (next: ClassTab) => {
    if (next === tab) return
    const url = new URL(window.location.href)
    url.searchParams.set('tab', next)
    window.history.replaceState(null, '', url) // Next.js keeps useSearchParams in step with this
  }

  return (
    <>
      <div role="tablist" aria-label="Class list" className="grid grid-cols-3 p-1 mb-5 rounded-full bg-white border border-[#dde7dd] max-w-md">
        {TABS.map((t) => {
          const active = t.key === tab
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={active}
              aria-controls={`panel-${t.key}`}
              onClick={() => select(t.key)}
              className={`relative flex items-center justify-center gap-1.5 h-11 rounded-full text-[13.5px] sm:text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] ${
                active ? 'text-white font-semibold' : 'text-[#4a4846] hover:text-[#1e2228]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="class-tab-pill"
                  className="absolute inset-0 rounded-full bg-[#1e5f2e]"
                  transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative">{t.label}</span>
              {counts[t.key] > 0 && (
                <span className={`relative min-w-[20px] h-5 px-1.5 rounded-full text-[11px] flex items-center justify-center tabular transition-colors ${active ? 'bg-white/20' : 'bg-[#e9f3e9] text-[#1e5f2e]'}`}>
                  {counts[t.key]}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {TABS.map((t) => (
        <div key={t.key} role="tabpanel" id={`panel-${t.key}`} aria-labelledby={`tab-${t.key}`} hidden={t.key !== tab}>{panels[t.key]}</div>
      ))}
    </>
  )
}
