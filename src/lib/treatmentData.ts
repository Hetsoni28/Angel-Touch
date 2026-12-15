import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { TREATMENT_MENU_QUERY } from '@/sanity/lib/queries'
import { photoFromSanity, type Photo, type SanityPhoto } from './photo'

export type TreatmentItem = {
  id: string
  name: string
  category?: string | null
  duration?: string | null
  /** For structured data only: the menu shows names, not descriptions */
  description?: string | null
  /** Extra words the menu search finds it by */
  keywords?: string[] | null
  photo: Photo | null
}

/**
 * The treatment menu from Sanity, by name, cached for a few minutes so new photos and
 * names show soon after publishing. Returns [] if Sanity can't be reached.
 */
export async function getTreatments(): Promise<TreatmentItem[]> {
  'use cache'
  cacheLife('minutes')
  try {
    const docs = await client.fetch<(Omit<TreatmentItem, 'photo'> & { photo?: SanityPhoto | null })[]>(TREATMENT_MENU_QUERY, {}, { next: { revalidate: 60 } })
    return (docs ?? []).map((t) => ({ ...t, photo: photoFromSanity(t.photo, `${t.name} at Angel Touch, Satellite, Ahmedabad`) }))
  } catch (err) {
    console.error('[Treatments] Could not load the menu from Sanity:', err)
    return []
  }
}
