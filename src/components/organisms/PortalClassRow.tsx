import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { dayParts, fmtTime, fmtWeekday, inr, relativeDay } from '@/lib/portalFormat'

/** One live class in a list: the day, how soon, and whether it is already theirs. */
export function PortalClassRow({ slug, title, date, time, duration, price, joined, now }: {
  slug: string
  title: string
  date: string
  time?: string
  duration?: string
  /** Shown only for classes they haven't joined */
  price?: number
  joined: boolean
  now: Date
}) {
  const { day, month } = dayParts(date)
  const when = relativeDay(date, now)
  return (
    <Link
      href={`/customer/classes/${slug}`}
      className="group flex gap-4 rounded-2xl bg-white border border-[#dde7dd] p-4 hover:border-[#2e7a3a]/40 active:scale-[0.99] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
    >
      <div className="shrink-0 w-[64px] self-start rounded-xl bg-[#faf8f2] border border-[#dde7dd] text-center overflow-hidden" aria-hidden="true">
        <p className="bg-[#1e5f2e] text-white text-[11px] font-semibold tracking-widest uppercase py-1">{month}</p>
        <p className="text-[1.75rem] leading-none text-[#1e2228] py-2.5 tabular" style={{ fontFamily: 'var(--font-heading)' }}>{day}</p>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${when === 'Today' || when === 'Tomorrow' ? 'bg-[#edc179] text-[#1e2228]' : 'bg-[#e9f3e9] text-[#1e5f2e]'}`}>{when}</span>
          {joined && (
            <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#faf8f2] border border-[#dde7dd] text-[#1e5f2e]">
              <CheckCircle2 className="w-3 h-3" aria-hidden="true" /> Confirmed
            </span>
          )}
        </div>
        <h2 className="text-[16px] text-[#1e2228] font-semibold leading-snug">{title}</h2>
        <p className="text-[13px] text-[#6b6e68] mt-1 flex items-start gap-1.5">
          <Clock className="w-3.5 h-3.5 shrink-0 mt-[3px]" aria-hidden="true" />
          <span>{fmtWeekday(date)} · {time || fmtTime(date)} IST{duration ? ` · ${duration}` : ''}</span>
        </p>
        {!joined && !!price && <p className="text-[15px] text-[#1e5f2e] font-semibold tabular mt-1.5">{inr(price)}</p>}
      </div>
      <ArrowRight className="self-center w-5 h-5 text-[#b9c4b6] group-hover:text-[#2e7a3a] transition-colors shrink-0" aria-hidden="true" />
    </Link>
  )
}
