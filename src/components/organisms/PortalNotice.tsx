import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Art } from '@/components/atoms/SalonArt'

/** Buttons used inside customer portal boxes. */
export const portalButton = {
  solid: 'inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#1e5f2e] hover:bg-[#2e7a3a] active:bg-[#2e7a3a] text-white text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2',
  quiet: 'inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-white border border-[#dde7dd] hover:border-[#2e7a3a] active:bg-[#e9f3e9] text-[#1e2228] text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2',
}

export function PortalBack({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 min-h-[44px] pr-2 text-[#1e2228] hover:text-[#2e7a3a] text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm transition-colors"
    >
      <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" /> {label}
    </Link>
  )
}

/** A screen with one thing to say: not ready yet, not yours yet, not found. */
export function PortalNotice({ art: Picture, title, children, actions, back = { href: '/customer/library', label: 'Library' } }: {
  art: Art
  title: string
  children: ReactNode
  actions: ReactNode
  back?: { href: string; label: string }
}) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <PortalBack {...back} />
      <div className="mt-2 rounded-2xl bg-white border border-[#dde7dd] px-5 py-9 sm:px-10 sm:py-12 text-center">
        <Picture className="mx-auto mb-5 w-[116px]" />
        <h1 className="text-[1.5rem] sm:text-[1.9rem] leading-tight text-[#1e2228] mb-2.5" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h1>
        <p className="text-[#5c5a58] text-[14.5px] sm:text-[15px] leading-relaxed mb-7 max-w-md mx-auto">{children}</p>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">{actions}</div>
      </div>
    </div>
  )
}
