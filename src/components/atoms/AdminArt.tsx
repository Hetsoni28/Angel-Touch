import { Plate } from '@/components/atoms/PortalArt'

/*
 * Drawings for the admin panel (the batwa is also used on the customer's payments), in the same hand as PortalArt and SalonArt: one line,
 * one tint printed slightly off it, one touch of gold. Decorative only.
 * Memberships and recordings reuse LotusArt and MirrorArt, as on the rest of the site.
 */

type ArtProps = { className?: string }

const THIN = 1.1

/** Customers: a guest seen from behind, hair pinned up with a gajra of mogra flowers. */
export function GajraArt({ className }: ArtProps) {
  // Buds sit on an oval round the bun. Rounded, so server and browser print the same numbers.
  const buds = Array.from({ length: 15 }, (_, i) => {
    const a = (i / 15) * Math.PI * 2 - Math.PI / 2
    return [+(46 + Math.cos(a) * 14.6).toFixed(2), +(42.5 + Math.sin(a) * 13).toFixed(2)]
  })
  return (
    <Plate left={5} className={className}>
      <path d="M10 91C11 77 21 71.5 35 68L46 84L57 68C71 71.5 81 77 82 91Z" transform="translate(2.6 1.6)" fill="var(--art-tint)" stroke="none" />
      {/* shoulders and neck */}
      <path d="M37.8 53C38.2 60 37.4 64.5 33.5 66.8C21 70 10.5 75.5 8.5 91H83.5C81.5 75.5 71 70 58.5 66.8C54.6 64.5 53.8 60 54.2 53Z" fill="var(--art-paper)" />
      {/* blouse, cut low at the back and tied with a dori */}
      <path d="M24 69.6C25.5 84 35 88.5 46 88.5C57 88.5 66.5 84 68 69.6C75.5 72.8 82 78.5 83.5 91H8.5C10 78.5 16.5 72.8 24 69.6Z" fill="var(--art-tint)" />
      <path d="M20.6 71.2C22.4 86.5 34 91 46 91M71.4 71.2C69.6 86.5 58 91 46 91" strokeWidth={THIN} />
      <path d="M26 76.5C33 77.6 40 77.2 45 75.8M66 76.5C59 77.6 52 77.2 47 75.8" strokeWidth={THIN} />
      <path d="M46 75.8C42 72.4 38.6 73 39.4 75.4C40.2 77.4 43.6 77.2 46 75.8ZM46 75.8C50 72.4 53.4 73 52.6 75.4C51.8 77.4 48.4 77.2 46 75.8ZM45.6 76.2L43.6 81.6M46.4 76.2L48.6 82.4" strokeWidth={THIN} />
      <path d="M43.6 81.4L41.4 86H44.6ZM48.6 82.2L47.2 86.8H50.6Z" fill="var(--art-gold)" strokeWidth={THIN} />
      {/* hair */}
      <path d="M46 6.5C32.5 6.5 25.6 16.5 26 29C26.4 42.5 34 54.5 46 54.5C58 54.5 65.6 42.5 66 29C66.4 16.5 59.5 6.5 46 6.5Z" fill="var(--art-line)" />
      <path d="M46 8.5V24M41 9.6C37 14 35 20 34.6 28M36 12.4C31.6 17.4 29.6 24 30 32M51 9.6C55 14 57 20 57.4 28M56 12.4C60.4 17.4 62.4 24 62 32" stroke="var(--art-paper)" strokeWidth="0.9" opacity="0.75" />
      {/* earrings */}
      <path d="M26.4 33C23.4 33.4 23.8 38.8 27.6 39.2M65.6 33C68.6 33.4 68.2 38.8 64.4 39.2M26 39V42M66 39V42" strokeWidth="1.3" />
      <path d="M22.4 47C22.4 40.6 29.2 40.6 29.2 47ZM62.8 47C62.8 40.6 69.6 40.6 69.6 47Z" fill="var(--art-gold)" strokeWidth="1.3" />
      <path d="M23.6 49.4h.1M25.8 49.9h.1M28 49.4h.1M64 49.4h.1M66.2 49.9h.1M68.4 49.4h.1" strokeWidth="1.8" />
      {/* bun, and the mogra buds strung round it */}
      <ellipse cx="46" cy="42.5" rx="14" ry="12.6" fill="var(--art-line)" stroke="none" />
      {buds.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 3 : 3.4} fill="var(--art-paper)" strokeWidth="1.2" />)}
      <path d="M38.4 44C38.8 37 48.6 34.6 52.6 39.6C55.6 44 50.8 49.4 45.6 48C41.8 46.8 42.2 42 45.8 41.6C47.8 41.5 48.8 43 48.2 44.4" stroke="var(--art-paper)" strokeWidth="1.1" />
      <path d="M46 29.5h.1M57.8 34.2h.1M60.4 44.4h.1M54.4 53h.1M37.6 53h.1M31.6 44.4h.1M34.2 34.2h.1" stroke="var(--art-gold)" strokeWidth="2.4" />
    </Plate>
  )
}

