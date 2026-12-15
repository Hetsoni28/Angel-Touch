import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { ALL_MASTERCLASSES_QUERY } from '@/sanity/lib/queries'
import { daysUntil } from './portalFormat'

/** A class as Sanity returns it for lists. Only the title and date are always there. */
export interface ClassItem {
  _id: string
  title: string
  slug?: string | null
  date: string
  shortDescription?: string | null
  imageUrl?: string | null
  imageAlt?: string | null
  duration?: string | null
  price?: number | null
  /** Set when it was one of the academy courses */
  category?: string | null
  isCancelled?: boolean | null
  completedPhotoUrl?: string | null
  completedPhotoAlt?: string | null
  completedNote?: string | null
}

/** Finished once its day is over in India, so a class is never "completed" while it is running. */
export const isFinished = (date: string, now = new Date()) => daysUntil(date, now) < 0

/**
 * Published classes, split into what is coming (soonest first) and what has been taught
 * (latest first). Cancelled classes are in neither. Kept for a minute, so a class moves
 * across by itself the day after it is held. Empty lists if Sanity can't be reached.
 */
export async function getClasses(): Promise<{ upcoming: ClassItem[]; completed: ClassItem[] }> {
  'use cache'
  cacheLife('minutes')
  try {
    const docs = await client.fetch<ClassItem[]>(ALL_MASTERCLASSES_QUERY, {}, { next: { revalidate: 60 } })
    const now = new Date()
    const classes = (docs ?? []).filter((c) => c.title && c.date && !c.isCancelled)
    return {
      upcoming: classes.filter((c) => !isFinished(c.date, now)),
      completed: classes.filter((c) => isFinished(c.date, now)).reverse(),
    }
  } catch (err) {
    console.error('[Classes] Could not load classes from Sanity:', err)
    return { upcoming: [], completed: [] }
  }
}
