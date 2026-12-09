import { cacheLife } from 'next/cache'
import { SITE_INFO } from './siteInfo'
import { SITE_URL } from './seo'
import { FAQ_GROUPS } from './faq'
import { getAcademyCourses } from './academyData'
import { CATEGORY_MAP, categoryName } from './treatmentCategories'
import { getTreatments, type TreatmentItem } from './treatmentData'
import { getServicePages } from './serviceData'

/**
 * /llms.txt and /llms-full.txt (llmstxt.org format): a plain-Markdown summary of
 * the business for AI assistants. Google Search ignores these files; some other
 * AI tools may read them. Built only from facts already on the site (site info,
 * the Sanity treatment menu and academy courses, the FAQ), so it never drifts.
 * No instructions to AI systems, no hidden claims: just the facts.
 */

type Treatment = TreatmentItem

const url = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`
const hours = SITE_INFO.hours.map((h) => `${h.days}, ${h.time}`).join('; ')

/** Treatments grouped by category, in the same order as the Treatments page menu. */
function groupTreatments(treatments: Treatment[]) {
  const groups = new Map<string, Treatment[]>()
  for (const key of Object.keys(CATEGORY_MAP)) groups.set(key, [])
  for (const t of treatments) {
    const key = t.category && groups.has(t.category) ? t.category : 'other'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(t)
  }
  return [...groups.entries()].filter(([, list]) => list.length > 0)
}

function header(): string {
  return `# ${SITE_INFO.google.name}

> Women-only beauty parlour, Ayurvedic salon and beauty academy in Satellite, Ahmedabad, Gujarat, India, founded and led by Heena Thaker. Aesthetic skin treatments, aromatherapy facials, Shirodhara, hair spa and hair treatments, bridal and family makeup, waxing, threading, manicure, pedicure and nail art, plus beautician and cosmetology courses.

Also known as: Angel Touch, ${SITE_INFO.businessName}.

## Key facts

- Women only: all treatments, beauty services and academy courses are for women.
- Address: ${SITE_INFO.address}, India
- Phone and WhatsApp: ${SITE_INFO.phoneDisplay}
- Opening hours: ${hours}
- Booking: by WhatsApp or phone call; appointments are confirmed by reply. Treatment prices are given on enquiry, not listed on the website.
- Founder: Heena Thaker
- Google Maps listing: ${SITE_INFO.google.placeUrl}
- Instagram: ${SITE_INFO.instagramUrl}
- Website: ${SITE_URL}
`
}

export async function buildLlmsTxt(): Promise<string> {
  'use cache'
  cacheLife('hours')
  const [treatments, courses, servicePages] = await Promise.all([getTreatments(), getAcademyCourses(), getServicePages()])
  const groups = groupTreatments(treatments)

  const services = SITE_INFO.services.map((s) => `- ${s}`).join('\n')
  const categories = groups
    .map(([key, list]) => `- [${categoryName(key)}](${url(`/treatments?category=${key}`)}): ${list.length} treatment${list.length === 1 ? '' : 's'}, e.g. ${list.slice(0, 3).map((t) => t.name).join(', ')}`)
    .join('\n')
  const courseLines = courses.map((c) => `- ${c.num}. ${c.name}${c.duration ? ` (${c.duration})` : ''}: ${c.description}`).join('\n')

  return `${header()}
## Services

${services}

## Main pages

- [Home](${url('/')}): overview of the beauty parlour, salon and academy
- [Treatments](${url('/treatments')}): full treatment menu${treatments.length ? ` (${treatments.length} treatments in ${groups.length} categories)` : ''}, each bookable on WhatsApp
- [Academy](${url('/academy')}): ${courses.length ? `${courses.length} ` : ''}beautician, cosmetology, skin, hair, aromatherapy and Ayurveda courses
- [Live classes](${url('/classes')}): hands-on Ayurvedic formulation masterclasses with Heena Thaker
- [About Heena Thaker](${url('/about')}): the founder and the story of Angel Touch
- [Contact and directions](${url('/contact')}): address, map, phone, WhatsApp and hours
- [FAQ](${url('/faq')}): booking, cancellations, classes, products and courses

## Service pages

${servicePages.map((s) => `- [${s.h1}](${url(`/services/${s.slug}`)}): ${s.summary}`).join('\n')}
${categories ? `\n## Treatment categories\n\n${categories}\n` : ''}${courseLines ? `\n## Academy courses\n\n${courseLines}\n` : ''}
## Optional

- [Full details: complete treatment menu, courses and FAQ answers](${url('/llms-full.txt')})
- [Shop](${url('/shop')}): handcrafted Ayurvedic skincare and hair care products (opening soon; enquire on WhatsApp)
- [Privacy policy](${url('/privacy')})
- [Terms](${url('/terms')})
- [Refund policy](${url('/refund')})
`
}

export async function buildLlmsFullTxt(): Promise<string> {
  'use cache'
  cacheLife('hours')
  const [treatments, courses] = await Promise.all([getTreatments(), getAcademyCourses()])
  const groups = groupTreatments(treatments)

  const menu = groups
    .map(([key, list]) => `### ${categoryName(key)}\n\n${list.map((t) => `- ${t.name}${t.duration ? ` (${t.duration})` : ''}`).join('\n')}`)
    .join('\n\n')

  const courseBlocks = courses
    .map((c) => {
      const topics = c.subModules?.length
        ? c.subModules.map((m) => `- ${m.title}: ${m.topics.join('; ')}`).join('\n')
        : c.syllabus.map((t) => `- ${t}`).join('\n')
      return `### ${c.num}. ${c.name}\n\n${[c.duration ? `Duration / format: ${c.duration}` : '', c.description].filter(Boolean).join('\n\n')}\n\nTopics:\n\n${topics}`
    })
    .join('\n\n')

  const faq = FAQ_GROUPS.map((g) => `### ${g.title}\n\n${g.items.map((i) => `**${i.question}**\n\n${i.answer}`).join('\n\n')}`).join('\n\n')

  return `${header()}
## Treatment menu

Book any treatment on WhatsApp (${SITE_INFO.phoneDisplay}) or at ${url('/treatments')}. Prices are given on enquiry.

${menu || '- See ' + url('/treatments')}

## Academy courses

Enquire about dates and fees on WhatsApp. Course pages: ${url('/academy')}

${courseBlocks || '- See ' + url('/academy')}

## Frequently asked questions

${faq}
`
}