/** Enrollments: a bahi, the cloth-bound ledger of Gujarat, open at a page of names ticked off. */
export function BahiArt({ className }: ArtProps) {
  return (
    <Plate left={4} className={className}>
      <path d="M8 24C21 20 35 21 47 26C59 21 74 19.5 89 23V80C74 77 59 78 47 83C35 78 21 77.5 8 81Z" transform="translate(1.8 4)" fill="var(--art-tint)" stroke="none" />
      {/* cloth cover, turned back, with its white stitching */}
      <path d="M6.5 22.5C20 18.5 34.5 19.5 47 25V82C34.5 77 20 76.5 6.5 80Z" fill="var(--art-line)" />
      <path d="M11.5 26.4C22 23.8 33 24.6 42.5 28.4V75.8C33 72.4 22 72 11.5 74.4Z" stroke="var(--art-paper)" strokeWidth={THIN} strokeDasharray="2.6 2.2" />
      <path d="M32.2 27.1L42.5 41.4M21.8 26.3L42.5 54.9M11.5 25.4L42.5 68.3M11.5 38.8L37.2 74.4M11.5 52.3L26.8 73.5M11.5 65.7L16.5 72.6M11.5 38.8L21.8 26.3M11.5 52.3L32.2 27.1M11.5 65.7L42.5 28.0M16.8 72.6L42.5 41.4M27.2 73.5L42.5 54.9M37.5 74.4L42.5 68.3" stroke="var(--art-paper)" strokeWidth="0.95" strokeDasharray="2.2 1.8" />
      {/* the page */}
      <path d="M47 25C59.5 19.5 74.5 18 89.5 21.5V78.5C74.5 75.5 59.5 76.5 47 82Z" fill="var(--art-paper)" />
      <path d="M47 85.4C59.5 80 74.5 79 89.5 82M47 82V85.4M89.5 78.5V82" strokeWidth="1.3" />
      <path d="M62.4 22.4V77.2" strokeWidth={THIN} />
      <path d="M66.5 33.4C71 32 73 34 76 32.8S81 33 84.5 32.6M66.5 44.4C70 43.4 72.5 44.8 75.5 43.6S79 44 80.5 43.4M66.5 55.4C71 54.2 74 55.8 77.5 54.6S82 54.8 84.5 54.4M66.5 66.6C69.5 65.6 72 67 74.5 66S77 66.2 79 65.6" strokeWidth="1.4" />
      <path d="M51.5 35.6L54.2 38.2L58.8 31.4M51.5 46.6L54.2 49.2L58.8 42.4M51.5 57.6L54.2 60.2L58.8 53.4" strokeWidth="1.5" />
      <path d="M50.8 67.4L54.2 71.4L61.4 60.6" stroke="var(--art-gold)" strokeWidth="2.4" className="at-art-ring" pathLength={1} />
      {/* the cord that ties it shut */}
      <path d="M47 25C44 17 49 11 56 12.5C62 14 60 20.5 55 19C49.5 17 56 7.5 66 9.5C71 10.5 74 12.4 76 15" strokeWidth="1.4" />
      <path d="M74.4 15.4L78 13.6L84 22.6C82 24.8 79.8 25.8 77 26Z" fill="var(--art-gold)" strokeWidth="1.3" />
      <path d="M75.4 18.2L79.8 16M77.4 17.4L80.6 24.4" strokeWidth={THIN} />
    </Plate>
  )
}

