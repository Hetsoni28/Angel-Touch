import { cacheLife } from 'next/cache'
import { client } from '@/sanity/lib/client'
import type { ServicePage } from './services'

const SERVICE_PAGES_QUERY = `*[_type == "servicePage" && defined(slug.current) && defined(name)] | order(order asc) {
  name,
  "slug": slug.current,
  title,
  description,
  h1,
  headline,
  summary,
  intro,
  categories,
  menuNote,
  "image": select(defined(image.asset) => { "src": image.asset->url, "alt": coalesce(image.alt, name) }),
  reviews,
  "related": related[]->slug.current,
  serviceType
}`

type Doc = Partial<ServicePage> & { slug?: string; name?: string; related?: (string | null)[] | null; image?: { src?: string; alt?: string } | null }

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
        ...(d.image?.src ? { image: { src: d.image.src, alt: d.image.alt || d.name } } : {}),
        reviews: (d.reviews ?? []).filter(Boolean),
        related: (d.related ?? []).filter((r): r is string => !!r),
        serviceType: d.serviceType || d.name,
      }))
  } catch (err) {
    console.error('[Services] Could not load service pages from Sanity:', err)
    return []
  }
}
