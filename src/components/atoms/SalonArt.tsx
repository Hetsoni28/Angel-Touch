import type { ComponentType } from 'react'
import { Plate, PotArt } from '@/components/atoms/PortalArt'

/*
 * The salon, the academy and the shop, drawn in the same hand as PortalArt: one line,
 * one tint printed slightly off it, one touch of gold. Each picture is a thing that is
 * really used here (a herbal potli, a neem comb, a maang tikka), not a generic symbol.
 * Decorative only: the heading beside each one carries the meaning.
 */

type ArtProps = { className?: string }
export type Art = ComponentType<ArtProps>

const THIN = 1.1

/* ── Services ─────────────────────────────────────────────────────────────── */

/** Aroma facial: a brass bowl of hot water and petals, steaming. */
export function SteamArt({ className }: ArtProps) {
  return (
    <Plate left={10} className={className}>
      <path d="M18 58C19 76 33 87 49 87C65 87 78 76 79 58Z" fill="var(--art-tint)" stroke="none" />
      <path d="M35 46C30 40 40 35 35 28C31.5 23 36.5 20 35.5 15M47 43C41 35 53 29 47 20C42.5 13.5 49 9.5 47.5 4M59 46C54 40 64 35 59 28C55.5 23 60.5 20 59.5 15" className="at-art-steam" />
      <path d="M16 56C17 74 31 85 47 85C63 85 76 74 77 56" />
      <ellipse cx="46.5" cy="56" rx="30.5" ry="6.8" fill="var(--art-paper)" />
      <path d="M22 56.5C28 52.8 37 51.8 46.5 51.8C56 51.8 65 52.8 71 56.5C65 60 56 61.2 46.5 61.2C37 61.2 28 60 22 56.5Z" fill="var(--art-tint)" stroke="none" />
      <path d="M30 56.8C32 53.8 36 53.4 39 55C37 58 33 58.4 30 56.8ZM45 58.4C46.5 55.4 50.5 54.8 53.6 56.2C52 59.2 48 60 45 58.4ZM57.5 55C59 52.8 62 52.6 64.5 54C63 56.4 60 56.8 57.5 55Z" fill="var(--art-gold)" strokeWidth={THIN} />
      <path d="M20 67.5C29 73 38 74.5 46.5 74.5C55 74.5 64 73 73 67.5M24.6 73.4C32 78 39 79.4 46.5 79.4C54 79.4 61 78 68.4 73.4" strokeWidth={THIN} />
      <path d="M28 72.6v2.6M34.5 75.2l-.4 2.6M41 76.7l-.2 2.6M48 77v2.6M55 76.3l.3 2.6M61.6 74.4l.6 2.6" strokeWidth={THIN} />
      <path d="M36 84L34.5 90H58.5L57 84" fill="var(--art-paper)" />
    </Plate>
  )
}

/** Skin treatment: herbal lep in a bowl, with the flat brush that spreads it. */
export function LepArt({ className }: ArtProps) {
  return (
    <Plate left={6} className={className}>
      <path d="M11 62C12 78 25 88.5 40.5 88.5C56 88.5 68 78 69 62Z" fill="var(--art-tint)" stroke="none" />
      <path d="M15 54C8 48 7 38 11 29C18.5 34.5 21 44 18.5 52.5M11.6 31.5C13.5 38 15.2 45 16.8 52" fill="var(--art-paper)" />
      <path d="M22 51.5C18.5 43 21 34 28 27.5C32.5 35.5 31.5 44.5 26 50.8M27.6 30C26 37 24.6 44 23.9 51" fill="var(--art-paper)" />
      <path d="M8.5 59.5C9.5 75.5 22.5 86 38 86C53.5 86 66 75.5 67 59.5" />
      <ellipse cx="37.7" cy="59.5" rx="29.3" ry="7.6" fill="var(--art-paper)" />
      <path d="M14.5 60C19 55.8 28 54.6 37.7 54.6C47.5 54.6 56.5 55.8 61 60C56 64 47 65.2 37.7 65.2C28.5 65.2 19.5 64 14.5 60Z" fill="var(--art-gold)" stroke="none" />
      <path d="M22 60.5C26 58.6 30 61.6 34 60M30 63C34 62 37 63.4 40 62.4" strokeWidth={THIN} />
      <g className="at-art-brush"><g transform="translate(49 59.5) rotate(38)">
        <path d="M-6.5 0C-7.5 -6 -6.5 -10 -5.2 -13.5H5.2C6.5 -10 7.5 -6 6.5 0C2.5 2.4 -2.5 2.4 -6.5 0Z" fill="var(--art-paper)" />
        <path d="M-3.4 -.5L-2.7 -11M0 .4V-11M3.4 -.5L2.7 -11" strokeWidth={THIN} />
        <path d="M-5.2 -13.5H5.2V-19.5H-5.2Z" fill="var(--art-gold)" />
        <path d="M-4.2 -19.5C-5.4 -27 -2.6 -33 -2.6 -40C-2.6 -47 -4.6 -52 0 -55C4.6 -52 2.6 -47 2.6 -40C2.6 -33 5.4 -27 4.2 -19.5Z" fill="var(--art-paper)" />
        <path d="M0 -24V-42" strokeWidth={THIN} />
      </g></g>
      <path d="M19 73C25 77.5 31 79 38 79C45 79 51 77.5 57 73" strokeWidth={THIN} />
    </Plate>
  )
}

