import Link from 'next/link'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { PlayCircle, Hourglass } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { getPortalData, fmtDate } from '@/lib/portal'
import { client } from '@/sanity/lib/client'
import { ALL_MASTERCLASSES_QUERY } from '@/sanity/lib/queries'
import { slugOf } from '@/sanity/lib/types'
import { CalendarArt } from '@/components/atoms/PortalArt'
import { ClassListTabs } from '@/components/organisms/ClassListTabs'
import { PortalClassRow } from '@/components/organisms/PortalClassRow'
import { portalButton } from '@/components/organisms/PortalNotice'
import { generateWhatsAppLink } from '@/utils/whatsapp'

export const instant = false

/** The public list of classes: slug is already plain text here */
type OpenClass = { _id: string; title: string; slug: string; date: string; time?: string; duration?: string; price?: number; isCancelled?: boolean }

/**
 * Customer portal — Classes: the ones they've joined (Upcoming / Past) and every live
 * class still to come (Explore). Switching is instant; ?tab= opens a given list.
 */
export default async function MyClassesPage() {
  await connection()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirect=/customer/classes')

  const [{ now, upcoming, past, joined }, all] = await Promise.all([
    getPortalData(user.id),
    client.fetch<OpenClass[]>(ALL_MASTERCLASSES_QUERY).catch(() => [] as OpenClass[]),
  ])
  const open = (all ?? []).filter((c) => new Date(c.date) >= now && !c.isCancelled)
  const mine = new Set(joined.map((c) => c._id))

  const empty = (isPast: boolean) => (
    <div className="rounded-2xl border border-dashed border-[#c9d6c9] bg-white/60 px-5 py-10 text-center">
      <CalendarArt className="mx-auto mb-4 w-[100px]" />
      <p className="text-[16px] text-[#1e2228] font-medium">{isPast ? 'No past classes yet' : 'No upcoming classes'}</p>
      <p className="text-[13.5px] text-[#6b6e68] mt-1 mb-5 max-w-xs mx-auto">
        {isPast ? 'Classes you join will appear here after they take place.' : 'Join a live class and it will appear here with its date and time.'}
      </p>
      <Link href="/customer/classes?tab=explore" scroll={false} className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#1e2228] text-white text-[14px] font-medium active:bg-[#2e7a3a]">
        See live classes
      </Link>
    </div>
  )

  return (
    <div className="w-full">
      <div className="mb-5 md:mb-8">
        <h1 className="font-playfair text-[1.65rem] leading-tight md:text-4xl text-[#1e2228] mb-1.5">My <span className="accent-italic">classes</span></h1>
        <p className="text-[#5c5a58] text-[14px] md:text-[15px]">Classes you&apos;ve joined, and new ones to join.</p>
      </div>

      <ClassListTabs
        fallback={upcoming.length > 0 ? 'upcoming' : 'explore'}
        counts={{ upcoming: upcoming.length, past: past.length, explore: open.length }}
        panels={{
        past: past.length === 0 ? empty(true) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
          {past.map((c) => (
            <li key={c._id} className="rounded-2xl bg-white border border-[#dde7dd] overflow-hidden flex flex-col">
              <div className="relative aspect-video bg-[#e9f3e9]">
                {c.imageUrl ? (
                  <Image src={c.imageUrl} alt={c.imageAlt || c.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e9f3e9] to-[#f6e7c8]" aria-hidden="true" />
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-[16px] text-[#1e2228] font-semibold leading-snug">{c.title}</h2>
                <p className="text-[12.5px] text-[#6b6e68] mt-1">Took place {fmtDate(c.date)}</p>
                <div className="mt-auto pt-4">
                  {c.hasRecording ? (
                    <Link
                      href={`/customer/library/${slugOf(c.slug)}`}
                      className="flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#1e5f2e] text-white text-[14px] font-medium active:bg-[#2e7a3a]"
                    >
                      <PlayCircle className="w-[18px] h-[18px]" aria-hidden="true" /> Watch recording
                    </Link>
                  ) : (
                    <p className="flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#faf8f2] border border-[#dde7dd] text-[13.5px] text-[#6b6e68]">
                      <Hourglass className="w-4 h-4" aria-hidden="true" /> Recording coming soon
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
        ),
        upcoming: upcoming.length === 0 ? empty(false) : (
        <ul className="space-y-3">
          {upcoming.map((c) => (
            <li key={c._id}>
              <PortalClassRow slug={slugOf(c.slug) ?? ''} title={c.title} date={c.date} time={c.time} duration={c.duration} joined now={now} />
            </li>
          ))}
        </ul>
        ),
        explore: open.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c9d6c9] bg-white/60 px-5 py-10 text-center">
            <CalendarArt className="mx-auto mb-4 w-[100px]" />
            <p className="text-[16px] text-[#1e2228] font-medium">New dates are being planned</p>
            <p className="text-[13.5px] text-[#6b6e68] mt-1 mb-5 max-w-xs mx-auto">Message us and we&apos;ll tell you when the next class is announced.</p>
            <a
              href={generateWhatsAppLink({ type: 'GENERAL', message: 'Please let me know when the next live class is announced.' })}
              target="_blank"
              rel="noopener noreferrer"
              className={portalButton.solid}
              aria-label="Ask about the next live class on WhatsApp (opens in a new tab)"
            >
              Ask on WhatsApp
            </a>
          </div>
        ) : (
        <ul className="space-y-3">
          {open.map((c) => (
            <li key={c._id}>
              <PortalClassRow slug={c.slug} title={c.title} date={c.date} time={c.time} duration={c.duration} price={c.price} joined={mine.has(c._id)} now={now} />
            </li>
          ))}
        </ul>
        ),
        }}
      />
    </div>
  )
}
