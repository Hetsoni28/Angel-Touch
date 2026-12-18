import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { getEmailsByUserId } from '@/lib/supabase/userEmails'
import { connection } from 'next/server'
import { AdminEmptyRow, AdminHeader } from '@/components/organisms/AdminBlocks'
import { GajraArt } from '@/components/atoms/AdminArt'

export const instant = false

type CustomerRow = {
  id: string
  full_name: string | null
  created_at: string
  is_admin: boolean
  memberships: { status: string; expires_at: string | null }[] | null
  class_enrollments: { id: string; status: string }[] | null
}

export default async function AdminCustomersPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

  // Fetch profiles with memberships and enrollments
  const { data } = await supabase
    .from('profiles')
    .select(`
      id,
      full_name,
      created_at,
      is_admin,
      memberships ( status, expires_at ),
      class_enrollments ( id, status )
    `)
    .order('created_at', { ascending: false })
  const customers = data as unknown as CustomerRow[] | null
  // Emails live in Supabase Auth, not in profiles
  const emails = await getEmailsByUserId((customers ?? []).map((c) => c.id))

  return (
    <div className="w-full max-w-7xl mx-auto">
      <AdminHeader title="Customers" description="Manage your registered users and their access." art={customers?.length ? GajraArt : undefined} />

      <div className="@container bg-white border border-[#dde7dd] rounded-2xl overflow-x-auto">
        <table className="at-admin-table w-full text-left text-[13px] text-[#5c5a58] md:min-w-[760px]">
          <thead className="text-[10px] font-bold tracking-widest uppercase text-[#8a8d87] bg-[#faf8f2] border-b border-[#dde7dd]">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Registration Date</th>
              <th className="px-6 py-4">Membership Status</th>
              <th className="px-6 py-4">Classes</th>
              <th className="px-6 py-4"><span className="sr-only">Access</span></th>
            </tr>
          </thead>
          <tbody>
            {customers?.map((customer) => {
              // Calculate Membership Status
              const activeMembership = customer.memberships?.find((m) => m.status === 'active' && !!m.expires_at && new Date(m.expires_at) > new Date())
              const membershipStatus = activeMembership ? 'Active' : 'Inactive'

              // Classes they can watch: paid online or given by an admin
              const confirmedClasses = customer.class_enrollments?.filter((e) => e.status === 'confirmed').length || 0

              return (
                <tr key={customer.id} className="border-b border-[#dde7dd] hover:bg-[#faf8f2] transition-colors">
                  <td data-title className="px-6 py-4">
                    <p className="font-semibold text-[#1e2228] flex items-center gap-2">
                      {customer.full_name || 'N/A'}
                      {customer.is_admin && <span className="px-2 py-0.5 text-[9px] bg-purple-100 text-purple-700 rounded font-bold uppercase tracking-widest">Admin</span>}
                    </p>
                    <p className="text-[#6b6e68] text-[13px]">{emails[customer.id]}</p>
                  </td>
                  <td data-label="Joined" className="px-6 py-4">{new Date(customer.created_at).toLocaleDateString()}</td>
                  <td data-label="Membership" className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] uppercase tracking-widest font-bold rounded ${membershipStatus === 'Active' ? 'bg-[#e9f3e9] text-[#1e5f2e]' : 'bg-gray-100 text-gray-500'}`}>
                      {membershipStatus}
                    </span>
                  </td>
                  <td data-label="Classes" className="px-6 py-4 font-semibold text-[#1e2228]">
                    {confirmedClasses} {confirmedClasses === 1 ? 'Class' : 'Classes'}
                  </td>
                  <td data-action className="px-6 py-3 text-right">
                    <Link href={`/admin/customers/${customer.id}`} className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[#1e5f2e]/30 text-[13px] font-semibold text-[#1e5f2e] whitespace-nowrap hover:bg-[#1e5f2e] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2">
                      Give access<span className="sr-only"> to {customer.full_name || emails[customer.id]}</span>
                    </Link>
                  </td>
                </tr>
              )
            })}
            {(!customers || customers.length === 0) && (
              <AdminEmptyRow colSpan={5} text="No customers found." art={GajraArt} />
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
