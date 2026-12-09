import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'

export type TreatmentItem = { name: string; category?: string | null; duration?: string | null }

/**
 * The treatment menu from Sanity (name, category, duration), cached for an hour.
 * Used by the service pages and llms.txt. Returns [] if Sanity can't be reached.
 */
export async function getTreatments(): Promise<TreatmentItem[]> {
  'use cache'
  cacheLife('hours')
  try {
    return await client.fetch<TreatmentItem[]>(
      `*[_type == "treatment" && defined(name)]{ name, category, duration } | order(name asc)`,
      {},
      { next: { revalidate: 3600 } },
    )
  } catch (err) {
    console.error('[Treatments] Could not load the menu from Sanity:', err)
    return []
  }
}
