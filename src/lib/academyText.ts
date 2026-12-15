/**
 * The words on the Academy page. Edited in Sanity Studio → Academy Page; what is written
 * here fills a new document there, and stands in for any field left empty.
 */
export type AcademyDrawing = 'bowl' | 'lamp' | 'diploma' | 'curtain'

export interface AcademyPoint {
  drawing: AcademyDrawing
  title: string
  text: string
}

export interface AcademyText {
  /** Last word in green italics; a new line in Sanity is a new line here */
  heading: string
  h1: string
  intro: string
  coursesHeading: string
  /** Follows the number of courses, which is counted */
  coursesIntro: string
  roomsHeading: string
  roomsText: string
  points: AcademyPoint[]
  roomsNote: string
  galleryHeading: string
}

export const ACADEMY_TEXT: AcademyText = {
  heading: 'Learn the craft.\nMaster the science of beauty.',
  h1: 'Certified Beautician, Cosmetology & Skincare Courses in Ahmedabad',
  intro:
    'Founded and personally mentored by Heena Thaker in Satellite, Ahmedabad. Diplomas and hands-on modules in cosmetology, trichology, clinical machinery, chemical peels and pure aromatherapy.',
  coursesHeading: 'Academy courses & categories',
  coursesIntro: 'Open one to see everything it covers, then message us for dates and fees.',
  roomsHeading: 'Learn in real treatment rooms with real equipment',
  roomsText:
    'Heena Thaker teaches you herself, in individual rooms. You practise client skin diagnosis, safe chemical peel neutralizing, working the machines, and the standards a salon runs on.',
  points: [
    { drawing: 'bowl', title: '100% Hands-On', text: 'Real client case studies, live chemical peel applications, and genuine machinery handling.' },
    { drawing: 'lamp', title: 'Private Room Mentorship', text: 'Quiet individual rooms, with 1-on-1 guidance from Heena Thaker.' },
    { drawing: 'diploma', title: 'Certified Diploma', text: 'Official Angel Touch certification for professional salon and clinic practice.' },
    { drawing: 'curtain', title: 'Women-Only Sanctuary', text: 'A safe, comfortable place to learn for female students and practitioners.' },
  ],
  roomsNote: 'Courses 1 to 13 accredited. Flexible batches available.',
  galleryHeading: 'Inside the academy',
}

type Loose = { [K in Exclude<keyof AcademyText, 'points'>]?: string | null } & {
  points?: ({ drawing?: string | null; title?: string | null; text?: string | null } | null)[] | null
}

/** What was written in Sanity, with the standard words wherever a field is empty. */
export function academyTextFrom(doc: Loose | null | undefined): AcademyText {
  const text = { ...ACADEMY_TEXT }
  for (const key of Object.keys(ACADEMY_TEXT) as (keyof AcademyText)[]) {
    if (key === 'points') continue
    const written = doc?.[key]?.trim()
    if (written) text[key] = written
  }
  const points = (doc?.points ?? []).filter((p) => p?.title).map((p) => ({
    drawing: (p!.drawing || 'bowl') as AcademyDrawing,
    title: p!.title as string,
    text: p!.text || '',
  }))
  if (points.length) text.points = points
  return text
}
