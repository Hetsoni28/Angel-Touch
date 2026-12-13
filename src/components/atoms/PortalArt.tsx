import type { ReactNode } from 'react'

/*
 * Drawings for the customer's home screen, made for Angel Touch rather than taken
 * from an icon set: the Shirodhara pot, the academy's calendar and brush, a hand
 * mirror that plays, and Ahmedabad's Sidi Saiyyed jali.
 *
 * They share one hand: a single line weight, one flat tint printed slightly off the
 * line (like a block print), and one touch of gold. Colours come from the --art-*
 * variables in globals.css, so the same drawing works on white and on green.
 * All are decorative: the words next to them say what each one means.
 */

/** `left` is where the drawing starts, so every one lines up with the words under it. */
export function Plate({ left, className = '', children }: { left: number; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`${left} 0 96 96`}
      fill="none"
      stroke="var(--art-line)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`at-art ${className}`}
    >
      {children}
    </svg>
  )
}

/** Dhara patra: the hanging brass pot that pours oil in Shirodhara. */
export function PotArt({ className }: { className?: string }) {
  return (
    <Plate left={20} className={className}>
      <g className="at-art-sway">
        <path d="M26 39C26 55 36 64.5 50 64.5C64 64.5 74 55 74 39Z" fill="var(--art-tint)" stroke="none" />
        {/* ropes, tied to one ring */}
        <path d="M46.8 9.5L25 33.5M49.2 9.5L71 33.5" />
        <path d="M43.5 13.2l2.6 2M39.6 17.6l2.6 2M35.6 22l2.6 2M31.6 26.4l2.6 2M52.5 13.2l-2.6 2M56.4 17.6l-2.6 2M60.4 22l-2.6 2M64.4 26.4l-2.6 2" strokeWidth="1.1" />
        <path d="M48 2.8V-4" />
        <circle cx="48" cy="6" r="3.2" />
        {/* rim, with the oil inside */}
        <ellipse cx="48" cy="36" rx="26" ry="5" fill="var(--art-paper)" />
        <path d="M27.5 37.2C32 34.4 39 33.6 48 33.6C57 33.6 64 34.4 68.5 37.2C64 39.2 57 40 48 40C39 40 32 39.2 27.5 37.2Z" fill="var(--art-gold)" stroke="none" />
        <path d="M22 36C22 38.6 23 40 24.4 41C25.4 54 34.5 62.5 48 62.5C61.5 62.5 70.6 54 71.6 41C73 40 74 38.6 74 36" />
        {/* engraved band */}
        <path d="M25 45.2C31 48.8 39 50.2 48 50.2C57 50.2 65 48.8 71 45.2M27.6 51C33 54 40 55.4 48 55.4C56 55.4 63 54 68.4 51" strokeWidth="1.1" />
        <path d="M30.5 49.9l1.7 2.2M35.6 51.2l1.2 2.2M41 52l.7 2.3M47.6 52.4v2.3M54 52l-.7 2.3M59.7 51.3l-1.2 2.2M65 50l-1.7 2.2" strokeWidth="1.1" />
        <path d="M60.5 58.8C63.2 57.4 65.4 55.6 67 53.4" strokeWidth="1.1" />
        <path d="M44.2 62.5L45.6 67.5H50.4L51.8 62.5" fill="var(--art-paper)" />
      </g>
      <g className="at-art-pour">
        <path d="M47.2 68.5H48.8L48.4 77.5H47.6Z" fill="var(--art-gold)" stroke="var(--art-gold)" strokeWidth="0.9" />
        <path d="M48 79.3C49.5 81.7 50.5 82.9 50.5 84.3C50.5 85.8 49.4 86.8 48 86.8C46.6 86.8 45.5 85.8 45.5 84.3C45.5 82.9 46.5 81.7 48 79.3Z" fill="var(--art-gold)" stroke="none" />
      </g>
      <path d="M40.8 87.4C37 88 34.5 89 34.5 90.2C34.5 92.2 40.5 93.7 48 93.7C55.5 93.7 61.5 92.2 61.5 90.2C61.5 89 59 88 55.2 87.4" strokeWidth="1.3" />
      <path d="M27.5 87.2C25 88 23.6 89 23.6 90.2M68.5 87.2C71 88 72.4 89 72.4 90.2M42.5 90.3C44 90.8 46 91 48 91C50 91 52 90.8 53.5 90.3" strokeWidth="1.3" />
    </Plate>
  )
}

