'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { z } from 'zod'

// ── Validation schemas ────────────────────────────────────────

const RegisterSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(80, 'Full name is too long'),
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password is too long'),
})

const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

// ── Types ─────────────────────────────────────────────────────

export type AuthActionResult = {
  success: boolean
  message?: string        // success message (e.g. check your email)
  error?: string          // global error message
  fieldErrors?: Record<string, string[]>
}

// ── Errors ────────────────────────────────────────────────────

/** Turns a Supabase auth error into plain words; the original goes to the server log only. */
function friendlyAuthError(error: { name: string; message: string; code?: string }): string {
  switch (error.code) {
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit':
      return 'Too many attempts. Please wait a few minutes and try again.'
    case 'same_password':
      return 'Your new password must be different from your old one.'
    case 'weak_password':
      return 'Please choose a stronger password.'
    case 'email_address_invalid':
      return 'Please enter a valid email address'
    case 'session_not_found':
    case 'session_expired':
      return 'This reset link has expired. Please request a new one.'
  }
  if (error.name === 'AuthSessionMissingError') {
    return 'This reset link has expired. Please request a new one.'
  }
  console.error('[Auth]', error.code ?? error.name, error.message)
  return 'Something went wrong. Please try again.'
}

// ── Register ──────────────────────────────────────────────────

/**
 * Registers a new customer.
 *
 * Flow (with email confirmation ON):
 *   1. Validate input
 *   2. Create Supabase Auth user
 *   3. Supabase sends confirmation email automatically
 *   4. User must click the link — cannot login until verified
 *   5. DB trigger auto-creates profile on email confirmation
 *
 * Role is always CUSTOMER (is_admin = FALSE) — set by DB trigger.
 */
export async function registerAction(
  _prevState: AuthActionResult,
  formData: FormData
): Promise<AuthActionResult> {
  const rawData = {
    fullName: formData.get('fullName') as string,
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const parsed = RegisterSchema.safeParse(rawData)
  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const { fullName, email, password } = parsed.data
  const supabase = await createClient()

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes('localhost'))
    // Auth emails must always link over https, even if the env value was entered as http://
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '').replace(/^http:\/\//, 'https://')
    : 'https://www.angeltouch.in'

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      // After clicking the confirmation link, user is redirected here
      emailRedirectTo: `${siteUrl}/auth/callback`,
    },
  })

  if (error) {
    if (error.message.toLowerCase().includes('already registered')) {
      return {
        success: false,
        error: 'An account with this email already exists. Please sign in.',
      }
    }
    return { success: false, error: friendlyAuthError(error) }
  }

  // Don't redirect immediately — user must verify email first
  return {
    success: true,
    message: `We've sent a confirmation link to ${email}. Please check your inbox and click the link to activate your account.`,
  }
}

// ── Login ─────────────────────────────────────────────────────

/**
 * Signs in an existing user.
 * Supabase will automatically reject login if email is not confirmed.
 */
export async function loginAction(
  _prevState: AuthActionResult,
  formData: FormData
): Promise<AuthActionResult> {
  const rawData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const parsed = LoginSchema.safeParse(rawData)
  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const { email, password } = parsed.data
  const supabase = await createClient()

  const { data: signInData, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    // Supabase returns "Email not confirmed" if user hasn't verified
    if (error.message.toLowerCase().includes('email not confirmed')) {
      return {
        success: false,
        error: 'Please verify your email first. Check your inbox for the confirmation link.',
      }
    }
    // Generic message — never reveal which field was wrong
    return {
      success: false,
      error: 'Invalid email or password. Please try again.',
    }
  }

  const redirectUrl = formData.get('redirect') as string | null

  // Read role from DB — never from client.
  // Filter by id: admins can read every profile via RLS, so an unfiltered
  // .single() returns multiple rows, errors, and the admin redirect is skipped.
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', signInData.user.id)
    .maybeSingle()

  if (profile?.is_admin) {
    redirect('/admin')
  }

  if (redirectUrl && redirectUrl.startsWith('/') && !redirectUrl.startsWith('//')) {
    redirect(redirectUrl)
  }

  redirect('/account')
}

// ── Logout ────────────────────────────────────────────────────

export async function logoutAction(): Promise<void> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}


const ForgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

export async function forgotPasswordAction(
  _prevState: AuthActionResult,
  formData: FormData
): Promise<AuthActionResult> {
  const email = formData.get('email') as string
  const parsed = ForgotPasswordSchema.safeParse({ email })

  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes('localhost'))
    // Auth emails must always link over https, even if the env value was entered as http://
    ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '').replace(/^http:\/\//, 'https://')
    : 'https://www.angeltouch.in'

  const supabase = await createClient()
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    // Go through /auth/callback so the one-time ?code= is exchanged for a
    // session first — otherwise updateUser() on /reset-password fails with
    // "Auth session missing".
    redirectTo: `${siteUrl}/auth/callback?next=/reset-password`,
  })

  if (error) {
    return { success: false, error: friendlyAuthError(error) }
  }

  return {
    success: true,
    message: 'Check your email for the password reset link.',
  }
}

const ResetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(72, 'Password is too long'),
})

export async function resetPasswordAction(
  _prevState: AuthActionResult,
  formData: FormData
): Promise<AuthActionResult> {
  const password = formData.get('password') as string
  const parsed = ResetPasswordSchema.safeParse({ password })

  if (!parsed.success) {
    return {
      success: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  })

  if (error) {
    return { success: false, error: friendlyAuthError(error) }
  }

  redirect('/login?reset=success')
}
