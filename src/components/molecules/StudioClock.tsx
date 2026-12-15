'use client'

import { SITE_INFO } from '@/lib/siteInfo'
import { hoursOn } from '@/lib/studioHours'
import { useStudioNow } from '@/lib/useStudioNow'

const R = 92
/** A point on the dial at this minute of the day. */
const on = (minute: number, radius: number) => {
  const a = ((minute % 720) / 720) * 2 * Math.PI
  return `${(120 + radius * Math.sin(a)).toFixed(2)} ${(120 - radius * Math.cos(a)).toFixed(2)}`
}

/** The studio's wall clock: the time in Ahmedabad, with today's open hours in gold round the rim. */
export function StudioClock() {
  const now = useStudioNow()
  const today = hoursOn(now?.day ?? 1)
  const hands = now?.minute ?? 610

  return (
    <div className="grid sm:grid-cols-[auto_minmax(0,1fr)] items-center gap-8 sm:gap-10">
      <svg viewBox="0 0 240 240" className="w-[210px] sm:w-[230px]" fill="none" stroke="#1e5f2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="124" cy="124" r="108" fill="#cfe2cd" stroke="none" />
        <circle cx="120" cy="120" r="108" fill="#fff" />
        <path
          key={today.close}
          className="ds-draw"
          pathLength={1}
          d={`M${on(today.open, R)}A${R} ${R} 0 ${today.close - today.open > 360 ? 1 : 0} 1 ${on(today.close, R)}`}
          stroke="#edc179"
          strokeWidth="13"
          strokeLinecap="butt"
        />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${on(i * 60, i % 3 ? 78 : 74)}L${on(i * 60, 82)}`} strokeWidth={i % 3 ? 1.4 : 2.4} />
        ))}
        {/* a lotus where the maker's name would be */}
        <path d="M120 84C114 78 114 69 120 62C126 69 126 78 120 84ZM120 84C112 84 106 78 105 70C112 71 118 76 120 84ZM120 84C128 84 134 78 135 70C128 71 122 76 120 84Z" strokeWidth="1.4" fill="#e9f3e9" />
        <g className="ds-hand" style={{ transform: `rotate(${(hands / 720) * 360}deg)` }}>
          <path d="M120 128V72" strokeWidth="5" />
        </g>
        <g className="ds-hand" style={{ transform: `rotate(${(hands % 60) * 6}deg)` }}>
          <path d="M120 132V50" strokeWidth="3" />
        </g>
        <circle cx="120" cy="120" r="5" fill="#edc179" />
      </svg>
      <div>
        <h2 className="text-[1.9rem] md:text-[2.3rem] text-[#1e2228] leading-[1.12]" style={{ letterSpacing: '-0.015em' }}>
          Opening <span className="accent-italic">hours</span>
        </h2>
        <p className="mt-2 min-h-[26px] text-[16px] text-[#1e5f2e] font-semibold">{now?.says}</p>
        <dl className="mt-4 max-w-[360px] text-[16px] text-[#1e2228] tabular">
          {SITE_INFO.hours.map((h) => (
            <div key={h.days} className="flex flex-wrap justify-between gap-x-6 py-3 border-t border-[#c9dcc9]">
              <dt>{h.days}</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