/** A tear-off calendar with a day ringed in gold, and the makeup brush that ringed it. */
export function CalendarArt({ className }: { className?: string }) {
  return (
    <Plate left={9} className={className}>
      <g transform="rotate(-5 44 50)">
        <path d="M18 19.5H71V71L59 84H18Z" fill="var(--art-tint)" stroke="none" />
        <path d="M15.5 17H68.5V68.5L56.5 81.5H15.5Z" fill="var(--art-paper)" />
        <path d="M68.5 68.5C63.5 67.6 59.6 67.9 56.9 69.2C57.9 72.8 57.8 77 56.5 81.5" />
        <path d="M15.5 17H68.5V29.5C50 28.3 33 30.7 15.5 29.5Z" fill="var(--art-line)" />
        <path d="M27 12.5V20.5M42 12.5V20.5M57 12.5V20.5" strokeWidth="4.6" stroke="var(--art-paper)" />
        <path d="M27 12.5V20.5M42 12.5V20.5M57 12.5V20.5" />
        {/* the days, as quick marks */}
        <path d="M34 39.5h4M45.5 39.5h4M57 39.5h4M22.5 51h4M34 51h4M22.5 62.5h4M34 62.5h4M45.5 62.5h4M22.5 73.5h4M34 73.5h4" strokeWidth="2.2" />
        <path d="M45.2 51.2C46.5 50.7 48 50.7 49.6 51" strokeWidth="2.2" />
        <path d="M52.5 45.7C48.8 43.6 42.6 44.6 41.3 49C40 53.6 44.3 57.3 48.7 56.6C53.3 55.8 55.6 51.3 53.6 47.7C52.7 46.1 50.6 45 48.2 44.7" stroke="var(--art-gold)" strokeWidth="2.2" className="at-art-ring" pathLength={1} />
      </g>
      {/* brush */}
      <g className="at-art-brush">
        <path d="M57.2 55.8C56.6 59 54.6 61.6 51.6 62.6C51.5 59.2 52.5 55.6 55 53.4Z" fill="var(--art-gold)" stroke="none" />
        <path d="M52 62.3C51 57.6 52.3 52 56.8 48.6L62.3 53.7C60.2 58.7 56.2 61.8 52 62.3Z" fill="var(--art-paper)" />
        <path d="M53.4 60.8C54.2 57.4 55.8 54.4 58.2 51.6M55.8 59.6C57.2 57.2 58.6 55.2 60.2 53.2" strokeWidth="1.1" />
        <path d="M56.8 48.6L61.6 43.2L67.6 48.8L62.3 53.7Z" fill="var(--art-gold)" />
        <path d="M61.6 43.2L83.4 19.4C85.4 17.4 88.4 17.3 89.8 18.7C91.2 20.2 90.9 23 88.9 25L67.6 48.8Z" fill="var(--art-paper)" />
        <path d="M67.5 43L81 28.2" strokeWidth="1.1" />
      </g>
    </Plate>
  )
}

