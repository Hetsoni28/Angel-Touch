import type { PortalMarkName } from '@/components/atoms/PortalArt'

/** Customer account navigation (CustomerChrome on tablets and up, DashboardBottomBar on phones).
 *  Portal navigation. `short` is the label used in the phone tab bar. */
export const getDashboardNavItems = (isAdmin: boolean) => {
  const items: { label: string; short: string; href: string; mark: PortalMarkName }[] = [
    { label: 'Overview', short: 'Home', href: '/customer/dashboard', mark: 'home' },
    { label: 'My Classes', short: 'Classes', href: '/customer/classes', mark: 'calendar' },
    { label: 'Video Library', short: 'Library', href: '/customer/library', mark: 'recordings' },
    { label: 'Billing', short: 'Billing', href: '/customer/billing', mark: 'payments' },
    { label: 'Profile', short: 'Profile', href: '/customer/profile', mark: 'customers' },
  ]
  if (isAdmin) {
    items.push({ label: 'Admin Studio', short: 'Studio', href: '/studio', mark: 'content' })
  }
  return items
}

export const isNavActive = (pathname: string, href: string) =>
  href === '/customer/dashboard' ? pathname === href : pathname.startsWith(href)
