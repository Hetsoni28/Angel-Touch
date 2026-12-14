import Link from 'next/link'
import { Check, MessageCircle } from 'lucide-react'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { LotusArt } from '@/components/atoms/SalonArt'
import { DashboardMembershipCard } from './DashboardMembershipCard'
import type { MembershipPlan } from './MembershipPlans'
import { PortalBack, portalButton } from './PortalNotice'

/** Membership inside the customer portal: theirs, opening soon, or the plans to choose from. */
export function PortalMembership({ onSale, plans, current }: {
  onSale: boolean
  plans: MembershipPlan[]
  current: { expiresAt?: string; status?: string } | null
}) {
  const heading = { fontFamily: 'var(--font-heading)' }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <PortalBack href="/customer/dashboard" label="Home" />

      {current ? (
        <>
          <h1 className="text-[1.65rem] md:text-4xl leading-tight text-[#1e2228] mt-1 mb-5" style={heading}>Your <span className="accent-italic">membership</span></h1>
          <DashboardMembershipCard isMember expiresAt={current.expiresAt} status={current.status} />
        </>
      ) : !onSale ? (
        <div className="mt-2 rounded-2xl border border-[#edc179]/60 bg-gradient-to-br from-[#fffaf0] to-white px-5 py-9 sm:px-10 sm:py-12 text-center">
          <LotusArt className="mx-auto mb-4 w-[132px]" />
          <span className="inline-block rounded-full bg-[#edc179] text-[#1e2228] px-3 py-1 text-[12px] font-semibold mb-3">Coming soon</span>
          <h1 className="text-[1.6rem] sm:text-[2rem] leading-tight text-[#1e2228] mb-2.5" style={heading}>Membership opens soon</h1>
          <p className="text-[#5c5a58] text-[14.5px] sm:text-[15px] leading-relaxed mb-7 max-w-md mx-auto">
            One membership will open every past class recording, to watch at your own pace. Message us and we&apos;ll tell you the day it opens.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
            <a
              href={generateWhatsAppLink({ type: 'MEMBERSHIP' })}
              target="_blank"
              rel="noopener noreferrer"
              className={portalButton.solid}
              aria-label="Ask to be notified on WhatsApp when membership opens (opens in a new tab)"
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" /> Notify me on WhatsApp
            </a>
            <Link href="/customer/classes?tab=explore" className={portalButton.quiet}>See live classes</Link>
          </div>
          <p className="text-[13px] text-[#6b6e68] leading-relaxed mt-6 max-w-sm mx-auto">Live classes are booked separately.</p>
        </div>
      ) : (
        <>
          <h1 className="text-[1.65rem] md:text-4xl leading-tight text-[#1e2228] mt-1 mb-1.5" style={heading}>Choose a <span className="accent-italic">membership</span></h1>
          <p className="text-[#5c5a58] text-[14px] md:text-[15px] mb-5">Watch every past class recording. Live classes are booked separately.</p>
          {plans.length === 0 && (
            <p className="rounded-2xl border border-dashed border-[#c9d6c9] bg-white/60 px-5 py-8 text-center text-[14px] text-[#5c5a58]">Plans are being updated. Please check back soon.</p>
          )}
          <ul className="space-y-4">
            {plans.map((plan) => (
              <li key={plan._id} className="rounded-2xl bg-white border border-[#dde7dd] p-5 sm:p-6">
                <h2 className="text-[1.25rem] text-[#1e2228] leading-tight" style={heading}>{plan.name}</h2>
                <p className="mt-1.5 text-[#1e2228]">
                  <span className="text-[1.6rem] font-semibold tabular">₹{plan.price}</span>
                  {plan.billingPeriod && <span className="text-[13px] text-[#5c5a58]"> / {plan.billingPeriod.toLowerCase()}</span>}
                </p>
                {!!plan.features?.length && (
                  <ul className="mt-4 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[14.5px] text-[#5c5a58] leading-snug">
                        <Check className="w-[18px] h-[18px] shrink-0 text-[#2e7a3a]" aria-hidden="true" /> {f}
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={`/membership/checkout?plan=${plan._id}`} className={`${portalButton.solid} w-full mt-5`} aria-label={`Choose ${plan.name}, ₹${plan.price}`}>Choose this plan</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
