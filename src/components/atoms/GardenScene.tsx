import type { ReactNode } from 'react'
import { dice, leaf, r, stem } from '@/lib/pen'

/*
 * A herb bed cut open at the soil, so the roots show: "rooted in ancient wisdom", drawn.
 * Above the ground are plants the studio and its classes use; below it lie the old tools,
 * a water pot, a palm-leaf book, a stone khal and a lamp. Colours: .at-garden in
 * globals.css. Decoration only.
 */

const GROUND = 600

function Leaves({ of, ribs = true, fill = 'var(--leaf)' }: { of: ReturnType<typeof leaf>[]; ribs?: boolean; fill?: string }) {
  return (
    <>
      {of.map((l) => <path key={l.d} d={l.d} fill={fill} />)}
      <path d={of.map((l) => l.vein + (ribs ? l.ribs : '')).join('')} strokeWidth="1.1" />
    </>
  )
}

/** Comes up out of the ground in its turn, then moves in the air. */
function Plant({ x, turn, sway = 5.5, children }: { x: number; turn: number; sway?: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${GROUND})`}>
      <g className="gd-grow" style={{ animationDelay: `${0.15 + turn * 0.13}s` }}>
        <g className="gd-sway" style={{ animationDuration: `${sway}s`, animationDelay: `${-turn * 1.3}s` }}>{children}</g>
      </g>
    </g>
  )
}

/* ── The plants ─────────────────────────────────────────────────────────────── */
function Hibiscus() {
  const main = stem(0, 6, -14, -170, 22, -318), left = stem(-6, -120, -60, -160, -78, -236), right = stem(6, -190, 60, -206, 92, -262)
  const on = [
    leaf(main.at(0.2, 62), 70, 25), leaf(main.at(0.28, -66), 64, 23), leaf(main.at(0.5, 64), 66, 24), leaf(main.at(0.62, -60), 70, 25), leaf(main.at(0.8, 60), 56, 20), leaf(main.at(0.88, -64), 50, 18),
    leaf(left.at(0.45, -60), 52, 19), leaf(left.at(0.6, 62), 46, 17), leaf(right.at(0.5, 66), 50, 18), leaf(right.at(0.55, -62), 44, 16),
  ]
  const petal = 'M0 0C-10 -10 -28 -20 -27 -38C-26 -50 -14 -46 -9 -53C-3 -58 4 -52 10 -53C22 -54 29 -42 23 -28C19 -17 8 -10 0 0Z'
  const bloom = (x: number, y: number, s: number, a: number) => (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {[12, 156, 300, 84, 228].map((t) => (
        <g key={t} transform={`rotate(${t})`}>
          <path d={petal} fill="var(--bloom)" />
          <path d="M0 -10C-1 -22 -2 -32 -1 -43M-3 -12C-9 -20 -14 -28 -16 -36M3 -12C8 -20 13 -28 15 -37" strokeWidth="1.1" />
        </g>
      ))}
      <path d="M0 0C14 -6 26 -18 34 -36" stroke="var(--line)" strokeWidth="6" />
      <path d="M0 0C14 -6 26 -18 34 -36" stroke="var(--paper)" strokeWidth="3" />
      <path d="M22 -18l-7 -5M25 -14l8 2M28 -25l-8 -4M31 -21l8 1M34 -36l-4 -7M34 -36l7 -4" strokeWidth="1.3" />
      {[[14, -24], [34, -11], [19, -30], [40, -19], [29, -44], [42, -41]].map(([x1, y1]) => <circle key={x1} cx={x1} cy={y1} r="2.8" fill="var(--gold)" strokeWidth="1.1" />)}
    </g>
  )
  return (
    <>
      <path d={main.d + left.d + right.d} strokeWidth="4" />
      <Leaves of={on} />
      {bloom(24, -322, 1.08, -8)}
      {bloom(-84, -246, 0.72, -40)}
      <path d="M92 -262C82 -272 84 -288 98 -296C106 -284 104 -270 92 -262Z" fill="var(--bloom)" />
      <path d="M90 -258C84 -266 86 -274 92 -278C99 -273 99 -264 92 -258Z" fill="var(--leaf)" />
    </>
  )
}

function Tulsi() {
  const main = stem(0, 6, 6, -110, -4, -206)
  const sides = [stem(1, -62, 40, -84, 54, -142), stem(1, -76, -40, -100, -52, -158), stem(0, -120, 24, -140, 32, -186), stem(0, -130, -22, -150, -28, -194)]
  const spike = (x: number, y: number, h: number, a: number) => (
    <g key={x} transform={`translate(${r(x)} ${r(y)}) rotate(${a})`}>
      <path d={`M0 4V${-h}`} strokeWidth="1.6" />
      {Array.from({ length: Math.floor(h / 8) }, (_, i) => (
        <path key={i} d={`M0 ${-i * 8 - 4}c${-7 + i * 0.5} 1 ${-9 + i * 0.6} -4 ${-7 + i * 0.5} -7c3 0 6 2 ${7 - i * 0.5} 7c1 -5 4 -7 ${7 - i * 0.5} -7c2 3 0 8 ${-7 + i * 0.5} 7Z`} fill="var(--gold)" strokeWidth="1.1" />
      ))}
    </g>
  )
  const on = [
    ...[0.2, 0.42, 0.62, 0.82].flatMap((t) => [leaf(main.at(t, 58), 34 - t * 8, 12), leaf(main.at(t, -58), 34 - t * 8, 12)]),
    ...sides.flatMap((s) => [0.45, 0.72, 0.95].flatMap((t) => [leaf(s.at(t, 60), 30 - t * 8, 10.5), leaf(s.at(t, -60), 30 - t * 8, 10.5)])),
  ]
  return (
    <>
      <path d={main.d + sides.map((s) => s.d).join('')} strokeWidth="2.6" />
      {spike(-4, -204, 58, -2)}{spike(54, -140, 42, 14)}{spike(-52, -156, 42, -14)}{spike(32, -184, 40, 9)}{spike(-28, -192, 40, -9)}
      <Leaves of={on} ribs={false} />
    </>
  )
}

/** Turmeric: broad leaves straight from the ground, and a flower between them. */
function Haldi() {
  const blade = (a: number, len: number, w: number) => leaf({ x: a * 0.16, y: 0, a: a - 90 }, len, w)
  const on = [blade(-44, 168, 25), blade(42, 176, 25), blade(-22, 212, 29), blade(21, 220, 29), blade(-3, 190, 27)]
  return (
    <>
      <Leaves of={on.slice(0, 4)} />
      <g transform="translate(0 -18)">
        <path d="M0 18V-64" strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${-50 - i * 15}C${-18 + i * 2} ${-54 - i * 15} ${-22 + i * 3} ${-68 - i * 15} ${-17 + i * 3} ${-76 - i * 15}C${-8} ${-72 - i * 15} -2 ${-66 - i * 15} 0 ${-58 - i * 15}C2 ${-66 - i * 15} 8 ${-72 - i * 15} ${17 - i * 3} ${-76 - i * 15}C${22 - i * 3} ${-68 - i * 15} ${18 - i * 2} ${-54 - i * 15} 0 ${-50 - i * 15}Z`} fill={i > 2 ? 'var(--bloom)' : 'var(--paper)'} strokeWidth="1.4" />)}
      </g>
    </>
  )
}

