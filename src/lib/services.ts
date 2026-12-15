import { CATEGORY_MAP, categoryName } from './treatmentCategories'
import type { Photo } from './photo'
import type { TreatmentItem } from './treatmentData'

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
  /** One-line summary, for llms.txt */
  summary: string
  /** 2–3 short paragraphs: what the service is, and how Angel Touch does it */
  intro: string[]
  /** Sanity treatment categories whose treatments are listed on the page */
  categories: string[]
  /** Optional note shown under the menu (e.g. services booked on enquiry) */
  menuNote?: string
  /** Optional photo (must show no third-party brand labels) */
  photo: Photo | null
  /** More photos, shown on the service's own page */
  gallery: Photo[]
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

export type MenuGroup = { key: string; name: string; treatments: TreatmentItem[] }

/** One service on the menu: its categories with their treatments, and those we only talk about on request. */
export type MenuChapter = { id: string; name: string; slug?: string; groups: MenuGroup[]; onRequest: { key: string; name: string }[] }

/** The treatments of these categories, in menu order (the numbers in Sanity), empty ones apart. */
export function menuGroups(categories: string[], treatments: TreatmentItem[]): Pick<MenuChapter, 'groups' | 'onRequest'> {
  const order = Object.keys(CATEGORY_MAP)
  const all = [...new Set(categories)]
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .map((key) => ({ key, name: categoryName(key), treatments: treatments.filter((t) => t.category === key) }))
  return {
    groups: all.filter((g) => g.treatments.length > 0),
    onRequest: all.filter((g) => g.treatments.length === 0).map(({ key, name }) => ({ key, name })),
  }
}

/** The whole menu, one chapter per service page. What no service page covers comes last, so nothing is lost. */
export function menuChapters(pages: ServicePage[], treatments: TreatmentItem[]): MenuChapter[] {
  const taken = new Set<string>()
  const chapters: MenuChapter[] = pages.map((p) => {
    const mine = p.categories.filter((c) => !taken.has(c))
    mine.forEach((c) => taken.add(c))
    return { id: p.slug, name: p.name, slug: p.slug, ...menuGroups(mine, treatments) }
  })
  const rest = menuGroups(Object.keys(CATEGORY_MAP).filter((c) => !taken.has(c)), treatments)
  const loose = treatments.filter((t) => !t.category || !CATEGORY_MAP[t.category])
  if (loose.length) rest.groups.push({ key: 'other', name: 'Other treatments', treatments: loose })
  chapters.push({ id: 'more', name: 'More services', ...rest })
  return chapters.filter((c) => c.groups.length + c.onRequest.length > 0)
}
