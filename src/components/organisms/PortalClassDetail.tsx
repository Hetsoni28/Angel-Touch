import Image from 'next/image'
import Link from 'next/link'
import { Check, CheckCircle2, MessageCircle, PlayCircle } from 'lucide-react'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { PAYMENTS_ENABLED } from '@/lib/features'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { dayParts, fmtDate, fmtTime, fmtWeekday, inr, relativeDay } from '@/lib/portalFormat'
import { PortalMark } from '@/components/atoms/PortalArt'
import { PortalBack, portalButton } from './PortalNotice'

export interface PortalClassDoc {
  _id: string
  title: string
  slug: string
  imageUrl?: string | null
  imageAlt?: string | null
  shortDescription?: string
  description?: Parameters<typeof PortableText>[0]['value']
  whatYouWillLearn?: string[]
  whatIsIncluded?: string[]
  date: string
  time?: string
  duration?: string
  price?: number
  isCancelled?: boolean
}

const text: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
    h3: ({ children }) => <h3 className="text-[1.1rem] text-[#1e2228] mt-5 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{children}</h3>,
  },
  list: { bullet: ({ children }) => <ul className="list-disc pl-5 mb-3 space-y-1.5">{children}</ul> },
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white border border-[#dde7dd] p-5 sm:p-6">
      <h2 className="text-[1.2rem] text-[#1e2228] leading-tight mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h2>
      {children}
    </section>
  )
}

/** One live class inside the customer portal. The public page at /classes/[slug] tells the same story for visitors. */
export function PortalClassDetail({ cls, joined, isMember, now }: {
  cls: PortalClassDoc
  joined: boolean
  isMember: boolean
  now: Date
}) {
  const isPast = new Date(cls.date) < now
  const { day, month } = dayParts(cls.date)
  const learn = cls.whatYouWillLearn ?? []
  const included = cls.whatIsIncluded ?? []

  const whatsapp = (label: string, type: 'CLASS' | 'RECORDING') => (
    <a
      href={generateWhatsAppLink({ type, itemName: cls.title })}
      target="_blank"
      rel="noopener noreferrer"
      className={`${portalButton.solid} w-full`}
      aria-label={`${label} for ${cls.title} (opens in a new tab)`}
    >
      <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" /> {label}
    </a>
  )

  let action
  if (cls.isCancelled) {
    action = <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-[14px] text-red-800">This class has been cancelled.</p>
  } else if (isPast && (joined || isMember)) {
    action = (
      <Link href={`/customer/library/${cls.slug}`} className={`${portalButton.solid} w-full`}>
        <PlayCircle className="w-[18px] h-[18px]" aria-hidden="true" /> Open the recording
      </Link>
    )
  } else if (isPast) {
    action = (
      <>
        <p className="text-[14px] text-[#5c5a58] leading-relaxed mb-3">This class has taken place.</p>
        {whatsapp('Ask about the recording', 'RECORDING')}
      </>
    )
  } else if (joined) {
    action = (
      <p className="flex items-center gap-2.5 rounded-xl bg-[#e9f3e9] px-4 py-3.5 text-[14px] text-[#1e5f2e] font-medium">
        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" /> Your seat is confirmed.
      </p>
    )
  } else if (PAYMENTS_ENABLED && cls.price) {
    action = <Link href={`/classes/${cls.slug}/checkout`} className={`${portalButton.solid} w-full`}>Join this class</Link>
  } else {
    action = whatsapp('Register on WhatsApp', 'CLASS')
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <PortalBack href="/customer/classes" label="Classes" />

      <div className="mt-2 space-y-4">
        <div className="rounded-2xl bg-white border border-[#dde7dd] overflow-hidden">
          <div className="relative aspect-[16/10] sm:aspect-[2/1] bg-[#e9f3e9]">
            <Image
              src={cls.imageUrl || '/images/learning_hero.jpg'}
              alt={cls.imageAlt || cls.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              loading="eager"
              fetchPriority="high"
            />
            {!cls.isCancelled && (
              <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#1e5f2e]">
                {isPast ? `Took place ${fmtDate(cls.date)}` : relativeDay(cls.date, now)}
              </span>
            )}
          </div>

          <div className="p-5 sm:p-6">
            <h1 className="text-[1.55rem] sm:text-[2rem] leading-tight text-[#1e2228]" style={{ fontFamily: 'var(--font-heading)' }}>{cls.title}</h1>

            <div className="flex items-center gap-4 mt-4">
              <div className="shrink-0 w-[64px] rounded-xl bg-[#faf8f2] border border-[#dde7dd] text-center overflow-hidden" aria-hidden="true">
                <p className="bg-[#1e5f2e] text-white text-[11px] font-semibold tracking-widest uppercase py-1">{month}</p>
                <p className="text-[1.75rem] leading-none text-[#1e2228] py-2.5 tabular" style={{ fontFamily: 'var(--font-heading)' }}>{day}</p>
              </div>
              <div className="min-w-0 text-[14px] text-[#5c5a58] leading-relaxed">
                <p className="text-[15px] text-[#1e2228] font-semibold">{fmtWeekday(cls.date)}, {fmtDate(cls.date)}</p>
                <p>{cls.time || fmtTime(cls.date)} IST{cls.duration ? ` · ${cls.duration}` : ''}</p>
                <p>Online (Zoom)</p>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-[#dde7dd]">
              {!!cls.price && !joined && !isPast && !cls.isCancelled && (
                <p className="text-[1.6rem] leading-none text-[#1e5f2e] tabular mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{inr(cls.price)}</p>
              )}
              {action}
            </div>
          </div>
        </div>

        {(cls.description || cls.shortDescription) && (
          <Box title="About this class">
            <div className="text-[14.5px] text-[#5c5a58] leading-relaxed">
              {cls.description ? <PortableText value={cls.description} components={text} /> : <p>{cls.shortDescription}</p>}
            </div>
          </Box>
        )}

        {learn.length > 0 && (
          <Box title="What you'll learn">
            <ul className="space-y-2.5">
              {learn.map((item) => (
                <li key={item} className="flex gap-3 text-[14.5px] text-[#5c5a58] leading-snug">
                  <Check className="w-[18px] h-[18px] shrink-0 text-[#2e7a3a]" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </Box>
        )}

        {included.length > 0 && (
          <Box title="What's included">
            <ul className="space-y-2.5">
              {[...included, 'The class recording, in your library afterwards'].map((item) => (
                <li key={item} className="flex gap-3 text-[14.5px] text-[#5c5a58] leading-snug">
                  <PortalMark name="lotus" className="w-[19px] h-[19px] shrink-0 text-[#b38538]" /> {item}
                </li>
              ))}
            </ul>
          </Box>
        )}
      </div>
    </div>
  )
}
