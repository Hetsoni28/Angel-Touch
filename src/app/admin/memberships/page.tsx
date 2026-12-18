import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { getEmailsByUserId } from '@/lib/supabase/userEmails'
import { connection } from 'next/server'
import { AdminEmptyRow, AdminHeader } from '@/components/organisms/AdminBlocks'
import { LotusArt } from '@/components/atoms/SalonArt'

export const instant = false

type MembershipRow = {
  id: string
  user_id: string
  plan_name: string
  status: string
  started_at: string | null
  expires_at: string | null
  profiles: { full_name: string | null } | null
}

export default async function AdminMembershipsPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

  const { data: membershipData } = await supabase
    .from('memberships')
    .select(`
      *,
      profiles:user_id(full_name)
    `)
    .order('created_at', { ascending: false })

  const memberships = membershipData as unknown as MembershipRow[] | null
  const emails = await getEmailsByUserId((memberships ?? []).map((m) => m.user_id))

  // Fetch all membership payments to cross-reference payment status
  const { data: payments } = await supabase
    .from('payments')
    .select('user_id, status')
    .eq('payment_type', 'membership')
    .order('created_at', { ascending: false })

  // Map to get the latest payment status per user for membership
  const latestPaymentStatusByUser: Record<string, string> = {}
  if (payments) {
    for (const p of payments) {
      if (!latestPaymentStatusByUser[p.user_id]) {
        latestPaymentStatusByUser[p.user_id] = p.status
      }
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      <AdminHeader title="Memberships" description="Manage and inspect active recurring subscriptions." art={memberships?.length ? LotusArt : undefined} />

      <div className="@container bg-white border border-[#dde7dd] rounded-2xl overflow-x-auto">
        <table className="at-admin-table w-full text-left text-[13px] text-[#5c5a58] md:min-w-[700px]">
          <thead className="text-[10px] font-bold tracking-widest uppercase text-[#8a8d87] bg-[#faf8f2] border-b border-[#dde7dd]">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Start</th>
              <th className="px-6 py-4">Renewal / End</th>
              <th className="px-6 py-4">Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {memberships?.map((membership) => {
              // No expiry date counts as expired (matches the access checks elsewhere)
              const isExpired = membership.expires_at ? new Date(membership.expires_at) < new Date() : true
              const displayStatus = isExpired && membership.status === 'active' ? 'expired' : membership.status
              
              const paymentStatus = latestPaymentStatusByUser[membership.user_id] || 'unknown'

              return (
                <tr key={membership.id} className="border-b border-[#dde7dd] hover:bg-[#faf8f2] transition-colors">
                  <td data-title className="px-6 py-4">
                    <p className="font-semibold text-[#1e2228]">{membership.profiles?.full_name || 'Unknown'}</p>
                    <p className="text-[#6b6e68] text-[13px]">{emails[membership.user_id]}</p>
                  </td>
                  <td data-label="Plan" className="px-6 py-4 font-medium text-[#1e2228]">{membership.plan_name}</td>
                  <td data-label="Status" className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] uppercase tracking-widest font-bold rounded ${
                      displayStatus === 'active' ? 'bg-[#e9f3e9] text-[#1e5f2e]' :
                      displayStatus === 'expired' ? 'bg-orange-100 text-orange-700' :
                      displayStatus === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {displayStatus}
                    </span>
                  </td>
                  <td data-label="Start" className="px-6 py-4">
                    {membership.started_at ? new Date(membership.started_at).toLocaleDateString() : 'N/A'}
                  </td>
                  <td data-label="Renewal / End" className="px-6 py-4">
                    {membership.expires_at ? new Date(membership.expires_at).toLocaleDateString() : 'N/A'}
                  </td>
                  <td data-label="Payment Status" className="px-6 py-4">
                    <span className={`px-2 py-1 text-[10px] uppercase tracking-widest font-bold rounded ${
                      paymentStatus === 'succeeded' ? 'bg-[#e9f3e9] text-[#1e5f2e]' :
                      paymentStatus === 'failed' ? 'bg-red-100 text-red-700' :
                      paymentStatus === 'refunded' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {paymentStatus}
                    </span>
                  </td>
                </tr>
              )
            })}
            {(!memberships || memberships.length === 0) && (
              <AdminEmptyRow colSpan={6} text="No memberships found." art={LotusArt} />
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
