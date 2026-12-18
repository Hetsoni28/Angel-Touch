'use client'

import { usePathname } from 'next/navigation'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { getDashboardNavItems, isNavActive } from './DashboardSidebar'
import { AppSidebar, type AppNavItem } from './AppSidebar'
import { AppTopBar, Today } from './AdminTopBar'

const byHref = (href: string) => getDashboardNavItems(false).find((i) => i.href === href)!

const GROUPS: { label: string; items: AppNavItem[] }[] = [
  { label: 'Home', items: [byHref('/customer/dashboard')] },
  { label: 'Learning', items: [byHref('/customer/classes'), byHref('/customer/library')] },
  { label: 'Account', items: [byHref('/customer/billing'), byHref('/customer/profile')] },
]

/** Tablets and up: the account's sidebar. Phones use PortalAppBar and DashboardBottomBar. */
export function CustomerSidebar({ name, isAdmin }: { name: string; isAdmin: boolean }) {
  const links: AppNavItem[] = [
    ...(isAdmin
      ? [
          { label: 'Admin console', href: '/admin', mark: 'overview' as const },
          { label: 'Sanity CMS', href: '/studio', mark: 'content' as const },
        ]
      : []),
    { label: 'View website', href: '/', mark: 'lotus' },
  ]
  return (
    <AppSidebar
      label="My account"
      home="/customer/dashboard"
      tagline="My account"
      name={name}
      role={isAdmin ? 'Admin' : 'Member'}
      groups={GROUPS}
      links={links}
      isActive={isNavActive}
      from="md"
    />
  )
}

/** "My Classes", or "My Classes" + "Details" inside one class. */
function trail(pathname: string) {
  const item = GROUPS.flatMap((g) => g.items).find((i) => isNavActive(pathname, i.href))
  if (!item) return ['Overview']
  if (pathname === item.href) return [item.label]
  return [item.label, item.href === '/customer/library' ? 'Watch' : 'Details']
}

/** Tablets and up: where you are, today's date, and Book on WhatsApp. */
export function CustomerTopBar() {
  const pathname = usePathname()
  return (
    <AppTopBar root="My account" rootHref="/customer/dashboard" trail={trail(pathname)} from="md">
      <span className="hidden lg:inline"><Today /></span>
      <a
        href={generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to book an appointment.' })}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-[#2e7a3a] text-white text-[14px] font-semibold hover:bg-[#1e5f2e] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2"
      >
        Book appointment<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
      </a>
    </AppTopBar>
  )
}
