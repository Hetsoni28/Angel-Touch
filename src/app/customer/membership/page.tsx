import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { client } from '@/sanity/lib/client'
import { createClient } from '@/lib/supabase/server'
import { getPortalData } from '@/lib/portal'
import { PAYMENTS_ENABLED } from '@/lib/features'
import type { MembershipPlan } from '@/components/organisms/MembershipPlans'
import { PortalMembership } from '@/components/organisms/PortalMembership'

export const instant = false

/** Customer portal — Membership. Opening soon until online payments are switched on. */
export default async function CustomerMembershipPage() {
  await connection()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?redirect=/customer/membership')

  const [{ isMember, membership }, plans] = await Promise.all([
    getPortalData(user.id),
    PAYMENTS_ENABLED
      ? client.fetch<MembershipPlan[]>(`*[_type == "membershipPlan"] | order(price asc) { _id, name, price, billingPeriod, features }`)
      : Promise.resolve([] as MembershipPlan[]),
  ])

  return (
    <PortalMembership
      onSale={PAYMENTS_ENABLED}
      plans={plans}
      current={isMember ? { expiresAt: membership?.expires_at ?? undefined, status: membership?.status } : null}
    />
  )
}
