import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { DoorstepScene } from '@/components/atoms/DoorstepScene'
import { FadeIn } from '@/components/atoms/FadeIn'
import { JsonLd } from '@/components/atoms/JsonLd'
import { StudioClock } from '@/components/molecules/StudioClock'
import { ContactHero } from '@/components/organisms/ContactHero'
import { ContactPostcard } from '@/components/organisms/ContactPostcard'
import { BUSINESS_SCHEMA } from '@/lib/businessSchema'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import { SITE_INFO } from '@/lib/siteInfo'
import { generateWhatsAppLink } from '@/utils/whatsapp'

export const metadata: Metadata = pageMetadata({
  title: 'Contact & Directions, Satellite Ahmedabad',
  description:
    'Visit Angel Touch at UGF-6 Policlinic Chamber, opp. Judges Bungalow Road, Satellite, Ahmedabad. Call or WhatsApp +91 97231 79638 to book.',
  path: '/contact',
  keywords: [
    'Angel Touch address Ahmedabad',
    'Heena Thaker contact number',
    'beauty parlour Satellite Ahmedabad contact',
    'beauty parlour near Judges Bungalow Road',
    'Women salon Satellite contact',
    'Book Ayurvedic treatment Ahmedabad',
  ],
})

/** The ways to reach the studio, each with a small drawing that moves now and then. */
const WAYS: { name: string; detail: string; href: string; label: string; art: ReactNode }[] = [
  {
    name: 'Call',
    detail: SITE_INFO.phoneDisplay,
    href: SITE_INFO.phoneHref,
    label: `Call Angel Touch at ${SITE_INFO.phoneDisplay}`,
    art: (
      <>
        <path d="M22 30C24 26 40 26 42 30L50 50C51 54 49 56 46 56H18C15 56 13 54 14 50Z" fill="#fff" />
        <circle cx="32" cy="42" r="8" fill="#d5e7d3" />
        <path d="M32 36.5v.1M37 39.5v.1M37 45v.1M32 47.6v.1M27 45v.1M27 39.5v.1" strokeWidth="2.6" />
        <g className="ds-ring">
          <path d="M12 23C10 14 21 8 32 8C43 8 54 14 52 23C51 28 42 28 41 23C40 19 36 17 32 17C28 17 24 19 23 23C22 28 13 28 12 23Z" fill="#edc179" />
        </g>
      </>
    ),
  },
  {
    name: 'WhatsApp',
    detail: 'Book or ask in a message',
    href: generateWhatsAppLink({ type: 'GENERAL' }),
    label: 'Message Angel Touch on WhatsApp (opens in a new tab)',
    art: (
      <>
        <path d="M50 25H54C57 25 58 27 58 29V44C58 46 57 48 54 48H52V56L43 48H32" />
        <path d="M10 12H46C49 12 50 14 50 16V35C50 38 48 39 46 39H27L16 48V39H10C7 39 6 37 6 35V16C6 14 7 12 10 12Z" fill="#fff" />
        {[18, 28, 38].map((x, i) => (
          <circle key={x} className="ds-type" style={{ animationDelay: `${i * 0.18}s` }} cx={x} cy="26" r="2.8" fill="#edc179" strokeWidth="1.4" />
        ))}
      </>
    ),
  },
  {
    name: 'Instagram',
    detail: '@angeltouch_by_heena_thaker',
    href: SITE_INFO.instagramUrl,
    label: 'See Angel Touch on Instagram (opens in a new tab)',
    art: (
      <>
        <path d="M8 22C8 19 10 18 12 18H20L24 12H40L44 18H52C54 18 56 19 56 22V48C56 51 54 52 52 52H12C10 52 8 51 8 48Z" fill="#fff" />
        <circle cx="32" cy="34" r="11" fill="#d5e7d3" />
        <g className="ds-lens" strokeWidth="1.5">
          <path d="M32 23L38 32.6M41.5 28.5L36 38.4M41.5 39.5L30.2 39.6M32 45L26 35.4M22.5 39.5L28 29.6M22.5 28.5L33.8 28.4" />
        </g>
        <circle cx="32" cy="34" r="3.4" fill="#edc179" stroke="none" />
        <path className="ds-flash" d="M50 8V3M57 11L60 7M60 18H64" stroke="#b7791f" />
      </>
    ),
  },
  {
    name: 'Google reviews',
    detail: 'What guests say, with photos',
    href: SITE_INFO.google.placeUrl,
    label: 'Read reviews of Angel Touch on Google (opens in a new tab)',
    art: (
      <>
        <path d="M14 7H50V58L41 51L32 58L23 51L14 58Z" fill="#fff" />
        <path className="ds-star" d="M32 14L35.4 21.6L43.6 22.4L37.4 27.9L39.2 36L32 31.8L24.8 36L26.6 27.9L20.4 22.4L28.6 21.6Z" fill="#edc179" />
        <path d="M22 43H42" />
      </>
    ),
  },
]

export default function ContactPage() {
  return (
    <div className="bg-[#faf8f2]">
      <JsonLd data={[BUSINESS_SCHEMA, breadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])]} />
      <ContactHero scene={<DoorstepScene />} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-16 md:py-28" aria-label="Write to us">
        <FadeIn>
          <ContactPostcard />
        </FadeIn>
      </section>

      <section className="bg-[#e9f3e9] py-16 md:py-24" aria-label="Opening hours and other ways to reach us">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-x-20 gap-y-14 items-center">
          <StudioClock />
          <ul>
            {WAYS.map((w) => (
              <li key={w.name} className="border-t border-[#c9dcc9] last:border-b">
                <a
                  href={w.href}
                  aria-label={w.label}
                  {...(w.href.startsWith('tel:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group at-way flex items-center gap-5 sm:gap-7 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="w-[52px] sm:w-[60px] shrink-0 overflow-visible"
                    fill="none"
                    stroke="#1e5f2e"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {w.art}
                  </svg>
                  <span className="min-w-0">
                    <span className="block text-[1.35rem] sm:text-[1.5rem] leading-tight text-[#1e2228] group-hover:text-[#1e5f2e] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                      {w.name}
                    </span>
                    <span className="block mt-0.5 text-[15px] sm:text-[16px] text-[#4a4846] tabular break-words">{w.detail}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Centred on the Google Business listing */}
      <section aria-labelledby="map-heading" className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-x-10 gap-y-2 mb-8">
          <h2 id="map-heading" className="text-[1.9rem] md:text-[2.3rem] text-[#1e2228] leading-[1.12]" style={{ letterSpacing: '-0.015em' }}>
            Find us on the <span className="accent-italic">map</span>
          </h2>
          <a
            href={SITE_INFO.google.placeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="at-contact-link"
            aria-label="Open Angel Touch in Google Maps (opens in a new tab)"
          >
            Open in Google Maps
          </a>
        </div>
        <div className="relative w-full aspect-square sm:aspect-[16/8] bg-[#e9f3e9] border border-[#dde7dd] overflow-hidden">
          <iframe
            title={`Map showing ${SITE_INFO.google.name}, Satellite, Ahmedabad`}
            src={SITE_INFO.google.embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          />
        </div>
      </section>
    </div>
  )
}
