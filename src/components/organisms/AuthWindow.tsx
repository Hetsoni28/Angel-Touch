import type { CSSProperties, ReactNode } from 'react'

/*
 * The lotus pond behind the sign-in pages. It fills the whole screen on every device, and
 * the form stands in front of it in a carved Gujarati doorway. Same hand as PortalArt and
 * SalonArt: one line, one tint printed slightly off it, one touch of gold.
 *
 * Each thing is its own small drawing, placed by (auth)/auth.css, so a phone and a wide
 * monitor get their own arrangement instead of one picture cropped. The page picks the
 * time of day; the form moves the flower, the sun and the little boat.
 */

export type Mood = 'morning' | 'day' | 'night' | 'dawn'
export type Scene = {
  mood: Mood
  /** 0 = closed bud, 1 = full flower */
  open: number
  /** 0 = under the water, 1 = standing clear of it */
  rise: number
  /** 0 = below the horizon, 1 = high */
  sun: number
  /** the leaf boat has set off with the letter */
  sent: boolean
}

const f = (n: number) => n.toFixed(1)
const css = (vars: Record<string, string | number>) => vars as CSSProperties

/** One drawing. `box` is its viewBox; size and place come from its class. */
function Ink({ box, className, children, fit, style }: { box: string; className: string; children: ReactNode; fit?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={box} preserveAspectRatio={fit} className={className} style={style} fill="none" stroke="var(--aw-line)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

/* ── The flower ── */
const petalPath = (l: number, w: number) =>
  `M0 0C${f(-w * 0.75)} ${f(-l * 0.18)} ${f(-w * 1.12)} ${f(-l * 0.64)} 0 ${-l}C${f(w * 1.12)} ${f(-l * 0.64)} ${f(w * 0.75)} ${f(-l * 0.18)} 0 0Z`
const BACK = [-70, 70, -44, 44, -21, 21, 0].map((a) => ({ a, l: 158 - Math.abs(a) * 0.35, w: 36 }))
const FRONT = [-88, 88, -60, 60, -33, 33].map((a) => ({ a, l: 122 - Math.abs(a) * 0.2, w: 33 }))
const HEART = { a: 0, l: 108, w: 34 }

/** Closed petals stand together with a little of each still showing. */
const turn = (a: number, open: number) => `rotate(${f(a * (0.14 + 0.86 * open))}deg) scaleX(${f(0.78 + 0.22 * open)})`

function Petal({ a, l, w, i, open, heart }: { a: number; l: number; w: number; i: number; open: number; heart?: boolean }) {
  return (
    <g className="aw-petal" style={{ transform: turn(a, open), transitionDelay: `${i * 35}ms` }}>
      <path d={petalPath(l, w)} className={heart ? 'aw-gold' : 'aw-paper'} />
      <path
        className="aw-vein" style={{ opacity: Math.min(1, open * 3) }} strokeWidth="1.2"
        d={`M0 ${f(-l * 0.2)}V${f(-l * 0.66)}M${f(-w * 0.24)} ${f(-l * 0.26)}C${f(-w * 0.36)} ${f(-l * 0.42)} ${f(-w * 0.32)} ${f(-l * 0.54)} ${f(-w * 0.2)} ${f(-l * 0.64)}M${f(w * 0.24)} ${f(-l * 0.26)}C${f(w * 0.36)} ${f(-l * 0.42)} ${f(w * 0.32)} ${f(-l * 0.54)} ${f(w * 0.2)} ${f(-l * 0.64)}`}
      />
      {!heart && <path d={`M${f(-w * 0.27)} ${f(-l * 0.86)}Q${f(-w * 0.12)} ${f(-l * 0.95)} 0 ${-l}Q${f(w * 0.12)} ${f(-l * 0.95)} ${f(w * 0.27)} ${f(-l * 0.86)}Q0 ${f(-l * 0.78)} ${f(-w * 0.27)} ${f(-l * 0.86)}Z`} className="aw-gold" strokeWidth="1.2" />}
    </g>
  )
}

function Lotus({ open, rise }: { open: number; rise: number }) {
  return (
    // The drawing ends at the waterline, so the flower can come up from behind it
    <Ink box="-200 -190 400 312" className="aw-lotus">
      <g className="aw-rise" style={{ transform: `translateY(${f((1 - rise) * 250)}px)` }}>
        <g className="aw-sway">
          <path d="M0 0C8 40 -8 84 2 420" strokeWidth="9" />
          <path d="M0 0C8 40 -8 84 2 420" stroke="var(--aw-pad)" strokeWidth="5.5" />
          <g className="aw-misprint" transform="translate(6 6)" stroke="none">
            {BACK.map(({ a, l, w }) => <path key={a} d={petalPath(l, w)} className="aw-petal aw-tint" style={{ transform: turn(a, open) }} />)}
          </g>
          {BACK.map((p, i) => <Petal key={p.a} {...p} i={i} open={open} />)}
          <g className="aw-stamens" style={{ opacity: open > 0.55 ? 1 : 0 }} strokeWidth="1.4">
            <path d="M-30 -78L-23 -42M-18 -88L-13 -46M-6 -94L-4 -48M6 -94L4 -48M18 -88L13 -46M30 -78L23 -42" />
            <path d="M-30 -80h.1M-18 -90h.1M-6 -96h.1M6 -96h.1M18 -90h.1M30 -80h.1" stroke="var(--aw-gold)" strokeWidth="7" />
          </g>
          <Petal {...HEART} i={2} open={open} heart />
          {FRONT.map((p, i) => <Petal key={p.a} {...p} i={i + 2} open={open} />)}
          <path data-perch="flower" d="M0 -152h.1" stroke="none" />
          <path d="M-26 1C-14 12 14 12 26 1C14 -4 -14 -4 -26 1Z" className="aw-leaf" />
        </g>
      </g>
    </Ink>
  )
}

/* ── Small parts ── */
function Pad({ className, flip }: { className: string; flip?: boolean }) {
  return (
    <Ink box="-84 -28 168 60" className={`aw-thing ${className}`}>
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <g className="aw-drift">
          <ellipse cx="4" cy="6" rx="78" ry="23" className="aw-shade" stroke="none" />
          <path d="M0 -3L46 -19C66 -13 78 -5 78 2C78 14 43 23 0 23C-43 23 -78 14 -78 0C-78 -13 -43 -23 0 -23C10 -23 20 -22.5 29 -21.5Z" className="aw-pad" />
          <path d="M0 -3L-60 -11M0 -3L-70 5M0 -3L-38 18M0 -3L4 22M0 -3L44 17M0 -3L72 4M0 -3L-26 -21" strokeWidth="1.1" opacity="0.55" />
        </g>
      </g>
    </Ink>
  )
}

function Bud({ className }: { className: string }) {
  return (
    <Ink box="-30 -104 60 110" className={`aw-thing ${className}`}>
      <g className="aw-sway">
        <path d="M0 4C3 -20 -4 -38 0 -58" strokeWidth="2.6" />
        <g transform="translate(0 -54) scale(0.32)" strokeWidth="5">
          <path d={petalPath(150, 34)} transform="rotate(-15)" className="aw-paper" />
          <path d={petalPath(150, 34)} transform="rotate(15)" className="aw-paper" />
          <path d={petalPath(140, 38)} className="aw-gold" />
        </g>
      </g>
    </Ink>
  )
}

const MARIGOLD = 'M0 -8Q4 -10 5.5 -6Q9.5 -5 8 -1Q10 3 6 5Q5 9 1 8Q-3 10 -5 6Q-9.5 5 -8 1Q-10 -3 -6 -5Q-5 -9 0 -8Z'
const FLAME = 'M0 2C-7 -3 -6 -11 0 -21C6 -11 7 -3 0 2Z'

/** A string of marigolds with a mango leaf at the end, hung from the top of the screen. */
function Ladi({ x, n, i, wide }: { x: number; n: number; i: number; wide?: boolean }) {
  return (
    <div className={`aw-hang ${wide ? 'aw-wide' : ''}`} style={css({ left: `${x}%`, '--i': i })}>
      <Ink box={`-12 0 24 ${n * 17 + 60}`} className="aw-swing" style={{ width: 24, height: n * 17 + 60 }}>
        <path d={`M0 0V${n * 17 + 10}`} strokeWidth="1.2" />
        {Array.from({ length: n }, (_, k) => (
          <path key={k} d={MARIGOLD} transform={`translate(0 ${k * 17 + 12}) rotate(${k * 40})`} className={k % 3 === 2 ? 'aw-paper' : 'aw-gold'} strokeWidth="1.2" />
        ))}
        <path d={`M0 ${n * 17 + 8}C-9 ${n * 17 + 18} -8 ${n * 17 + 32} 0 ${n * 17 + 44}C8 ${n * 17 + 32} 9 ${n * 17 + 18} 0 ${n * 17 + 8}ZM0 ${n * 17 + 14}V${n * 17 + 36}`} className="aw-leaf" strokeWidth="1.2" />
      </Ink>
    </div>
  )
}

function Lamp({ className, i }: { className: string; i: number }) {
  return (
    <div className={`aw-hang ${className}`} style={css({ '--i': i })}>
      <Ink box="-70 0 140 190" className="aw-swing" style={{ width: 140, height: 190 }}>
        <path d="M0 0V74" strokeWidth="5" strokeDasharray="0 7" />
        <circle r="66" cy="112" className="aw-halo" stroke="none" />
        <path d="M0 74C-13 80 -15 88 -11 94H11C15 88 13 80 0 74Z" className="aw-gold" />
        <path d="M-9 94V116M9 94V116" strokeWidth="1.4" />
        <g transform="translate(0 116)"><path d={FLAME} className="aw-flame aw-nightonly" stroke="none" /></g>
        <path d="M-30 114C-28 134 -12 142 0 142C12 142 28 134 30 114C18 121 -18 121 -30 114Z" className="aw-gold" />
        <path d="M-24 126C-12 132 12 132 24 126M0 142V152" strokeWidth="1.3" />
        <path d="M0 152C-5 158 -4 164 0 170C4 164 5 158 0 152Z" className="aw-paper" strokeWidth="1.3" />
      </Ink>
    </div>
  )
}

// left %, flowers, hidden on phones
const STRINGS: [number, number, boolean][] = [
  [4, 7, false], [10, 4, true], [16, 6, false], [22, 3, true], [38, 3, true], [44, 6, true], [50, 4, true], [84, 5, false], [90, 3, true], [96, 7, false],
]
// left % and top % of the open scene (above the door on phones, the whole screen on desktop)
const FLIES: [number, number][] = [[7, 52], [14, 66], [21, 40], [29, 56], [37, 47], [45, 63], [52, 38], [60, 70], [70, 58], [78, 44], [88, 64], [94, 50]]
const GLINTS = [[70, 8], [52, 25], [76, 43], [40, 62], [58, 83], [28, 105], [40, 128], [18, 152]]

export function AuthWindow({ scene }: { scene: Scene }) {
  const { mood, open, rise, sun, sent } = scene

  return (
    <div className="aw" data-mood={mood} aria-hidden="true">
      {/* ── Sky ── */}
      <div className="aw-skybox">
        <Ink box="0 0 1600 200" fit="none" className="aw-cloud"><path d="M0 62Q120 20 330 48T720 40T1080 56T1380 30T1600 54V200H0Z" className="aw-band" stroke="none" /></Ink>
        <div className="aw-sun" style={css({ '--sun': sun })}>
          <Ink box="-100 -100 200 200" className="aw-sunart">
            <circle r="72" className="aw-disc" stroke="none" />
            <circle cx="-4" cy="-4" r="72" />
            <circle r="92" className="aw-rays" strokeWidth="2.4" strokeDasharray="3 13.06" />
          </Ink>
        </div>
        <Ink box="0 -20 60 40" className="aw-birds"><path d="M2 0q7 -8 13 0q6 -8 13 0M34 13q6 -7 11 0q5 -7 11 0M30 -13q5 -6 9 0q4 -6 9 0" strokeWidth="1.6" /></Ink>
        <Ink box="0 0 1600 124" fit="xMidYMax slice" className="aw-bank">
          <path d="M-10 126V92Q24 66 58 84Q84 50 124 70Q158 44 196 74Q240 58 262 92H330Q360 66 396 84Q430 60 466 86Q508 70 534 94H566V126ZM566 126V94H748Q772 70 806 88Q840 52 886 74Q926 40 972 72Q1012 56 1036 88Q1080 66 1112 90H1196Q1226 60 1268 80Q1304 48 1350 72Q1392 52 1424 84Q1476 58 1520 82Q1560 62 1612 92V126Z" className="aw-far" stroke="none" />
          <path d="M124 124V86M124 106L112 94M124 100L137 88M430 124V88M430 108L419 97M926 124V78M926 102L912 89M926 95L941 82M1350 124V84M1350 106L1338 95M1350 100L1363 88" strokeWidth="1.3" opacity="0.6" />
          {/* a chhatri, like the ones around Ahmedabad's old lakes */}
          <g transform="translate(656 122)">
            <path d="M-35 -42H42V4H-35Z" className="aw-band" stroke="none" />
            <path d="M-46 0H46M-41 -6H41M-34 -6V-42M-31 -6V-42M-13 -6V-42M-10 -6V-42M10 -6V-42M13 -6V-42M31 -6V-42M34 -6V-42M-31 -34Q-22 -44 -13 -34M-10 -34Q0 -46 10 -34M13 -34Q22 -44 31 -34" strokeWidth="1.4" />
            <path d="M-43 -42H43L39 -49H-39Z" className="aw-paper" strokeWidth="1.4" />
            <path d="M-31 -49C-34 -71 -14 -82 0 -91C14 -82 34 -71 31 -49Z" className="aw-paper" strokeWidth="1.4" />
            <path d="M0 -91V-104M-3 -97H3M-14 -49C-16 -66 -8 -78 0 -90M14 -49C16 -66 8 -78 0 -90" strokeWidth="1.2" />
            <circle cx="0" cy="-106" r="2.6" className="aw-gold" strokeWidth="1.2" />
          </g>
        </Ink>
      </div>

      {/* ── Water ── */}
      <div className="aw-waterbox">
        <svg className="aw-ripples" fill="none" strokeWidth="1.6" strokeLinecap="round">
          <defs>
            <pattern id="aw-ripple" width="340" height="210" patternUnits="userSpaceOnUse">
              <path d="M30 34q11 -5 22 0t22 0M214 62q9 -5 18 0t18 0M118 112q12 -5 24 0t24 0M282 146q10 -5 20 0t20 0M58 182q8 -4 16 0t16 0" />
            </pattern>
          </defs>
          <rect width="120%" height="100%" fill="url(#aw-ripple)" stroke="none" />
        </svg>
        <Ink box="-80 0 160 160" className="aw-glint">
          {GLINTS.map(([w, y], i) => <path key={y} d={`M${-w} ${y}H${w}`} stroke="var(--aw-sun)" strokeWidth="5" style={css({ '--i': i })} />)}
        </Ink>
      </div>

      <Pad className="aw-p1" />
      <Pad className="aw-p2" flip />
      <Bud className="aw-b1" />

      {/* ── The leaf boat: a lamp and a folded letter ── */}
      <Ink box="-66 -36 132 64" className={`aw-boat ${sent ? 'is-sent' : ''}`}>
        <g className="aw-bob">
          <path d="M-58 2C-40 22 40 22 62 -4C40 6 -34 8 -58 2Z" className="aw-leaf" />
          <path d="M-58 2C-34 10 38 8 62 -4C44 -10 -34 -12 -58 2Z" className="aw-pad" />
          <path d="M-36 -2L-34 -27L6 -30L7 -4Z" className="aw-paper" />
          <path d="M-34 -27L-13 -13L6 -30" strokeWidth="1.4" />
          <circle cx="-13.5" cy="-12.5" r="4" className="aw-gold" strokeWidth="1.2" />
          <path d="M18 -8C19 2 41 2 42 -8C35 -12 25 -12 18 -8Z" className="aw-gold" />
          <g transform="translate(30 -10)"><path d={FLAME} className="aw-flame" stroke="none" /></g>
        </g>
      </Ink>

      <div className="aw-flower">
        <Lotus open={open} rise={rise} />
        <Ink box="-100 -25 200 50" className="aw-ring">
          <ellipse rx="22" ry="5" strokeWidth="1.6" />
          <ellipse rx="22" ry="5" strokeWidth="1.6" style={{ animationDelay: '-1.9s' }} />
        </Ink>
      </div>

      <Pad className="aw-p3 aw-near" />
      <Pad className="aw-p4 aw-near" flip />
      <Bud className="aw-b2" />

      <div className="aw-flies">{FLIES.map(([x, y], i) => <i key={i} style={css({ '--x': x / 100, '--y': y / 100, '--i': i })} />)}</div>

      {/* ── Hung along the top: mango leaves, marigolds and the brass lamp ── */}
      <svg className="aw-toran" fill="none" stroke="var(--aw-line)" strokeWidth="1.2" strokeLinejoin="round">
        <defs>
          <pattern id="aw-leaves" width="44" height="40" patternUnits="userSpaceOnUse">
            <path d="M11 2C3 12 4 24 11 35C18 24 19 12 11 2ZM11 8V28M33 2C25 12 26 24 33 35C40 24 41 12 33 2ZM33 8V28" className="aw-leaf" />
            <path d={MARIGOLD} transform="translate(22 6)" className="aw-gold" />
            <path d={MARIGOLD} transform="translate(0 6)" className="aw-gold" />
            <path d={MARIGOLD} transform="translate(44 6)" className="aw-gold" />
          </pattern>
        </defs>
        <rect width="100%" height="40" fill="url(#aw-leaves)" stroke="none" />
      </svg>
      {STRINGS.map(([x, n, wide], i) => <Ladi key={x} x={x} n={n} i={i} wide={wide} />)}
      <Lamp className="aw-lamp" i={4} />
    </div>
  )
}

/* ── The doorway the form stands in ── */
type Pt = [number, number]
const foils = (from: Pt, c1: Pt, c2: Pt, apex: Pt) => {
  const left = Array.from({ length: 5 }, (_, i): Pt => {
    const t = i / 4, u = 1 - t
    const at = (k: 0 | 1) => u ** 3 * from[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t ** 3 * apex[k]
    return [at(0), at(1)]
  })
  const all = [...left, ...left.slice(0, -1).map(([x, y]): Pt => [500 - x, y]).reverse()]
  return `M${f(all[0][0])} ${f(all[0][1])}` + all.slice(1).map(([x, y], i) => {
    const r = f(Math.hypot(x - all[i][0], y - all[i][1]) * 0.6)
    return `A${r} ${r} 0 0 1 ${f(x)} ${f(y)}`
  }).join('')
}
const OUTER = foils([2, 140], [2, 58], [150, 72], [250, 22])
const INNER = foils([14, 140], [14, 70], [158, 85], [250, 38])

export function Doorway({ children }: { children: ReactNode }) {
  return (
    <div className="aw-door">
      <svg viewBox="0 0 500 140" className="aw-arch" fill="none" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={OUTER} stroke="var(--art-gold)" strokeWidth="6" transform="translate(4 3)" vectorEffect="non-scaling-stroke" />
        <path d={`${OUTER}V142H2Z`} fill="var(--neutral-ivory)" />
        <path d={OUTER} className="aw-drawn" pathLength={1} stroke="var(--art-line)" strokeWidth="2" />
        <path d={INNER} className="aw-drawn" pathLength={1} stroke="var(--art-line)" strokeWidth="1" />
        {/* the little brass pot on top of every temple and gate */}
        <path d="M250 22V16M243 16H257M250 16C241 12 242 5 250 4C258 5 259 12 250 16ZM250 4V-5" stroke="var(--art-line)" strokeWidth="1.6" fill="var(--art-gold)" />
      </svg>
      <div className="aw-doorbody">{children}</div>
    </div>
  )
}