function Bhringraj() {
  const stems = [stem(0, 4, -18, -40, -44, -74), stem(0, 4, 2, -50, 6, -104), stem(0, 4, 24, -34, 50, -66)]
  const on = stems.flatMap((s) => [leaf(s.at(0.35, 48), 30, 7), leaf(s.at(0.5, -50), 30, 7), leaf(s.at(0.75, 46), 22, 5.5)])
  return (
    <>
      <path d={stems.map((s) => s.d).join('')} strokeWidth="2.2" />
      <Leaves of={on} ribs={false} />
      {[[-44, -74, 0.9], [6, -104, 1.1], [50, -66, 0.9]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d={Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 2 * Math.PI, b = 0.16; return `M0 0L${r(Math.cos(a - b) * 16)} ${r(Math.sin(a - b) * 16)}Q${r(Math.cos(a) * 20)} ${r(Math.sin(a) * 20)} ${r(Math.cos(a + b) * 16)} ${r(Math.sin(a + b) * 16)}Z` }).join('')} fill="var(--paper)" strokeWidth="1.2" />
          <circle r="6.5" fill="var(--gold)" strokeWidth="1.2" />
        </g>
      ))}
    </>
  )
}

/** Ashwagandha: berries in paper husks; its roots are the part that is used. */
function Ashwagandha() {
  const main = stem(0, 4, -8, -70, 6, -134), a = stem(-3, -40, -36, -56, -50, -92), b = stem(-2, -54, 34, -70, 46, -108)
  const on = [leaf(main.at(0.3, 60), 46, 17), leaf(main.at(0.52, -60), 46, 17), leaf(main.at(0.78, 58), 38, 14), leaf(main.at(0.98, -30), 36, 13), leaf(a.at(0.6, -58), 36, 13), leaf(a.at(1, 8), 34, 12), leaf(b.at(0.55, 62), 36, 13), leaf(b.at(1, 0), 34, 12)]
  return (
    <>
      <path d={main.d + a.d + b.d} strokeWidth="2.8" />
      <Leaves of={on} />
      {[[-22, -58], [12, -82], [-6, -104], [28, -86]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 -8C-11 -6 -12 8 0 15C12 8 11 -6 0 -8Z" fill="var(--paper)" strokeWidth="1.3" />
          <circle cy="4" r="4.6" fill="var(--bloom)" strokeWidth="1.1" />
        </g>
      ))}
    </>
  )
}

