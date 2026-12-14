import Link from 'next/link'
import { CalendarArt, JaliArt, MirrorArt, PotArt } from '@/components/atoms/PortalArt'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { SITE_INFO } from '@/lib/siteInfo'

/** App-style shortcut tiles at the top of the portal home screen. */
export function PortalQuickActions() {
  const actions = [
    {
      label: 'Book a treatment',
      note: 'On WhatsApp',
      href: generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to book an appointment.' }),
      art: PotArt,
      external: true,
      primary: true,
    },
    { label: 'Live classes', note: 'Upcoming dates', href: '/customer/classes?tab=explore', art: CalendarArt },
    { label: 'My library', note: 'Watch recordings', href: '/customer/library', art: MirrorArt },
    { label: 'Directions', note: 'Satellite, Ahmedabad', href: SITE_INFO.google.directionsUrl, art: JaliArt, external: true },
  ]

  return (
    <nav aria-label="Quick actions" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {actions.map((a) => {
        const Art = a.art
        const inner = (
          <>
            <Art className="w-[76px] sm:w-[88px] mb-3" />
            <span className={`block text-[15px] font-semibold leading-tight ${a.primary ? 'text-white' : 'text-[#1e2228]'}`}>{a.label}</span>
            <span className={`block text-[12px] mt-1 ${a.primary ? 'text-white/75' : 'text-[#6b6e68]'}`}>{a.note}</span>
          </>
        )
        const cls = `at-tile block rounded-xl border p-4 sm:p-5 transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2 ${
          a.primary ? 'at-art-on-green border-transparent bg-[#1e5f2e] hover:bg-[#23692f]' : 'bg-white border-[#dde7dd] hover:border-[#2e7a3a]/40'
        }`
        return a.external ? (
          <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${a.label} (opens in a new tab)`}>
            {inner}
          </a>
        ) : (
          <Link key={a.label} href={a.href} className={cls}>
            {inner}
          </Link>
        )
      })}
    </nav>
  )
}