/** A dressing-table mirror: look into it and the class plays. */
export function MirrorArt({ className, left = 22 }: { className?: string; left?: number }) {
  return (
    <Plate left={left} className={className}>
      <g transform="rotate(20 48 48)">
        <path d="M52.3 7.4Q58.3 3 60.3 10.6Q67.3 8.8 66.8 16.6Q74 17.5 71.1 24.8Q77.6 28.3 72.6 34Q77.6 39.7 71.1 43.2Q74 50.5 66.8 51.4Q67.3 59.2 60.3 57.4Q58.3 65 52.3 60.6Q48 66.9 43.7 60.6Q37.7 65 35.7 57.4Q28.7 59.2 29.2 51.4Q22 50.5 24.9 43.2Q18.4 39.7 23.4 34Q18.4 28.3 24.9 24.8Q22 17.5 29.2 16.6Q28.7 8.8 35.7 10.6Q37.7 3 43.7 7.4Q48 1.1 52.3 7.4Z" fill="var(--art-tint)" stroke="none" transform="translate(2.6 2.4)" />
        {/* handle: shoulders, waist, belly, and a ring to hang it by */}
        <path d="M37.5 60C42.5 62.5 43.8 65.5 44 68.5C44.2 71.5 42.2 73 42.2 76C42.2 80 45 82.5 46 86H50C51 82.5 53.8 80 53.8 76C53.8 73 51.8 71.5 52 68.5C52.2 65.5 53.5 62.5 58.5 60Z" fill="var(--art-paper)" />
        <path d="M43.9 68.5H52.1M46 86H50" strokeWidth="1.3" />
        <ellipse cx="48" cy="76.5" rx="2" ry="3" fill="var(--art-gold)" stroke="none" />
        <circle cx="48" cy="89.3" r="3.2" />
        {/* petalled frame */}
        <path d="M52.3 7.4Q58.3 3 60.3 10.6Q67.3 8.8 66.8 16.6Q74 17.5 71.1 24.8Q77.6 28.3 72.6 34Q77.6 39.7 71.1 43.2Q74 50.5 66.8 51.4Q67.3 59.2 60.3 57.4Q58.3 65 52.3 60.6Q48 66.9 43.7 60.6Q37.7 65 35.7 57.4Q28.7 59.2 29.2 51.4Q22 50.5 24.9 43.2Q18.4 39.7 23.4 34Q18.4 28.3 24.9 24.8Q22 17.5 29.2 16.6Q28.7 8.8 35.7 10.6Q37.7 3 43.7 7.4Q48 1.1 52.3 7.4Z" fill="var(--art-paper)" />
        <ellipse cx="48" cy="34" rx="22" ry="24.4" strokeWidth="2" strokeDasharray="0 4.29" />
        <ellipse cx="48" cy="34" rx="18.8" ry="21.2" fill="var(--art-tint)" />
      </g>
      {/* the glass stays upright, so play reads as play */}
      <path d="M47.5 27.6C47.5 25.7 49.2 24.9 50.8 25.8L63 33.4C64.6 34.4 64.6 36.1 63 37.1L50.8 44.8C49.2 45.7 47.5 44.9 47.5 43C47.9 38 47.9 33 47.5 27.6Z" fill="var(--art-gold)" className="at-art-play" />
      <path d="M39.6 33.5C40 29.2 41.6 25.6 44.2 22.8M39.5 40C39.3 38.9 39.3 38 39.3 37.1" strokeWidth="1.3" />
    </Plate>
  )
}

/** The same mirror in the middle of its plate, for boxes with centred words. */
export function MirrorCentredArt({ className }: { className?: string }) {
  return <MirrorArt className={className} left={4} />
}

