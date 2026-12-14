import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { FadeIn } from '@/components/atoms/FadeIn'
import { JsonLd } from '@/components/atoms/JsonLd'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import { pageMetadata, breadcrumbJsonLd, absoluteUrl, ENTITY_IDS } from '@/lib/seo'
import { findServicePage } from '@/lib/services'
import { getServicePages } from '@/lib/serviceData'
import { getTreatments } from '@/lib/treatmentData'
import { GUEST_REVIEWS } from '@/lib/reviews'
import { SITE_INFO } from '@/lib/siteInfo'
import { generateWhatsAppLink } from '@/utils/whatsapp'

// The address is only known when someone opens it, so the header waits for it too
export const instant = false

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getServicePages()).map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = findServicePage(await getServicePages(), slug)
  if (!s) return {}
  return pageMetadata({
    title: s.title,
    description: s.description,
    path: `/services/${s.slug}`,
    ...(s.image ? { image: { url: s.image.src, alt: s.image.alt } } : {}),
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const pages = await getServicePages()
  const s = findServicePage(pages, slug)
  if (!s) notFound()

  const treatments = (await getTreatments()).filter((t) => t.category && s.categories.includes(t.category))
  const reviews = GUEST_REVIEWS.filter((r) => s.reviews.includes(r.name))
  const related = s.related.map((r) => findServicePage(pages, r)).filter((r): r is NonNullable<typeof r> => !!r)
  const pageUrl = absoluteUrl(`/services/${s.slug}`)
  const book = (item?: string) => generateWhatsAppLink({ type: 'TREATMENT', itemName: item ?? s.name, itemUrl: pageUrl })

  // Service structured data: provided by the salon (same @id as the home page),
  // with the real treatment menu as its offer catalogue. No prices (on enquiry).
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: s.h1,
    serviceType: s.serviceType,
    description: s.intro[0],
    url: pageUrl,
    provider: { '@id': ENTITY_IDS.business },
    areaServed: { '@type': 'City', name: 'Ahmedabad' },
    audience: { '@type': 'PeopleAudience', suggestedGender: 'female' },
    ...(s.image ? { image: absoluteUrl(s.image.src) } : {}),
    ...(treatments.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${s.name} menu`,
            itemListElement: treatments.map((t) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: t.name } })),
          },
        }
      : {}),
  }

  return (
    <article className="bg-[#faf8f2] min-h-screen">
      <JsonLd
        data={[
          serviceSchema,
          breadcrumbJsonLd([
            { name: 'Services', path: '/services' },
            { name: s.name, path: `/services/${s.slug}` },
          ]),
        ]}
      />

      {/* Hero: photo (when there is one) beside the H1 and intro */}
      <header className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-14 sm:pt-16 md:pt-20 md:pb-20">
        <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: s.name }]} />
        <div className={`grid gap-10 lg:gap-16 items-center ${s.image ? 'lg:grid-cols-[1.05fr_1fr]' : ''}`}>
          <FadeIn>
            <div className="max-w-[640px]">
              <h1 className="eyebrow mb-5">{s.h1}</h1>
              <p
                className="text-[2.3rem] sm:text-[3.2rem] lg:text-[3.6rem] font-medium text-[#1e2228] leading-[1.05] mb-7"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
              >
                <AccentTitle text={s.headline} />
              </p>
              <span className="gold-rule mb-7" />
              {s.intro.map((para, i) => (
                <p key={i} className={`text-[15.5px] md:text-[16.5px] leading-[1.8] mb-4 ${i === 0 ? 'text-[#2c2f33]' : 'text-[#4a4846]'}`}>
                  {para}
                </p>
              ))}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8">
                <a href={book()} target="_blank" rel="noopener noreferrer" className="at-btn" aria-label={`Book ${s.name} on WhatsApp (opens in a new tab)`}>
                  Book on WhatsApp <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href={SITE_INFO.phoneHref} className="at-btn-ghost tabular">Call {SITE_INFO.phoneDisplay}</a>
              </div>
            </div>
          </FadeIn>

          {s.image && (
            <FadeIn direction="none" delay={0.1}>
              <div className="relative offset-frame mr-3.5 sm:mr-4">
                <div className="relative w-full aspect-[4/3] bg-[#e9f3e9] overflow-hidden">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" loading="eager" fetchPriority="high" />
                </div>
              </div>
            </FadeIn>
          )}
        </div>
      </header>

      {/* The live treatment menu from Sanity */}
      <section className="bg-white border-y border-[#dde7dd] py-16 md:py-20" aria-labelledby="menu-title">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-[1fr_auto] md:items-end gap-4 mb-8 md:mb-10">
            <div>
              <p className="eyebrow mb-3">The menu</p>
              <h2 id="menu-title" className="text-[1.7rem] md:text-[2.2rem] font-medium text-[#1e2228] leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                {s.name} at <span className="accent-italic">Angel Touch</span>
              </h2>
            </div>
            <p className="text-[13.5px] text-[#5c5a58] md:text-right max-w-xs">Prices are given on enquiry. Tap a treatment to ask on WhatsApp.</p>
          </div>

          {treatments.length > 0 ? (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {treatments.map((t) => (
                <li key={t.name}>
                  <a
                    href={book(t.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 min-h-[56px] px-5 py-3 bg-[#faf8f2] border border-[#dde7dd] hover:border-[#2e7a3a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
                  >
                    <span className="text-[15px] text-[#1e2228]">
                      {t.name}
                      {t.duration && <span className="block text-[12px] text-[#6b6e68] mt-0.5">{t.duration}</span>}
                    </span>
                    <span className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1e5f2e] shrink-0 group-hover:translate-x-0.5 transition-transform">
                      Ask <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px] text-[#4a4846]">
              Ask us on WhatsApp for the current {s.name.toLowerCase()} options.
            </p>
          )}
          {s.menuNote && <p className="mt-5 text-[13.5px] text-[#5c5a58]">{s.menuNote}</p>}
          <p className="mt-6">
            <Link href="/treatments" className="at-link">See the full treatment menu <span className="arrow" aria-hidden="true">→</span></Link>
          </p>
        </div>
      </section>

      {/* Real Google reviews that mention this service */}
      {reviews.length > 0 && (
        <section className="py-16 md:py-20" aria-labelledby="reviews-title">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <p className="eyebrow mb-3">From our Google reviews</p>
            <h2 id="reviews-title" className="sr-only">Guest reviews</h2>
            <div className={`grid gap-5 ${reviews.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
              {reviews.map((r) => (
                <figure key={r.name} className="at-card bg-white p-6 sm:p-8">
                  <blockquote className="text-[1.1rem] md:text-[1.2rem] text-[#1e2228] leading-[1.6]" style={{ fontFamily: 'var(--font-heading)' }}>
                    &ldquo;{r.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#1e2228]">
                    {r.name} <span className="text-[#1e5f2e] font-normal">· {r.service}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6">
              <a href={SITE_INFO.google.placeUrl} target="_blank" rel="noopener noreferrer" className="at-link">
                Read all reviews on Google <span className="arrow" aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </section>
      )}

      {/* How booking works + visit details (same facts as the FAQ and contact page) */}
      <section className={`py-16 md:py-20 ${reviews.length > 0 ? 'bg-white border-t border-[#dde7dd]' : ''}`} aria-labelledby="visit-title">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className="eyebrow mb-3">How to book</p>
            <h2 id="visit-title" className="text-[1.6rem] md:text-[2rem] font-medium text-[#1e2228] leading-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Booking takes one <span className="accent-italic">message</span>.
            </h2>
            <ol className="space-y-4">
              {[
                `Message us on WhatsApp (or call ${SITE_INFO.phoneDisplay}) with the treatment you would like.`,
                'We reply with an available time. Your appointment is confirmed once we reply.',
                'Visit our women-only studio in Satellite, Ahmedabad. Treatments are given in private rooms.',
              ].map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-[#e9f3e9] text-[#1e5f2e] text-[13px] font-semibold flex items-center justify-center tabular">{i + 1}</span>
                  <span className="text-[15px] text-[#4a4846] leading-[1.7] pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="at-card bg-[#faf8f2] p-6 sm:p-8">
            <p className="eyebrow mb-4">Visit us</p>
            <p className="text-[17px] text-[#1e2228] font-medium mb-1">{SITE_INFO.google.name}</p>
            <address className="not-italic text-[15px] text-[#4a4846] leading-[1.7] mb-5">{SITE_INFO.address}</address>
            <dl className="text-[14px] text-[#4a4846] space-y-1.5 mb-6 tabular">
              {SITE_INFO.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-[#dde7dd] pb-1.5">
                  <dt>{h.days}</dt>
                  <dd className="text-[#1e2228]">{h.time}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <a href={SITE_INFO.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="at-link at-link-green">
                Get directions <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href={SITE_INFO.phoneHref} className="at-link tabular">{SITE_INFO.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Related services: internal links between service pages */}
      {related.length > 0 && (
        <section className="border-t border-[#dde7dd] py-14 md:py-16" aria-labelledby="related-title">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <h2 id="related-title" className="eyebrow mb-6">You may also like</h2>
            <ul className="grid sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="at-card group block h-full bg-white p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
                    <span className="block text-[1.15rem] text-[#1e2228] mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>{r.name}</span>
                    <span className="block text-[13.5px] text-[#5c5a58] leading-relaxed mb-4">{r.summary}</span>
                    <span className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1e5f2e]">Learn more <span className="arrow" aria-hidden="true">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}