const TEETH = (() => {
  const start = 13, pitch = 5.35
  let d = 'M13 47V36C13 22.5 29 14.5 48 14.5C67 14.5 83 22.5 83 36V47'
  for (let i = 12; i >= 0; i--) {
    const x = start + i * pitch, w = i === 0 || i === 12 ? 5.6 : 3.1
    const left = i === 12 ? 83 - w : x, foot = 80 - Math.abs(i - 6) * 0.35
    d += `L${(left + w - 0.5).toFixed(1)} ${foot}Q${(left + w / 2).toFixed(1)} ${foot + 3} ${(left + 0.5).toFixed(1)} ${foot}L${left.toFixed(1)} 47`
    if (i > 0) d += `L${(start + (i - 1) * pitch + (i - 1 === 0 ? 5.6 : 3.1)).toFixed(1)} 47`
  }
  return d + 'Z'
})()

/** Hair spa: a carved neem-wood comb drawn through a lock of hair. */
export function CombArt({ className }: ArtProps) {
  return (
    <Plate left={4} className={className}>
      <g transform="rotate(-9 48 48)">
        <path d="M16 39C16 25 32 17 51 17C70 17 86 25 86 39V50H16Z" fill="var(--art-tint)" stroke="none" />
        <path d="M2 62C14 55 24 71 37 64S60 56 72 64S88 67 95 60M2 67.5C14 60.5 24 76.5 37 69.5S60 61.5 72 69.5S88 72.5 95 65.5M2 73C14 66 24 82 37 75S60 67 72 75S88 78 95 71" strokeWidth="1.3" />
        <path d={TEETH} fill="var(--art-paper)" />
        <path d="M18.5 41V37C18.5 26.5 32 20 48 20C64 20 77.5 26.5 77.5 37V41Z" strokeWidth={THIN} />
        <path d="M48 24.5C51.5 28 51.5 33.5 48 37.5C44.5 33.5 44.5 28 48 24.5ZM43.8 29.5C41 28.5 38.5 28.5 36.5 29.5C37.5 34 42 37.5 48 37.5C54 37.5 58.5 34 59.5 29.5C57.5 28.5 55 28.5 52.2 29.5" fill="var(--art-gold)" strokeWidth="1.3" />
        <path d="M23.5 35.5h.1M28 31.5h.1M31.5 36.5h.1M72.5 35.5h.1M68 31.5h.1M64.5 36.5h.1" strokeWidth="2.6" />
        <path d="M13 44H83" strokeWidth={THIN} />
      </g>
    </Plate>
  )
}

/** Hair fall and regrowth: hibiscus, the flower of every Indian hair oil. */
export function HibiscusArt({ className }: ArtProps) {
  const petal = 'M0 0C-6 -7 -18 -13 -16.5 -25C-15.5 -32 -9 -29.5 -6 -33.5C-2.5 -37 2 -33 6 -33.5C13.5 -34 17.5 -26 14.5 -18C12 -11 5 -7 0 0Z'
  return (
    <Plate left={5} className={className}>
      <path d="M44 58C42 70 46 80 54 91" />
      <path d="M47.5 76C39 70 27 71 18.5 79C27 86.5 39 86 47.5 76ZM24 79C32 77.5 39.5 76.8 46 76.5M31 77.8L28 74.5M31 77.8L28.5 81.5M38 76.9L35.5 73.6M38 76.9L35.8 80.8" fill="var(--art-tint)" strokeWidth="1.3" />
      <path d="M50 82C57 73 69 71.5 80 77C72 86.5 60 88.5 50 82ZM73.5 77.8C65 78.6 58 80 52 81.8" fill="var(--art-tint)" strokeWidth="1.3" />
      <g transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none">
        {[12, 84, 156, 228, 300].map((a) => <path key={a} d={petal} transform={`translate(43 43) rotate(${a})`} />)}
      </g>
      {[12, 156, 300, 84, 228].map((a) => (
        <g key={a} transform={`translate(43 43) rotate(${a})`}>
          <path d={petal} fill="var(--art-paper)" />
          <path d="M0 -7C-1 -14 -1.5 -20 -1 -27M-2 -8C-6 -13 -9 -18 -10 -23M2 -8C5 -13 8 -18 9 -24" strokeWidth={THIN} />
        </g>
      ))}
      <circle cx="43" cy="43" r="4.6" fill="var(--art-line)" />
      <path d="M44 42C53 38 60 30 66.5 18.5" strokeWidth="5.2" />
      <path d="M44 42C53 38 60 30 66.5 18.5" stroke="var(--art-paper)" strokeWidth="2.2" />
      <path d="M57 30.5L53 27M59 33L63 35.5M61.5 25.5L57 22.5M63.5 28L68.5 30M65.5 20L61 16.5M67 22.5L72.5 23M67 18L68.5 12.5" strokeWidth={THIN} />
      <path d="M52.5 26.5h.1M63.5 36h.1M56.5 22h.1M69 30.2h.1M60.6 16h.1M73 23h.1M68.7 12h.1" stroke="var(--art-gold)" strokeWidth="4.4" />
    </Plate>
  )
}

