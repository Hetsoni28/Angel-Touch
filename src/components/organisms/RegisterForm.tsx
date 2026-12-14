'use client'

import { useActionState, useEffect, useState, type CSSProperties } from 'react'
import { registerAction, type AuthActionResult } from '@/app/actions/auth'
import { AuthButton, AuthField, AuthHeading, AuthNotice, EmailField, LetterSent, StrengthStem, authLink, isEmail, passwordStrength } from '@/components/molecules/AuthParts'
import { useScene, useStage } from './AuthStage'

const initialState: AuthActionResult = { success: false }

export function RegisterForm() {
  const [state, action, isPending] = useActionState(registerAction, initialState)
  const [name, setName] = useState('')
  const { email, setEmail, startle } = useStage()
  const [password, setPassword] = useState('')
  // "Use a different email" goes back to the form with everything still filled in
  const [dismissed, setDismissed] = useState<AuthActionResult | null>(null)
  const sent = state.success && state !== dismissed

  const hasName = name.trim().length >= 2
  const strength = passwordStrength(password)

  // The bud comes out of the water with the name and email, and opens with the password
  useScene('/register', {
    rise: sent || isPending ? 1 : 0.1 + (hasName ? 0.45 : 0) + (isEmail(email) ? 0.45 : 0),
    open: sent || isPending ? 1 : strength * 0.2,
    sent,
  })

  useEffect(() => {
    if (!state.error && !state.fieldErrors) return
    startle()
    const bad = state.fieldErrors?.fullName ? 'name' : state.fieldErrors?.password && !state.fieldErrors.email ? 'password' : 'email'
    document.getElementById(`register-${bad}`)?.focus()
  }, [state, startle])

  if (sent) {
    return (
      <>
        <LetterSent title="Check your" accent="email" email={email}>
          We sent a link to <strong className="font-semibold text-[#1e2228] break-words">{email}</strong>. Open it to finish making your account.
        </LetterSent>
        <p className="au-in text-[16px] leading-relaxed text-[#4a4846]" style={{ '--i': 5 } as CSSProperties}>
          Nothing there? Look in your spam folder, or{' '}
          <button type="button" onClick={() => setDismissed(state)} className={authLink}>use a different email</button>.
        </p>
      </>
    )
  }

  return (
    <>
      <AuthHeading text="Join" accent="Angel Touch" brief>One account for your live classes, recordings and membership.</AuthHeading>

      {state.error && !isPending && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <form action={action} className="au-form" noValidate>
        <AuthField id="register-name" name="fullName" type="text" label="Full name" autoComplete="name" maxLength={80} value={name} onChange={setName} error={state.fieldErrors?.fullName?.[0]} done={hasName} order={4} />
        <EmailField id="register-email" value={email} onChange={setEmail} error={state.fieldErrors?.email?.[0]} order={5} />
        <AuthField id="register-password" name="password" type="password" label="Choose a password" autoComplete="new-password" maxLength={72} value={password} onChange={setPassword} error={state.fieldErrors?.password?.[0]} done={strength > 0} order={6}>
          <StrengthStem value={password} />
        </AuthField>
        <AuthButton pending={isPending} label="Create my account" waiting="Making your account…" order={7} />
      </form>
    </>
  )
}
