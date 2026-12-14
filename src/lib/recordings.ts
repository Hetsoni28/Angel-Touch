/**
 * Private class recordings (Supabase table `class_recordings`).
 * ─────────────────────────────────────────────────────────────────────────────
 * Sanity content is public, so video links are never stored there. Only the
 * service role can read this table, so check the customer's access (or
 * requireAdmin()) before passing a video id to the page.
 *
 * Server-only. A failed read is logged and treated as "no recording yet", so a
 * database problem can never unlock a video or break a page.
 */
import { createServiceClient } from '@/lib/supabase/server'

/** The video id for one class, or null. Never send it on without an access check. */
export async function getRecordingVideoId(classId: string): Promise<string | null> {
  try {
    const supabase = await createServiceClient()
    const { data, error } = await supabase.from('class_recordings').select('youtube_id').eq('class_id', classId).maybeSingle()
    if (error) throw new Error(error.message)
    return data?.youtube_id ?? null
  } catch (err) {
    console.error('[Recordings] Could not read a recording:', err instanceof Error ? err.message : err)
    return null
  }
}

/** Which of these classes have a recording. Ids only, no video links. */
export async function getRecordedClassIds(classIds: string[]): Promise<Set<string>> {
  if (classIds.length === 0) return new Set()
  try {
    const supabase = await createServiceClient()
    const { data, error } = await supabase.from('class_recordings').select('class_id').in('class_id', classIds)
    if (error) throw new Error(error.message)
    return new Set((data ?? []).map((r) => r.class_id))
  } catch (err) {
    console.error('[Recordings] Could not list recordings:', err instanceof Error ? err.message : err)
    return new Set()
  }
}

/** Every saved recording, for the admin screen. `ready` is false when the table can't be read. */
export async function getAllRecordings(): Promise<{ ready: boolean; videoIds: Record<string, string> }> {
  try {
    const supabase = await createServiceClient()
    const { data, error } = await supabase.from('class_recordings').select('class_id, youtube_id')
    if (error) throw new Error(error.message)
    return { ready: true, videoIds: Object.fromEntries((data ?? []).map((r) => [r.class_id, r.youtube_id])) }
  } catch (err) {
    console.error('[Recordings] Could not load recordings:', err instanceof Error ? err.message : err)
    return { ready: false, videoIds: {} }
  }
}
