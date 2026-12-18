'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { AccentTitle } from '@/components/atoms/AccentTitle'
import { FadeIn } from '@/components/atoms/FadeIn'
import { PhotoGallery } from '@/components/molecules/PhotoGallery'
import {
  BottleArt,
  DiplomaArt,
  DiyaArt,
  HerbalArt,
  HibiscusArt,
  LepArt,
  LotusArt,
  MortarArt,
  PotliArt,
  SteamArt,
  type Art,
} from '@/components/atoms/SalonArt'
import type { AcademyCourse } from '@/lib/academyCourses'
import { generateWhatsAppLink } from '@/utils/whatsapp'

export type { AcademyCourse, SubModule } from '@/lib/academyCourses'

/** Shown until a course has its own photo in Sanity. */
const DRAWINGS: Record<string, Art> = {
  'naturopathy-ayurveda-spa': PotliArt,
  'academy-skin-treatment': LepArt,
  'academy-machinery': SteamArt,
  'academy-chemical-skin': BottleArt,
  'academy-hair-treatment': HibiscusArt,
  'academy-ayurveda': MortarArt,
  'academy-aroma-therapy': DiyaArt,
  'sparkz-aroma-therapy': HerbalArt,
  'sparkz-skin-treatment': LepArt,
  'sparkz-chemical-skin': BottleArt,
  'sparkz-machinery': SteamArt,
  'institute-cosmetology': DiplomaArt,
}

const enquiry = (c: AcademyCourse) =>
  `https://wa.me/919723179638?text=${encodeURIComponent(
    `Hello Angel Touch! I would like details and admission information for Academy Course ${c.num}: ${c.name}.`
  )}`

const FIRST = 4

/** What a card lists: the modules of a course taught in modules, otherwise its topics. */
const outline = (c: AcademyCourse) =>
  c.subModules?.length ? { items: c.subModules.map((m) => m.title), word: 'modules' } : { items: c.syllabus, word: 'topics' }

/**
 * Course photos are often posters with words on them, so the whole picture is always shown,
 * never cropped. Where its shape differs from the frame, a soft, blurred copy of the same
 * picture fills the space around it.
 */
function CoursePicture({ course, sizes, drawing }: { course: AcademyCourse; sizes: string; drawing: string }) {
  const Drawing = DRAWINGS[course.categoryKey] ?? LotusArt
  return course.photo ? (
    <>
      <span
        aria-hidden="true"
        className="absolute -inset-6 bg-cover bg-center blur-xl opacity-70 scale-110"
        style={course.photo.blur ? { backgroundImage: `url(${course.photo.blur})` } : undefined}
      />
      <Image
        src={course.photo.url}
        alt={course.photo.alt}
        fill
        sizes={sizes}
        placeholder={course.photo.blur ? 'blur' : 'empty'}
        blurDataURL={course.photo.blur}
        className="object-contain"
      />
    </>
  ) : (
    <span className="absolute inset-0 grid place-items-center">
      <Drawing className={drawing} />
    </span>
  )
}

