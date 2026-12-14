'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const ProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(80, 'Full name is too long'),
  // Optional. Digits with the usual separators, 7–15 digits in total.
  phone: z
    .string()
    .trim()
    .max(25, 'Phone number is too long')
    .refine((v) => {
      const digits = v.replace(/\D/g, '').length
      return v === '' || (/^\+?[\d\s().-]+$/.test(v) && digits >= 7 && digits <= 15)
    }, 'Please enter a valid phone number'),
})

export type UpdateProfileResult = {
  success: boolean
  error?: string
  /** What the customer typed, so a failed save doesn't clear the form */
  values?: { fullName: string; phone: string }
}

export async function updateProfileAction(_prevState: UpdateProfileResult, formData: FormData): Promise<UpdateProfileResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    return { success: false, error: 'Your session has expired. Please sign in again.' }
  }

  const values = {
    fullName: formData.get('fullName')?.toString().slice(0, 200) ?? '',
    phone: formData.get('phone')?.toString().slice(0, 200) ?? '',
  }
  const parsed = ProfileSchema.safeParse(values)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message, values }
  }
  const { fullName, phone } = parsed.data

  const { error } = await supabase
    .from('profiles')
    .update({ 
      full_name: fullName,
      phone: phone,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id)

  if (error) {
    console.error('[Profile] Update failed:', error.message)
    return { success: false, error: 'We could not save your details. Please try again.', values }
  }

  revalidatePath('/customer/profile')
  return { success: true, values: parsed.data }
}