/** Haircuts: the hairdresser's scissors, with a lock falling. */
export function ScissorsArt({ className }: ArtProps) {
  const half = (
    <>
      <path d="M-3.6 2C-4.6 -12 -3.4 -28 1.8 -43C4.2 -28 4.4 -12 3.6 2C3 8 1.5 12 .4 17L-4.4 16C-4 11 -3.2 7 -3.6 2Z" fill="var(--art-paper)" />
      <path d="M1 -34C1.6 -24 1.6 -14 1 -5" strokeWidth={THIN} />
      <ellipse cx="-3.8" cy="27.5" rx="8" ry="10.8" fill="var(--art-paper)" />
      <ellipse cx="-3.8" cy="27.5" rx="4.8" ry="7.4" fill="var(--art-tint)" strokeWidth="1.3" />
    </>
  )
  return (
    <Plate left={13} className={className}>
      <g transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none">
        <path d="M-3.6 2C-4.6 -12 -3.4 -28 1.8 -43C4.2 -28 4.4 -12 3.6 2Z" transform="translate(42 49) rotate(19)" />
        <path d="M-3.6 2C-4.6 -12 -3.4 -28 1.8 -43C4.2 -28 4.4 -12 3.6 2Z" transform="translate(42 49) scale(-1 1) rotate(19)" />
      </g>
      <g className="at-art-snip-a"><g transform="translate(42 49) rotate(19)">{half}</g></g>
      <g className="at-art-snip-b"><g transform="translate(42 49) scale(-1 1) rotate(19)">{half}<path d="M-9 37.5C-11.5 40.5 -14 41.5 -16.5 41" /></g></g>
      <circle cx="42" cy="49" r="3.4" fill="var(--art-gold)" />
      <path d="M74 30C66 38 80 45 73 54S79 68 72 76M79 33C71.5 41 85 48 78.5 57S84 69 78 77.5M69.5 33C62.5 40 75 47 68.5 55.5S73 66 67.5 73" strokeWidth="1.3" />
    </Plate>
  )
}

const SCALLOP = (cx: number, cy: number, r: number, n: number, bump = 1.2) => {
  const at = (i: number, k: number) => {
    const a = -Math.PI / 2 + (i / n) * 2 * Math.PI
    return `${(cx + Math.cos(a) * r * k).toFixed(1)} ${(cy + Math.sin(a) * r * k).toFixed(1)}`
  }
  let d = `M${at(-0.5, 1)}`
  for (let i = 0; i < n; i++) d += `Q${at(i, bump)} ${at(i + 0.5, 1)}`
  return d + 'Z'
}

/** Bridal makeup: the maang tikka, on its string of pearls. */
export function TikkaArt({ className }: ArtProps) {
  return (
    <Plate left={3} className={className}>
      <path d="M48 4V30" strokeWidth="4" strokeDasharray="0 4.7" />
      <path d="M44.5 5.5C44.5 1.5 51.5 1.5 51.5 5.5" />
      <path d="M5 35C14 24 30 23.5 41 34M91 35C82 24 66 23.5 55 34" strokeWidth="3.6" strokeDasharray="0 4.5" />
      <path d="M5 30C14 18.5 31 18.5 42.5 29.5M91 30C82 18.5 65 18.5 53.5 29.5" strokeWidth={THIN} />
      <path d={SCALLOP(50.4, 50.2, 16.4, 12, 1.24)} fill="var(--art-tint)" stroke="none" />
      <path d={SCALLOP(48, 48, 16.4, 12, 1.24)} fill="var(--art-paper)" />
      <circle cx="48" cy="48" r="13.2" strokeWidth="2.2" strokeDasharray="0 4.147" />
      <circle cx="48" cy="48" r="10" fill="var(--art-gold)" />
      <path d="M48 41.5C50.4 44.5 50.4 46.5 48 48C45.6 46.5 45.6 44.5 48 41.5ZM48 54.5C50.4 51.5 50.4 49.5 48 48C45.6 49.5 45.6 51.5 48 54.5ZM41.5 48C44.5 45.6 46.5 45.6 48 48C46.5 50.4 44.5 50.4 41.5 48ZM54.5 48C51.5 45.6 49.5 45.6 48 48C49.5 50.4 51.5 50.4 54.5 48Z" fill="var(--art-paper)" strokeWidth={THIN} />
      {/* paisley drop, and pearls */}
      <path d="M48 68C55.5 73 57.5 80 52.5 85.5C47.5 90 40.5 87 40.5 80.5C40.5 75 46 73.5 48 68Z" fill="var(--art-paper)" />
      <path d="M48.5 75C51.5 78 51.5 82 48.5 83.5C45.5 84.8 43.8 82 45 79.5" strokeWidth={THIN} />
      <path d="M33.5 63.5V69M62.5 63.5V69" strokeWidth={THIN} />
      <circle cx="33.5" cy="72.5" r="3.2" fill="var(--art-gold)" />
      <circle cx="62.5" cy="72.5" r="3.2" fill="var(--art-gold)" />
    </Plate>
  )
}

