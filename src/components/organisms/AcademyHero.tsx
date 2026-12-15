import { PhotoHero } from '@/components/organisms/PhotoHero'
import type { AcademyText } from '@/lib/academyText'
import type { Photo } from '@/lib/photo'

const enquiry =
  'https://wa.me/919723179638?text=' +
  encodeURIComponent('Hello Angel Touch! I would like to inquire about admissions and course details for the Skincare & Beauty Academy.')

export function AcademyHero({ text, photo, courseCount }: { text: AcademyText; photo: Photo | null; courseCount: number }) {
  return (
    <PhotoHero
      photo={photo}
      usual={{
        src: '/images/ayurvedic_academy_workshop.jpg',
        alt: 'Angel Touch Beauty & Skincare Academy Workshop',
        position: 'object-[90%_50%] sm:object-[50%_34%]',
      }}
      crumb="Academy"
      heading={text.heading}
      h1={text.h1}
      intro={text.intro}
    >
      <a href={enquiry} target="_blank" rel="noopener noreferrer" className="at-btn at-hero-book">
        Ask about admission
      </a>
      <a href="#catalogue" className="at-btn-ghost !bg-white !border-white">
        {courseCount > 0 ? `See all ${courseCount} courses` : 'See the courses'}
      </a>
    </PhotoHero>
  )
}
