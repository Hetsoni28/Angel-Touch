import type { ReactNode } from 'react'
import { dice, leaf, r, stem, weave } from '@/lib/pen'

/*
 * The shop: a wall of shelves with its oils, jars, soaps and a brass scale, an awning
 * over it and a ladder that runs along a rail. The signboard with the words hangs in
 * front (organisms/ShopHero). Colours: .at-shop in globals.css. Decoration only.
 */

const THIN = 1.4
/** Where things stand */
const TOP = 262, MID = 464, LOW = 676

type Put = { x: number; y: number }
const On = ({ x, y, children }: Put & { children: ReactNode }) => <g transform={`translate(${x} ${y})`}>{children}</g>

const LABEL_LEAF = 'M0 -9C-7 -4 -7 4 0 9C7 4 7 -4 0 -9ZM0 -5V12'

/** Dropper bottle */
function Dropper({ x, y, h = 78, fill = 'var(--amber)' }: Put & { h?: number; fill?: string }) {
  return (
    <On x={x} y={y}>
      <path d={`M-22 0V${-h + 16}C-22 ${-h + 4} -10 ${-h + 4} -10 ${-h - 4}V${-h - 8}H10V${-h - 4}C10 ${-h + 4} 22 ${-h + 4} 22 ${-h + 16}V0Z`} fill={fill} />
      <path d={`M-12 ${-h - 8}V${-h - 24}H12V${-h - 8}Z`} fill="var(--dark)" />
      <path d={`M-7 ${-h - 24}V${-h - 36}C-7 ${-h - 46} 7 ${-h - 46} 7 ${-h - 36}V${-h - 24}Z`} fill="var(--clay)" />
      <path d={`M-22 ${-h * 0.62}H22V-12H-22Z`} fill="var(--paper)" strokeWidth={THIN} />
      <g transform={`translate(0 ${r(-h * 0.36 - 2)})`}><path d={LABEL_LEAF} fill="var(--leaf)" strokeWidth="1.2" /></g>
    </On>
  )
}

/** Tall oil bottle with a cork, hibiscus or herbs inside; the oil moves a little. */
function Oil({ x, y, h = 118, inside = 'herb' }: Put & { h?: number; inside?: 'herb' | 'petal' }) {
  const id = `sh-oil-${x}-${y}`
  const glass = `M-24 0V${-h + 34}C-24 ${-h + 18} -9 ${-h + 16} -9 ${-h + 4}V${-h - 8}H9V${-h + 4}C9 ${-h + 16} 24 ${-h + 18} 24 ${-h + 34}V0Z`
  const s = stem(0, -6, inside === 'herb' ? 8 : -6, -h * 0.4, 0, -h * 0.66)
  return (
    <On x={x} y={y}>
      <clipPath id={id}><path d={glass} /></clipPath>
      <path d={glass} fill="var(--glass)" />
      <g clipPath={`url(#${id})`}><path className="sh-slosh" d={`M-40 10V${-h + 46}H40V10Z`} fill="var(--oil)" stroke="none" /></g>
      <path d={s.d} strokeWidth={THIN} />
      {[0.2, 0.42, 0.64, 0.86].flatMap((t) => [leaf(s.at(t, 50), 18, 6), leaf(s.at(t, -50), 18, 6)]).map((l) => <path key={l.d} d={l.d} fill={inside === 'herb' ? 'var(--leaf)' : 'var(--clay)'} strokeWidth="1.1" />)}
      <path d={glass} />
      <path d={`M-8 ${-h - 8}V${-h - 22}H8V${-h - 8}Z`} fill="var(--wood)" />
      <path d={`M-17 ${-h + 46}V-14`} stroke="#fff" strokeOpacity="0.7" strokeWidth="2.4" />
    </On>
  )
}