/** Saffron: the crocus, with the three threads that are picked. */
function Kesar() {
  const cup = (x: number, h: number, a: number, s: number) => (
    <g key={x} transform={`translate(${x} 0) rotate(${a})`}>
      <path d={`M0 4V${-h}`} strokeWidth="3.4" />
      <g transform={`translate(0 ${-h}) scale(${s})`}>
        <path d="M-4 0C-30 -14 -32 -44 -22 -58C-10 -50 -2 -30 0 -4C2 -30 10 -50 22 -58C32 -44 30 -14 4 0Z" fill="var(--lilac)" />
        <path d="M0 -10C-2 -30 -8 -44 -14 -52M0 -10C0 -32 1 -46 2 -62M0 -10C3 -30 10 -42 17 -48" stroke="var(--bloom)" strokeWidth="3" />
        <path d="M0 2C-14 -10 -16 -40 0 -54C16 -40 14 -10 0 2Z" fill="var(--lilac)" />
        <path d="M0 -6V-42M-4 -10C-7 -20 -7 -30 -4 -38M4 -10C7 -20 7 -30 4 -38" strokeWidth="1" />
      </g>
    </g>
  )
  return (
    <>
      <path d="M-6 4C-20 -30 -38 -52 -62 -58M4 4C14 -34 34 -58 60 -60M-2 4C-10 -40 -20 -66 -34 -86M6 4C12 -40 24 -70 38 -84" stroke="var(--line)" strokeWidth="3.4" />
      {cup(-18, 44, -13, 0.9)}{cup(20, 40, 15, 0.86)}{cup(2, 62, 1, 1.04)}
    </>
  )
}

