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
        <table className="w-full text-left text-[13px] text-[#5c5a58] min-w-[650px]">
          <thead className="text-[10px] font-bold tracking-widest uppercase text-[#8a8d87] bg-[#faf8f2] border-b border-[#dde7dd]">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Class</th>
              <th className="px-6 py-4">Purchase Date</th>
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
                  <td className="px-6 py-4">
                    <p className="font-semibold text-[#1e2228]">{enrollment.profiles?.full_name || 'Unknown'}</p>
                    <p className="text-[#8a8d87] text-[11px]">{emails[enrollment.user_id]}</p>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#1e2228] max-w-[200px] truncate" title={title}>
                    {title}
                  </td>
                  <td className="px-6 py-4">{new Date(enrollment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td className="px-6 py-4">
                    {enrollment.status === 'confirmed' ? (
                      <span className="text-[#1e5f2e] font-semibold">₹{price} Paid</span>
                    ) : (
                      <span className="text-[#8a8d87] italic">Pending</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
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
