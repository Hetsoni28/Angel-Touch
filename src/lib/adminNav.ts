import type { PortalMarkName } from '@/components/atoms/PortalArt'

/** One screen of the admin console. `short` is the phone tab label. */
export type AdminNavItem = { label: string; short: string; href: string; mark: PortalMarkName }

/** The sidebar, in groups. The phone tabs use the same items (see AdminPhoneNav). */
export const ADMIN_GROUPS: { label: string; items: AdminNavItem[] }[] = [
  { label: 'Today', items: [{ label: 'Overview', short: 'Today', href: '/admin', mark: 'overview' }] },
  {
    label: 'People',
    items: [
      { label: 'Customers', short: 'Customers', href: '/admin/customers', mark: 'customers' },
      { label: 'Memberships', short: 'Members', href: '/admin/memberships', mark: 'lotus' },
    ],
  },
  {
    label: 'Classes',
    items: [
      { label: 'Enrollments', short: 'Classes', href: '/admin/enrollments', mark: 'enrollments' },
      { label: 'Recordings', short: 'Videos', href: '/admin/recordings', mark: 'recordings' },
    ],
  },
  { label: 'Money', items: [{ label: 'Payments', short: 'Payments', href: '/admin/payments', mark: 'payments' }] },
]

export const ADMIN_ITEMS = ADMIN_GROUPS.flatMap((g) => g.items)

/** Sanity, where the website's words and photos are edited. It leaves the console. */
export const SANITY_ITEM: AdminNavItem = { label: 'Sanity CMS', short: 'Sanity', href: '/studio', mark: 'content' }

export const isAdminActive = (pathname: string, href: string) =>
  href === '/admin' ? pathname === '/admin' : pathname === href || pathname.startsWith(`${href}/`)

/** "Customers", or "Customers" + "Details" on one customer's screen. */
export function adminTrail(pathname: string): string[] {
  const item = ADMIN_ITEMS.find((i) => i.href !== '/admin' && isAdminActive(pathname, i.href))
  if (!item) return ['Overview']
  return pathname === item.href ? [item.label] : [item.label, 'Details']
}

export function initialsOf(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || 'AT'
}