function Rose() {
  const main = stem(0, 6, 18, -110, -2, -216), side = stem(9, -96, 46, -120, 60, -176), low = stem(8, -60, -36, -84, -56, -128)
  const spray = (s: ReturnType<typeof stem>, t: number, turn: number, k: number) => {
    const at = s.at(t, turn), end = { x: at.x + Math.cos((at.a * Math.PI) / 180) * 46 * k, y: at.y + Math.sin((at.a * Math.PI) / 180) * 46 * k }
    const mid = { x: (at.x + end.x) / 2, y: (at.y + end.y) / 2 }
    return { d: `M${r(at.x)} ${r(at.y)}L${r(end.x)} ${r(end.y)}`, on: [leaf({ ...end, a: at.a }, 34 * k, 13 * k), leaf({ ...mid, a: at.a + 62 }, 28 * k, 11 * k), leaf({ ...mid, a: at.a - 62 }, 28 * k, 11 * k)] }
  }
  const sprays = [spray(main, 0.36, 62, 1), spray(main, 0.5, -64, 1), spray(main, 0.72, 58, 0.85), spray(main, 0.82, -60, 0.8), spray(low, 0.7, -62, 0.8), spray(side, 0.45, 70, 0.8)]
  const bloom = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 22C-22 26 -30 20 -34 12M10 22C22 26 30 20 34 12" fill="none" />
      <path d="M0 26C-30 26 -40 4 -34 -14C-24 -18 -14 -14 -8 -6C-6 -22 4 -32 18 -30C30 -26 38 -12 34 4C30 18 16 26 0 26Z" fill="var(--rose)" />
      <path d="M-34 -14C-30 -30 -12 -38 2 -34C16 -40 32 -32 34 -18C36 -8 34 0 30 8C18 12 6 10 -2 2C-12 8 -28 4 -34 -14Z" fill="var(--rose)" />
      <path d="M-18 -14C-18 -26 -4 -32 6 -28C18 -26 22 -14 16 -6C10 2 -2 2 -8 -4C-12 -10 -8 -18 0 -20C8 -20 12 -14 8 -9C4 -6 0 -8 0 -12" />
    </g>
  )
  return (
    <>
      <path d={main.d + side.d + low.d + sprays.map((s) => s.d).join('')} strokeWidth="2.8" />
      <path d="M10 -70l8 3M9 -40l-8 -2M8 -130l8 2M4 -170l-8 -3" strokeWidth="1.6" />
      <Leaves of={sprays.flatMap((s) => s.on)} />
      {bloom(-2, -238, 1.08)}{bloom(-60, -144, 0.62)}
      <path d="M60 -174C48 -182 50 -202 64 -212C76 -200 76 -182 60 -174ZM62 -208C58 -196 60 -186 62 -178" fill="var(--rose)" />
    </>
  )
}

