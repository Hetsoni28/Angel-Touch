import Image from 'next/image'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { FadeIn } from '@/components/atoms/FadeIn'
import { AcademyHallmarks } from './AcademyHallmarks'
import type { AcademyText } from '@/lib/academyText'
import type { Photo } from '@/lib/photo'
// Imported rather than by address: the top of the page uses the same photo, and Next.js
// mixes the two up when both have one address
import workshop from '../../../public/images/ayurvedic_academy_workshop.jpg'

const enquiry =
  'https://wa.me/919723179638?text=' +
  encodeURIComponent('Hello Angel Touch! I would like to book a consultation for the Skincare & Beauty Academy.')

/** How the teaching works: one tall photo beside the facts, then the way to ask. */
export function AcademyWorkshopBanner({ text, photo }: { text: AcademyText; photo: Photo | null }) {
  return (
    <section className="bg-white border-y border-[#dde7dd]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 lg:items-center">
        <FadeIn>
          <div className="relative aspect-[5/4] lg:aspect-[4/5] bg-[#e9f3e9] overflow-hidden">
            <Image
              src={photo?.url ?? workshop}
              alt={photo?.alt ?? 'Hands-on Angel Touch Beauty Academy workshop session'}
              fill
              sizes="(max-width: 1023px) 100vw, 500px"
              placeholder={photo?.blur ? 'blur' : 'empty'}
              blurDataURL={photo?.blur}
              className="object-cover"
              style={{ objectPosition: photo?.focus ?? '74% 50%' }}
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-[2rem] md:text-[2.8rem] text-[#1e2228] leading-[1.1]" style={{ letterSpacing: '-0.015em' }}>
            <AccentTitle text={text.roomsHeading} />
          </h2>
          <p className="mt-6 text-[16px] md:text-[17px] text-[#4a4846] leading-[1.75] max-w-[60ch] whitespace-pre-line">
            {text.roomsText}
          </p>
          <div className="mt-10 pt-10 border-t border-[#dde7dd]">
            <AcademyHallmarks points={text.points} />
          </div>
          <div className="mt-11 flex flex-col sm:flex-row sm:items-center gap-x-7 gap-y-4">
            <a href={enquiry} target="_blank" rel="noopener noreferrer" className="at-btn at-hero-book">
              Book an academy consultation
            </a>
            <p className="text-[15px] text-[#5c5a58]">{text.roomsNote}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
