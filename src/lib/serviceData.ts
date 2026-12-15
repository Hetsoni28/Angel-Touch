import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import { SERVICE_PAGES_QUERY, SERVICES_PAGE_QUERY } from '@/sanity/lib/queries'
import { photoFromSanity, photosFromSanity, type Photo, type SanityPhoto } from './photo'
import type { ServicePage } from './services'

type Doc = Partial<Omit<ServicePage, 'photo' | 'gallery' | 'related'>> & {
  related?: (string | null)[] | null
  image?: SanityPhoto | null
  gallery?: (SanityPhoto | null)[] | null
}

/**
 * Service pages from Sanity Studio → "Service Page", in their set order.
 * Cached for a few minutes (edits show shortly after publishing); the
 * request itself refreshes at least every 60s. Returns [] if Sanity can't be reached.
 */
export async function getServicePages(): Promise<ServicePage[]> {
  'use cache'
  cacheLife('minutes')
  try {
    const docs = await client.fetch<Doc[]>(SERVICE_PAGES_QUERY, {}, { next: { revalidate: 60 } })
    return (docs ?? [])
      .filter((d): d is Doc & { slug: string; name: string } => !!d.slug && !!d.name)
      .map((d) => ({
        slug: d.slug,
        name: d.name,
        title: d.title || d.name,
        description: d.description || '',
        h1: d.h1 || `${d.name} in Satellite, Ahmedabad`,
        headline: d.headline || d.name,
        summary: d.summary || '',
        intro: (d.intro ?? []).filter(Boolean),
        categories: (d.categories ?? []).filter(Boolean),
        ...(d.menuNote ? { menuNote: d.menuNote } : {}),
        photo: photoFromSanity(d.image, d.name),
        gallery: photosFromSanity(d.gallery, `${d.name} at Angel Touch, Satellite, Ahmedabad`),
        reviews: (d.reviews ?? []).filter(Boolean),
        related: (d.related ?? []).filter((r): r is string => !!r),
        serviceType: d.serviceType || d.name,
      }))
  } catch (err) {
    console.error('[Services] Could not load service pages from Sanity:', err)
    return []
  }
}

/** Photos of the Services page itself (Sanity → Services Page). None until some are added. */
export async function getServicesPagePhotos(): Promise<{ hero: Photo | null; gallery: Photo[] }> {
  'use cache'
  cacheLife('minutes')
  const alt = 'Angel Touch women-only studio in Satellite, Ahmedabad'
  try {
    const doc = await client.fetch<{ heroPhoto?: SanityPhoto | null; gallery?: (SanityPhoto | null)[] | null } | null>(
      SERVICES_PAGE_QUERY,
      {},
      { next: { revalidate: 60 } },
    )
    return { hero: photoFromSanity(doc?.heroPhoto, alt), gallery: photosFromSanity(doc?.gallery, alt) }
  } catch (err) {
    console.error('[Services] Could not load the page photos from Sanity:', err)
    return { hero: null, gallery: [] }
  }
}
