import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { PAYMENTS_ENABLED } from '@/lib/features'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { fmtDate } from '@/lib/portalFormat'
import { PortalMark } from '@/components/atoms/PortalArt'
import { CurtainArt } from '@/components/atoms/SalonArt'
import { PortalNotice, portalButton } from './PortalNotice'

interface VideoPlayerLockedProps {
  title: string
  slug: string
  reason?: 'expired_membership' | 'no_access'
  expiresAt?: string
}

/** A recording this customer can't watch yet, and how to get it. */
export function VideoPlayerLocked({ title, slug, reason, expiresAt }: VideoPlayerLockedProps) {
  const isExpired = reason === 'expired_membership'
  const ended = `Your membership ended${expiresAt ? ` on ${fmtDate(expiresAt)}` : ''}.`

  return (
    <PortalNotice
      art={CurtainArt}
      title={isExpired ? 'Your membership has ended' : 'Not in your library yet'}
      actions={
        <>
          {PAYMENTS_ENABLED ? (
            <Link href={`/customer/classes/${slug}`} className={portalButton.solid}>Buy this recording</Link>
          ) : (
            <a
              href={generateWhatsAppLink({ type: 'RECORDING', itemName: title })}
              target="_blank"
              rel="noopener noreferrer"
              className={portalButton.solid}
              aria-label={`Ask about access to ${title} on WhatsApp (opens in a new tab)`}
            >
              <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" /> Ask on WhatsApp
            </a>
          )}
          <Link href="/customer/membership" className={portalButton.quiet}>
            <PortalMark name="lotus" className="w-[19px] h-[19px] text-[#b38538]" />
            {!PAYMENTS_ENABLED ? 'Membership · coming soon' : isExpired ? 'Renew membership' : 'Join membership'}
          </Link>
        </>
      }
    >
      {PAYMENTS_ENABLED
        ? isExpired
          ? `${ended} Renew it to watch “${title}” and every other recording again.`
          : `Get “${title}” with a membership, or buy this recording on its own.`
        : `${isExpired ? `${ended} ` : ''}Message us on WhatsApp and we'll arrange access to “${title}” for you.`}
    </PortalNotice>
  )
}
