import { createClient } from '@/lib/supabase/server'
import { requireAdmin } from '@/lib/supabase/auth'
import { connection } from 'next/server'
import { AdminHeader } from '@/components/organisms/AdminBlocks'
import { AdminRecordingList, type AdminRecording } from '@/components/organisms/AdminRecordingList'
import { MirrorArt } from '@/components/atoms/PortalArt'
import { getAllRecordings } from '@/lib/recordings'
import { client } from '@/sanity/lib/client'

export const instant = false

export default async function AdminRecordingsPage() {
  await connection()
  await requireAdmin()
  const supabase = await createClient()

  // 1. Fetch all masterclasses from Sanity (the "Recordings")
  const masterclasses = await client.fetch<{ _id: string; title: string; date?: string }[]>(`
    *[_type == "masterclass"] | order(date desc) {
      _id,
      title,
      date
    }
  `)

  // 2. Fetch Active Memberships count (these users have access to ALL recordings)
  const { count: activeMembersCount } = await supabase
    .from('memberships')
    .select('user_id', { count: 'exact', head: true })
    .eq('status', 'active')
    .gt('expires_at', new Date().toISOString())

  const membershipAccess = activeMembersCount || 0

  // 3. Fetch all confirmed individual enrollments
  const { data: enrollments } = await supabase
    .from('class_enrollments')
    .select('class_id, user_id')
    .eq('status', 'confirmed')

  // Group enrollments by class_id
  const enrollmentsByClass: Record<string, Set<string>> = {}
  if (enrollments) {
    for (const e of enrollments) {
      if (!enrollmentsByClass[e.class_id]) {
        enrollmentsByClass[e.class_id] = new Set()
      }
      enrollmentsByClass[e.class_id].add(e.user_id)
    }
  }

  // 4. Also fetch active membership user IDs to calculate exact distinct total eligible users
  const { data: activeMembers } = await supabase
    .from('memberships')
    .select('user_id')
    .eq('status', 'active')
    .gt('expires_at', new Date().toISOString())

  const activeMemberIds = new Set((activeMembers ?? []).map((m) => m.user_id))

  const { ready, videoIds } = await getAllRecordings()
  const now = new Date()
  const items: AdminRecording[] = masterclasses.map((cls) => {
    const joined = enrollmentsByClass[cls._id] ?? new Set<string>()
    return {
      id: cls._id,
      title: cls.title,
      date: cls.date,
      isPast: !!cls.date && new Date(cls.date) < now,
      videoId: videoIds[cls._id],
      // People who joined plus members, each person counted once
      eligible: new Set([...joined, ...activeMemberIds]).size,
      individual: joined.size,
      members: membershipAccess,
    }
  })

  return (
    <div className="w-full max-w-6xl mx-auto">
      <AdminHeader title="Recordings" description="Add the video link of each past class and see who can watch it." art={items.length ? MirrorArt : undefined} />

      {ready ? (
        <p className="rounded-2xl bg-[#e9f3e9] border border-[#2e7a3a]/30 px-4 sm:px-5 py-3.5 mb-5 text-[14px] leading-relaxed text-[#1e2228]">
          In YouTube, set the video to <strong>Unlisted</strong>, not Private, then paste its link here. Never paste a video link in Sanity: everything there is public.
        </p>
      ) : (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-300 px-4 sm:px-5 py-3.5 mb-5 text-[14px] leading-relaxed text-red-800">
          Recording links can&apos;t be loaded right now. If this is the first time, run <strong>20241001000004_class_recordings.sql</strong> in the Supabase SQL Editor and refresh this page.
        </p>
      )}

      <AdminRecordingList items={items} ready={ready} />
    </div>
  )
}