/** Sidi Saiyyed's jali, the carved stone window Ahmedabad is known for, and the pin that finds it. */
export function JaliArt({ className }: { className?: string }) {
  return (
    <Plate left={8} className={className}>
      <path d="M16.5 88V44C16.5 25 31 14.5 46.5 9.5C62 14.5 76.5 25 76.5 44V88Z" fill="var(--art-tint)" stroke="none" />
      <path d="M14 85.5V42C14 23 28.5 12.5 44 7C59.5 12.5 74 23 74 42V85.5" />
      <path d="M19.5 85.5V43C19.5 27.5 31 18.6 44 13.6C57 18.6 68.5 27.5 68.5 43V85.5" strokeWidth="1.2" />
      <path d="M9 85.5H79M12 90H76" />
      {/* the tree: one trunk, branches that curl back on themselves */}
      <path d="M41.6 85C42.8 76 42 70 43 62C43.8 55 43.4 46 44 33M46.8 85C45.6 76 46.2 70 45.3 62" />
      <path d="M42.4 72C36 72.5 28.5 69 28 62.5C27.7 58 32.6 56.2 34.6 59.2C36 61.5 33.6 63.7 32 62.4" />
      <path d="M46 70C51.5 71.5 59.5 69 60.3 62.5C60.8 58 56 56 53.8 59C52.3 61.2 54.6 63.6 56.3 62.4" />
      <path d="M43.3 57C37 56.5 29 53 28.6 46.5C28.4 42 33.3 40.6 35 43.6C36.3 46 33.8 48 32.3 46.6" />
      <path d="M44.7 55.5C50.5 55.5 59 52.5 59.6 46C60 41.5 55 40 53.2 43C51.8 45.3 54.2 47.6 55.8 46.3" />
      <path d="M43.7 41C39.5 40 35.6 37 36 32.7C36.4 29.4 40 29.2 40.6 31.8M44.2 41C48.5 40 52.4 37 52 32.7C51.6 29.4 48 29.2 47.4 31.8" />
      {/* leaves */}
      <path
        d="M44 33C42 29.5 42.2 25.5 44 22C45.8 25.5 46 29.5 44 33ZM28.6 67C25.6 67.2 23.6 65.7 22.7 63C25.7 63 27.8 64.3 28.6 67ZM59.8 66.8C62.8 67 64.6 65.5 65.4 62.8C62.5 62.8 60.6 64.1 59.8 66.8ZM29.3 51.2C26.4 51.6 24.2 50.2 23.1 47.5C26.1 47.3 28.3 48.6 29.3 51.2ZM58.8 50.8C61.7 51.2 63.9 49.8 65 47.1C62 46.9 59.8 48.2 58.8 50.8ZM37 37.5C34.5 38.5 32 37.8 30.2 35.6C32.9 34.7 35.4 35.3 37 37.5ZM51 37.5C53.5 38.5 56 37.8 57.8 35.6C55.1 34.7 52.6 35.3 51 37.5ZM36 79.5C33.4 80.7 30.8 80.1 28.8 78.1C31.4 76.9 34 77.4 36 79.5ZM52.4 79.5C55 80.7 57.6 80.1 59.6 78.1C57 76.9 54.4 77.4 52.4 79.5Z"
        fill="var(--art-line)"
        stroke="none"
      />
      <path d="M36 79.5C38 79.6 40 80 41.9 81.5M52.4 79.5C50.4 79.6 48.4 80 46.5 81.5" strokeWidth="1.2" />
      {/* pin */}
      <g className="at-art-pin">
        <path d="M76 88C72 80.5 65.8 75.5 65.8 68C65.8 62 70.3 57.6 76 57.6C81.7 57.6 86.2 62 86.2 68C86.2 75.5 80 80.5 76 88Z" fill="var(--art-gold)" />
        <circle cx="76" cy="67.8" r="3.6" fill="var(--art-paper)" />
      </g>
    </Plate>
  )
}

/* ── Small marks: the customer counts, the membership pill and the admin menu ── */

