'use client'

import { useActionState, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { setClassAccessAction } from '@/app/actions/access'

const base = 'h-11 px-5 rounded-xl text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2'
const quiet = `${base} border border-[#dde7dd] bg-white text-[#1e2228] hover:border-[#2e7a3a]/50`

/** The button that gives one customer access to one class, or takes it back after asking. */
export function AdminAccessForm({ customerId, classId, title, joined }: { customerId: string; classId: string; title: string; joined: boolean }) {
  const [state, action, pending] = useActionState(setClassAccessAction, { status: 'idle' })
  const [confirming, setConfirming] = useState(false)
  const forClass = <span className="sr-only"> for {title}</span>

  return (
    <form action={action} onSubmit={() => setConfirming(false)} className="flex flex-col sm:items-end gap-2">
      <input type="hidden" name="customerId" value={customerId} />
      <input type="hidden" name="classId" value={classId} />
      {/* The keys stop React from reusing a clicked button as the next one */}
      {!joined ? (
        <button key="give" type="submit" name="intent" value="give" disabled={pending} className={`${base} bg-[#1e5f2e] hover:bg-[#2e7a3a] text-white`}>
          {pending && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {pending ? 'Saving…' : <>Give access{forClass}</>}
        </button>
      ) : confirming ? (
        <div key="ask" className="flex flex-wrap items-center sm:justify-end gap-2">
          <p className="w-full text-[13px] text-[#1e2228] sm:text-right">Remove this customer from the class?</p>
          <button type="submit" name="intent" value="remove" className={`${base} bg-red-700 hover:bg-red-800 text-white`}>Yes, remove</button>
          <button type="button" onClick={() => setConfirming(false)} className={quiet}>Keep access</button>
        </div>
      ) : (
        <button key="remove" type="button" onClick={() => setConfirming(true)} disabled={pending} className={quiet}>
          {pending && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {pending ? 'Saving…' : <>Remove access{forClass}</>}
        </button>
      )}
      <p aria-live="polite" className={`text-[13px] font-medium empty:hidden ${state.status === 'error' ? 'text-red-700' : 'text-[#1e5f2e]'}`}>
        {pending || confirming ? '' : state.message}
      </p>
    </form>
  )
}
