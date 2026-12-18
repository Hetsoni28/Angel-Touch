import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { getEmailsByUserId } from '@/lib/supabase/userEmails'
import { connection } from 'next/server'
import { AdminEmptyRow, AdminHeader } from '@/components/organisms/AdminBlocks'
import { BahiArt } from '@/components/atoms/AdminArt'
import { client } from '@/sanity/lib/client'

export const instant = false

type EnrollmentRow = {
  id: string
  user_id: string
  class_id: string
  status: string
  created_at: string
  profiles: { full_name: string | null } | null
}

export default async function AdminEnrollmentsPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

  // Fetch enrollments with profile data
  const { data } = await supabase
    .from('class_enrollments')
    .select(`
      id,
      user_id,
      class_id,
      status,
      created_at,
      profiles:user_id(full_name)
    `)
    .order('created_at', { ascending: false })
  const enrollments = data as unknown as EnrollmentRow[] | null
  const emails = await getEmailsByUserId((enrollments ?? []).map((e) => e.user_id))

  // Only a class with an online payment is shown as paid. The rest were given by an admin.
  const { data: payments } = await supabase
    .from('payments')
    .select('user_id, reference_id')
    .eq('payment_type', 'class_enrollment')
    .eq('status', 'succeeded')
  const paidOnline = new Set((payments ?? []).map((p) => `${p.user_id} ${p.reference_id}`))

  // Fetch all masterclasses from Sanity to map names and prices
  const masterclasses = await client.fetch<{ _id: string; title: string; price?: number }[]>(`*[_type == "masterclass"] { _id, title, price }`)
  const classMap = masterclasses.reduce<Record<string, { title: string; price?: number }>>((acc, curr) => {
    acc[curr._id] = { title: curr.title, price: curr.price }
    return acc
  }, {})

  return (
    <div className="w-full max-w-7xl mx-auto">
      <AdminHeader title="Class Enrollments" description="Monitor live class registrations and recording purchases." art={enrollments?.length ? BahiArt : undefined} />

      <div className="@container bg-white border border-[#dde7dd] rounded-2xl overflow-x-auto">
        <table className="at-admin-table w-full text-left text-[13px] text-[#5c5a58] md:min-w-[650px]">
          <thead className="text-[10px] font-bold tracking-widest uppercase text-[#8a8d87] bg-[#faf8f2] border-b border-[#dde7dd]">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Class</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {enrollments?.map((enrollment) => {
              const sanityData = classMap[enrollment.class_id]
              const title = sanityData?.title || 'Unknown Class'
              const price = sanityData?.price || 0

              return (
                <tr key={enrollment.id} className="border-b border-[#dde7dd] hover:bg-[#faf8f2] transition-colors">
                  <td data-title className="px-6 py-4">
                    <Link href={`/admin/customers/${enrollment.user_id}`} className="font-semibold text-[#1e2228] underline decoration-[#1e5f2e]/35 underline-offset-4 hover:decoration-[#1e5f2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm">{enrollment.profiles?.full_name || 'Unknown'}</Link>
                    <p className="text-[#6b6e68] text-[13px]">{emails[enrollment.user_id]}</p>
                  </td>
                  <td data-label="Class" className="px-6 py-4 font-medium text-[#1e2228] max-w-[200px] truncate" title={title}>
                    {title}
                  </td>
                  <td data-label="Date" className="px-6 py-4">{new Date(enrollment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td data-label="Payment" className="px-6 py-4">
                    {enrollment.status === 'confirmed' && paidOnline.has(`${enrollment.user_id} ${enrollment.class_id}`) ? (
                      <span className="text-[#1e5f2e] font-semibold">₹{price} Paid</span>
                    ) : enrollment.status === 'confirmed' ? (
                      <span className="text-[#5c5a58]">Not paid online</span>
                    ) : enrollment.status === 'cancelled' ? (
                      <span className="text-[#5c5a58]">None</span>
                    ) : (
                      <span className="text-[#8a8d87] italic">Pending</span>
                    )}
                  </td>
                  <td data-label="Status" className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] uppercase tracking-widest font-bold rounded ${
                      enrollment.status === 'confirmed' ? 'bg-[#e9f3e9] text-[#1e5f2e]' :
                      enrollment.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {enrollment.status}
                    </span>
                  </td>
                </tr>
              )
            })}
            {(!enrollments || enrollments.length === 0) && (
              <AdminEmptyRow colSpan={5} text="No enrollments found." art={BahiArt} />
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
