import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { connection } from 'next/server'
import { AdminStats, AdminToday, type AdminTask } from '@/components/organisms/AdminBlocks'
import { BahiArt, BatwaArt, GajraArt } from '@/components/atoms/AdminArt'
import { LotusArt } from '@/components/atoms/SalonArt'
import { getClasses } from '@/lib/classData'
import { getAllRecordings } from '@/lib/recordings'
import { studioNow } from '@/lib/studioHours'
import { fmtDayMonth, fmtTime, fmtWeekday, greeting, relativeDay } from '@/lib/portalFormat'

export const instant = false

export default async function AdminDashboardPage() {
  await connection()
  const { profile } = await requireAdmin()
  const supabase = await createClient()
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 86_400_000).toISOString()

  // Fetch quick stats
  const [
    { count: customersCount },
    { count: enrollmentsCount },
    { count: membershipsCount },
    { count: paymentsCount }
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('class_enrollments').select('*', { count: 'exact', head: true }).eq('status', 'confirmed'),
    supabase.from('memberships').select('*', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('payments').select('*', { count: 'exact', head: true }).eq('status', 'succeeded')
  ])

  // What wants attention today
  const [{ upcoming, completed }, recordings, { count: newCustomers }] = await Promise.all([
    getClasses(),
    getAllRecordings(),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).gte('created_at', weekAgo),
  ])
  const next = upcoming[0]
  const { count: joined } = next
    ? await supabase.from('class_enrollments').select('*', { count: 'exact', head: true }).eq('class_id', next._id).eq('status', 'confirmed')
    : { count: 0 }
  const waiting = recordings.ready ? completed.filter((c) => !recordings.videoIds[c._id]).length : 0
  const people = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

  const tasks: AdminTask[] = [
    next
      ? { text: `Next class: ${next.title}`, note: `${relativeDay(next.date, now)}, ${fmtTime(next.date)} · ${people(joined || 0, 'person', 'people')} joined`, href: '/admin/enrollments' }
      : { text: 'No class planned', note: 'Add the next one in Sanity', href: '/studio' },
    waiting > 0
      ? { text: `${people(waiting, 'past class needs', 'past classes need')} a recording`, note: 'Add the video link', href: '/admin/recordings' }
      : { text: 'Recordings are up to date', note: completed.length ? 'Every past class has its video' : 'Nothing to add yet', href: '/admin/recordings', done: true },
    { text: `${people(newCustomers || 0, 'new customer', 'new customers')} this week`, note: `${customersCount || 0} in all`, href: '/admin/customers', done: !newCustomers },
  ]
  const studio = studioNow(now)
  const name = profile.full_name?.trim().split(/\s+/)[0]

  const stats = [
    { label: 'Total Customers', value: customersCount || 0, href: '/admin/customers', art: GajraArt },
    { label: 'Confirmed Enrollments', value: enrollmentsCount || 0, href: '/admin/enrollments', art: BahiArt },
    { label: 'Active Memberships', value: membershipsCount || 0, href: '/admin/memberships', art: LotusArt },
    { label: 'Successful Payments', value: paymentsCount || 0, href: '/admin/payments', art: BatwaArt },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      <AdminToday
        greet={name ? `${greeting(now)}, ${name}` : greeting(now)}
        day={`${fmtWeekday(now)}, ${fmtDayMonth(now)}`}
        studio={`Studio: ${studio.says.replace(/^Open now/, 'open now').replace(/^Closed now/, 'closed now')}`}
        tasks={tasks}
      />
      <AdminStats stats={stats} />
    </div>
  )
}
