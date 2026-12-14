'use client'

import { useActionState, useState } from 'react'
import { ExternalLink, Loader2 } from 'lucide-react'
import { saveRecordingAction } from '@/app/actions/recordings'

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2'
const quiet = `h-11 px-4 rounded-xl border border-[#dde7dd] bg-white text-[14px] font-medium text-[#1e2228] hover:border-[#2e7a3a]/50 transition-colors ${focus}`

/** The box on Admin → Recordings where the private YouTube link of one class is pasted. */
export function AdminRecordingForm({ classId, title, savedLink }: { classId: string; title: string; savedLink: string }) {
  const [state, action, pending] = useActionState(saveRecordingAction, { status: 'idle' })
  const [confirming, setConfirming] = useState(false)
  const inputId = `link-${classId}`

  return (
    <form action={action} onSubmit={() => setConfirming(false)}>
      <input type="hidden" name="classId" value={classId} />
      <label htmlFor={inputId} className="block text-[13px] font-medium text-[#4a4846] mb-1.5">
        YouTube link <span className="sr-only">for {title}</span>
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          id={inputId}
          name="link"
          type="text"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          maxLength={500}
          defaultValue={state.link ?? savedLink}
          placeholder="https://youtu.be/…"
          aria-describedby={state.message ? `${inputId}-message` : undefined}
          aria-invalid={state.status === 'error' || undefined}
          className="w-full sm:w-auto sm:flex-1 min-w-0 h-11 shrink-0 sm:shrink px-3.5 rounded-xl bg-white border border-[#dde7dd] text-[16px] sm:text-[14px] text-[#1e2228] placeholder-[#a3a69f] focus:outline-none focus:border-[#2e7a3a] focus:ring-2 focus:ring-[#2e7a3a]/20 transition"
        />
        <button
          type="submit"
          name="intent"
          value="save"
          disabled={pending}
          className={`h-11 px-6 rounded-xl bg-[#1e5f2e] hover:bg-[#2e7a3a] disabled:bg-[#6b6e68] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors ${focus}`}
        >
          {pending && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {pending ? 'Saving…' : 'Save'}
        </button>
      </div>

      <div aria-live="polite">
        {state.message && !pending && (
          <p id={`${inputId}-message`} className={`mt-2 text-[13px] font-medium ${state.status === 'error' ? 'text-red-700' : 'text-[#1e5f2e]'}`}>
            {state.message}
          </p>
        )}
      </div>

      {savedLink && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {/* The keys matter: without them React turns the clicked Remove button into the
              submit button mid-click, and the link is removed without asking. */}
          {confirming ? (
            <>
              <p className="w-full sm:w-auto text-[13px] text-[#1e2228] sm:mr-1">Remove this recording for customers?</p>
              <button key="confirm" type="submit" name="intent" value="remove" disabled={pending} className={`h-11 px-4 rounded-xl bg-red-700 hover:bg-red-800 text-white text-[14px] font-medium transition-colors ${focus}`}>
                Yes, remove
              </button>
              <button key="keep" type="button" onClick={() => setConfirming(false)} className={quiet}>Keep it</button>
            </>
          ) : (
            <>
              <a href={savedLink} target="_blank" rel="noopener noreferrer" className={`${quiet} inline-flex items-center gap-2`}>
                Open video <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button key="remove" type="button" onClick={() => setConfirming(true)} className={quiet}>Remove</button>
            </>
          )}
        </div>
      )}
    </form>
  )
}
