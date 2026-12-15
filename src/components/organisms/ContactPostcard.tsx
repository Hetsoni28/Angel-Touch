'use client'

import { useState, type CSSProperties, type FormEvent } from 'react'
import { SITE_INFO } from '@/lib/siteInfo'
import { useStudioNow } from '@/lib/useStudioNow'
import { generateWhatsAppLink } from '@/utils/whatsapp'

/** What is on the button, and how it reads in the message. */
const ABOUT = [
  ['A treatment', 'a treatment'],
  ['An academy course', 'an academy course'],
  ['A class', 'a class'],
  ['Products', 'your products'],
  ['Something else', ''],
] as const

const PIN = '380015'
const TO = ['Angel Touch', 'UGF-6, Policlinic Chamber', 'Opp. Judges Bungalow Road', 'Satellite, Ahmedabad']

const field =
  'block w-full bg-transparent border-b border-[#8fae90] text-[17px] text-[#1e2228] placeholder:text-[#6b6e68] focus:border-[#2e7a3a] focus:shadow-[0_1px_0_#2e7a3a] !outline-none transition-colors'
const label = 'text-[15px] font-semibold text-[#1e2228]'

const PERFORATION = [
  ...Array.from({ length: 9 }, (_, i) => [8 + i * 13, 0]),
  ...Array.from({ length: 9 }, (_, i) => [8 + i * 13, 144]),
  ...Array.from({ length: 11 }, (_, i) => [0, 7 + i * 13]),
  ...Array.from({ length: 11 }, (_, i) => [120, 7 + i * 13]),
]

/** The stamp: the lotus and the Angel Touch butterfly, with a perforated edge. */
function Stamp() {
  return (
    <svg viewBox="-6 -6 132 156" className="w-[104px] sm:w-[124px] drop-shadow-[0_2px_3px_rgb(30_34_40/0.18)]" fill="none" stroke="#fdf6e6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <mask id="stamp-edge">
          <path d="M0 0H120V144H0Z" fill="#fff" />
          {PERFORATION.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.8" fill="#000" stroke="none" />)}
        </mask>
      </defs>
      <path d="M0 0H120V144H0Z" fill="#fff" stroke="none" mask="url(#stamp-edge)" />
      <path d="M10 10H110V134H10Z" fill="#2a803f" stroke="none" />
      <path d="M10 104C30 98 44 108 60 103C78 98 92 107 110 102V134H10Z" fill="#1e5f2e" stroke="none" />
      <path d="M18 112c8 -3 14 3 22 0M78 111c8 -3 14 3 22 0" strokeWidth="1.2" opacity="0.7" />
      <g transform="translate(60 106)">
        {[-70, 70, -46, 46, -22, 22, 0].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 0C-9 -8 -11 -26 0 -40C11 -26 9 -8 0 0Z" fill={a === 0 ? '#edc179' : '#fdf6e6'} stroke="#1e5f2e" strokeWidth="1.3" />
        ))}
      </g>
      <g className="ds-flit">
        <svg x="60" y="18" width="40" height="34" viewBox="0 0 40 34" overflow="visible">
          <g className="at-wing" style={{ '--flap': '0.5s' } as CSSProperties}>
            <path d="M20 17C14 4 4 2 3 9C2 15 11 18 20 17C11 18 7 25 12 28C17 30 19 23 20 17Z" fill="#edc179" stroke="#1e5f2e" strokeWidth="1.2" />
            <path d="M20 17C26 4 36 2 37 9C38 15 29 18 20 17C29 18 33 25 28 28C23 30 21 23 20 17Z" fill="#edc179" stroke="#1e5f2e" strokeWidth="1.2" />
          </g>
          <path d="M20 10V25M20 10C18 6 16 5 14 5M20 10C22 6 24 5 26 5" />
        </svg>
      </g>
      <text x="60" y="127" textAnchor="middle" fill="#fdf6e6" stroke="none" style={{ fontFamily: 'var(--font-heading)', fontSize: 12.5, fontStyle: 'italic' }}>Angel Touch</text>
    </svg>
  )
}

/** Franked with today's date in Ahmedabad; struck again when the card is sent. */
function Postmark({ struck, date }: { struck: number; date: string }) {
  return (
    <svg key={struck} viewBox="0 0 220 110" className="ds-postmark absolute -left-[92px] sm:-left-[118px] top-[40px] w-[168px] sm:w-[210px]" fill="none" stroke="#1e2228" strokeWidth="2" aria-hidden="true">
      <circle cx="55" cy="55" r="51" />
      <circle cx="55" cy="55" r="32" strokeWidth="1.3" />
      <path id="postmark-ring" d="M55 92.5A37.5 37.5 0 1 1 55.1 92.5" stroke="none" />
      <text fill="#1e2228" stroke="none" style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em' }}>
        <textPath href="#postmark-ring" startOffset="50%" textAnchor="middle">SATELLITE · AHMEDABAD</textPath>
      </text>
      <text x="55" y="59" textAnchor="middle" fill="#1e2228" stroke="none" style={{ fontSize: 12.5, fontWeight: 600 }}>{date}</text>
      <path d="M110 24c14 -7 22 7 36 0s22 7 36 0s22 7 36 0M112 42c14 -7 22 7 36 0s22 7 36 0s20 6 34 0M112 60c14 -7 22 7 36 0s22 7 36 0s20 6 34 0M110 78c14 -7 22 7 36 0s22 7 36 0s22 7 36 0" />
    </svg>
  )
}

