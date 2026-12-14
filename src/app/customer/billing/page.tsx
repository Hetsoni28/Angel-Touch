import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import type { Payment } from '@/lib/supabase/types'
import { connection } from 'next/server'
import { fmtDate } from '@/lib/portalFormat'
import { PortalPayments, type PortalPaymentRow } from '@/components/organisms/PortalPayments'

export const instant = false // Allow dynamic Sanity fetches without suspense block

export default async function CustomerBillingPage() {
  await connection()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch payments for the logged in user
  const { data: payments } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch Sanity metadata to map references
  const [masterclasses, membershipPlans] = await Promise.all([
    client.fetch(`*[_type == "masterclass"] { _id, title }`),
    client.fetch(`*[_type == "membershipPlan"] { _id, name }`)
  ])

  const referenceMap = [...masterclasses, ...membershipPlans].reduce((acc: Record<string, string>, curr: { _id: string, title?: string, name?: string }) => {
    if (curr._id) {
      acc[curr._id] = curr.title || curr.name || 'Unknown'
    }
    return acc
  }, {} as Record<string, string>)

  // Handle legacy schema types safely
  type CustomerPayment = Payment & { 
    razorpay_order_id?: string,
    gateway_order_id?: string,
    razorpay_payment_id?: string,
    gateway_payment_id?: string,
    amount?: number,
    amount_paise?: number
  }

  const typedPayments = (payments as unknown as CustomerPayment[]) || []

  const rows: PortalPaymentRow[] = typedPayments.map((payment) => {
    const isMembership = payment.payment_type === 'membership'
    return {
      id: payment.id,
      reference: payment.razorpay_payment_id || payment.gateway_payment_id || payment.razorpay_order_id || payment.gateway_order_id || 'Pending',
      item: (payment.reference_id && referenceMap[payment.reference_id]) || (isMembership ? 'Membership' : 'Class enrollment'),
      isMembership,
      amount: payment.amount ? payment.amount : (payment.amount_paise ? payment.amount_paise / 100 : 0),
      status: payment.status,
      date: payment.created_at ? fmtDate(payment.created_at) : '—',
    }
  })

  return (
    <div className="w-full">
      <div className="mb-5 md:mb-8">
        <h1 className="font-playfair text-[1.65rem] leading-tight md:text-4xl text-[#1e2228] mb-1.5">Billing &amp; <span className="accent-italic">payments</span></h1>
        <p className="text-[#5c5a58] text-[14px] md:text-[15px]">Your purchases, class enrollments and membership payments.</p>
      </div>

      <PortalPayments rows={rows} />
    </div>
  )
}
