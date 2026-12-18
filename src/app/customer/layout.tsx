import { CustomerSidebar, CustomerTopBar } from '@/components/organisms/CustomerChrome'
import { DashboardBottomBar } from '@/components/organisms/DashboardBottomBar'
import { PortalAppBar } from '@/components/organisms/PortalAppBar'
import { createClient } from '@/lib/supabase/server'
import { connection } from 'next/server'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Manage your classes, membership, and account details.',
  robots: { index: false, follow: false },
}

export const instant = false

/**
 * Customer account shell: an app of its own, like the admin console.
 *  - Phones: own top bar (PortalAppBar), full-width screens, the pond tabs at the bottom.
 *  - Tablets and up: fixed sidebar on the left, a slim bar on top.
 *  The website's header, footer and WhatsApp button are hidden here (Header.tsx, Footer.tsx).
 *  Each screen's parts rise in one after another (globals.css, "Admin console").
 */
export default async function CustomerLayout({ children }: { children: React.ReactNode }) {
  await connection()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?redirect=/customer/dashboard')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin, full_name')
    .eq('id', user.id)
    .maybeSingle()
  const isAdmin = !!profile?.is_admin
  const name = profile?.full_name || user.email?.split('@')[0] || ''

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <PortalAppBar name={name} />
      <CustomerSidebar name={name} isAdmin={isAdmin} />

      <div className="md:pl-[232px] lg:pl-[264px]">
        <CustomerTopBar />
        {/* Bottom padding keeps content clear of the phone tab bar (+ iPhone home indicator) */}
        <div className="px-4 pt-5 pb-[calc(104px+env(safe-area-inset-bottom))] sm:px-6 md:px-8 md:pt-8 md:pb-16 lg:px-10 lg:pt-9">
          <div className="at-admin-view mx-auto max-w-6xl">{children}</div>
        </div>
      </div>

      <DashboardBottomBar isAdmin={isAdmin} />
    </div>
  )
}
