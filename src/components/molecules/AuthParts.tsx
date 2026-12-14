'use client'

import { useState, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'

/* Form parts shared by login, register and the password pages. Styles: (auth)/auth.css */

const at = (i: number) => ({ '--i': i }) as CSSProperties
const link = 'font-semibold text-[#1e5f2e] underline decoration-[#1e5f2e]/35 underline-offset-4 hover:decoration-[#1e5f2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm transition-colors'
export const authLink = link

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

/** The heading rises word by word; `accent` is the word in italic green. `brief` drops the sentence on short screens. */
export function AuthHeading({ text, accent, brief, children }: { text: string; accent: string; brief?: boolean; children: ReactNode }) {
  const words = [...text.split(' ').map((w) => [w, false] as const), ...accent.split(' ').map((w) => [w, true] as const)]
  return (
    <div className="au-head">
      <h1 className="leading-[1.08] tracking-[-0.015em] text-[#1e2228]">
        {words.map(([word, italic], i) => (
          <span key={i}>
            <span className="au-word"><span style={at(i)} className={italic ? 'accent-italic' : undefined}>{word}</span></span>{' '}
          </span>
        ))}
      </h1>
      <p className={`au-in mt-2.5 text-[15.5px] leading-relaxed text-[#4a4846] max-w-[42ch] ${brief ? 'au-brief' : ''}`} style={at(3)}>{children}</p>
    </div>
  )
}

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  /** Filled in correctly: the sprout turns gold */
  done?: boolean
  /** Position in the arriving order */
  order: number
  children?: ReactNode
}

export function AuthField({ id, label, value, onChange, error, done, order, children, type, ...input }: FieldProps) {
  const isPassword = type === 'password'
  const [shown, setShown] = useState(false)
  const [caps, setCaps] = useState(false)

  return (
    <div className="au-in" style={at(order)}>
      <label htmlFor={id} className="block text-[14.5px] leading-5 font-medium text-[#1e2228] mb-1.5">{label}</label>
      <div className="au-box" data-perch="field" data-done={Boolean(done && !error)} data-bad={Boolean(error)}>
        <input
          {...input}
          id={id}
          type={isPassword && shown ? 'text' : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyUp={isPassword ? (e) => setCaps(e.getModifierState('CapsLock')) : undefined}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`au-input ${isPassword ? '!pr-14' : ''}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown(!shown)}
            aria-label={shown ? 'Hide password' : 'Show password'}
            className="absolute right-1.5 inset-y-0 my-auto w-11 h-11 flex items-center justify-center rounded-lg text-[#4a4846] hover:text-[#1e5f2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
          >
            {shown ? <EyeOff className="w-[18px] h-[18px]" aria-hidden="true" /> : <Eye className="w-[18px] h-[18px]" aria-hidden="true" />}
          </button>
        )}
        <span aria-hidden="true" className="au-stem" />
        <svg aria-hidden="true" viewBox="0 0 22 18" className="au-sprout" fill="#b4d2b3" stroke="#1e5f2e" strokeWidth="1.300" strokeLinejoin="round">
          <path d="M1 12C2 4 9 1 16 2C16 8 10 13 1 12Z" />
          <path d="M1 12C6 9 13 10 17 15C12 18 5 17 1 12Z" />
        </svg>
      </div>
      {error && <p id={`${id}-error`} role="alert" className="mt-2.5 text-[14px] text-[#b42318]">{error}</p>}
      {isPassword && caps && !shown && <p className="mt-2.5 text-[14px] text-[#6d4c12]">Caps Lock is on.</p>}
      {children}
    </div>
  )
}

const SLIPS: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com',
  'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com',
}

/** Email box that notices common typing slips, like gmial.com. */
export function EmailField(props: Omit<FieldProps, 'label' | 'type' | 'done' | 'children'>) {
  const [name, domain = ''] = props.value.trim().split('@')
  const right = SLIPS[domain.toLowerCase()]
  return (
    <AuthField {...props} label="Email" type="email" name="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} maxLength={254} done={isEmail(props.value) && !right}>
      {right && (
        <p className="mt-2.5 text-[14px] text-[#4a4846]" aria-live="polite">
          Did you mean{' '}
          <button type="button" onClick={() => props.onChange(`${name}@${right}`)} className={link}>{name}@{right}</button>?
        </p>
      )}
    </AuthField>
  )
}

const PETALS = [-62, 62, -32, 32, 0]

export function AuthButton({ pending, label, waiting, order }: { pending: boolean; label: string; waiting: string; order: number }) {
  return (
    <div className="au-in" style={at(order)}>
      <button type="submit" disabled={pending} aria-busy={pending} className="au-button">
        {pending && (
          <svg viewBox="-16 -19 32 22" className="au-wait w-8" aria-hidden="true" fill="#1e5f2e" stroke="#f6e7c8" strokeWidth="1.400" strokeLinejoin="round">
            {PETALS.map((a) => <path key={a} d="M0 0C-5 -4 -7 -11 0 -17C7 -11 5 -4 0 0Z" style={{ '--a': `${a}deg` } as CSSProperties} />)}
          </svg>
        )}
        {pending ? waiting : label}
      </button>
    </div>
  )
}

/** A message above the form. Errors are read out straight away. */
export function AuthNotice({ tone, children }: { tone: 'error' | 'good' | 'info'; children: ReactNode }) {
  const look = {
    error: 'bg-[#fdf1ef] border-[#b42318]/35 text-[#8f1c13]',
    good: 'bg-[#e9f3e9] border-[#2e7a3a]/35 text-[#1e5f2e]',
    info: 'bg-[#fbf1dc] border-[#d9a650]/60 text-[#5b3f0e]',
  }[tone]
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-[14px] border px-4 py-3.5 mb-6 text-[15px] leading-relaxed ${look} ${tone === 'error' ? 'au-shake' : 'au-in'}`}>
      {children}
    </div>
  )
}

