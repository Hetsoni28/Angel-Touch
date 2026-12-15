import Image from 'next/image'
import type { ReactNode } from 'react'
import { FadeIn } from '@/components/atoms/FadeIn'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import type { Photo } from '@/lib/photo'

/**
 * The photo fills the width and the words sit over its lower part, below the faces. On
 * phones and tablets the photo fades into the dark ground the rest of the words stand on.
 */
export function PhotoHero({ photo, usual, crumb, heading, h1, intro, children }: {
  /** From Sanity; null until one is added there */
  photo: Photo | null
  /** Shown until then */
  usual: { src: string; alt: string; position: string }
  crumb: string
  /** The last word is set in green italics; new lines are kept */
  heading: string
  h1: string
  intro: string
  /** The buttons */
  children: ReactNode
}) {
  return (
    <section className="relative lg:flex lg:items-end lg:h-[calc(100svh-113px)] lg:min-h-[520px] lg:max-h-[860px] bg-[#161a1f] overflow-hidden">
      <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-0">
        <Image
          src={photo?.url ?? usual.src}
          alt={photo?.alt ?? usual.alt}
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          placeholder={photo?.blur ? 'blur' : 'empty'}
          blurDataURL={photo?.blur}
          className={`object-cover ${photo ? '' : usual.position}`}
          style={photo ? { objectPosition: photo.focus } : undefined}
        />
        <div className="lg:hidden absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(to_top,#161a1f_4%,rgb(22_26_31/0.78)_38%,transparent)]" />
        <div className="hidden lg:block absolute inset-0 bg-[linear-gradient(to_top,rgb(22_26_31/0.94)_0%,rgb(22_26_31/0.86)_26%,rgb(22_26_31/0.64)_41%,transparent_66%)]" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 -mt-36 sm:-mt-40 pb-11 lg:mt-0">
        <FadeIn>
          <div className="grid lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:items-end gap-x-12 gap-y-5">
            <div>
              <div className="-mb-5 [&_*]:text-white/85">
                <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
              </div>
              <p
                className="text-[2.35rem] xs:text-[2.5rem] sm:text-[3.4rem] lg:text-[2.4rem] xl:text-[3.2rem] whitespace-pre-line font-medium text-white leading-[1.05]"
                style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
              >
                <AccentTitle text={heading} className="italic font-normal text-[#4caf61]" />
              </p>
              <h1 className="mt-4 text-[16px] md:text-[17px] font-semibold leading-[1.5] text-white" style={{ fontFamily: 'var(--font-sans)' }}>
                {h1}
              </h1>
            </div>
            <div>
              <p className="text-[16px] text-white leading-[1.65] lg:[text-shadow:0_1px_12px_rgb(22_26_31/0.8)] max-w-[52ch]">
                {intro}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                {children}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
