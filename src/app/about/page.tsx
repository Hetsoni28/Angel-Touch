import { FadeIn } from '@/components/atoms/FadeIn'
import { BottleArt, HerbalArt, MortarArt } from '@/components/atoms/SalonArt'
import Image from 'next/image'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/atoms/JsonLd'
import { breadcrumbJsonLd, ENTITY_IDS } from '@/lib/seo'
import { SITE_INFO } from '@/lib/siteInfo'

export const metadata: Metadata = pageMetadata({
  title: 'About Heena Thaker, Founder',
  description:
    'Meet Heena Thaker, founder of Angel Touch: Ayurvedic beauty expert, cosmetologist and educator behind our women-only salon and academy in Ahmedabad.',
  path: '/about',
  type: 'profile',
  image: {
    url: '/images/heena_thaaker.jpg',
    alt: 'Heena Thaker, founder of Angel Touch Ayurvedic salon and beauty academy',
  },
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ENTITY_IDS.founder,
  name: 'Heena Thaker',
  alternateName: 'Heena Thaaker',
  jobTitle: 'Founder & Ayurvedic Expert',
  worksFor: { '@id': ENTITY_IDS.business },
  sameAs: [SITE_INFO.instagramUrl],
  url: 'https://www.angeltouch.in/about',
  knowsAbout: [
    'Ayurveda',
    'Ayurvedic cosmetic formulation',
    'Aromatherapy',
    'Aroma facials',
    'Shirodhara',
    'Abhyanga',
    'Holistic skincare',
    'Natural beauty',
    'Ayurvedic education',
  ],
}


export default function AboutPage() {
  return (
    <article className="min-h-screen bg-[#faf8f2]">
      <JsonLd data={[personSchema, breadcrumbJsonLd([{ name: 'About', path: '/about' }])]} />
      
      {/* Editorial Hero with Cinematic Background */}
      <header className="relative w-full h-[55vh] sm:h-[65vh] md:h-[70vh] min-h-[420px] sm:min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/ayurvedic_editorial_bg.jpg"
          alt="Ayurvedic herbs and botanicals used in Angel Touch skincare and treatments"
          fill
          sizes="100vw"
          className="object-cover object-center absolute inset-0 z-0"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[#faf8f2]/80 backdrop-blur-sm z-10" />
        
        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center mt-12 sm:mt-20">
          <FadeIn>
            <h1 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#1e5f2e] mb-4 sm:mb-8 block">
              Our Story: Heena Thaker &amp; Angel Touch
            </h1>
            <p
              className="text-[2.2rem] xs:text-[2.6rem] sm:text-[3.5rem] md:text-[4.5rem] font-medium text-[#1e2228] leading-[1.08] mb-6 sm:mb-8"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            >
              Rooted in ancient <span className="accent-italic">wisdom</span>,<br />crafted for modern wellness.
            </p>
            <p className="text-[16px] md:text-[18px] text-[#5c5a58] leading-[1.8] max-w-2xl mx-auto">
              Angel Touch is a sanctuary of authentic Ayurvedic healing, dedicated to reviving the pure, unadulterated practices of natural wellness. We believe that true beauty and health begin with a profound connection to nature.
            </p>
          </FadeIn>
        </div>
      </header>

      {/* The Founder Section (Pro Editorial Layout) */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-40 overflow-x-clip">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12 xl:gap-x-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <FadeIn delay={0.2}>
              <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden bg-[#e9f3e9] shadow-xl shadow-[#1e2228]/5">
                <Image
                  src="/images/heena_thaaker.jpg"
                  alt="Heena Thaker, Founder of Angel Touch"
                  fill
                  sizes="448px"
                  className="object-cover object-top"
                />
              </div>
            </FadeIn>
            
            {/* Elegant botanical backdrop accent */}
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#e9f3e9] rounded-full mix-blend-multiply blur-3xl -z-10 opacity-70 pointer-events-none" />
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.3}>
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8a8d87] mb-6 block">
                The Visionary
              </span>
              <h2
                className="text-[2.2rem] md:text-[3rem] font-medium text-[#1e2228] leading-[1.15] mb-10"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Meet Heena <span className="accent-italic">Thaker</span>
              </h2>
              <div className="space-y-6 text-[16px] text-[#5c5a58] leading-[1.85]">
                <p>
                  With a deep-rooted passion for holistic healing, pure aromatherapy and natural aesthetics, Heena Thaker founded Angel Touch to bridge the gap between traditional Ayurvedic science and contemporary wellness needs.
                </p>
                <p>
                  Having spent years studying the intricate formulations of herbal remedies, Heena envisioned a space where purity is never compromised. Every treatment protocol and product formulation is personally overseen by her, ensuring that the healing energy of the herbs is preserved from root to skin.
                </p>
                <p>
                  Today, beyond offering transformative treatments, Heena is dedicated to sharing her knowledge through the Angel Touch Masterclass platform—empowering others to learn the sacred art of Ayurvedic product making.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-6">
                <Image
                  src="/logo.svg"
                  alt="Angel Touch by Heena Thaker signature logo"
                  width={140}
                  height={75}
                  className="opacity-40"
                />
                <div className="w-16 h-[1px] bg-[#dde7dd]" />
                <span className="text-[11px] uppercase tracking-widest text-[#8a8d87] font-semibold">Founder</span>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* Philosophy Section (Elevated UI) */}
      <section className="bg-white py-24 md:py-32 border-t border-[#dde7dd]/60 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-24">
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5c8f60] mb-6 block">
                Core Values
              </span>
              <h2
                className="text-[2.5rem] md:text-[3.2rem] font-medium text-[#1e2228] leading-[1.15] mb-6"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
              >
                Our <span className="accent-italic">philosophy</span>
              </h2>
              <p className="text-[16px] text-[#5c5a58] leading-[1.8]">
                We stand against the commercialization of wellness. Our approach is slow, deliberate, and entirely natural.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                art: MortarArt,
                title: "100% Pure Ingredients",
                description: "We source only the highest grade botanicals, therapeutic essential oils, cold-pressed oils, and raw clays. No synthetics, no parabens, no compromises."
              },
              {
                art: BottleArt,
                title: "Handcrafted Formulations",
                description: "Our products are formulated in small, fresh batches to ensure maximum potency and preserving the Prana (life force) of the herbs."
              },
              {
                art: HerbalArt,
                title: "Holistic Education",
                description: "We believe in empowering you. Our masterclasses are designed to pass down the sacred art of formulating genuine Ayurvedic care."
              }
            ].map((pillar, index) => (
              <FadeIn key={pillar.title} delay={0.2 + index * 0.1}>
                <div className="at-tile flex flex-col items-center text-center p-9 md:p-10 lg:p-12 bg-[#faf8f2] border border-[#dde7dd]/50 hover:border-[#5c8f60]/30 transition-colors duration-500 h-full">
                  <pillar.art className="w-[104px] mb-6" />
                  <h3 className="text-[1.4rem] font-medium text-[#1e2228] mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                    {pillar.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-[#dde7dd] mx-auto mb-5" />
                  <p className="text-[15px] text-[#5c5a58] leading-[1.8]">
                    {pillar.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

    </article>
  )
}
