import Link from 'next/link'
import type { Art } from '@/components/atoms/SalonArt'
import { CountUp } from '@/components/atoms/CountUp'

/* Admin panel building blocks: the welcome bar, the counts, the page heading and
   the empty table row. Drawings are decorative, the words carry the meaning. */

const heading = { fontFamily: 'var(--font-heading)' }

export type AdminTask = {
  /** What it is about, e.g. the class name */
  text: string
  /** The detail under it */
  note: string
  href: string
  /** Done needs nothing from you; it is shown quietly */
  done?: boolean
}

/**
 * The top of the dashboard: who is signed in, what day it is at the studio, and the few
 * things that want attention today, each a link to where it is dealt with.
 */
export function AdminToday({ greet, day, studio, tasks }: { greet: string; day: string; studio: string; tasks: AdminTask[] }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#2a803f] px-4 py-5 sm:px-8 sm:py-10 mb-6 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-repeat-x bg-bottom bg-[length:auto_150px] sm:bg-[length:auto_220px] md:bg-no-repeat md:bg-cover md:bg-center"
        style={{ backgroundImage: 'url(/images/lotus-strip.svg)' }}
      />
      <div
        aria-hidden="true"
        className="hidden xl:block absolute right-8 top-0 bottom-0 w-[200px] pointer-events-none bg-no-repeat bg-bottom bg-contain"
        style={{ backgroundImage: 'url(/images/lotus-cluster.svg)' }}
      />
      {/* Phones and tablets: a small lotus beside the greeting */}
      <div
        aria-hidden="true"
        className="xl:hidden absolute right-2 top-3 w-[92px] h-[74px] sm:right-6 sm:top-5 sm:w-[136px] sm:h-[110px] pointer-events-none bg-no-repeat bg-right-top bg-contain"
        style={{ backgroundImage: 'url(/images/lotus-cluster.svg)' }}
      />
      {/* Clear of the lotus on the right */}
      <div className="relative xl:pr-[232px]">
        <div className="pr-[88px] sm:pr-[150px] xl:pr-0">
        <p className="text-[15px] text-white [text-shadow:0_1px_8px_rgb(23_77_38/0.8)]">{day}</p>
        <h1 className="mt-1 sm:mt-1.5 text-[1.6rem] sm:text-[2.4rem] leading-[1.1] [text-shadow:0_1px_10px_rgb(23_77_38/0.8)]" style={heading}>
          {greet}
        </h1>
        <p className="mt-1.5 sm:mt-2 text-[15px] sm:text-[16px] text-[#fbe3a8] [text-shadow:0_1px_8px_rgb(23_77_38/0.9)]">{studio}</p>
        </div>

        <h2 className="sr-only">Today</h2>
        <ul className="at-admin-stagger mt-4 sm:mt-7 grid md:grid-cols-3 md:gap-3 overflow-hidden md:overflow-visible rounded-xl md:rounded-none bg-[#174d26]/85 md:bg-transparent border border-white/15 md:border-0 divide-y divide-white/10 md:divide-y-0">
          {tasks.map((t) => (
            <li key={t.href + t.text}>
              <Link
                href={t.href}
                className="group flex h-full items-start gap-3 md:rounded-xl md:bg-[#174d26]/85 md:border md:border-white/15 px-4 py-3 md:py-3.5 hover:bg-[#174d26] md:hover:border-white/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbe3a8]"
              >
                <span className="min-w-0 flex-1">
                  <span className={`block text-[15px] leading-snug ${t.done ? 'text-white/85' : 'text-white font-semibold'}`}>{t.text}</span>
                  <span className="block mt-1 text-[14px] text-white/80 leading-snug">{t.note}</span>
                </span>
                <svg viewBox="0 0 20 20" className="w-4 h-4 mt-0.5 shrink-0 text-white/70 group-hover:text-white group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7.5 4l6 6-6 6" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* the pond shows below the list */}
      <div aria-hidden="true" className="xl:hidden h-12 sm:h-16" />
    </section>
  )
}

export function AdminStats({ stats }: { stats: { label: string; value: number; href: string; art: Art }[] }) {
  return (
    <ul className="at-admin-stagger grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-12">
      {stats.map(({ label, value, href, art: Picture }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex flex-col h-full rounded-2xl bg-white border border-[#dde7dd] p-4 sm:p-6 hover:border-[#2e7a3a]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
          >
            <Picture className="w-[84px] sm:w-[104px] mb-4" />
            <span className="text-[2rem] sm:text-[2.3rem] leading-none text-[#1e2228] tabular" style={heading}><CountUp value={value} /></span>
            <span className="text-[13px] sm:text-[14px] text-[#5c5a58] leading-snug mt-2">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Leave `art` out when the table is empty: the empty row shows the drawing instead. */
export function AdminHeader({ title, description, art: Picture }: { title: string; description: string; art?: Art }) {
  return (
    <div className="flex items-center gap-4 sm:gap-5 mb-6 sm:mb-8">
      {Picture && <Picture className="w-[72px] sm:w-[92px] shrink-0" />}
      <div className="min-w-0">
        <h1 className="text-[1.7rem] sm:text-[2rem] leading-tight text-[#1e2228] mb-1" style={heading}>{title}</h1>
        <p className="text-[#5c5a58] text-[15px] leading-snug">{description}</p>
      </div>
    </div>
  )
}

/** The only row of an empty table. Tables scroll sideways on phones; this stays centred on
    screen, so the table's scroll box must be a `@container`. */
export function AdminEmptyRow({ colSpan, text, art: Picture }: { colSpan: number; text: string; art: Art }) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-0">
        <div className="sticky left-0 w-[100cqw] max-w-full flex flex-col items-center px-6 py-12 text-center">
          <Picture className="w-[112px] mb-4" />
          <p className="text-[15px] text-[#1e2228] font-medium">{text}</p>
        </div>
      </td>
    </tr>
  )
}
