import Link from 'next/link'
import { fmtDate } from '@/lib/portalFormat'
import { LotusArt } from '@/components/atoms/SalonArt'
import { portalButton } from './PortalNotice'

interface DashboardMembershipCardProps {
  isMember: boolean
  expiresAt?: string
  status?: string
}

/** Membership on the customer home screen. The section above it already says "Membership". */
export function DashboardMembershipCard({ isMember, expiresAt, status }: DashboardMembershipCardProps) {
  const until = expiresAt ? fmtDate(expiresAt) : null
  const library = { label: 'Open your library', href: '/customer/library' }

  const view =
    status === 'paused'
      ? { pill: 'Paused', title: 'Your renewal didn’t go through', text: 'Check your billing to get your recordings back.', action: { label: 'Open billing', href: '/customer/billing' } }
    : status === 'cancelled'
      ? isMember && until
        ? { pill: 'Cancelled', title: `Yours until ${until}`, text: 'It won’t renew. You can keep watching until then.', action: library }
        : { pill: 'Cancelled', title: 'Your membership is cancelled', text: 'You can join again whenever you like.', action: { label: 'Join again', href: '/customer/membership' } }
    : isMember
      ? { pill: 'Active', title: until ? `Yours until ${until}` : 'You’re a member', text: 'Every past class recording is open to you.', action: library }
    : status === 'expired' || until
      ? { pill: 'Ended', title: until ? `Ended on ${until}` : 'Your membership has ended', text: 'Renew it to watch every past class recording again.', action: { label: 'Renew membership', href: '/customer/membership' } }
      : { pill: 'Membership', title: 'Watch every past class', text: 'One membership opens every class recording.', action: { label: 'See membership', href: '/customer/membership' } }

  return (
    <div className="rounded-2xl border border-[#edc179]/60 bg-gradient-to-br from-[#fffaf0] to-white p-5">
      <div className="flex items-start gap-3">
        <LotusArt className="w-[84px] shrink-0 -mt-1" />
        <div className="min-w-0">
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold mb-1.5 ${view.pill === 'Active' ? 'bg-[#1e5f2e] text-white' : 'bg-[#edc179] text-[#1e2228]'}`}>{view.pill}</span>
          <p className="text-[16px] text-[#1e2228] font-semibold leading-snug">{view.title}</p>
          <p className="text-[13.5px] text-[#6b6e68] mt-1 leading-relaxed">{view.text}</p>
        </div>
      </div>
      <Link href={view.action.href} className={`${portalButton.solid} w-full mt-4`}>{view.action.label}</Link>
    </div>
  )
}
