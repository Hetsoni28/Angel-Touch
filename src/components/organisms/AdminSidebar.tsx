'use client'

import { ADMIN_GROUPS, SANITY_ITEM, isAdminActive } from '@/lib/adminNav'
import { AppSidebar } from './AppSidebar'

/** The admin console's sidebar, from laptop width up (phones use AdminPhoneNav). */
export function AdminSidebar({ name }: { name: string }) {
  return (
    <AppSidebar
      label="Admin console"
      home="/admin"
      tagline="Admin console"
      name={name}
      role="Admin"
      groups={ADMIN_GROUPS}
      links={[SANITY_ITEM, { label: 'View website', href: '/', mark: 'home' }]}
      isActive={isAdminActive}
      from="lg"
    />
  )
}
