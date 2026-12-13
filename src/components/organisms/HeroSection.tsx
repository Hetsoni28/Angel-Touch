import type { ReactNode } from 'react'
import Link from 'next/link'
import { HeroStage, type HeroSlide } from '@/components/organisms/HeroStage'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { getServicePages } from '@/lib/serviceData'

/*
 * HOME HERO: "The pour".
 * In Shirodhara, warm oil falls in a thin, steady stream onto the forehead. Here
 * the same stream falls through the whole screen, and each treatment spreads out
 * from the point where it lands (src/lib/pourRenderer.ts). The list along the
 * bottom is the real service pages: hover one to pour it, click to read about it.
 */

type HeroPhoto = Omit<HeroSlide, 'slug' | 'name'>

/**
 * The hero fills the screen, so it needs wide photos; the upright ones used on
 * some service pages would blur when stretched. `at` is where the oil lands.
 */
const PHOTOS: Record<string, HeroPhoto> = {
  shirodhara: {
    src: '/images/treatment_shirodhara.jpg',
    alt: 'Shirodhara at Angel Touch: warm oil poured from a brass vessel onto the forehead',
    at: [0.5375, 0.5],
    shift: 0.13,
  },
  'aroma-facial': {
    src: '/images/treatment_aroma_facial.jpg',
    alt: 'Aroma facial with a gentle face massage at Angel Touch',
    at: [0.585, 0.46],
    shift: 0.1,
  },
  'skin-treatment': {
    src: '/images/ayurvedic_facial_therapy.jpg',
    alt: 'Herbal paste brushed onto the face during a skin treatment at Angel Touch',
    at: [0.5, 0.45],
    shift: 0.15,
  },
  'body-spa': {
    src: '/images/ayurvedic_abhyanga.jpg',
    alt: 'Warm herbal oil poured into a bowl for a body massage at Angel Touch',
    at: [0.53, 0.7],
    shift: 0.08,
  },
  'bridal-makeup': {
    src: '/images/treatment_3d_makeup.jpg',
    alt: 'Bridal eye makeup with gold jewellery, seen close up',
    at: [0.46, 0.3],
    shift: 0.24,
  },
}

/** Treatments with a wide photo. Names come from Sanity; a page unpublished there drops out here too. */
async function getSlides(): Promise<HeroSlide[]> {
  const pages = await getServicePages()
  const slides = Object.entries(PHOTOS).flatMap(([slug, photo]) => {
    const page = pages.find((p) => p.slug === slug)
    return page ? [{ slug, name: page.name, ...photo }] : []
  })
  // Sanity unreachable: one photo, no list
  return slides.length ? slides : [{ slug: 'shirodhara', name: 'Shirodhara', ...PHOTOS.shirodhara }]
}

/** One word of the headline, rising out of its own mask. */
function HeroWord({ d, children }: { d: number; children: ReactNode }) {
  return <span className="at-hero-word"><span style={{ ['--d' as string]: `${d}s` }}>{children}</span></span>
}

export async function HeroSection() {
  const slides = await getSlides()
  const bookingLink = generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to book an appointment.' })

  return (
    <section className="relative w-full bg-[#17120e] overflow-hidden">
      <HeroStage
        slides={slides}
        headline={
          <>
            <h1 className="at-hero-soft at-hero-h1" style={{ ['--d' as string]: '0.1s' }}>
              Women&apos;s beauty parlour, Ayurvedic salon &amp; academy in Satellite, Ahmedabad
            </h1>
            {/* Two lines on phones, three from lg */}
            <p
              className="mt-3 lg:mt-4 text-[clamp(2.7rem,13.7vw,6.2rem)] lg:text-[clamp(4.4rem,min(11vw,calc(22svh-4.6rem)),8.6rem)] font-medium text-[#fbf7ee] leading-[0.98]"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.032em' }}
            >
              <HeroWord d={0.15}>Beauty,</HeroWord> <br className="hidden lg:block" />
              <HeroWord d={0.25}>rooted</HeroWord> <br className="lg:hidden" />
              <HeroWord d={0.33}>in</HeroWord> <br className="hidden lg:block" />
              <HeroWord d={0.43}><em className="at-hero-oiled accent-italic">nature</em>.</HeroWord>
            </p>
          </>
        }
        body={
          <div className="at-hero-soft" style={{ ['--d' as string]: '0.75s' }}>
            <p className="text-[15.5px] md:text-[17px] text-white/85 leading-[1.65] max-w-[29rem] [@media(max-height:640px)]:max-lg:hidden">
              Aroma facials, Shirodhara, hair spa and bridal makeup, in private rooms at Heena Thaker&apos;s
              women-only studio and academy.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-6">
              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="at-btn at-hero-book"
                aria-label="Book an appointment on WhatsApp (opens in a new tab)"
              >
                Book on WhatsApp
              </a>
              <Link href="/treatments" className="at-link !self-center !text-white !border-white/50">
                Full menu
              </Link>
            </div>
          </div>
        }
      />
    </section>
  )
}
