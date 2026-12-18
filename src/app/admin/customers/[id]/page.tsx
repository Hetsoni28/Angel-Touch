import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { z } from 'zod'
import { AdminHeader } from '@/components/organisms/AdminBlocks'
import { AdminAccessForm } from '@/components/organisms/AdminAccessForm'
import { GajraArt } from '@/components/atoms/AdminArt'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { getEmailsByUserId } from '@/lib/supabase/userEmails'
import { getAllRecordings } from '@/lib/recordings'
import { fmtDate } from '@/lib/portalFormat'
import { client } from '@/sanity/lib/client'

export const instant = false

/** One customer: which classes they can watch, with a button to give or remove access. */
export default async function AdminCustomerPage({ params }: { params: Promise<{ id: string }> }) {
  await connection()
  await requireAdmin()
  const { id } = await params
  if (!z.string().uuid().safeParse(id).success) notFound()

  const supabase = await createClient()
  const now = new Date()
  const [{ data: customer }, { data: enrollments }, { data: membership }, emails, { videoIds }, classes] = await Promise.all([
    supabase.from('profiles').select('full_name').eq('id', id).maybeSingle(),
    supabase.from('class_enrollments').select('class_id').eq('user_id', id).eq('status', 'confirmed'),
    supabase.from('memberships').select('expires_at').eq('user_id', id).eq('status', 'active').gt('expires_at', now.toISOString()).limit(1).maybeSingle(),
    getEmailsByUserId([id]),
    getAllRecordings(),
    client.fetch<{ _id: string; title: string; date?: string }[]>(`*[_type == "masterclass"] | order(date desc) { _id, title, date }`),
  ])
  if (!customer) notFound()

  const joinedIds = new Set((enrollments ?? []).map((e) => e.class_id))

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Link href="/admin/customers" className="group inline-flex items-center gap-1.5 min-h-[44px] -ml-1 pr-2 mb-2 text-[15px] font-medium text-[#1e5f2e] hover:text-[#2e7a3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-[18px] h-[18px] transition-transform group-hover:-translate-x-0.5"><path d="M12.5 4l-6 6 6 6" /></svg>
        All customers
      </Link>
      <AdminHeader title={customer.full_name || 'Customer'} description={emails[id] ?? ''} art={GajraArt} />

      <p className="rounded-2xl bg-[#e9f3e9] border border-[#2e7a3a]/30 px-4 sm:px-5 py-3.5 mb-5 text-[14px] leading-relaxed text-[#1e2228]">
        {membership?.expires_at
          ? <>This customer is a <strong>member until {fmtDate(membership.expires_at)}</strong> and can already watch every recording. Give access to a class if they should keep it after that.</>
          : <>Give access when a customer has paid you by cash or UPI. They can join the class live and watch its recording in their Library.</>}
      </p>

      {classes.length === 0 ? (
        <p className="rounded-2xl bg-white border border-[#dde7dd] px-6 py-12 text-center text-[15px] text-[#1e2228]">No classes yet. Add a class in Sanity Studio and it will appear here.</p>
      ) : (
        <ul className="at-admin-stagger rounded-2xl bg-white border border-[#dde7dd] divide-y divide-[#dde7dd]">
          {classes.map((c) => {
            const joined = joinedIds.has(c._id)
            const isPast = !!c.date && new Date(c.date) < now
            const when = isPast ? (videoIds[c._id] ? 'Recording ready to watch' : 'Recording not added yet') : 'Upcoming class'
            return (
              <li key={c._id} className="p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-[1.1rem] leading-snug text-[#1e2228] break-words" style={{ fontFamily: 'var(--font-heading)' }}>{c.title}</h2>
                  <p className="text-[13px] text-[#5c5a58] mt-1">{c.date ? `${fmtDate(c.date)} · ${when}` : when}</p>
                  {(joined || membership) && (
                    <span className="inline-block mt-2 rounded-full bg-[#e9f3e9] px-2.5 py-1 text-[12px] font-semibold text-[#1e5f2e]">{joined ? 'Has access' : 'Watches as a member'}</span>
                  )}
                </div>
                <div className="shrink-0"><AdminAccessForm customerId={id} classId={c._id} title={c.title} joined={joined} /></div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
