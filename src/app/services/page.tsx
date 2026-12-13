import Link from 'next/link'
import type { Metadata } from 'next'
import { FadeIn } from '@/components/atoms/FadeIn'
import { ServiceArt } from '@/components/atoms/SalonArt'
import { JsonLd } from '@/components/atoms/JsonLd'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import { pageMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo'
import { getServicePages } from '@/lib/serviceData'
import { generateWhatsAppLink } from '@/utils/whatsapp'

export const metadata: Metadata = pageMetadata({
  title: 'Beauty Parlour Services in Satellite Ahmedabad',
  description:
    'Facials, skin and hair treatments, Shirodhara, body spa, waxing, threading, manicure, pedicure, nail art and bridal makeup at our women-only parlour in Ahmedabad.',
  path: '/services',
})

/** Hub for the dedicated service pages: one card per service, linking to its page. */
export default async function ServicesPage() {
  const SERVICE_PAGES = await getServicePages()
  const listSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Beauty parlour and salon services at Angel Touch, Satellite, Ahmedabad',
    itemListElement: SERVICE_PAGES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.h1,
      url: absoluteUrl(`/services/${s.slug}`),
    })),
  }

  return (
    <div className="bg-[#faf8f2] min-h-screen">
      <JsonLd data={[listSchema, breadcrumbJsonLd([{ name: 'Services', path: '/services' }])]} />

      <header className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-12 sm:pt-16 md:pt-20 md:pb-16">
        <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
        <FadeIn>
          <div className="max-w-[680px]">
            <h1 className="eyebrow mb-5">Beauty Parlour Services in Satellite, Ahmedabad</h1>
            <p
              className="text-[2.3rem] sm:text-[3.2rem] lg:text-[3.6rem] font-medium text-[#1e2228] leading-[1.05] mb-7"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            >
              Every service, <span className="accent-italic">explained</span>.
            </p>
            <span className="gold-rule mb-7" />
            <p className="text-[15.5px] md:text-[16.5px] text-[#4a4846] leading-[1.8] mb-8">
              What each service involves, the treatments on our menu, and how to book. All services are
              given by appointment at our women-only studio near Judges Bungalow Road, Satellite.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href={generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to book a treatment.' })}
                target="_blank"
                rel="noopener noreferrer"
                className="at-btn"
                aria-label="Book a treatment on WhatsApp (opens in a new tab)"
              >
                Book on WhatsApp <span className="arrow" aria-hidden="true">→</span>
              </a>
              <Link href="/treatments" className="at-btn-ghost">See the full menu</Link>
            </div>
          </div>
        </FadeIn>
      </header>

      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28" aria-label="Services">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {SERVICE_PAGES.map((s, i) => (
            <li key={s.slug}>
              <FadeIn delay={0.04 * (i % 3)} className="h-full">
                <Link
                  href={`/services/${s.slug}`}
                  className="at-card group flex flex-col h-full bg-white p-6 md:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
                >
                  <ServiceArt slug={s.slug} className="w-[88px] mb-5" />
                  <h2 className="text-[1.3rem] text-[#1e2228] leading-snug mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    {s.name}
                  </h2>
                  <p className="text-[14px] text-[#5c5a58] leading-relaxed mb-5 grow">{s.summary}</p>
                  <span className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#1e5f2e]">
                    Learn more <span className="arrow" aria-hidden="true">→</span>
                  </span>
                </Link>
              </FadeIn>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
