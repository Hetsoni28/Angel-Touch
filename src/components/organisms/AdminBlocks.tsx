import Link from 'next/link'
import type { Art } from '@/components/atoms/SalonArt'

/* Admin panel building blocks: the welcome bar, the counts, the page heading and
   the empty table row. Drawings are decorative, the words carry the meaning. */

const heading = { fontFamily: 'var(--font-heading)' }

export function AdminWelcome({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#2a803f] px-5 py-8 sm:px-8 sm:py-10 mb-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: 'url(/images/lotus-strip.svg)' }}
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-8 top-0 bottom-0 w-[200px] pointer-events-none bg-no-repeat bg-bottom bg-contain"
        style={{ backgroundImage: 'url(/images/lotus-cluster.svg)' }}
      />
      <div className="relative">
        <h1 className="text-[1.8rem] sm:text-[2.2rem] leading-tight text-white [text-shadow:0_1px_10px_rgb(23_77_38/0.8)]" style={heading}>{title}</h1>
        <p className="text-white text-[15px] mt-1.5 [text-shadow:0_1px_8px_rgb(23_77_38/0.8)]">{description}</p>
      </div>
    </div>
  )
}

export function AdminStats({ stats }: { stats: { label: string; value: number; href: string; art: Art }[] }) {
  return (
    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-12">
      {stats.map(({ label, value, href, art: Picture }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex flex-col h-full rounded-2xl bg-white border border-[#dde7dd] p-4 sm:p-6 hover:border-[#2e7a3a]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
          >
            <Picture className="w-[84px] sm:w-[104px] mb-4" />
            <span className="text-[2rem] sm:text-[2.3rem] leading-none text-[#1e2228] tabular" style={heading}>{value}</span>
            <span className="text-[13px] sm:text-[14px] text-[#5c5a58] leading-snug mt-2">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Leave `art` out when the table is empty: the empty row shows the drawing instead. */
export function AdminHeader({ title, description, art: Picture }: { title: string; description: string; art?: Art }) {
  return (
    <div className="flex items-center gap-4 sm:gap-5 mb-6 sm:mb-8">
      {Picture && <Picture className="w-[72px] sm:w-[92px] shrink-0" />}
      <div className="min-w-0">
        <h1 className="text-[1.7rem] sm:text-[2rem] leading-tight text-[#1e2228] mb-1" style={heading}>{title}</h1>
        <p className="text-[#5c5a58] text-[15px] leading-snug">{description}</p>
      </div>
    </div>
  )
}

/** The only row of an empty table. Tables scroll sideways on phones; this stays centred on
    screen, so the table's scroll box must be a `@container`. */
export function AdminEmptyRow({ colSpan, text, art: Picture }: { colSpan: number; text: string; art: Art }) {
  return (
    <tr>
      <td colSpan={colSpan} className="p-0">
        <div className="sticky left-0 w-[100cqw] max-w-full flex flex-col items-center px-6 py-12 text-center">
          <Picture className="w-[112px] mb-4" />
          <p className="text-[15px] text-[#1e2228] font-medium">{text}</p>
        </div>
      </td>
    </tr>
  )
}