/** 0 to 4. Only the length is required; the rest is advice. */
export function passwordStrength(v: string) {
  if (v.length < 8) return 0
  let score = 1
  if (v.length >= 12) score++
  if (/[a-z]/i.test(v) && /\d/.test(v)) score++
  if (/[^a-z0-9]/i.test(v) || (/[a-z]/.test(v) && /[A-Z]/.test(v))) score++
  return score
}

const WORDS = ['Use 8 characters or more', 'Good enough. Longer is safer', 'Good password', 'Strong password', 'Very strong password']

/** Leaves open along a stem as the password gets stronger. */
export function StrengthStem({ value }: { value: string }) {
  const score = passwordStrength(value)
  return (
    <div className="mt-2 flex items-center gap-3">
      <svg viewBox="0 0 96 24" className="w-24 shrink-0" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 17C22 13 40 20 58 15S84 12 93 14" fill="none" stroke="#1e5f2e" strokeWidth="1.500" />
        {[[12, 15], [33, 16], [54, 16], [75, 13]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path className="au-leaf" data-on={score > i} d="M0 0C-1 -8 6 -13 14 -12C14 -5 8 1 0 0Z" fill={score === 4 ? '#edc179' : '#b4d2b3'} stroke="#1e5f2e" strokeWidth="1.300" />
          </g>
        ))}
      </svg>
      <p className={`text-[14px] ${score ? 'text-[#1e5f2e]' : 'text-[#4a4846]'}`} aria-live="polite">{WORDS[score]}</p>
    </div>
  )
}

/** "Check your email": the letter comes out of its envelope. */
export function LetterSent({ title, accent, email, children }: { title: string; accent: string; email: string; children: ReactNode }) {
  const gmail = /@(gmail|googlemail)\.com$/i.test(email.trim())
  return (
    <div role="status">
      <svg viewBox="0 -14 160 132" className="w-[136px] mb-5 overflow-visible" aria-hidden="true" fill="none" stroke="#1e5f2e" strokeWidth="1.800" strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 56H154V116H14Z" fill="#d5e7d3" stroke="none" />
        <path className="au-letter-flap" d="M10 52L80 6L150 52Z" fill="#faf8f2" />
        <g className="au-letter-card">
          <path d="M28 14H132V96H28Z" fill="#fff" />
          <path d="M46 62H114M46 72H98" strokeWidth="1.400" />
          <g transform="translate(80 50)" strokeWidth="1.400">
            {PETALS.map((a) => <path key={a} d="M0 0C-5 -4 -7 -11 0 -17C7 -11 5 -4 0 0Z" transform={`rotate(${a})`} fill={a ? '#fff' : '#edc179'} />)}
          </g>
        </g>
        <path d="M10 52L80 92L150 52V112H10Z" fill="#faf8f2" />
        <path d="M10 112L64 83M150 112L96 83" strokeWidth="1.400" />
      </svg>
      <AuthHeading text={title} accent={accent}>{children}</AuthHeading>
      {gmail && (
        <a href="https://mail.google.com/" target="_blank" rel="noopener noreferrer" className="au-button au-in !mb-6" style={at(4)}>Open Gmail</a>
      )}
    </div>
  )
}