/** Nail art: a bottle of polish, its brush out and one stroke laid down. */
export function PolishArt({ className }: ArtProps) {
  return (
    <Plate left={10} className={className}>
      <path d="M15 55C15 48 24 47.5 26 42H44C46 47.5 55 48 55 55V84C55 88.5 52 91 48 91H22C18 91 15 88.5 15 84Z" fill="var(--art-tint)" stroke="none" />
      <path d="M12.5 52.5C12.5 45.5 21.5 45 23.5 39.5H41.5C43.5 45 52.5 45.5 52.5 52.5V81.5C52.5 86 49.5 88.5 45.5 88.5H19.5C15.5 88.5 12.5 86 12.5 81.5Z" fill="var(--art-paper)" />
      <path d="M12.5 60C19 57.5 25 62 32 60S46 58 52.5 60.5V81.5C52.5 86 49.5 88.5 45.5 88.5H19.5C15.5 88.5 12.5 86 12.5 81.5Z" fill="var(--art-gold)" />
      <path d="M24.5 39.5V29.5H40.5V39.5" fill="var(--art-paper)" />
      <path d="M24.5 32.8L40.5 31.4M24.5 36.4L40.5 35" strokeWidth={THIN} />
      <path d="M32.5 67.5C35 70 35 73.5 32.5 76C30 73.5 30 70 32.5 67.5ZM28.5 71.5C26.5 71 24.8 71.3 23.5 72.2C25 75.8 28.3 77.5 32.5 77.5C36.7 77.5 40 75.8 41.5 72.2C40.2 71.3 38.5 71 36.5 71.5" fill="var(--art-paper)" strokeWidth="1.3" />
      <path d="M17 53.5C17.2 51 19 49.8 21.5 48.8" strokeWidth="1.3" />
      <g className="at-art-brush"><g transform="translate(68 66) rotate(28)">
        <path d="M-2.6 0C-3.2 -5 -2.6 -9 -1.6 -12H1.6C2.6 -9 3.2 -5 2.6 0C1 1.6 -1 1.6 -2.6 0Z" fill="var(--art-gold)" />
        <path d="M-1.6 -12H1.6V-25H-1.6Z" fill="var(--art-paper)" strokeWidth="1.3" />
        <path d="M-5.2 -25H5.2L3.8 -55C3.6 -58.5 -3.6 -58.5 -3.8 -55Z" fill="var(--art-line)" />
      </g></g>
      <path d="M61 75C66 71.5 74 70.5 82 72.5C80 76 81 78 83 80C75 79 66 80.5 60 84C62 80.5 62.5 78 61 75Z" fill="var(--art-gold)" strokeWidth="1.3" />
    </Plate>
  )
}

/** Manicure and pedicure: a hand with mehndi. */
export function MehndiArt({ className }: ArtProps) {
  const hand =
    'M33 93C33.5 85 31 78.5 26.5 73C21 66 14 60.5 9.5 55C6 50.5 10 46 14.5 48.5C20.5 52 26 57 30 60C29 49 25.5 35 23.5 25.5C22.5 19.5 29.5 17.5 31.5 23.5C34 32 36 40 38 46.5C38 36 37 23 37 12.5C37 6 45 6 45.3 12.5C45.8 23 46.3 35 47 45.5C49 35 51 24 53 15.5C54.5 9.5 61.8 11 60.8 17.5C59.3 27.5 57.8 38 57 48.5C60 42 63.5 35 66.5 29C69.5 23.5 75.5 26.5 73.5 32C69.5 43 67 55 65 65.5C63.2 75 63.5 84 64 93'
  return (
    <Plate left={5} className={className}>
      <path d={hand + 'Z'} transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none" />
      <path d={hand} fill="var(--art-paper)" />
      {/* fingertips, as mehndi is always begun */}
      <path d="M24.5 30C23.3 24 23 20.2 26.5 20C30 20 30.8 24 32.6 29C30 30.8 27 31.2 24.5 30ZM37.2 19C37 12 37.5 7.7 41.2 7.7C45 7.7 45.3 12 45.6 19C43 20.6 39.8 20.6 37.2 19ZM51.8 20.5C53 14 54.5 11.5 57.5 12C60.8 12.6 60.3 16 59.3 22C56.8 22.8 53.8 22.2 51.8 20.5ZM63.6 34.5C66.5 29 69 26 71.8 27.2C74.6 28.5 73 32 70.8 37.8C68 37.8 65.3 36.6 63.6 34.5Z" fill="var(--art-line)" stroke="none" />
      <path d="M26.5 35.5C29 36.3 31.8 35.8 34 34.5M38 25C40.5 26.2 43.5 26.2 46 25M51 26.5C53.3 28 56 28.3 58.6 27.5M61.6 40.5C63.5 42.3 66 43 68.8 42.7" strokeWidth={THIN} />
      <path d="M31 41.5h.1M42 32h.1M54 34h.1M63.6 48h.1" strokeWidth="2.6" />
      {/* the mandala in the palm */}
      <path d={SCALLOP(47.5, 64.5, 10.5, 10, 1.26)} strokeWidth="1.3" />
      <circle cx="47.5" cy="64.5" r="7.6" strokeWidth="2" strokeDasharray="0 3.98" />
      <circle cx="47.5" cy="64.5" r="4.2" fill="var(--art-gold)" strokeWidth="1.3" />
      <path d="M34.8 83C43 86 54 86 63.3 83M34 88C43 91 54 91 63.5 88" strokeWidth={THIN} />
      <path d="M38.5 86.7h.1M44 87.6h.1M49.5 87.7h.1M55 87.2h.1M60 86.2h.1" strokeWidth="2.2" />
    </Plate>
  )
}

