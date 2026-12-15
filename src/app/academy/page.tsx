import { AcademyHero } from '@/components/organisms/AcademyHero'
import { AcademyCatalogue } from '@/components/organisms/AcademyCatalogue'
import { AcademyWorkshopBanner } from '@/components/organisms/AcademyWorkshopBanner'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/atoms/JsonLd'
import { breadcrumbJsonLd, absoluteUrl, ORGANIZATION_REF } from '@/lib/seo'
import { getAcademyCourses, getAcademyPage } from '@/lib/academyData'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { PhotoGallery } from '@/components/molecules/PhotoGallery'
import { CompletedClasses } from '@/components/organisms/CompletedClasses'
import { getClasses } from '@/lib/classData'

export const metadata: Metadata = pageMetadata({
  title: 'Beautician & Cosmetology Courses in Ahmedabad',
  description:
    'Beautician, cosmetology, skin, hair, aromatherapy and Ayurveda courses taught by Heena Thaker at Angel Touch Academy, Satellite, Ahmedabad. Enquire today.',
  path: '/academy',
  image: {
    url: '/images/ayurvedic_academy_workshop.jpg',
    alt: 'Students in a hands-on cosmetology workshop at Angel Touch Beauty Academy, Ahmedabad',
  },
  keywords: [
    'Beauty academy Ahmedabad',
    'Skincare academy Satellite Ahmedabad',
    'Cosmetology course Ahmedabad',
    'Trichology training Ahmedabad',
    'Aromatherapy course Ahmedabad',
    'Clinical aesthetics training Ahmedabad',
    'Heena Thaker academy',
    'Chemical peel course Ahmedabad',
    'Aesthetic machinery training Ahmedabad',
    'Women beauty school Ahmedabad',
  ],
})

export const instant = false

export default async function AcademyPage() {
  // Edited in Sanity Studio: Academy Course, Academy Page, Masterclass
  const [courses, page, { completed }] = await Promise.all([getAcademyCourses(), getAcademyPage(), getClasses()])
  // Finished classes that were given an academy category in Sanity
  const finished = completed.filter((c) => c.category)

  // Course rich results need name, description and provider for every course.
  const coursesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Beauty, cosmetology and Ayurveda courses at Angel Touch Academy',
    url: absoluteUrl('/academy'),
    itemListElement: courses
      .filter((c) => c.name && c.description)
      .map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Course',
          name: c.name,
          description: c.description,
          ...(c.photo ? { image: c.photo.url } : {}),
          provider: ORGANIZATION_REF,
          url: absoluteUrl('/academy'),
        },
      })),
  }

  return (
    // <div>, not <main>: the root layout already renders the page's <main>.
    <div className="bg-[#faf8f2] min-h-screen">
      <JsonLd data={[breadcrumbJsonLd([{ name: 'Academy', path: '/academy' }]), coursesSchema]} />
      <AcademyHero text={page.text} photo={page.hero} courseCount={courses.length} />
      <AcademyCatalogue courses={courses} heading={page.text.coursesHeading} intro={page.text.coursesIntro} />
      <AcademyWorkshopBanner text={page.text} photo={page.rooms} />
      {page.gallery.length > 0 && (
        <section id="inside" className="scroll-mt-28 max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-20 md:pb-28">
          <h2 className="text-[2.2rem] md:text-[3.1rem] text-[#1e2228] leading-[1.08] mb-10 md:mb-14" style={{ letterSpacing: '-0.015em' }}>
            <AccentTitle text={page.text.galleryHeading} />
          </h2>
          <PhotoGallery photos={page.gallery} label="Photos from Angel Touch Academy" />
        </section>
      )}
      {finished.length > 0 && (
        <section id="completed" className="scroll-mt-28 max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <h2
            className="text-[1.9rem] md:text-[2.5rem] font-medium text-[#1e2228] leading-[1.12] mb-4"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.015em' }}
          >
            Completed <span className="accent-italic">courses</span>
          </h2>
          <p className="text-[16px] text-[#5c5a58] max-w-2xl mb-12">
            Courses Heena Thaker has already taught, with a photo and a short note from each one.
          </p>
          <CompletedClasses classes={finished} />
        </section>
      )}
    </div>
  )
}
