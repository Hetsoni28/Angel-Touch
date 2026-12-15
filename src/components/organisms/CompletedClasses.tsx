import Image from 'next/image'
import Link from 'next/link'
import { FadeIn } from '@/components/atoms/FadeIn'
import { MortarArt } from '@/components/atoms/SalonArt'
import type { ClassItem } from '@/lib/classData'
import { fmtDate } from '@/lib/portalFormat'

/**
 * Classes that have been taught: a photo, the date and a short note, written in Sanity
 * (Masterclass → After the class is finished). The latest one is large, the rest follow
 * in a grid. Without a photo it shows a drawing, never a photo of something else.
 */
export function CompletedClasses({ classes }: { classes: ClassItem[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-x-10">
      {classes.map((c, i) => {
        const photo = c.completedPhotoUrl || c.imageUrl
        const note = c.completedNote || c.shortDescription
        const large = i === 0
        return (
          <li key={c._id} className={large ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <FadeIn delay={large ? 0 : ((i - 1) % 3) * 0.08} className="h-full">
              <article className={`group relative h-full ${large ? 'grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-14 lg:items-center' : 'flex flex-col gap-5'}`}>
                <div className={`relative overflow-hidden bg-[#e9f3e9] ${large ? 'aspect-[4/3] lg:aspect-[3/2]' : 'aspect-[4/3]'}`}>
                  {photo ? (
                    <Image
                      src={photo}
                      alt={(c.completedPhotoUrl ? c.completedPhotoAlt : c.imageAlt) || `${c.title}, taught by Heena Thaker`}
                      fill
                      sizes={large ? '(max-width: 1023px) 100vw, 660px' : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px'}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center"><MortarArt className="w-[112px]" /></div>
                  )}
                </div>
                <div className={large ? '' : 'flex flex-col flex-1'}>
                  <p className="text-[13px] text-[#5c5a58] tabular mb-2">
                    <time dateTime={c.date}>{fmtDate(c.date)}</time>
                    {c.duration ? <> · {c.duration}</> : null}
                  </p>
                  <h3
                    className={`font-medium text-[#1e2228] leading-[1.2] ${large ? 'text-[1.7rem] md:text-[2.2rem]' : 'text-[1.3rem]'}`}
                    style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
                  >
                    {c.title}
                  </h3>
                  {note && (
                    <p className={`text-[#5c5a58] leading-[1.75] mt-3 ${large ? 'text-[16px] max-w-[56ch] line-clamp-6' : 'text-[15px] line-clamp-4'}`}>{note}</p>
                  )}
                  {c.slug && (
                    <Link
                      href={`/classes/${c.slug}`}
                      aria-label={`See what was taught in ${c.title}`}
                      className={`at-link min-h-[44px] after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] rounded-sm ${large ? 'mt-4' : 'mt-2'}`}
                    >
                      See the class <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            </FadeIn>
          </li>
        )
      })}
    </ul>
  )
}