/** Waxing and threading: a shaped brow, and the cotton that shapes it. */
export function ThreadArt({ className }: ArtProps) {
  return (
    <Plate left={6} className={className}>
      <path d="M8 26C20 10 48 5.5 78 19.5C56 14.5 30 16.5 8 26Z" fill="var(--art-line)" />
      <path d="M16 37C29 49.5 55 50.5 70 36" />
      <path d="M21.5 41.6L17.5 46.5M29 45.6L26.5 51.5M37.5 47.5L36.8 54M46.5 47.5L48 54M55 45.3L58.3 51M62.5 41.6L67.5 46.2" />
      <path d="M18 33C31 29 54 28.5 68 32.5" strokeWidth={THIN} />
      {/* cotton reel */}
      <path d="M22 66.5H52V90H22Z" fill="var(--art-tint)" stroke="none" transform="translate(2.6 2.4)" />
      <path d="M20.5 66C20.5 61 53.5 61 53.5 66C53.5 71 20.5 71 20.5 66Z" fill="var(--art-paper)" />
      <ellipse cx="37" cy="65.6" rx="4.6" ry="1.5" fill="var(--art-line)" stroke="none" />
      <path d="M25 69.2V86.5C31 89.5 43 89.5 49 86.5V69.2C43 71 31 71 25 69.2Z" fill="var(--art-gold)" />
      <path d="M25 73C31 75.2 43 75.2 49 73M25 76.7C31 78.9 43 78.9 49 76.7M25 80.4C31 82.6 43 82.6 49 80.4M25 84C31 86.2 43 86.2 49 84" strokeWidth={THIN} />
      <path d="M25 85.5C21.5 86 20.5 87.3 20.5 88.5C20.5 93.5 53.5 93.5 53.5 88.5C53.5 87.3 52.5 86 49 85.5" />
      {/* the loop, crossed once, as it is held */}
      <path d="M49 78C60 80 66 74 70.5 66C75 58 82 56.5 84.5 61.5C87 67 80 71 74.5 66.5C69 62 70 52 78 43" className="at-art-ring" pathLength={1} />
    </Plate>
  )
}

/** Body spa: a potli, the cloth bundle of warm herbs used in massage. */
export function PotliArt({ className }: ArtProps) {
  return (
    <Plate left={11} className={className}>
      <path d="M42 48C24 50 15 62 16.5 74.5C18 86 29 91 42 91C55 91 66 86 67.5 74.5C69 62 60 50 42 48Z" transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none" />
      <path d="M36.5 43.5C34 33 28.5 24.5 20 17.5C27 18.5 31 16 34 10C37 14.5 40 14.5 42 8.5C44.5 14.5 47.5 14.5 50.5 10C53.5 16 57.5 18.5 64 17.5C56 24.5 50 33 47.5 43.5Z" fill="var(--art-paper)" />
      <path d="M39.5 42C38.5 32 36.5 24 33.5 16.5M42 42V16M44.6 42C45.6 32 47.6 24 50.6 16.5" strokeWidth={THIN} />
      <path d="M42 46C24 48.5 14.5 60 16 73C17.3 84.5 28.5 89 42 89C55.5 89 66.7 84.5 68 73C69.5 60 60 48.5 42 46Z" fill="var(--art-paper)" />
      <path d="M38 48.5C32 52 28 57 26 63M42 49.5V57M46 48.5C52 52 56 57 58 63M34 48.8C27 51.5 22.5 55.5 20 60.5M50 48.8C57 51.5 61.5 55.5 64 60.5" strokeWidth={THIN} />
      {/* block-printed sprigs */}
      <path d="M42 63C44.6 66 44.6 69 42 72C39.4 69 39.4 66 42 63ZM28 69C30 71.4 30 73.8 28 76.2C26 73.8 26 71.4 28 69ZM56 69C58 71.4 58 73.8 56 76.2C54 73.8 54 71.4 56 69ZM42 77C43.8 79 43.8 81.2 42 83.2C40.2 81.2 40.2 79 42 77Z" fill="var(--art-line)" stroke="none" />
      <path d="M35 66h.1M49 66h.1M35 78.5h.1M49 78.5h.1M22.5 67.5h.1M61.5 67.5h.1M29 82h.1M55 82h.1" strokeWidth="2.4" />
      <path d="M34.5 43.5C38 41.8 46 41.8 49.5 43.5C50.5 44.8 50.5 46.5 49.5 47.8C46 49.5 38 49.5 34.5 47.8C33.5 46.5 33.5 44.8 34.5 43.5Z" fill="var(--art-gold)" />
      <path d="M49.8 46C55 45.5 58.5 47.5 61 51M49.8 45C56 42.5 61 43.5 64.5 46" strokeWidth="1.3" />
      {/* steam */}
      <path d="M76 36C72 31 80 27 76 21C73.5 17 77.5 14.5 76.5 11M84 42C80.5 37.5 87.5 34 84 28.5" strokeWidth="1.3" className="at-art-steam" />
    </Plate>
  )
}

/* ── Academy, shop and the rest ───────────────────────────────────────────── */

