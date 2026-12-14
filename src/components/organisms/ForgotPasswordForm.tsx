'use client'

import { useActionState, useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { forgotPasswordAction, type AuthActionResult } from '@/app/actions/auth'
import { AuthButton, AuthHeading, AuthNotice, EmailField, LetterSent, authLink, isEmail } from '@/components/molecules/AuthParts'
import { useScene, useStage } from './AuthStage'

const initialState: AuthActionResult = { success: false }

export function ForgotPasswordForm() {
  const [state, action, isPending] = useActionState(forgotPasswordAction, initialState)
  const { email, setEmail, startle } = useStage()
  const [dismissed, setDismissed] = useState<AuthActionResult | null>(null)
  const sent = state.success && state !== dismissed

  // Night: the lotus sleeps, and stirs when an email is typed. The boat carries the letter away.
  useScene('/forgot-password', { open: isEmail(email) ? 0.16 : 0, sent })

  useEffect(() => {
    if (!state.error && !state.fieldErrors) return
    startle()
    document.getElementById('forgot-email')?.focus()
  }, [state, startle])

  if (sent) {
    return (
      <>
        <LetterSent title="Check your" accent="email" email={email}>
          If <strong className="font-semibold text-[#1e2228] break-words">{email}</strong> has an account with us, a link to set a new password is on its way.
        </LetterSent>
        <p className="au-in text-[16px] leading-relaxed text-[#4a4846]" style={{ '--i': 5 } as CSSProperties}>
          Nothing there? Look in your spam folder, or{' '}
          <button type="button" onClick={() => setDismissed(state)} className={authLink}>try another email</button>.
        </p>
        <p className="au-in mt-5 text-[16px]" style={{ '--i': 6 } as CSSProperties}>
          <Link href="/login" className={authLink}>Back to sign in</Link>
        </p>
      </>
    )
  }

  return (
    <>
      <AuthHeading text="Forgot your" accent="password?">It happens. Enter your email and we&apos;ll send you a link to set a new one.</AuthHeading>

      {state.error && !isPending && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <form action={action} className="au-form" noValidate>
        <EmailField id="forgot-email" value={email} onChange={setEmail} error={state.fieldErrors?.email?.[0]} order={4} />
        <AuthButton pending={isPending} label="Send me the link" waiting="Sending…" order={5} />
      </form>

      <p className="au-in mt-5 text-[16px] text-[#4a4846]" style={{ '--i': 6 } as CSSProperties}>
        Remembered it? <Link href="/login" className={authLink}>Back to sign in</Link>
      </p>
    </>
  )
}
