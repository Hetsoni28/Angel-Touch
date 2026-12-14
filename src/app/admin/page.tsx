import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { connection } from 'next/server'
import { AdminStats, AdminWelcome } from '@/components/organisms/AdminBlocks'
import { BahiArt, BatwaArt, GajraArt } from '@/components/atoms/AdminArt'
import { LotusArt } from '@/components/atoms/SalonArt'

export const instant = false

export default async function AdminDashboardPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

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

  const stats = [
    { label: 'Total Customers', value: customersCount || 0, href: '/admin/customers', art: GajraArt },
    { label: 'Confirmed Enrollments', value: enrollmentsCount || 0, href: '/admin/enrollments', art: BahiArt },
    { label: 'Active Memberships', value: membershipsCount || 0, href: '/admin/memberships', art: LotusArt },
    { label: 'Successful Payments', value: paymentsCount || 0, href: '/admin/payments', art: BatwaArt },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      <AdminWelcome title="Admin Dashboard" description="Welcome to the Angel Touch backend console." />
      <AdminStats stats={stats} />
    </div>
  )
}
