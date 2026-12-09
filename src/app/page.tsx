import { HeroSection } from '@/components/organisms/HeroSection'
import { BrandIntroductionSection } from '@/components/organisms/BrandIntroductionSection'
import { ThreeExperiencesSection } from '@/components/organisms/ThreeExperiencesSection'
import { ServicesSection } from '@/components/organisms/ServicesSection'
import { FeaturedProductsSection } from '@/components/organisms/FeaturedProductsSection'
import { FeaturedTreatmentsSection } from '@/components/organisms/FeaturedTreatmentsSection'
import { UpcomingClassesSection } from '@/components/organisms/UpcomingClassesSection'
import { RecordedLearningSection } from '@/components/organisms/RecordedLearningSection'
import { WhyChooseUsSection } from '@/components/organisms/WhyChooseUsSection'
import { AboutSection } from '@/components/organisms/AboutSection'
import { TestimonialsSection } from '@/components/organisms/TestimonialsSection'
import { SocialSection } from '@/components/organisms/SocialSection'
import { FinalCTASection } from '@/components/organisms/FinalCTASection'
import { WelcomeAnimation } from '@/components/organisms/WelcomeAnimation'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { BUSINESS_SCHEMA } from '@/lib/businessSchema'
import { JsonLd } from '@/components/atoms/JsonLd'
import { ScrollProgress } from '@/components/atoms/ScrollProgress'

export const instant = false

export const metadata: Metadata = pageMetadata({
  title: "Angel Touch | Women's Beauty Parlour in Satellite, Ahmedabad",
  absoluteTitle: true,
  description:
    'Women-only beauty parlour & Ayurvedic salon in Satellite, Ahmedabad by Heena Thaker: aroma facials, Shirodhara, hair spa, bridal makeup, nails & academy.',
  path: '/',
  keywords: [
    'beauty parlour in Satellite Ahmedabad',
    'ladies beauty parlour Ahmedabad',
    'women only salon Ahmedabad',
    'beauty parlour near Judges Bungalow Road',
    'beauty parlour Bodakdev',
    'aroma facial Ahmedabad',
    'Shirodhara in Ahmedabad',
    'hair spa Satellite Ahmedabad',
    'keratin hair treatment Ahmedabad',
    'bridal makeup artist Ahmedabad',
    'nail art Satellite Ahmedabad',
    'waxing and threading Satellite',
    'beauty academy Ahmedabad',
    'Heena Thaker',
    'Angel Touch Ahmedabad',
  ],
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={BUSINESS_SCHEMA} />
      <ScrollProgress />
      <WelcomeAnimation />
      <HeroSection />
      <BrandIntroductionSection />
      <ThreeExperiencesSection />
      <ServicesSection />
      <FeaturedProductsSection />
      <FeaturedTreatmentsSection />
      <UpcomingClassesSection />
      <RecordedLearningSection />
      <WhyChooseUsSection />
      <AboutSection />
      <TestimonialsSection />
      <SocialSection />
      <FinalCTASection />
    </>
  )
}
