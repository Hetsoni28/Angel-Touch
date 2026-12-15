  import Link from 'next/link'
  import type { Metadata } from 'next'
  import { FadeIn } from '@/components/atoms/FadeIn'
  import { JsonLd } from '@/components/atoms/JsonLd'
  import { PhotoGallery } from '@/components/molecules/PhotoGallery'
  import { ServiceTile } from '@/components/molecules/ServiceTile'
  import { MenuSearch } from '@/components/organisms/MenuSearch'
  import { PhotoHero } from '@/components/organisms/PhotoHero'
  import { menuEntries } from '@/lib/menuSearch'
  import { menuChapters } from '@/lib/services'
  import { pageMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo'
  import { getServicePages, getServicesPagePhotos } from '@/lib/serviceData'
  import { getTreatments } from '@/lib/treatmentData'
  import { generateWhatsAppLink } from '@/utils/whatsapp'

  export const metadata: Metadata = pageMetadata({
    title: 'Beauty Parlour Services in Satellite Ahmedabad',
    description:
      'Facials, skin and hair treatments, Shirodhara, body spa, waxing, threading, manicure, pedicure, nail art and bridal makeup at our women-only parlour in Ahmedabad.',
    path: '/services',
  })

  /** Large tiles open (and, when needed, close) the list so that every row of three is full. */
  function isWide(i: number, n: number): boolean {
    if (n < 2 || n % 3 === 0) return false
    return i < 2 || (n % 3 === 1 && n >= 4 && i >= n - 2)
  }

  /** Hub for the dedicated service pages: one picture per service, linking to its page. */
  export default async function ServicesPage() {
    const [pages, treatments, photos] = await Promise.all([getServicePages(), getTreatments(), getServicesPagePhotos()])
    const listSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Beauty parlour and salon services at Angel Touch, Satellite, Ahmedabad',
      itemListElement: pages.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.h1,
        url: absoluteUrl(`/services/${s.slug}`),
      })),
    }

    // The same photo on two services would show twice side by side: the second keeps its drawing
    const used = new Set<string>()
    const tiles = pages.map((s) => {
      const photo = s.photo && !used.has(s.photo.url) ? s.photo : null
      if (photo) used.add(photo.url)
      const n = treatments.filter((t) => t.category && s.categories.includes(t.category)).length
      return { slug: s.slug, name: s.name, photo, note: n > 1 ? `${n} treatments` : undefined }
    })

    return (
      <div className="bg-[#faf8f2] min-h-screen">
        <JsonLd data={[listSchema, breadcrumbJsonLd([{ name: 'Services', path: '/services' }])]} />
        <PhotoHero
          photo={photos.hero}
          usual={{
            src: '/images/ayurvedic_facial_therapy.jpg',
            alt: 'A guest having an Ayurvedic facial in a private treatment room',
            position: 'object-[58%_50%] sm:object-[50%_27%]',
          }}
          crumb="Services"
          heading={'From threading\nto Shirodhara.'}
          h1="Beauty Parlour Services in Satellite, Ahmedabad"
          intro="All services are given by appointment, in private rooms, at our women-only studio near Judges Bungalow Road."
        >
          <a
            href={generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to book a treatment.' })}
            target="_blank"
            rel="noopener noreferrer"
            className="at-btn at-hero-book"
            aria-label="Book a treatment on WhatsApp (opens in a new tab)"
          >
            Book on WhatsApp
          </a>
          <Link href="/treatments" className="at-btn-ghost !bg-white !border-white">See the full menu</Link>
        </PhotoHero>

        <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24" aria-label="Services">
          <MenuSearch
            entries={menuEntries(menuChapters(pages, treatments))}
            heading={
              <h2 className="text-[2.2rem] md:text-[3.1rem] text-[#1e2228] leading-[1.08]" style={{ letterSpacing: '-0.015em' }}>
                Find your <span className="accent-italic">treatment</span>
              </h2>
            }
          >
          <ul className="grid grid-cols-2 lg:grid-cols-6 gap-x-4 sm:gap-x-6 gap-y-10 md:gap-y-14">
            {tiles.map((s, i) => {
              const wide = isWide(i, tiles.length)
              const alone = tiles.length % 2 === 1 && i === 0 // the first of an odd number, in two columns
              return (
                <li key={s.slug} className={`${wide ? 'lg:col-span-3' : 'lg:col-span-2'} ${alone ? 'max-lg:col-span-2' : ''}`}>
                  <FadeIn>
                    <ServiceTile
                      {...s}
                      level="h3"
                      shape={`${alone ? 'aspect-[3/2] sm:aspect-[2/1]' : 'aspect-square sm:aspect-[4/3]'} ${wide ? 'lg:aspect-[3/2]' : 'lg:aspect-[5/4]'}`}
                      sizes={`(max-width: 1023px) ${alone ? '100vw' : '50vw'}, ${wide ? '620px' : '410px'}`}
                    />
                  </FadeIn>
                </li>
              )
            })}
          </ul>
        </MenuSearch>
      </section>

      {photos.gallery.length > 0 && (
        <section id="inside" className="max-w-7xl mx-auto px-6 md:px-10 pt-4 pb-20 md:pb-28">
          <h2 className="text-[2.2rem] md:text-[3.1rem] text-[#1e2228] leading-[1.08] mb-10 md:mb-14" style={{ letterSpacing: '-0.015em' }}>
            Inside the <span className="accent-italic">studio</span>
          </h2>
          <PhotoGallery photos={photos.gallery} label="Photos from the Angel Touch studio" />
        </section>
      )}
    </div>
  )
}
