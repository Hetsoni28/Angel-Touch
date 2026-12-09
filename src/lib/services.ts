/**
 * Dedicated service pages (/services/[slug]): one page per core service, the
 * #1 local-ranking factor for a salon. The pages are edited in Sanity Studio →
 * "Service Page" and loaded by getServicePages() (src/lib/serviceData.ts).
 * Each page combines its text from Sanity, the live treatment list for its
 * categories, matching real Google reviews (src/lib/reviews.ts, by reviewer
 * name) and the salon's real address, hours and WhatsApp booking.
 */
export type ServicePage = {
  slug: string
  /** Short name used in menus, cards and breadcrumbs */
  name: string
  /** Page <title> (the layout adds " | Angel Touch"); keep under ~46 characters */
  title: string
  /** Meta description, under 160 characters */
  description: string
  /** Visible H1 (small eyebrow heading) — service + location */
  h1: string
  /** Large display line under the H1; the last word is set in the accent italic */
  headline: string
  /** One-line summary for cards on /services and in menus */
  summary: string
  /** 2–3 short paragraphs: what the service is, and how Angel Touch does it */
  intro: string[]
  /** Sanity treatment categories whose treatments are listed on the page */
  categories: string[]
  /** Optional note shown under the menu (e.g. services booked on enquiry) */
  menuNote?: string
  /** Optional photo (must show no third-party brand labels) */
  image?: { src: string; alt: string }
  /** Reviewer names from GUEST_REVIEWS to quote on this page */
  reviews: string[]
  /** Related service slugs */
  related: string[]
  /** schema.org serviceType */
  serviceType: string
}

/** The service page among `pages` with this slug. */
export function findServicePage(pages: ServicePage[], slug: string): ServicePage | undefined {
  return pages.find((s) => s.slug === slug)
}

/** For each treatment category, the service page that covers it (first match wins). */
export function serviceLinksByCategory(pages: ServicePage[]): Record<string, { slug: string; name: string }> {
  const links: Record<string, { slug: string; name: string }> = {}
  for (const p of pages) for (const c of p.categories) links[c] ??= { slug: p.slug, name: p.name }
  return links
}