function Neem() {
  const spray = (x: number, y: number, a: number, s: number, d: number) => (
    <g key={`${x} ${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <g className="gd-hang" style={{ animationDelay: `${d}s` }}>
        <path d="M0 0C4 26 2 54 -2 88" />
        {[10, 24, 38, 52, 66].map((t) => <path key={t} d={`M1 ${t}C-10 ${t - 5} -24 ${t + 1} -32 ${t + 15}C-18 ${t + 18} -6 ${t + 11} 1 ${t}C10 ${t - 6} 24 ${t - 1} 33 ${t + 12}C20 ${t + 16} 8 ${t + 11} 1 ${t}`} fill="var(--leaf)" strokeWidth="1.3" />)}
        <path d="M-2 88C-9 94 -9 104 -4 112C4 106 5 96 -2 88Z" fill="var(--leaf)" strokeWidth="1.3" />
      </g>
    </g>
  )
  return (
    <>
      <path d="M-16 8C-8 -80 -14 -170 -4 -250C-30 -290 -70 -316 -108 -326C-66 -332 -24 -312 2 -282C8 -320 4 -356 -12 -390C18 -366 24 -326 20 -280C44 -316 80 -338 122 -344C86 -320 46 -290 22 -240C14 -160 22 -70 20 8Z" fill="var(--bark)" />
      <path d="M-150 -322C-166 -352 -140 -384 -106 -380C-100 -414 -52 -430 -24 -410C2 -440 58 -436 74 -406C112 -414 148 -388 144 -354C172 -334 160 -296 128 -292C112 -268 74 -266 54 -284C30 -264 -8 -264 -28 -284C-54 -262 -96 -268 -106 -292C-130 -290 -148 -302 -150 -322Z" fill="var(--crown)" strokeWidth="1.6" />
      <path d="M-2 -20C2 -90 -2 -150 6 -220M8 -60C12 -110 8 -160 12 -200" strokeWidth="1.2" />
      {[[-108, -326, 24, 1.15, -1], [-66, -322, 10, 1.25, -2.4], [-12, -390, 14, 1.2, -0.6], [-28, -306, 4, 1, -3.4], [120, -344, -24, 1.15, -2], [80, -328, -12, 1.25, -3], [40, -300, -4, 1, -1.6], [8, -384, -10, 1.1, -2.8], [-92, -372, 18, 1, -1.9], [64, -396, -8, 1.1, -0.9], [104, -376, -18, 1, -2.2], [-52, -400, 12, 1.05, -3.7], [-4, -330, 3, 1.05, -1.3], [26, -352, -5, 1, -2.5]].map(([x, y, a, s, d]) => spray(x, y, a, s, d))}
    </>
  )
}

/* ── Under the ground ───────────────────────────────────────────────────────── */
function rootsOf(x: number, seed: number, count: number, depth: number, spread: number) {
  const roll = dice(seed * 7919)
  const main: string[] = [], fine: string[] = []
  for (let i = 0; i < count; i++) {
    const lean = count === 1 ? 0 : (i / (count - 1)) * 2 - 1
    const len = depth * (1 - Math.abs(lean) * 0.42) * (0.86 + roll() * 0.24)
    let px = x + lean * 7, py = GROUND + 2, a = Math.PI / 2 - lean * spread
    let d = `M${r(px)} ${r(py)}`
    const steps = 6
    for (let k = 0; k < steps; k++) {
      const go = len / steps
      const a1 = a + (roll() - 0.5) * 0.7
      a = a + (Math.PI / 2 - a) * 0.22 + (roll() - 0.5) * 0.5
      const nx = px + Math.cos(a) * go, ny = py + Math.sin(a) * go
      d += `Q${r(px + Math.cos(a1) * go * 0.55)} ${r(py + Math.sin(a1) * go * 0.55)} ${r(nx)} ${r(ny)}`
      if (k > 0) {
        const side = roll() > 0.5 ? 1 : -1, l = go * (0.7 + roll() * 0.8), b = a + side * (0.7 + roll() * 0.4)
        fine.push(`M${r(nx)} ${r(ny)}q${r(Math.cos(b - side * 0.5) * l * 0.5)} ${r(Math.sin(b - side * 0.5) * l * 0.5)} ${r(Math.cos(b) * l)} ${r(Math.sin(b) * l)}`)
      }
      px = nx; py = ny
    }
    main.push(d)
  }
  return { main, fine }
}

const BED = [
  { name: 'Hibiscus', x: 110, plant: Hibiscus, roots: rootsOf(110, 3, 5, 190, 1), sway: 6.4, say: 150 },
  { name: 'Haldi', x: 298, plant: Haldi, roots: rootsOf(298, 23, 4, 92, 1.1), sway: 5.8, say: 366 },
  { name: 'Tulsi', x: 474, plant: Tulsi, roots: rootsOf(474, 11, 5, 150, 1.05), sway: 5.2, say: 530 },
  { name: 'Bhringraj', x: 650, plant: Bhringraj, roots: rootsOf(650, 5, 4, 110, 1.15), sway: 4.4, say: 684 },
  { name: 'Kesar', x: 812, plant: Kesar, roots: rootsOf(812, 8, 5, 74, 1.1), sway: 4.8, say: 852 },
  { name: 'Ashwagandha', x: 958, plant: Ashwagandha, roots: rootsOf(958, 31, 3, 130, 0.8), sway: 5, say: 1006 },
  { name: 'Rose', x: 1190, plant: Rose, roots: rootsOf(1190, 17, 5, 150, 1), sway: 5.6, say: 1240 },
  { name: 'Neem', x: 1430, plant: Neem, roots: rootsOf(1430, 2, 7, 260, 1.15), sway: 9, say: 1486 },
]

function Soil() {
  const roll = dice(4242)
  const grains = Array.from({ length: 90 }, () => [roll() * 1600, GROUND + 26 + roll() * 260, 1 + roll() * 1.8])
  const stones: [number, number, number][] = [[60, 742, 15], [276, 706, 9], [452, 786, 13], [648, 742, 8], [800, 812, 14], [960, 720, 9], [1134, 770, 12], [1330, 700, 8], [1390, 826, 14], [1566, 748, 11], [196, 846, 10], [1010, 856, 9]]
  return (
    <>
      <path d="M-10 602C90 592 170 606 270 600S440 594 540 602S740 606 840 599S1030 595 1130 602S1330 606 1430 598S1560 596 1610 602V910H-10Z" fill="var(--soil-1)" stroke="none" />
      <path d="M-10 676C130 654 250 694 400 678S650 654 800 676S1080 700 1230 674S1480 660 1610 684V910H-10Z" fill="var(--soil-2)" stroke="none" />
      <path d="M-10 788C160 766 300 812 470 792S760 764 930 790S1250 812 1400 786S1540 776 1610 788V910H-10Z" fill="var(--soil-3)" stroke="none" />
      <g fill="var(--root)" stroke="none" opacity="0.32">{grains.map(([x, y, s]) => <circle key={x} cx={r(x)} cy={r(y)} r={r(s)} />)}</g>
      <g fill="var(--soil-1)" stroke="var(--root)" strokeWidth="1.2" strokeOpacity="0.5">
        {stones.map(([x, y, s]) => <path key={x} d={`M${x - s} ${y}C${x - s} ${y - s * 0.9} ${x - s * 0.2} ${y - s} ${x + s * 0.4} ${y - s * 0.8}C${x + s * 1.2} ${y - s * 0.5} ${x + s * 1.2} ${y + s * 0.4} ${x + s * 0.4} ${y + s * 0.6}C${x - s * 0.4} ${y + s * 0.8} ${x - s} ${y + s * 0.6} ${x - s} ${y}Z`} />)}
      </g>
    </>
  )
}

/** What was left there long ago. */
function OldThings() {
  return (
    <g stroke="var(--root)" strokeWidth="1.8" fill="var(--soil-2)">
      {/* a water pot, its neck broken */}
      <g transform="translate(250 824) rotate(-16)">
        <path d="M-16 -44L-8 -38L-2 -46L6 -39L17 -43C16 -36 14 -32 12 -29C36 -22 46 -2 40 18C34 38 18 46 0 46C-18 46 -34 38 -40 18C-46 -2 -36 -22 -12 -29C-14 -33 -15 -37 -16 -44Z" fill="var(--clay)" />
        <path d="M-12 -29H12M-38 -4C-20 4 20 4 38 -4M-41 8C-20 17 20 17 41 8M-32 -4l6 13l7 -10l7 12l7 -11l6 11l7 -12l7 10l6 -13" strokeWidth="1.3" fill="none" />
      </g>
      {/* a palm-leaf book on its cord */}
      <g transform="translate(676 826) rotate(7)">
        <path d="M-84 14H82V24H-84ZM-80 2H86V12H-80ZM-86 -10H80V0H-86Z" fill="var(--gold-deep)" />
        <path d="M-78 -24H88V-12H-78Z" fill="var(--parch)" />
        <path d="M-66 -20c4 -2 6 3 10 0s6 3 10 0s6 3 10 0s6 3 10 0M-10 -20c4 -2 6 3 10 0s6 3 10 0s6 3 10 0M34 -20c4 -2 6 3 10 0s6 3 10 0s6 3 10 0M-66 -15.500h34M-10 -15.500h28M34 -15.500h30" stroke="var(--soil-3)" strokeWidth="1.3" fill="none" />
        <path d="M-22 -28C-26 -10 -18 10 -22 28M24 -28C20 -10 28 10 24 28M-22 28c-6 8 2 12 -4 20M24 28c8 6 2 12 10 16" strokeWidth="2" fill="none" />
      </g>
      {/* the stone khal and its batta */}
      <g transform="translate(1064 810) rotate(9)">
        <path d="M22 -60C28 -64 36 -60 35 -52L16 -8L4 -12Z" fill="var(--stone)" />
        <path d="M-44 -14H44C42 14 28 28 14 32L20 46H-20L-14 32C-28 28 -42 14 -44 -14Z" fill="var(--stone)" />
        <path d="M-50 -22H50V-12H-50Z" fill="var(--stone)" />
        <path d="M-34 2C-16 10 16 10 34 2M-16 40H16" strokeWidth="1.3" fill="none" />
      </g>
      {/* a lamp that is still lit */}
      <g transform="translate(1296 846)">
        <circle className="gd-glow" cy="-28" r="62" fill="url(#gd-lamp)" stroke="none" />
        <path className="ds-flame" d="M2 -14C-8 -22 -5 -32 2 -44C9 -32 12 -22 2 -14Z" fill="#f7a53c" stroke="none" />
        <path d="M-36 -14C-18 -6 18 -6 40 -18C36 8 18 16 0 16C-20 16 -32 6 -36 -14Z" fill="var(--clay)" />
        <path d="M-26 0C-10 8 16 8 30 -2" strokeWidth="1.3" fill="none" />
      </g>
    </g>
  )
}

export function GardenScene() {
  const tufts = [[34, 1], [232, 0.8], [432, 1], [618, 0.8], [786, 0.7], [960, 0.9], [1136, 0.8], [1330, 1.1], [1570, 1]]
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="at-scene gd-scene" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <radialGradient id="gd-lamp"><stop offset="0" stopColor="#f7c56b" stopOpacity="0.6" /><stop offset="1" stopColor="#f7c56b" stopOpacity="0" /></radialGradient>
      </defs>
      {BED.map(({ name, x, plant: Grown, sway }, i) => <Plant key={name} x={x} turn={i} sway={sway}><Grown /></Plant>)}
      {tufts.map(([x, s]) => <path key={x} d={`M${x} 604c-2 ${-16 * s} -8 ${-26 * s} -18 ${-32 * s}M${x + 4} 604c0 ${-20 * s} 0 ${-32 * s} 4 ${-44 * s}M${x + 8} 604c4 ${-14 * s} 10 ${-22 * s} 20 ${-28 * s}`} stroke="var(--leaf-line)" strokeWidth="2.4" />)}

      <Soil />
      <OldThings />

      {/* turmeric fingers, the saffron corm and ashwagandha's thick roots */}
      <g stroke="var(--soil-3)" strokeWidth="1.6">
        <g transform="translate(298 604) scale(0.8) translate(-530 -604)"><path d="M528 604C510 604 500 616 506 630C490 630 474 640 466 656C474 668 490 666 504 654C506 668 498 682 504 694C516 696 526 684 526 668C536 682 552 690 566 684C568 670 556 658 544 650C558 648 572 638 572 624C560 616 548 620 546 618C544 608 538 604 528 604Z" fill="var(--gold)" />
        <path d="M508 634c8 4 16 4 22 2M482 648c3 4 4 8 3 13M506 676c6 1 12 1 17 -1M536 648c-5 4 -8 9 -9 14M556 628c2 5 1 10 -1 14M548 668c-4 3 -7 7 -8 11" fill="none" /></g>
        <g transform="translate(-238 0)"><path d="M1050 604C1030 608 1024 626 1034 640C1042 648 1058 648 1066 640C1076 626 1070 608 1050 604Z" fill="var(--parch)" />
        <path d="M1050 606C1042 618 1040 632 1046 645M1050 606C1060 618 1060 632 1055 645M1029 628C1040 634 1060 634 1071 628" fill="none" strokeWidth="1.1" /></g>
      </g>
      {BED.map(({ name, roots }, i) => (
        <g key={name} stroke={name === 'Ashwagandha' ? 'var(--parch)' : 'var(--root)'}>
          {roots.main.map((d, k) => <path key={d} className="ds-draw" pathLength={1} style={{ animationDelay: `${0.3 + i * 0.12 + k * 0.08}s` }} d={d} strokeWidth={name === 'Ashwagandha' ? 8 : name === 'Neem' ? 5 : 3} />)}
          {roots.fine.map((d, k) => <path key={d} className="ds-draw" pathLength={1} style={{ animationDelay: `${1 + i * 0.12 + k * 0.03}s`, animationDuration: '1.4s' }} d={d} strokeWidth="1.4" />)}
          {/* water, on its way up */}
          <path className="gd-rise" pathLength={100} style={{ animationDelay: `${2.6 + ((i * 5) % 8) * 0.9}s` }} d={roots.main[Math.floor(roots.main.length / 2)]} stroke="var(--gold)" strokeWidth="3" />
        </g>
      ))}

      <g className="gd-names">{BED.map(({ name, say }) => <text key={name} x={say} y="652" className={name === 'Haldi' ? 'max-sm:hidden' : undefined}>{name}</text>)}</g>

      {/* the butterfly from the logo, going from flower to flower */}
      <g className="gd-fly">
        <g className="at-wing">
          <path d="M0 0C-8 -18 -24 -22 -27 -12C-29 -3 -14 2 0 0C-13 2 -19 12 -12 17C-5 20 -2 10 0 0Z" fill="var(--leaf-line)" strokeWidth="1.4" />
          <path d="M0 0C8 -18 24 -22 27 -12C29 -3 14 2 0 0C13 2 19 12 12 17C5 20 2 10 0 0Z" fill="var(--gold)" strokeWidth="1.4" />
        </g>
        <path d="M0 -7V13M0 -7C-2 -13 -5 -15 -8 -16M0 -7C2 -13 5 -15 8 -16" strokeWidth="1.6" />
      </g>
    </svg>
  )
}
