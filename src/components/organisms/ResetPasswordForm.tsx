'use client'

import { useActionState, useEffect, useState } from 'react'
import Link from 'next/link'
import { resetPasswordAction, type AuthActionResult } from '@/app/actions/auth'
import { AuthButton, AuthField, AuthHeading, AuthNotice, StrengthStem, passwordStrength } from '@/components/molecules/AuthParts'
import { useScene, useStage } from './AuthStage'

const initialState: AuthActionResult = { success: false }

export function ResetPasswordForm() {
  const [state, action, isPending] = useActionState(resetPasswordAction, initialState)
  const { startle } = useStage()
  const [password, setPassword] = useState('')
  const strength = passwordStrength(password)

  // The sun comes up, and the flower opens, as the password gets stronger
  useScene('/reset-password', {
    sun: isPending ? 0.95 : 0.12 + (password ? 0.12 : 0) + strength * 0.17,
    open: isPending ? 1 : strength * 0.22,
  })

  useEffect(() => {
    if (!state.error && !state.fieldErrors) return
    startle()
    document.getElementById('reset-password')?.focus()
  }, [state, startle])

  return (
    <>
      <AuthHeading text="Choose a new" accent="password">Pick one you don&apos;t use anywhere else.</AuthHeading>

      {state.error && !isPending && (
        <AuthNotice tone="error">
          {state.error}{' '}
          {state.error.includes('expired') && <Link href="/forgot-password" className="font-semibold underline underline-offset-4">Get a new link</Link>}
        </AuthNotice>
      )}

      <form action={action} className="au-form" noValidate>
        <AuthField id="reset-password" name="password" type="password" label="New password" autoComplete="new-password" maxLength={72} value={password} onChange={setPassword} error={state.fieldErrors?.password?.[0]} done={strength > 0} order={4}>
          <StrengthStem value={password} />
        </AuthField>
        <AuthButton pending={isPending} label="Save new password" waiting="Saving…" order={5} />
      </form>
    </>
  )
}
