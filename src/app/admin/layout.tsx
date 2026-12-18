import { requireAdmin } from '@/lib/supabase/auth'
import { connection } from 'next/server'
import { AdminSidebar } from '@/components/organisms/AdminSidebar'
import { AdminTopBar } from '@/components/organisms/AdminTopBar'
import { AdminPhoneNav } from '@/components/organisms/AdminPhoneNav'

export const metadata = {
  title: 'Admin Console | Angel Touch',
}

/**
 * The admin console is an app of its own: the website's header, footer and
 * WhatsApp button are hidden here (Header.tsx, Footer.tsx, FloatingWhatsApp.tsx).
 *  - Laptop and up: fixed sidebar on the left, a thin bar on top.
 *  - Phones and tablets: app bar on top, tabs at the bottom, "More" sheet.
 * Each screen's parts rise in one after another (globals.css, "Admin console").
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Opt out of static prerendering so Supabase auth (cookies) works properly
  await connection()
  const { user, profile } = await requireAdmin()
  const name = profile?.full_name?.trim() || user.email?.split('@')[0] || ''

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <AdminSidebar name={name} />
      <AdminPhoneNav name={name} />
      <div className="lg:pl-[264px]">
        <AdminTopBar />
        <div className="at-admin-view px-4 pt-5 pb-[calc(104px+env(safe-area-inset-bottom))] sm:px-6 sm:pt-7 lg:px-10 lg:pt-9 lg:pb-16">
          {children}
        </div>
      </div>
    </div>
  )
}