/** Making by hand: the stone khal and batta, with leaves going in. */
export function MortarArt({ className }: ArtProps) {
  return (
    <Plate left={10} className={className}>
      <path d="M14 48C15 66 24 75 33 79L29.5 90H58.5L55 79C64 75 73 66 74 48Z" transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none" />
      <g className="at-art-sway">
        <path d="M48 52L73 8.5C75 5 79.5 4.5 82 6.5C84.5 8.5 84.8 12.5 82.8 15.5L57 55Z" fill="var(--art-paper)" />
        <path d="M60 41.5L73.5 18.5" strokeWidth={THIN} />
      </g>
      <path d="M28 47C20.5 41.5 18 33 21.5 24C29.5 28.5 33.5 37 32 46.5M22.4 26.5C25 33 27.5 40 29.8 46.5" fill="var(--art-paper)" />
      <path d="M38 46.5C33.5 38 35 28.5 42 21.5C47 29.5 47 39 42.5 46.5M41.7 24C40.6 31.5 40 39 40 46" fill="var(--art-paper)" />
      <path d="M12 47C13 64 22 73.5 32 77.5L28.5 87.5H59.5L56 77.5C66 73.5 75 64 76 47" fill="var(--art-paper)" />
      <path d="M12 47C12 42.5 25 40.5 44 40.5M76 47C76 44.5 71 42.8 64.5 41.8" />
      <path d="M12 47C12 51.5 26 53.5 44 53.5C62 53.5 76 51.5 76 47" />
      <path d="M17.5 60C26 63.5 35 64.5 44 64.5C53 64.5 62 63.5 70.5 60M32 77.5C39 79.5 49 79.5 56 77.5" strokeWidth={THIN} />
      <path d="M24 57.3l1.4 3.2M32 58.9l1 3.2M40 59.5l.5 3.2M48 59.5l-.5 3.2M56 58.9l-1 3.2M64 57.3l-1.4 3.2" strokeWidth={THIN} />
      <circle cx="44" cy="71" r="2.8" fill="var(--art-gold)" strokeWidth="1.3" />
      <path d="M26 91H62" />
    </Plate>
  )
}

/** The products: a dropper bottle of oil, labelled with a leaf. */
export function BottleArt({ className }: ArtProps) {
  return (
    <Plate left={16} className={className}>
      <path d="M22 48C22 40 33 39 33 31.5H47C47 39 58 40 58 48V85C58 89 55.5 91 52 91H28C24.5 91 22 89 22 85Z" transform="translate(2.6 2)" fill="var(--art-tint)" stroke="none" />
      <path d="M35.5 18.5V9C35.5 2.5 44.5 2.5 44.5 9V18.5" fill="var(--art-paper)" />
      <path d="M38.6 9.5V14" strokeWidth={THIN} />
      <path d="M31.5 18.5H48.5V29H31.5Z" fill="var(--art-gold)" />
      <path d="M35 21.5V26M38.4 21.5V26M41.8 21.5V26M45.2 21.5V26" strokeWidth={THIN} />
      <path d="M33.5 29V31.5C33.5 38.5 22 39 22 48V84C22 88 24.5 90 28 90H52C55.5 90 58 88 58 84V48C58 39 46.5 38.5 46.5 31.5V29" fill="var(--art-paper)" />
      <path d="M22 51H58V79H22Z" fill="var(--art-tint)" />
      <path d="M40 75C40 67 40 61 40 55.5M40 69C35 68.5 31.5 65.5 30.5 60.5C35.5 61 39 64 40 69ZM40 66C41 60.5 44.5 57.5 49.5 57C49 62 45.5 65.5 40 66ZM40 55.5C38.6 57.5 38.6 59.5 40 61.5C41.4 59.5 41.4 57.5 40 55.5Z" fill="var(--art-paper)" strokeWidth="1.3" />
      <path d="M26.5 46.5C27 44 29 42.6 31.5 41.4" strokeWidth="1.3" />
      {/* one drop, and what it is made from */}
      <path d="M74 34C78.5 41 81 44.5 81 48.5C81 52.7 78 55.5 74 55.5C70 55.5 67 52.7 67 48.5C67 44.5 69.5 41 74 34Z" fill="var(--art-gold)" className="at-art-pour" />
      <path d="M70.6 48.5C70.7 50.5 71.8 51.8 73.5 52.1" strokeWidth={THIN} />
      <path d="M69 90C67 81 71 72.5 80 68C83.5 77 79.5 86 69 90ZM79 70.5C75 76.5 72 83 69.8 89" fill="var(--art-paper)" />
    </Plate>
  )
}

/** What is taught: an open herbal, one page drawn and one written. */
export function HerbalArt({ className }: ArtProps) {
  return (
    <Plate left={3} className={className}>
      <path d="M48 32C38 24 21 22.5 7 26.5V79C21 75 38 76.5 48 84.5C58 76.5 75 75 89 79V26.5C75 22.5 58 24 48 32Z" transform="translate(1.6 3.6)" fill="var(--art-tint)" stroke="none" />
      <path d="M48 30C38 22 21 20.5 7 24.5V77C21 73 38 74.5 48 82.5C58 74.5 75 73 89 77V24.5C75 20.5 58 22 48 30Z" fill="var(--art-paper)" />
      <path d="M48 30V82.5M7 81.5C21 77.5 38 79 48 87C58 79 75 77.5 89 81.5" />
      {/* the herb */}
      <path d="M27 68C27.5 57 27 46 26 33" strokeWidth="1.3" />
      <path d="M26 33C23 36.5 23.3 40.5 26.4 43.5C29.3 40 29 36 26 33ZM26.7 49C21.5 49 17 46 15 40.5C20.5 40.5 25 43.5 26.7 49ZM26.7 49C28.5 43.5 32.5 41 38 41.5C36.5 46.5 32 49.5 26.7 49ZM27.2 59C21.5 59.5 16.5 56.5 14 51C20 50.5 25 53.5 27.2 59ZM27.2 59C28.8 53.5 33 51 39 52C37 57.5 32.5 60 27.2 59Z" fill="var(--art-tint)" strokeWidth="1.3" />
      {/* the writing, and the place kept */}
      <path d="M57 36.5C64 33.5 72 32.6 81 33.6M57 43.5C64 40.5 72 39.6 81 40.6M57 50.5C64 47.5 69 46.8 75 47M57 57.5C64 54.5 72 53.6 81 54.6M57 64.5C63 62 67 61.3 71 61.3" strokeWidth="1.3" />
      <path d="M75.5 22.2L77 8L80.5 12L85 9.5L84.5 23.2C81.5 22.5 78.5 22.2 75.5 22.2Z" fill="var(--art-gold)" />
    </Plate>
  )
}

