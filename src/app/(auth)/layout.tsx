import Link from 'next/link'
import Image from 'next/image'
import { AuthStage } from '@/components/organisms/AuthStage'
import { AuthFoot, AuthSwitch } from '@/components/molecules/AuthSwitch'
import './auth.css'

/**
 * Login, register, forgot password and reset password.
 * The pond, the doorway and the butterfly (AuthStage) stay in place while the form
 * changes. The site header and footer are hidden here (see src/lib/shell.ts), so the
 * logo and the way back are in the doorway.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthStage>
      <Link href="/" className="aw-logo rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
        <Image src="/logo.svg" alt="Angel Touch, home" width={140} height={75} className="h-[52px] w-auto" loading="eager" />
      </Link>

      <AuthSwitch />

      <div className="au-view">{children}</div>

      <AuthFoot />
    </AuthStage>
  )
}
