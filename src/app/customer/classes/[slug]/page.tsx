import Link from 'next/link'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { client } from '@/sanity/lib/client'
import { MASTERCLASS_BY_SLUG_QUERY } from '@/sanity/lib/queries'
import { createClient } from '@/lib/supabase/server'
import { getPortalData } from '@/lib/portal'
import { CalendarArt } from '@/components/atoms/PortalArt'
import { PortalClassDetail, type PortalClassDoc } from '@/components/organisms/PortalClassDetail'
import { PortalNotice, portalButton } from '@/components/organisms/PortalNotice'

export const instant = false

/** Customer portal — one class. Same data as the public page, inside the app. */
export default async function CustomerClassPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection()
  const { slug } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect(`/login?redirect=/customer/classes/${slug}`)

  const [cls, { now, isMember, joined }] = await Promise.all([
    client.fetch<PortalClassDoc | null>(MASTERCLASS_BY_SLUG_QUERY, { slug }),
    getPortalData(user.id),
  ])

  if (!cls) {
    return (
      <PortalNotice
        back={{ href: '/customer/classes', label: 'Classes' }}
        art={CalendarArt}
        title="We can't find this class"
        actions={<Link href="/customer/classes?tab=explore" className={portalButton.solid}>See live classes</Link>}
      >
        The link may be old, or the class may have been removed.
      </PortalNotice>
    )
  }

  return <PortalClassDetail cls={cls} joined={joined.some((c) => c._id === cls._id)} isMember={isMember} now={now} />
}