/** The diploma, sealed. */
export function DiplomaArt({ className }: ArtProps) {
  return (
    <Plate left={4} className={className}>
      <path d="M11 19H85V71H11Z" transform="translate(.5 1.5)" fill="var(--art-tint)" stroke="none" />
      <path d="M8 17C22 14.8 34 18.6 48 16.6S72 15 84 17C82.8 30 85.2 52 84 69C70 67 58 70.8 46 69S22 67.5 8 69C9.2 52 6.8 34 8 17Z" fill="var(--art-paper)" />
      <path d="M14 22.5C32 20.8 60 23.4 78 22.3C77.2 34 78.8 50 78 63.5C60 62.3 32 64.8 14 63.5C14.8 50 13.2 34 14 22.5Z" strokeWidth={THIN} />
      {/* the logo's butterfly, at the head */}
      <path d="M46 33.5C42.5 27 36 25 31.5 27C33 32.5 39 36 46 33.5ZM46 33.5C49.5 27 56 25 60.5 27C59 32.5 53 36 46 33.5ZM46 34C41.5 34.5 38 37 38 40.5C42 41.5 45 39 46 34ZM46 34C50.5 34.5 54 37 54 40.5C50 41.5 47 39 46 34Z" fill="var(--art-tint)" strokeWidth="1.3" />
      <path d="M26 47H66M31 52.5H61" strokeWidth="1.3" />
      <path d="M20 59.5C23 55.5 25 56 24.5 59C24.2 61 27 57.5 28.5 58.5C29.5 59.5 32 58.5 36 58.5" strokeWidth="1.3" />
      <path d="M62.5 70L58.5 90L66 85.5L70.5 92L73 72.5M71 72L78.5 90.5L80.5 83L87.5 84L79 68" fill="var(--art-paper)" />
      <path d={SCALLOP(70.5, 63, 11.5, 14, 1.2)} fill="var(--art-gold)" />
      <circle cx="70.5" cy="63" r="7.6" strokeWidth={THIN} />
      <path d="M70.5 58.5C72.6 61 72.6 64 70.5 66.5C68.4 64 68.4 61 70.5 58.5ZM67 62.5C65.8 62.2 65 62.3 64.2 62.8C65 65.5 67.3 67 70.5 67C73.7 67 76 65.5 76.8 62.8C76 62.3 75.2 62.2 74 62.5" strokeWidth={THIN} />
    </Plate>
  )
}

/** A private room: the doorway with its curtains drawn back and the lamp lit. */
export function CurtainArt({ className }: ArtProps) {
  return (
    <Plate left={5} className={className}>
      <path d="M14 90V42C14 24 30 13.5 45 8C60 13.5 76 24 76 42V90Z" transform="translate(2.6 2)" fill="var(--art-tint)" stroke="none" />
      <path d="M12.5 88V41C12.5 22.5 29 12 45 6C61 12 77.5 22.5 77.5 41V88" fill="var(--art-paper)" />
      <path d="M18.5 88V42.5C18.5 27.5 31 18.5 45 13C59 18.5 71.5 27.5 71.5 42.5V88" strokeWidth="1.3" />
      {/* lamp */}
      <path d="M45 13V33" strokeWidth="1.3" strokeDasharray="1.5 2.6" />
      <path d="M38 44C38 37.5 52 37.5 52 44C52 49.5 49 52.5 45 52.5C41 52.5 38 49.5 38 44ZM41.5 39C41.5 34.5 48.5 34.5 48.5 39" fill="var(--art-gold)" />
      <path d="M45 52.5V56.5M42 41.5C41.5 45 42 48.5 43 51M48 41.5C48.5 45 48 48.5 47 51" strokeWidth={THIN} />
      <path d="M33.5 46L30.5 46.6M56.5 46L59.5 46.6M35.5 53.5L33.3 55.6M54.5 53.5L56.7 55.6" strokeWidth="1.3" />
      {/* curtains */}
      <path d="M18.5 36C28 33 34 28.5 38.5 19.5C39.5 36 34 53 21.5 64C29 71 32 79 32.5 88H18.5Z" fill="var(--art-tint)" />
      <path d="M71.5 36C62 33 56 28.5 51.5 19.5C50.5 36 56 53 68.5 64C61 71 58 79 57.5 88H71.5Z" fill="var(--art-tint)" />
      <path d="M33.5 28.5C33 41 28 53.5 20.5 61M27.5 33C27 43 24 51.5 19.5 57.5M22 68C25.5 74 27 81 27.5 88M19.5 71C21.5 76.5 22.5 82 23 88M56.5 28.5C57 41 62 53.5 69.5 61M62.5 33C63 43 66 51.5 70.5 57.5M68 68C64.5 74 63 81 62.5 88M70.5 71C68.5 76.5 67.5 82 67 88" strokeWidth={THIN} />
      <path d="M18 61.5C21 60.5 23.5 61.5 25 64C23.5 67 21 68 18 67ZM72 61.5C69 60.5 66.5 61.5 65 64C66.5 67 69 68 72 67Z" fill="var(--art-gold)" strokeWidth="1.3" />
      <path d="M7 88H83M10 92.5H80" />
    </Plate>
  )
}