/** Writes a WhatsApp message as a postcard to the studio. Nothing is stored on the website. */
export function ContactPostcard() {
  const now = useStudioNow()
  const [sent, setSent] = useState(0)
  const [copied, setCopied] = useState(false)

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const said = (k: string) => String(data.get(k) ?? '').trim()
    const lines = [
      `Hello Angel Touch, this is ${said('name')}.`,
      said('about') && `I would like to ask about ${said('about')}.`,
      said('when') && `A good time for me: ${said('when')}.`,
      said('message'),
    ].filter(Boolean)
    const url = new URL(generateWhatsAppLink({ type: 'GENERAL' }))
    url.search = `?text=${encodeURIComponent(lines.join('\n'))}`
    setSent((n) => n + 1)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${SITE_INFO.google.name}, ${SITE_INFO.address}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // No clipboard: the address is on the card to read or select
    }
  }

  return (
    <div className="at-postcard grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
      <form onSubmit={send} className="p-6 sm:p-10 lg:p-12 lg:pr-11">
        <h2 className="text-[1.9rem] md:text-[2.3rem] text-[#1e2228] leading-[1.12]" style={{ letterSpacing: '-0.015em' }}>
          Write to <span className="accent-italic">us</span>
        </h2>
        <div className="mt-7 space-y-7">
          <div>
            <label htmlFor="card-name" className={label}>Your name</label>
            <input id="card-name" name="name" required autoComplete="name" maxLength={60} className={`${field} h-12`} />
          </div>
          <fieldset>
            <legend className={`mb-2.5 ${label}`}>You would like to ask about</legend>
            <div className="flex flex-wrap gap-2">
              {ABOUT.map(([text, value], i) => (
                <label key={text} className="relative cursor-pointer">
                  <input type="radio" name="about" value={value} defaultChecked={i === 0} className="peer sr-only" />
                  <span className="flex items-center min-h-[44px] px-4 text-[15px] text-[#1e2228] border border-[#b9cdb9] hover:border-[#2e7a3a] peer-checked:bg-[#1e5f2e] peer-checked:border-[#1e5f2e] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#2e7a3a] peer-focus-visible:ring-offset-2 transition-colors duration-200">
                    {text}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="card-when" className={label}>
              A day and time that suits you <span className="font-normal text-[#5c5a58]">(optional)</span>
            </label>
            <input id="card-when" name="when" maxLength={80} placeholder="Saturday, after 4" className={`${field} h-12`} />
          </div>
          <div>
            <label htmlFor="card-message" className={label}>
              Your message <span className="font-normal text-[#5c5a58]">(optional)</span>
            </label>
            <textarea id="card-message" name="message" rows={3} maxLength={600} className={`${field} at-writing resize-none`} />
          </div>
        </div>
        <button type="submit" className="at-btn at-hero-book mt-8 w-full sm:w-auto cursor-pointer">Send on WhatsApp</button>
        <p className="mt-3.5 text-[15px] text-[#5c5a58] leading-[1.6]" aria-live="polite">
          {sent > 0 ? 'Your message is ready in WhatsApp. Press send there.' : 'Opens WhatsApp with your message written out. You press send there.'}
        </p>
      </form>

      <div className="relative flex flex-col p-6 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-[#d9d2bd]">
        <div className="relative self-end w-fit">
          <Stamp />
          {now && <Postmark struck={sent} date={now.date} />}
        </div>
        <div className="mt-9 lg:mt-auto">
          <p className="text-[16px] text-[#5c5a58]">To</p>
          <address className="not-italic text-[1.2rem] sm:text-[1.4rem] text-[#1e2228] leading-[1.35]" style={{ fontFamily: 'var(--font-heading)' }}>
            {TO.map((line) => <span key={line} className="block py-2 border-b border-[#b9cdb9]">{line}</span>)}
            <span className="mt-5 flex items-center gap-1.5" style={{ fontFamily: 'var(--font-sans)' }}>
              <span className="mr-2 text-[15px] text-[#5c5a58]">PIN</span>
              <span className="sr-only">{PIN}</span>
              {[...PIN].map((d, i) => (
                <span key={i} aria-hidden="true" className="grid place-items-center w-9 h-10 sm:w-10 sm:h-11 border border-[#c96f3f] text-[19px] tabular bg-white/60">{d}</span>
              ))}
            </span>
          </address>
          <div className="mt-6 flex flex-wrap gap-x-7">
            <a href={SITE_INFO.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="at-contact-link" aria-label="Get directions on Google Maps (opens in a new tab)">
              Get directions
            </a>
            <button type="button" onClick={copy} className="at-contact-link cursor-pointer">
              <span aria-live="polite">{copied ? 'Address copied' : 'Copy the address'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