/** Jar with a cloth tied over it */
function Jar({ x, y, w = 62, h = 66, fill = 'var(--glass)', full = 'var(--clay)' }: Put & { w?: number; h?: number; fill?: string; full?: string }) {
  const a = w / 2
  return (
    <On x={x} y={y}>
      <path d={`M${-a} -8V${-h + 10}C${-a} ${-h} ${-a + 6} ${-h} ${-a + 8} ${-h - 6}H${a - 8}C${a - 6} ${-h} ${a} ${-h} ${a} ${-h + 10}V-8C${a} -2 ${a - 4} 0 ${a - 8} 0H${-a + 8}C${-a + 4} 0 ${-a} -2 ${-a} -8Z`} fill={fill} />
      <path d={`M${-a + 2} -8V${r(-h * 0.62)}C${r(-a * 0.5)} ${r(-h * 0.7)} ${r(a * 0.3)} ${r(-h * 0.56)} ${a - 2} ${r(-h * 0.64)}V-8C${a - 2} -3 ${a - 4} -2 ${a - 8} -2H${-a + 8}C${-a + 4} -2 ${-a + 2} -3 ${-a + 2} -8Z`} fill={full} stroke="none" />
      <path d={`M${-a + 4} ${-h - 4}C${-a + 4} ${-h - 24} ${a - 4} ${-h - 24} ${a - 4} ${-h - 4}L${a + 5} ${-h + 10}L${r(a * 0.55)} ${-h + 4}L${r(a * 0.1)} ${-h + 12}L${r(-a * 0.4)} ${-h + 4}L${-a - 5} ${-h + 10}Z`} fill="var(--cloth)" />
      <path d={`M${-a + 4} ${-h - 4}C${r(-a * 0.4)} ${-h} ${r(a * 0.4)} ${-h} ${a - 4} ${-h - 4}M${-a + 12} ${-h - 11}h.1M${-a + 24} ${-h - 15}h.1M${a - 20} ${-h - 14}h.1M${a - 10} ${-h - 10}h.1`} strokeWidth="2" />
    </On>
  )
}

/** Balm tins in a pile */
function Tins({ x, y, n = 3 }: Put & { n?: number }) {
  const fills = ['var(--paper)', 'var(--gold)', 'var(--leaf)', 'var(--clay)']
  return (
    <On x={x} y={y}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${[0, 5, -3, 2][i % 4]} ${-i * 21})`}>
          <path d="M-32 0V-18H32V0Z" fill={fills[i % 4]} /><path d="M-34 -14H34V-21H-34Z" fill={fills[i % 4]} />
          <path d="M-20 -6h40" strokeWidth={THIN} />
        </g>
      ))}
    </On>
  )
}

/** Soap, cut and stacked */
function Soaps({ x, y }: Put) {
  const bar = (bx: number, by: number, fill: string) => (
    <g key={`${bx}${by}`}><path d={`M${bx} ${by}V${by - 20}H${bx + 46}V${by}Z`} fill={fill} /><path d={`M${bx + 9} ${by - 20}V${by}M${bx + 37} ${by - 20}V${by}`} strokeWidth={THIN} /><path d={`M${bx + 9} ${by - 13}H${bx + 37}M${bx + 9} ${by - 7}H${bx + 37}`} strokeWidth="1" /></g>
  )
  return <On x={x} y={y}>{[bar(-50, 0, 'var(--leaf)'), bar(2, 0, 'var(--gold)'), bar(-24, -21, 'var(--paper)')]}</On>
}

/** Clay pot and a brass lota */
function Pot({ x, y, brass = false }: Put & { brass?: boolean }) {
  return (
    <On x={x} y={y}>
      <path d="M-16 -58C-12 -50 -14 -46 -18 -43C-40 -36 -44 -14 -30 0H30C44 -14 40 -36 18 -43C14 -46 12 -50 16 -58Z" fill={brass ? 'var(--gold)' : 'var(--clay)'} />
      <path d="M-22 -58H22V-65H-22Z" fill={brass ? 'var(--gold)' : 'var(--clay)'} />
      <path d={brass ? 'M-36 -24C-18 -17 18 -17 36 -24M-35 -16C-18 -9 18 -9 35 -16' : 'M-36 -24l8 8l9 -9l9 10l10 -11l9 11l10 -10l8 8l9 -8'} strokeWidth={THIN} />
    </On>
  )
}

/** A plant in a tin */
function Potted({ x, y }: Put) {
  const s = [stem(0, -40, -14, -74, -36, -92), stem(0, -40, 4, -84, 2, -120), stem(0, -40, 18, -72, 40, -86)]
  return (
    <On x={x} y={y}>
      <g className="sh-sway">
        <path d={s.map((v) => v.d).join('')} strokeWidth={THIN} />
        {s.flatMap((v) => [0.4, 0.7, 1].flatMap((t) => [leaf(v.at(t, 48), 26, 8.5), leaf(v.at(t, -48), 26, 8.5)])).map((l) => <path key={l.d} d={l.d + l.vein} fill="var(--leaf)" strokeWidth="1.2" />)}
      </g>
      <path d="M-28 -44H28L22 0H-22Z" fill="var(--paper)" /><path d="M-26 -30H26M-24 -14H24" strokeWidth={THIN} />
    </On>
  )
}

/** A basket of petals */
function Petals({ x, y }: Put) {
  const roll = dice(77)
  return (
    <On x={x} y={y}>
      {Array.from({ length: 15 }, (_, i) => { const px = r((i % 8) * 13 - 46 + roll() * 6), py = r(-42 - (i > 7 ? 10 : 0) - roll() * 6); return <path key={i} transform={`translate(${px} ${py}) rotate(${r(roll() * 180)})`} d="M0 10C-9 6 -9 -6 0 -10C9 -6 9 6 0 10Z" fill={['var(--clay)', 'var(--gold)', 'var(--rose)'][i % 3]} strokeWidth="1.2" /> })}
      <path d="M-62 -40H62L48 0H-48Z" fill="var(--wood)" />
      <path d={weave((y) => -62 + (y + 40) * 0.35, (y) => 62 - (y + 40) * 0.35, -31, -4)} strokeWidth={THIN} />
    </On>
  )
}

/** The brass scale: leaves on one side, weights on the other; it never quite settles. */
function Scale({ x, y }: Put) {
  const pan = (side: number, load: ReactNode) => (
    <g transform={`translate(${side * 66} -118)`}>
      <g className="sh-pan">
        <path d="M0 0L-30 54M0 0L30 54" strokeWidth={THIN} />
        <path d="M-36 54H36C32 72 16 78 0 78S-32 72 -36 54Z" fill="var(--gold)" />
        {load}
      </g>
    </g>
  )
  return (
    <On x={x} y={y}>
      <path d="M-34 0C-34 -10 -14 -14 -7 -18V-112H7V-18C14 -14 34 -10 34 0Z" fill="var(--gold)" />
      <g className="sh-beam">
        <path d="M-70 -114C-40 -124 -20 -128 0 -128S40 -124 70 -114L70 -120C40 -134 20 -138 0 -138S-40 -134 -70 -120Z" fill="var(--gold)" />
        {pan(-1, <path d="M-24 54C-26 42 -16 36 -10 42C-8 30 6 30 8 40C14 34 26 42 22 54ZM-12 42l4 10M8 40l-3 12" fill="var(--leaf)" strokeWidth={THIN} />)}
        {pan(1, <path d="M-18 54V38H-2V54ZM4 54V30H20V54ZM-13 38V33H-7V38ZM9 30V25H15V30Z" fill="var(--dark)" strokeWidth={THIN} />)}
      </g>
      <circle cy="-133" r="9" fill="var(--gold)" /><circle cy="-133" r="3" fill="var(--line)" />
    </On>
  )
}

/** Folded towels */
const Towels = ({ x, y }: Put) => (
  <On x={x} y={y}>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${i === 1 ? 3 : 0} ${-i * 19})`}><path d="M-44 0C-50 0 -50 -18 -44 -18H42C47 -18 47 0 42 0Z" fill={['var(--paper)', 'var(--rose)', 'var(--leaf)'][i]} /><path d="M-40 -9H40" strokeWidth={THIN} /></g>)}
  </On>
)