function CourseCard({ course, wide: side, alone: sideOnTablet, onOpen }: { course: AcademyCourse; wide: boolean; alone: boolean; onOpen: () => void }) {
  // A photo, often a poster with words on it, goes across the top, where it is shown large and whole
  const wide = side && !course.photo, alone = sideOnTablet && !course.photo
  const { items, word } = outline(course)
  const first = items.length === FIRST + 1 ? items : items.slice(0, FIRST) // never "1 more"
  const more = items.length - first.length
  const Drawing = DRAWINGS[course.categoryKey] ?? LotusArt
  return (
    <article
      id={`course-${course.categoryKey}`}
      className={`group relative h-full flex flex-col bg-white border border-[#dde7dd] hover:border-[#2e7a3a] transition-colors duration-300 ${alone ? 'md:max-lg:grid md:max-lg:grid-cols-2' : ''} ${wide ? 'lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]' : ''}`}
    >
      <div className={`relative overflow-hidden bg-[#e9f3e9] ${course.photo ? 'aspect-[3/2]' : 'hidden sm:block aspect-[2/1]'} ${alone ? 'md:max-lg:aspect-auto' : ''} ${wide ? 'lg:aspect-auto' : ''}`}>
        <CoursePicture course={course} sizes={wide ? '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 260px' : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px'} drawing={wide ? 'w-[104px] lg:w-[132px]' : 'w-[104px]'} />
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        {!course.photo && <span className="block sm:hidden w-[60px] mb-4"><Drawing className="w-full" /></span>}
        <div className="flex items-baseline justify-between gap-4 text-[14px] text-[#5c5a58]">
          <span className="text-[#1e5f2e] text-[1.5rem] leading-none tabular" style={{ fontFamily: 'var(--font-heading)' }}>{course.num}</span>
          {course.duration && <span>{course.duration}</span>}
        </div>
        <h3 className="mt-3 text-[1.35rem] sm:text-[1.45rem] leading-[1.2] text-[#1e2228] group-hover:text-[#1e5f2e] transition-colors duration-200">{course.name}</h3>
        {course.description && <p className="mt-3 text-[15px] text-[#5c5a58] leading-[1.6] line-clamp-2 sm:line-clamp-3">{course.description}</p>}
        {items.length > 0 && (
          <ul className="mt-5 mb-6 text-[15px] leading-[1.4] text-[#1e2228]">
            {first.map((t, i) => (
              <li key={i} className="py-2 border-t border-[#dde7dd]">{t}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`See everything in course ${course.num}, ${course.name}`}
            className="min-h-[44px] text-left text-[15px] font-semibold text-[#1e5f2e] underline decoration-[#1e5f2e]/30 underline-offset-[6px] group-hover:decoration-[#1e5f2e] cursor-pointer after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#2e7a3a]"
          >
            {more > 0 ? `${more} more ${word}` : 'See the course'}
          </button>
          <a
            href={enquiry(course)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${course.name} on WhatsApp`}
            className="relative z-10 inline-flex items-center min-h-[44px] px-5 text-[14px] font-semibold text-[#1e2228] border border-[#dde7dd] hover:bg-[#2e7a3a] hover:border-[#2e7a3a] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
          >
            Ask
          </a>
        </div>
      </div>
    </article>
  )
}

/** One course in full, in a panel at the side (from the bottom on phones). */
function CourseSheet({ courses, at, onMove, onClose }: { courses: AcademyCourse[]; at: number; onMove: (to: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const course = courses[at]
  const step = (n: number) => onMove((at + n + courses.length) % courses.length)

  useEffect(() => {
    dialog.current?.showModal()
    body.current?.focus({ preventScroll: true }) // so arrow keys scroll the course straight away
  }, [])
  useEffect(() => {
    body.current?.scrollTo({ top: 0 })
  }, [at])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="course-name"
      className="at-sheet"
      onClose={(e) => e.target === e.currentTarget && onClose()}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="flex h-full flex-col">
        <div className="shrink-0 flex items-center justify-between gap-4 pl-6 sm:pl-10 pr-3 sm:pr-5 h-16 border-b border-[#dde7dd]">
          <p className="text-[14px] text-[#5c5a58] tabular" aria-live="polite">Course {at + 1} of {courses.length}</p>
          <div className="flex">
            {([['Previous course', -1, 'M12.5 4 6.5 10l6 6'], ['Next course', 1, 'M7.5 4l6 6-6 6']] as const).map(([name, n, path]) => (
              <button key={name} type="button" onClick={() => step(n)} aria-label={name} className="grid place-items-center w-12 h-12 text-[#1e2228] hover:text-[#2e7a3a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
                <svg viewBox="0 0 20 20" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={path} /></svg>
              </button>
            ))}
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="grid place-items-center w-12 h-12 text-[#1e2228] hover:text-[#2e7a3a] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]">
              <svg viewBox="0 0 20 20" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4.5 4.5l11 11M15.5 4.5l-11 11" /></svg>
            </button>
          </div>
        </div>

        <div ref={body} className="flex-1 min-h-0 overflow-y-auto overscroll-contain outline-none" tabIndex={-1}>
          <div key={course._id} className="at-photo-in">
            {course.photo && (
              <div
                className="relative max-h-[78svh] bg-[#e9f3e9] overflow-hidden"
                style={{ aspectRatio: `${course.photo.width} / ${course.photo.height}` }}
              >
                <CoursePicture course={course} sizes="(max-width: 639px) 100vw, 640px" drawing="" />
              </div>
            )}
            <div className="px-6 sm:px-10 pt-8 pb-12">
              {!course.photo && (
                <div className="relative w-[92px] h-[92px] -ml-2 mb-3"><CoursePicture course={course} sizes="" drawing="w-[92px]" /></div>
              )}
              <h3 id="course-name" className="text-[1.9rem] sm:text-[2.3rem] leading-[1.12] text-[#1e2228]" style={{ letterSpacing: '-0.015em' }}>{course.name}</h3>
              {course.duration && <p className="mt-3 text-[16px] font-semibold text-[#1e5f2e]">{course.duration}</p>}
              {course.description && <p className="mt-4 text-[16px] text-[#3c3a38] leading-[1.75]">{course.description}</p>}

              {course.subModules?.length ? (
                <div className="mt-9 space-y-8">
                  {course.subModules.map((m) => (
                    <div key={m.title}>
                      <h4 className="text-[16px] font-semibold text-[#1e5f2e] leading-snug" style={{ fontFamily: 'var(--font-sans)' }}>{m.title}</h4>
                      <ul className="mt-2 sm:columns-2 gap-x-8 text-[15px] text-[#1e2228] leading-[1.45]">
                        {m.topics.map((t, i) => <li key={i} className="break-inside-avoid py-1.5">{t}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                course.syllabus.length > 0 && (
                  <>
                    <h4 className="mt-9 text-[16px] font-semibold text-[#1e5f2e]" style={{ fontFamily: 'var(--font-sans)' }}>What you learn</h4>
                    <ul className="mt-3 text-[16px] text-[#1e2228] leading-[1.45]">
                      {course.syllabus.map((t, i) => <li key={i} className="py-3 border-t border-[#dde7dd]">{t}</li>)}
                    </ul>
                  </>
                )
              )}

              {course.gallery.length > 0 && (
                <div className="mt-9">
                  <PhotoGallery photos={course.gallery} label={`Photos from ${course.name}`} size="small" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 px-6 sm:px-10 py-4 border-t border-[#dde7dd] bg-white">
          <a href={enquiry(course)} target="_blank" rel="noopener noreferrer" className="at-btn at-hero-book w-full">
            Ask about this course
          </a>
        </div>
      </div>
    </dialog>
  )
}

/**
 * Wide cards open and close the list so that every row is full: with 13 courses that is
 * two wide, nine in threes, two wide. Works for any number added in Sanity.
 */
function isWide(i: number, n: number): boolean {
  const wide = n % 3 === 1 && n >= 4 ? 4 : n % 3 === 2 ? 2 : 0
  return i >= n - 2 ? wide > 0 : wide === 4 && i < 2
}

/** The courses, all on one page. Links such as /academy?category=academy-machinery open a course. */
export function AcademyCatalogue({ courses: given, heading, intro }: { courses: AcademyCourse[]; heading: string; intro: string }) {
  const courses = useMemo(() => [...given].sort((a, b) => (Number(a.num) || 99) - (Number(b.num) || 99)), [given])
  const [at, setAt] = useState<number | null>(null)

  // The address is only known in the browser, so this has to wait until the page is there
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category')
    const i = wanted ? courses.findIndex((c) => c.categoryKey === wanted) : -1
    if (i < 0) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`course-${wanted}`)?.scrollIntoView({ block: 'center', behavior: 'instant' })
      setAt(i)
    })
    return () => cancelAnimationFrame(frame)
  }, [courses])

  /** Keeps the address in step, so a course can be shared as a link. */
  const show = (i: number | null) => {
    setAt(i)
    const url = new URL(window.location.href)
    if (i === null) url.searchParams.delete('category')
    else url.searchParams.set('category', courses[i].categoryKey)
    window.history.replaceState(null, '', url)
  }

  // Nothing published in Sanity, or Sanity can't be reached
  if (courses.length === 0) {
    return (
      <section id="catalogue" className="py-20 md:py-28 border-t border-[#dde7dd]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-[1.9rem] md:text-[2.4rem] text-[#1e2228] leading-tight mb-4">
            Course details are <span className="accent-italic">on the way</span>.
          </h2>
          <p className="text-[16px] text-[#4a4846] leading-[1.75] mb-8">Message us on WhatsApp for the current course list, dates and fees.</p>
          <a href={generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to know about the academy courses.' })} target="_blank" rel="noopener noreferrer" className="at-btn">
            Ask on WhatsApp
          </a>
        </div>
      </section>
    )
  }

  return (
    <section id="catalogue" className="scroll-mt-16 max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
      <div className="max-w-3xl mb-12 md:mb-16">
        <h2 className="text-[2.2rem] md:text-[3.1rem] text-[#1e2228] leading-[1.08]" style={{ letterSpacing: '-0.015em' }}>
          <AccentTitle text={heading} />
        </h2>
        <p className="mt-5 text-[16px] md:text-[17px] text-[#4a4846] leading-[1.75]">
          {courses.length} courses. {intro}
        </p>
      </div>

      <ul className="grid md:grid-cols-2 lg:grid-cols-6 gap-5 lg:gap-6">
        {courses.map((c, i) => {
          const wide = isWide(i, courses.length)
          const alone = courses.length % 2 === 1 && i === courses.length - 1 // last of an odd number, in two columns
          return (
            <li key={c._id} className={`${wide ? 'lg:col-span-3' : 'lg:col-span-2'} ${alone ? 'md:max-lg:col-span-2' : ''}`}>
              <FadeIn className="h-full">
                <CourseCard course={c} wide={wide} alone={alone} onOpen={() => show(i)} />
              </FadeIn>
            </li>
          )
        })}
      </ul>

      {at !== null && <CourseSheet courses={courses} at={at} onMove={show} onClose={() => show(null)} />}
    </section>
  )
}
