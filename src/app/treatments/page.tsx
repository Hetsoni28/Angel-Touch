import { TreatmentsHero } from '@/components/organisms/TreatmentsHero'
import { TreatmentsCatalogue } from '@/components/organisms/TreatmentsCatalogue'
import { getServicePages } from '@/lib/serviceData'
import { menuChapters } from '@/lib/services'
import { getTreatments } from '@/lib/treatmentData'
import { TreatmentsAcademySection } from '@/components/organisms/TreatmentsAcademySection'
import { WhyAngelTouch } from '@/components/organisms/WhyAngelTouch'
import { InquiryCTA } from '@/components/organisms/InquiryCTA'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/atoms/JsonLd'
import { breadcrumbJsonLd, absoluteUrl, ORGANIZATION_REF } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Beauty Parlour & Salon Services in Ahmedabad',
  description:
    'Facials, Shirodhara, hair spa, keratin, waxing, threading, nail art and bridal makeup at our women-only beauty parlour in Satellite, Ahmedabad.',
  path: '/treatments',
  image: {
    url: '/images/treatment_shirodhara.jpg',
    alt: 'Shirodhara Ayurvedic oil therapy at Angel Touch salon, Satellite, Ahmedabad',
  },
  keywords: [
    'Ayurvedic treatments Ahmedabad',
    'Aroma facials Satellite',
    'Aromatherapy Ahmedabad',
    'Shirodhara therapy Ahmedabad',
    'Abhyanga massage Satellite Ahmedabad',
    'Botanical skin facial Satellite',
    'Herbal hair spa Ahmedabad',
    'Bridal makeup artist Satellite Ahmedabad',
    'Ayurvedic wellness sanctuary Ahmedabad',
    'Women salon Satellite Ahmedabad',
  ],
})

export default async function TreatmentsPage() {
  const [treatments, pages] = await Promise.all([getTreatments(), getServicePages()])

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Ayurvedic salon treatments at Angel Touch, Satellite, Ahmedabad',
    url: absoluteUrl('/treatments'),
    itemListElement: treatments
      .slice(0, 100)
      .map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: t.name,
          ...(t.description ? { description: t.description } : {}),
          ...(t.photo ? { image: t.photo.url } : {}),
          provider: ORGANIZATION_REF,
          areaServed: { '@type': 'City', name: 'Ahmedabad' },
        },
      })),
  }

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: 'Treatments', path: '/treatments' }]),
          ...(treatments.length > 0 ? [servicesSchema] : []),
        ]}
      />
      <TreatmentsHero />
      <TreatmentsCatalogue chapters={menuChapters(pages, treatments)} count={treatments.length} />
      <TreatmentsAcademySection />
      <WhyAngelTouch />
      <InquiryCTA />
    </>
  )
}