/** The striped awning, along the top of the page on every screen */
export function Awning() {
  const w = 80
  return (
    <svg viewBox="0 0 1600 106" preserveAspectRatio="xMidYMin slice" className="sh-awning" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
      <path d="M-40 -10H1640V14H-40Z" fill="var(--dark)" />
      {Array.from({ length: 21 }, (_, i) => {
        const x = -40 + i * w
        return (
          <g key={x} fill={i % 2 ? 'var(--paper)' : 'var(--awning)'}>
            <path d={`M${x} 14H${x + w}V62H${x}Z`} />
            <g transform={`translate(${x} 62)`}><path className="sh-flap" style={{ animationDelay: `${r(-i * 0.31)}s` }} d={`M0 0H${w}V10C${w} 34 ${w * 0.72} 42 ${w / 2} 42S0 34 0 10Z`} /></g>
          </g>
        )
      })}
    </svg>
  )
}

function Ladder() {
  return (
    <g className="sh-ladder">
      <path d="M-34 118L-58 742M30 118L54 742" strokeWidth="11" stroke="var(--line)" />
      <path d="M-34 118L-58 742M30 118L54 742" strokeWidth="7" stroke="var(--ladder)" />
      {Array.from({ length: 9 }, (_, i) => { const y = 168 + i * 66, k = (y - 118) / 624; return <path key={y} d={`M${r(-34 - 24 * k)} ${y}H${r(30 + 24 * k)}V${y + 9}H${r(-34 - 24 * k)}Z`} fill="var(--ladder)" strokeWidth={THIN} /> })}
      <path d="M-34 132V112C-34 102 -22 102 -22 112M30 132V112C30 102 42 102 42 112" strokeWidth="4" />
      <circle cx="-58" cy="742" r="8" fill="var(--dark)" /><circle cx="54" cy="742" r="8" fill="var(--dark)" />
    </g>
  )
}

