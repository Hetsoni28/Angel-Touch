'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/supabase/auth'
import { createServiceClient } from '@/lib/supabase/server'
import { recordingAccessSchema } from '@/lib/security/validation'
import { client } from '@/sanity/lib/client'
import { parseYouTubeId, youTubeLink } from '@/utils/youtube'

export type RecordingFormState = {
  status: 'idle' | 'saved' | 'removed' | 'error'
  message?: string
  /** What the box should show now */
  link?: string
}

const FAILED = 'We could not save this. Please try again.'

/** Saves or removes the private video link of one class. Admins only. */
export async function saveRecordingAction(_prev: RecordingFormState, formData: FormData): Promise<RecordingFormState> {
  const { user } = await requireAdmin()

  const link = formData.get('link')?.toString().slice(0, 500) ?? ''
  const parsed = recordingAccessSchema.safeParse({ classId: formData.get('classId') })
  if (!parsed.success) return { status: 'error', message: FAILED, link }
  const { classId } = parsed.data

  try {
    const supabase = await createServiceClient()

    if (formData.get('intent') === 'remove') {
      const { error } = await supabase.from('class_recordings').delete().eq('class_id', classId)
      if (error) throw new Error(error.message)
      revalidatePath('/admin/recordings')
      return { status: 'removed', message: 'Recording removed. Customers can no longer watch it here.', link: '' }
    }

    const youtubeId = parseYouTubeId(link)
    if (!youtubeId) {
      return { status: 'error', message: 'Please paste a YouTube video link, like https://youtu.be/…', link }
    }

    const exists = await client.fetch<boolean>(`defined(*[_type == "masterclass" && _id == $classId][0]._id)`, { classId })
    if (!exists) return { status: 'error', message: 'This class is no longer in Sanity. Refresh the page.', link }

    const { error } = await supabase
      .from('class_recordings')
      .upsert({ class_id: classId, youtube_id: youtubeId, updated_by: user.id, updated_at: new Date().toISOString() })
    if (error) throw new Error(error.message)

    revalidatePath('/admin/recordings')
    return { status: 'saved', message: 'Saved.', link: youTubeLink(youtubeId) }
  } catch (err) {
    console.error('[Recordings] Save failed:', err instanceof Error ? err.message : err)
    return { status: 'error', message: FAILED, link }
  }
}
