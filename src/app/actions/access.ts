'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { requireAdmin } from '@/lib/supabase/auth'
import { createServiceClient } from '@/lib/supabase/server'
import { enrollClassSchema } from '@/lib/security/validation'
import { client } from '@/sanity/lib/client'

export type AccessState = { status: 'idle' | 'given' | 'removed' | 'error'; message?: string }

const FAILED = 'We could not save this. Please try again.'
const accessSchema = enrollClassSchema.extend({ customerId: z.string().uuid(), intent: z.enum(['give', 'remove']) })

/**
 * Gives one customer a confirmed place in one class, or takes it back. Admins only.
 * For customers who paid in the salon, by cash or UPI. It never writes a payment:
 * Admin → Payments lists online payments only.
 */
export async function setClassAccessAction(_prev: AccessState, formData: FormData): Promise<AccessState> {
  await requireAdmin()

  const parsed = accessSchema.safeParse({
    customerId: formData.get('customerId'),
    classId: formData.get('classId'),
    intent: formData.get('intent'),
  })
  if (!parsed.success) return { status: 'error', message: FAILED }
  const { customerId, classId, intent } = parsed.data
  const give = intent === 'give'

  try {
    const supabase = await createServiceClient()
    const setStatus = () =>
      supabase
        .from('class_enrollments')
        .update({ status: give ? 'confirmed' : 'cancelled' })
        .eq('user_id', customerId)
        .eq('class_id', classId)
        .select('id')

    // One row per customer and class, so a row that is already there is changed, not added again.
    // Taking access back keeps the row as cancelled: the history is not deleted.
    const { data: changed, error } = await setStatus()
    if (error) throw new Error(error.message)

    if (give && !changed.length) {
      const title = await client.fetch<string | null>(`*[_type == "masterclass" && _id == $classId][0].title`, { classId })
      if (!title) return { status: 'error', message: 'This class is no longer in Sanity. Refresh the page.' }

      const added = await supabase
        .from('class_enrollments')
        .insert({ user_id: customerId, class_id: classId, class_name: title, status: 'confirmed' })
      // 23505: the row was added by someone else a moment ago
      const failed = added.error?.code === '23505' ? (await setStatus()).error : added.error
      if (failed) throw new Error(failed.message)
    }

    revalidatePath('/admin', 'layout')
    return give
      ? { status: 'given', message: 'Access given.' }
      : { status: 'removed', message: 'Access removed.' }
  } catch (err) {
    console.error('[Access] Save failed:', err instanceof Error ? err.message : err)
    return { status: 'error', message: FAILED }
  }
}