export function ShelfScene() {
  const shelf = (y: number) => (
    <g key={y}>
      <path d={`M-10 ${y}H1610V${y + 14}H-10Z`} fill="var(--wood)" />
      <path d={[40, 420, 800, 1180, 1560].map((x) => `M${x} ${y + 14}V${y + 44}C${x - 4} ${y + 32} ${x - 14} ${y + 22} ${x - 26} ${y + 14}Z`).join('')} fill="var(--wood)" strokeWidth={THIN} />
    </g>
  )
  return (
    <svg viewBox="0 0 1600 780" preserveAspectRatio="xMidYMax slice" className="at-scene sh-scene" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M-10 752H1610V790H-10Z" fill="var(--floor)" />
      <path d="M-10 118H1610" strokeWidth="5" />
      {[TOP, MID, LOW].map(shelf)}

      {/* top shelf */}
      <Dropper x={44} y={TOP} /><Dropper x={98} y={TOP} h={62} fill="var(--leaf)" />
      <Jar x={170} y={TOP} full="var(--gold)" /><Oil x={240} y={TOP} h={100} />
      <Tins x={314} y={TOP} n={4} /><Pot x={404} y={TOP} brass />
      <Oil x={482} y={TOP} h={104} inside="petal" />
      <Jar x={566} y={TOP} full="var(--clay)" /><Dropper x={640} y={TOP} /><Tins x={712} y={TOP} n={3} /><Potted x={806} y={TOP} /><Pot x={900} y={TOP} /><Oil x={976} y={TOP} h={102} /><Dropper x={1044} y={TOP} h={64} fill="var(--clay)" />
      <Jar x={1120} y={TOP} full="var(--leaf)" /><Pot x={1206} y={TOP} /><Dropper x={1278} y={TOP} h={66} />
      <Oil x={1340} y={TOP} h={106} inside="petal" /><Jar x={1414} y={TOP} w={72} full="var(--clay)" />
      <Tins x={1500} y={TOP} n={3} /><Dropper x={1564} y={TOP} fill="var(--leaf)" />

      {/* middle shelf */}
      <Soaps x={60} y={MID} /><Oil x={150} y={MID} inside="petal" />
      <Scale x={290} y={MID} />
      <Dropper x={412} y={MID} /><Dropper x={464} y={MID} h={60} fill="var(--clay)" />
      {/* behind the board on computers, in full view on phones */}
      <Jar x={544} y={MID} w={68} full="var(--leaf)" /><Pot x={630} y={MID} brass /><Oil x={704} y={MID} h={114} /><Towels x={794} y={MID} /><Dropper x={876} y={MID} h={80} /><Dropper x={928} y={MID} h={62} fill="var(--leaf)" /><Jar x={998} y={MID} full="var(--gold)" /><Oil x={1066} y={MID} h={106} inside="petal" />
      <Towels x={1150} y={MID} /><Oil x={1234} y={MID} h={112} /><Jar x={1304} y={MID} full="var(--gold)" /><Potted x={1398} y={MID} /><Dropper x={1478} y={MID} h={84} /><Tins x={1552} y={MID} n={2} />

      {/* bottom shelf, seen right across */}
      <Jar x={46} y={LOW} w={70} h={84} full="var(--leaf)" /><Pot x={134} y={LOW} /><Petals x={252} y={LOW} /><Oil x={354} y={LOW} h={126} /><Dropper x={420} y={LOW} h={88} />
      <Tins x={492} y={LOW} n={3} /><Jar x={572} y={LOW} w={66} h={72} full="var(--gold)" /><Oil x={642} y={LOW} h={100} inside="petal" /><Soaps x={728} y={LOW} />
      <Dropper x={812} y={LOW} h={76} /><Dropper x={864} y={LOW} h={60} fill="var(--leaf)" /><Pot x={938} y={LOW} brass /><Oil x={1010} y={LOW} h={104} /><Jar x={1080} y={LOW} w={64} h={70} full="var(--clay)" />
      <Tins x={1162} y={LOW} n={4} /><Potted x={1250} y={LOW} /><Dropper x={1330} y={LOW} h={84} fill="var(--clay)" /><Petals x={1428} y={LOW} /><Oil x={1532} y={LOW} h={122} inside="petal" />

      <Ladder />
    </svg>
  )
}
