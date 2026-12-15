import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { ACADEMY_PAGE_QUERY, ALL_ACADEMY_COURSES_QUERY } from '@/sanity/lib/queries'
import { courseFromSanity, type AcademyCourse, type SanityAcademyCourse } from './academyCourses'
import { academyTextFrom, type AcademyText } from './academyText'
import { photoFromSanity, photosFromSanity, type Photo, type SanityPhoto } from './photo'

/**
 * Academy courses for the site, edited in Sanity Studio (Academy Course).
 * Cached for a few minutes, so Studio edits show on the site shortly after
 * publishing without slowing every page view.
 *
 * Returns an empty list if Sanity can't be reached; the academy page then
 * shows a "contact us" message instead of the catalogue.
 */
export async function getAcademyCourses(): Promise<AcademyCourse[]> {
  'use cache'
  cacheLife('minutes')

  try {
    // Refresh the underlying request at least every 60s, so an old (e.g. empty) answer
    // can never be served from Next's fetch cache after courses are published.
    const docs = await client.fetch<SanityAcademyCourse[]>(ALL_ACADEMY_COURSES_QUERY, {}, { next: { revalidate: 60 } })
    return (docs ?? [])
      .map(courseFromSanity)
      .filter((c): c is AcademyCourse => c !== null)
      .sort((a, b) => Number(a.num) - Number(b.num) || a.name.localeCompare(b.name))
  } catch (err) {
    console.error('[Academy] Could not load courses from Sanity:', err)
    return []
  }
}

export interface AcademyPageContent {
  text: AcademyText
  hero: Photo | null
  rooms: Photo | null
  gallery: Photo[]
}

/** Words and photos of the Academy page (Sanity → Academy Page). No photos until some are added. */
export async function getAcademyPage(): Promise<AcademyPageContent> {
  'use cache'
  cacheLife('minutes')

  const alt = 'Hands-on training at Angel Touch Academy, Satellite, Ahmedabad'
  try {
    const doc = await client.fetch<(Parameters<typeof academyTextFrom>[0] & {
      heroPhoto?: SanityPhoto | null
      roomsPhoto?: SanityPhoto | null
      gallery?: (SanityPhoto | null)[] | null
    }) | null>(ACADEMY_PAGE_QUERY, {}, { next: { revalidate: 60 } })
    return {
      text: academyTextFrom(doc),
      hero: photoFromSanity(doc?.heroPhoto, alt),
      rooms: photoFromSanity(doc?.roomsPhoto, alt),
      gallery: photosFromSanity(doc?.gallery, alt),
    }
  } catch (err) {
    console.error('[Academy] Could not load the page from Sanity:', err)
    return { text: academyTextFrom(null), hero: null, rooms: null, gallery: [] }
  }
}