/** Payments: a batwa, the Kutchi drawstring purse sewn with little mirrors, and its coins. */
export function BatwaArt({ className }: ArtProps) {
  return (
    <Plate left={2.4} className={className}>
      <path d="M29 33C14 43 7.5 57 10 70C12.5 83 25 88 42 88C59 88 71.5 83 74 70C76.5 57 70 43 55 33Z" transform="translate(2.6 2.2)" fill="var(--art-tint)" stroke="none" />
      {/* frill above the string */}
      <path d="M29.5 29.5C27.5 22 23 16 17.5 12C22.5 12.6 25.5 11.4 28 8.4C30.6 11.6 33.6 11.8 36.4 8C38.4 11.4 45.6 11.4 47.6 8C50.4 11.8 53.4 11.6 56 8.4C58.5 11.4 61.5 12.6 66.5 12C61 16 56.5 22 54.5 29.5Z" fill="var(--art-paper)" />
      <path d="M34 29C33 22.5 31 17.5 28.5 13.5M39.4 29C39 22 38 17 36.6 13M44.6 29C45 22 46 17 47.4 13M50 29C51 22.5 53 17.5 55.5 13.5" strokeWidth={THIN} />
      {/* body */}
      <path d="M29.5 33.5C13.5 42 6 56 8.5 69C11 82 24 86.5 42 86.5C60 86.5 73 82 75.5 69C78 56 70.5 42 54.5 33.5Z" fill="var(--art-paper)" />
      <path d="M34 36C30.5 39 28 42 26.4 45.4M38.6 36.4C37.4 39.4 36.8 42 36.4 45M45.4 36.4C46.6 39.4 47.2 42 47.6 45M50 36C53.5 39 56 42 57.6 45.4" strokeWidth={THIN} />
      {/* embroidered bands */}
      <path d="M13.4 49.6C22 53.6 32 55 42 55C52 55 62 53.6 70.6 49.6M9 72.4C18 77 30 78.6 42 78.6C54 78.6 66 77 75 72.4" strokeWidth="1.3" />
      <path d="M10.6 54.8L14.6 58.2L19.2 55.6L23.6 59.8L28.6 57L33 60.8L37.6 57.8L42 61.2L46.4 57.8L51 60.8L55.4 57L60.4 59.8L64.8 55.6L69.4 58.2L73.4 54.8" strokeWidth={THIN} />
      {/* mirrors, each in its ring of stitches */}
      {[[42, 69.6], [24.6, 67.4], [59.4, 67.4]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="6" strokeWidth="1.7" strokeDasharray="0.2 2.94" />
          <circle cx={x} cy={y} r="3.7" fill="var(--art-tint)" strokeWidth="1.3" />
          <path d={`M${x - 1.5} ${y + 0.6}L${x + 0.8} ${y - 1.7}`} strokeWidth={THIN} />
        </g>
      ))}
      <path d="M33.3 70.6h.1M50.7 70.6h.1M15.8 66.4h.1M68.2 66.4h.1" strokeWidth="2.6" />
      {/* drawstring */}
      <path d="M28.6 29.6C34 28 50 28 55.4 29.6C56.6 30.8 56.6 32.6 55.4 33.8C50 35.4 34 35.4 28.6 33.8C27.4 32.6 27.4 30.8 28.6 29.6Z" fill="var(--art-gold)" />
      {[1, -1].map((side) => (
        <g key={side} transform={side === 1 ? undefined : 'matrix(-1 0 0 1 84 0)'}>
          <path d="M56 31.2C64 24 74 26.5 77 37" strokeWidth="1.4" />
          <circle cx="77.2" cy="38.6" r="1.9" fill="var(--art-gold)" strokeWidth="1.3" />
          <path d="M75.6 40.4H78.8L80.6 49.4C78.4 50.6 76 50.6 73.8 49.4Z" fill="var(--art-paper)" strokeWidth="1.3" />
          <path d="M77.2 42.4V50" strokeWidth={THIN} />
        </g>
      ))}
      {/* coins */}
      <path d="M67 88.6V91C67 94.6 95.4 94.6 95.4 91V88.6" fill="var(--art-gold)" strokeWidth="1.3" />
      <ellipse cx="81.2" cy="88.6" rx="14.2" ry="2.9" fill="var(--art-paper)" strokeWidth="1.3" />
      <g className="at-art-pin">
        <circle cx="82.5" cy="76.5" r="11.6" fill="var(--art-gold)" />
        <circle cx="82.5" cy="76.5" r="8.8" strokeWidth="0.9" />
        <path d="M78.8 71.8H86.4M78.8 74.9H86.4M78.8 71.8C85 71.6 85 77.9 78.8 77.8L84.2 82.2" strokeWidth="1.5" />
      </g>
    </Plate>
  )
}
