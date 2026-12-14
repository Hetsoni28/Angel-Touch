'use client'

import { useActionState, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { loginAction, type AuthActionResult } from '@/app/actions/auth'
import { AuthButton, AuthField, AuthHeading, AuthNotice, EmailField, authLink, isEmail } from '@/components/molecules/AuthParts'
import { useScene, useStage } from './AuthStage'

const initialState: AuthActionResult = { success: false }

export function LoginForm() {
  const [state, action, isPending] = useActionState(loginAction, initialState)
  const { email, setEmail, startle } = useStage()
  const [password, setPassword] = useState('')
  const params = useSearchParams()
  const reason = params.get('reason')

  // The flower opens as the form is filled in
  useScene('/login', { open: isPending ? 1 : 0.3 + (isEmail(email) ? 0.3 : 0) + (password ? 0.25 : 0) })

  useEffect(() => {
    if (!state.error && !state.fieldErrors) return
    startle()
    document.getElementById(state.fieldErrors?.email ? 'login-email' : 'login-password')?.focus()
  }, [state, startle])

  return (
    <>
      <AuthHeading text="Welcome" accent="back" brief>Sign in to see your classes, recordings and membership.</AuthHeading>

      {reason === 'expired' && <AuthNotice tone="info">You were signed out to keep your account safe. Please sign in again.</AuthNotice>}
      {reason === 'unauthenticated' && <AuthNotice tone="info">Please sign in to open that page.</AuthNotice>}
      {params.get('reset') === 'success' && <AuthNotice tone="good">Your password is changed. Sign in with the new one.</AuthNotice>}
      {params.has('error') && !state.error && (
        <AuthNotice tone="error">
          That email link has expired or was already used. Try signing in, or <Link href="/forgot-password" className="font-semibold underline underline-offset-4">get a new link</Link>.
        </AuthNotice>
      )}
      {state.error && !isPending && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <form action={action} className="au-form" noValidate>
        <input type="hidden" name="redirect" value={params.get('redirect') || ''} />
        <EmailField id="login-email" value={email} onChange={setEmail} error={state.fieldErrors?.email?.[0]} order={4} />
        <AuthField id="login-password" name="password" type="password" label="Password" autoComplete="current-password" value={password} onChange={setPassword} error={state.fieldErrors?.password?.[0]} order={5}>
          <p className="mt-2 text-[15px] text-right">
            <Link href="/forgot-password" className={authLink}>Forgot your password?</Link>
          </p>
        </AuthField>
        <AuthButton pending={isPending} label="Sign in" waiting="Signing you in…" order={6} />
      </form>
    </>
  )
}
