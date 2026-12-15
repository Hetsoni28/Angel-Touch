'use client'

import { useDeferredValue, useId, useMemo, useState, type ReactNode } from 'react'
import { MenuRow } from '@/components/molecules/MenuRow'
import { searchMenu, type MenuEntry } from '@/lib/menuSearch'
import { generateWhatsAppLink } from '@/utils/whatsapp'

/**
 * A heading with a search field beside it. While something is typed, the treatments that
 * match take the place of `children` (the menu or the service pictures).
 */
export function MenuSearch({ entries, heading, children }: { entries: MenuEntry[]; heading: ReactNode; children: ReactNode }) {
  const id = useId()
  const [typed, setTyped] = useState('')
  const asked = useDeferredValue(typed.trim())
  const { found, instead } = useMemo(() => searchMenu(entries, asked), [entries, asked])
  const searching = /[a-z0-9]/i.test(asked)

  return (
    <>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px] lg:items-end gap-x-16 gap-y-7 mb-10 md:mb-16">
        <div>{heading}</div>
        <form role="search" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur() }}>
          <label htmlFor={id} className="block mb-1 text-[15px] font-semibold text-[#1e2228]">Search the menu</label>
          <div className="flex items-center border-b-2 border-[#1e2228] focus-within:border-[#2e7a3a] transition-colors duration-200">
            <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 text-[#1e5f2e]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="8.75" cy="8.75" r="5.75" /><path d="m13 13 4.5 4.5" /></svg>
            <input
              id={id}
              type="search"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setTyped('')}
              placeholder="Facial, waxing, haircut"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="search"
              className="min-w-0 flex-1 h-[52px] px-3 bg-transparent text-[17px] text-[#1e2228] placeholder:text-[#6b6e68] !outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {typed && (
              <button type="button" onClick={() => { setTyped(''); document.getElementById(id)?.focus() }} className="shrink-0 min-h-[44px] pl-3 text-[15px] font-semibold text-[#1e5f2e] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
                Clear
              </button>
            )}
          </div>
        </form>
      </div>

      <p className={searching ? 'mb-4 text-[16px] text-[#4a4846]' : 'sr-only'} aria-live="polite">
        {searching && (found.length > 0 ? `${found.length} ${found.length === 1 ? 'treatment' : 'treatments'} for “${instead ?? asked}”` : `Nothing on the menu for “${asked}”.`)}
      </p>
      {searching && (
        <div className="min-h-[46vh]">
          {found.length > 0 ? (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10" aria-label="Search results">
              {found.map((e) => <li key={e.id}><MenuRow name={e.name} note={e.service} word={e.word} /></li>)}
            </ul>
          ) : (
            <a
              href={generateWhatsAppLink({ type: 'TREATMENT', itemName: asked })}
              target="_blank"
              rel="noopener noreferrer"
              className="at-btn at-hero-book mt-2"
            >
              Ask us on WhatsApp
            </a>
          )}
        </div>
      )}
      <div hidden={searching}>{children}</div>
    </>
  )
}