/** Learning from a teacher: one diya lighting another. */
export function DiyaArt({ className }: ArtProps) {
  return (
    <Plate left={4} className={className}>
      <path d="M6 58C18 65 40 65 56 54C55 72 45 83 31 83C17 83 8 74 6 58Z" transform="translate(2.6 2.4)" fill="var(--art-tint)" stroke="none" />
      <g className="at-art-flame">
        <path d="M57.5 51.5C50 46 51.5 36.5 58.5 25C66 34.5 69.5 45 62 51.5C60.5 52.7 59 52.6 57.5 51.5Z" fill="var(--art-gold)" />
        <path d="M59.5 49C56.8 46 57.5 41.5 60 37.5C62.3 41.5 62.5 46 59.5 49Z" fill="var(--art-paper)" strokeWidth={THIN} />
      </g>
      <path d="M6 57C6 52.5 20 50 34 50C43 50 51 51.5 59.5 52.5C60 55 58 57 54.5 58.5C54 73 44.5 82.5 31 82.5C17 82.5 7.5 73.5 6 57Z" fill="var(--art-paper)" />
      <path d="M6 57C18 63.5 42 64.5 57 56.5" />
      <path d="M13.5 69C24 73.5 39 73.5 49.5 68" strokeWidth={THIN} />
      <path d="M14 64.5l1.6 3M21 66.4l1 3M28.5 67.2l.3 3.1M36 67l-.4 3.1M43 65.9l-1.1 3M49 64l-1.6 2.8" strokeWidth={THIN} />
      <path d="M21 82.5H41" />
      {/* the smaller lamp it lights */}
      <path d="M66 73C72 69.5 84 69.5 91 73C90.5 82 85 88 78 88C71.5 88 67 82 66 73Z" fill="var(--art-paper)" />
      <path d="M66 73C73 76.5 84 76.5 91 73M70 80.5C75.5 83 81.5 83 87 80.5" strokeWidth="1.3" />
      <path d="M69 70C65 66.5 65.5 61.5 69 56.5C73.3 61 74.5 66.5 71 70C70.3 70.5 69.6 70.5 69 70Z" fill="var(--art-gold)" />
      <path d="M44 36L40.5 34M47.5 27L45 23.5M58.5 18.5V14M70 27L73 23.5M73.5 36L77.5 34.5" strokeWidth="1.3" />
      <path d="M6 91.5H88" strokeWidth={THIN} strokeDasharray="7 4 1 4" />
    </Plate>
  )
}

/** A lotus on the water: membership, and any service without a picture of its own. */
export function LotusArt({ className }: ArtProps) {
  const petal = (a: number, l: number, w: number, fill: string) => (
    <path
      key={`${a}-${l}`}
      d={`M0 0C${-w * 0.75} ${-l * 0.18} ${-w * 1.1} ${-l * 0.66} 0 ${-l}C${w * 1.1} ${-l * 0.66} ${w * 0.75} ${-l * 0.18} 0 0Z`}
      transform={`rotate(${a})`}
      fill={fill}
    />
  )
  return (
    <Plate left={1} className={className}>
      <g transform="translate(50.6 70.4)" stroke="none">{[-74, 74, -48, 48, -24, 24, 0].map((a) => petal(a, 52 - Math.abs(a) * 0.11, 13, 'var(--art-tint)'))}</g>
      <g transform="translate(48 68)">
        {[-28, 28, 0].map((a) => petal(a, 55, 12.5, 'var(--art-tint)'))}
        {[-76, 76, -50, 50].map((a) => petal(a, 46, 12, 'var(--art-paper)'))}
        {[-16, 16].map((a) => petal(a, 47, 12, 'var(--art-paper)'))}
        {[-92, 92].map((a) => petal(a, 35, 8, 'var(--art-paper)'))}
        {[-62, 62, -34, 34].map((a) => petal(a, 35, 10.5, 'var(--art-paper)'))}
        {petal(0, 37, 11.5, 'var(--art-gold)')}
        <path d="M0 -8V-25M-3.5 -10C-4.5 -15 -4 -19 -2.8 -23M3.5 -10C4.5 -15 4 -19 2.8 -23" strokeWidth={THIN} />
      </g>
      <path d="M20 74.5C28 71.5 38 72 48 72S68 71.5 76 74.5M9 81C16 78 24 78.8 30 81.5C38 85 58 85 66 81.5C72 78.8 80 78 87 81M30 89C40 91.5 56 91.5 66 89" strokeWidth="1.3" />
    </Plate>
  )
}

/** Service pages come from Sanity; these are the pictures for the slugs we know. */
const BY_SERVICE: Record<string, Art> = {
  shirodhara: PotArt,
  'aroma-facial': SteamArt,
  'skin-treatment': LepArt,
  'hair-spa': CombArt,
  'bridal-makeup': TikkaArt,
  'nail-art': PolishArt,
  'hair-fall-treatment': HibiscusArt,
  haircut: ScissorsArt,
  'manicure-pedicure': MehndiArt,
  'waxing-threading': ThreadArt,
  'body-spa': PotliArt,
}

export function ServiceArt({ slug, className }: { slug: string; className?: string }) {
  const Picture = BY_SERVICE[slug] ?? LotusArt
  return <Picture className={className} />
}