const MARKS = {
  /** a day still to come: sun over the edge of a page */
  upcoming: <path d="M3 17.5H21M5.5 21H18.5M6.6 17.5C6.6 10.3 17.4 10.3 17.4 17.5M12 3.5V7M4.3 7.3L6.7 9.7M19.7 7.3L17.3 9.7" />,
  /** a class taken: the brush */
  joined: <path d="M13.8 10.3L19.7 3.6C20.5 2.8 21.6 3.9 20.9 4.8L15.4 11.8ZM13.8 10.3L11.4 12.7L13.1 14.3L15.4 11.8M11.4 12.7C8 13.3 8.3 17.7 3.6 19.5C8 21.5 13.3 19.5 13.1 14.3" />,
  /** a recording: a screen that plays */
  recordings: <path d="M4.2 4.5C9 3.9 15 3.9 19.8 4.5C20.7 4.6 21.3 5.2 21.4 6.1C21.8 9 21.8 12 21.4 14.9C21.3 15.8 20.7 16.4 19.8 16.5C15 17.1 9 17.1 4.2 16.5C3.3 16.4 2.7 15.8 2.6 14.9C2.2 12 2.2 9 2.6 6.1C2.7 5.2 3.3 4.6 4.2 4.5ZM10.2 7.6V13.4L15.2 10.5ZM8 20.5H16" />,
  /** membership: a lotus */
  lotus: <path d="M12 5C15 8.5 15.4 13.5 12 18C8.6 13.5 9 8.5 12 5ZM8.9 11.2C7.6 10 6.3 9.3 4.9 9C5 13.5 7.5 17.2 12 18C16.5 17.2 19 13.5 19.1 9C17.7 9.3 16.4 10 15.1 11.2M5.1 13.1C4 13.1 3 13.3 2 13.8C4 17.2 7.8 19.2 12 18C16.2 19.2 20 17.2 22 13.8C21 13.3 20 13.1 18.9 13.1" />,
  /** home: a house with an arched door and a step */
  home: <path d="M2.8 11.4C6 8.9 9.1 6.3 12 3.4C14.9 6.3 18 8.9 21.2 11.4M5.2 9.8V20.2H18.8V9.8M9.4 20.2V15.2C9.4 11.8 14.6 11.8 14.6 15.2V20.2M3.4 20.2H20.6" />,
  /** classes: a tear-off calendar with a day ticked */
  calendar: <path d="M4.2 5.6C9 5 15 5 19.8 5.6C20.4 10.4 20.4 15.2 19.8 20C15 20.5 9 20.5 4.2 20C3.6 15.2 3.6 10.4 4.2 5.6ZM3.8 9.8C9 9.3 15 9.3 20.2 9.8M8 3.2V7M16 3.2V7M8.6 14.8L11 17.2L15.6 12.4" />,
  /** admin overview: an arched window */
  overview: <path d="M4.8 20.5V11C4.8 7 8 4.8 12 3C16 4.8 19.2 7 19.2 11V20.5M2.8 20.5H21.2M12 3V20.5M4.8 12.2H19.2M8.4 12.2V20.5M15.6 12.2V20.5" />,
  /** customers: hair in a bun, a flower in it */
  customers: <path d="M9.6 5.2C9.6 2.1 14.4 2.1 14.4 5.2M7.5 11C7.5 3.6 16.5 3.6 16.5 11C16.5 17.2 7.5 17.2 7.5 11ZM3.4 20.8C4 17.6 6.8 16.6 9.7 15.8M14.3 15.8C17.2 16.6 20 17.6 20.6 20.8M9.7 15.8C10.6 18.2 13.4 18.2 14.3 15.8" />,
  /** enrollments: the open register, ticked */
  enrollments: <path d="M12 6.4C9 4.6 5.8 4.4 2.8 5.1V18.8C5.8 18.1 9 18.3 12 20.1C15 18.3 18.2 18.1 21.2 18.8V5.1C18.2 4.4 15 4.6 12 6.4ZM12 6.4V20.1M14.6 12L16.2 13.8L18.8 9.8M5.4 9C6.9 8.8 8.1 8.9 9.4 9.3M5.4 12C6.9 11.8 8.1 11.9 9.4 12.3M5.4 15C6.5 14.9 7.4 14.9 8.2 15.1" />,
  /** payments: the drawstring purse */
  payments: <path d="M8.6 8.2C5.2 10.4 3.4 13.4 3.8 16.4C4.2 19.6 7.4 20.8 12 20.8C16.6 20.8 19.8 19.6 20.2 16.4C20.6 13.4 18.8 10.4 15.4 8.2ZM8.6 8.2C8.2 6.2 7.4 4.6 6.2 3.2C8 3.8 9.2 3.5 10 2.6C11 3.6 13 3.6 14 2.6C14.8 3.5 16 3.8 17.8 3.2C16.6 4.6 15.8 6.2 15.4 8.2M9.6 11.6H14.4M9.6 13.7H14.4M9.6 11.6C13.5 11.5 13.5 15.6 9.6 15.6L13 18.4" />,
  /** website content: a page and the pencil on it */
  content: <path d="M12.6 3.8H4.4V20.4H18.2V12.6M7.4 8H11.4M7.4 11.6H9.6M11.2 15.4L11.8 12.2L19.2 4.2C20.2 3.2 22 4.8 21 5.9L13.8 14ZM11.8 12.2L13.8 14M7.4 17.4C9 16.6 10 18 11.6 17.2" />,
  /** sign out: the door, and out of it */
  signout: <path d="M14 7.4V3.4H4.6V20.6H14V16.6M9.6 12H21M17.4 8.4C18.2 10 19.4 11.2 21 12C19.4 12.8 18.2 14 17.4 15.6" />,
}

export type PortalMarkName = keyof typeof MARKS

export function PortalMark({ name, className }: { name: PortalMarkName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {MARKS[name]}
    </svg>
  )
}
