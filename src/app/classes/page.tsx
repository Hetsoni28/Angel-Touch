import { CompletedClasses } from '@/components/organisms/CompletedClasses'
import { getClasses } from '@/lib/classData'
import { fmtDayMonth, fmtTime, fmtWeekday } from '@/lib/portalFormat'
import { Card } from '@/components/molecules/Card'
import { Badge } from '@/components/atoms/Badge'
import { Button } from '@/components/atoms/Button'
import { EmptyState } from '@/components/molecules/EmptyState'
import Link from 'next/link'
import { OilScene } from '@/components/atoms/OilScene'
import { Stage } from '@/components/atoms/Stage'
import { CalendarArt, MirrorCentredArt } from '@/components/atoms/PortalArt'
import { BottleArt, DiyaArt, HerbalArt, MortarArt } from '@/components/atoms/SalonArt'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/atoms/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Ayurvedic Formulation Masterclasses',
  description:
    'Live hands-on masterclasses with Heena Thaker: learn to make Ayurvedic face oils, hair elixirs and natural skincare from scratch. See upcoming dates.',
  path: '/classes',
  image: {
    url: '/images/learning_hero.jpg',
    alt: 'Ayurvedic skincare formulation masterclass with herbs, oils and glass jars',
  },
})


export default async function ClassesPage() {
  const { upcoming, completed } = await getClasses()
  const next = upcoming[0]

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Classes', path: '/classes' }])} />
      
      <Stage className="at-drawn at-workbench">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 lg:pt-0 h-full lg:flex lg:items-center">
          <div className="lg:w-[456px] xl:w-[552px] lg:py-10">
            <div className="ds-crumbs -mb-4 sm:-mb-6">
              <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Classes' }]} />
            </div>
            <p
              className="text-[2.7rem] sm:text-[3.8rem] xl:text-[4.6rem] font-medium leading-[1.02]"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.025em' }}
            >
              Learn the craft behind the <em className="font-normal text-[#edc179]">ritual</em>.
            </p>
            <h1 className="mt-5 text-[16px] md:text-[17px] font-semibold leading-[1.5]" style={{ fontFamily: 'var(--font-sans)', color: 'inherit' }}>
              Ayurvedic Formulation Masterclasses with Heena Thaker
            </h1>
            {next && (
              <p className="mt-2 text-[16px] leading-[1.6]">
                Next class: {next.title}, {fmtWeekday(next.date)} {fmtDayMonth(next.date)}
              </p>
            )}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link href="/classes#upcoming" className="at-btn-ghost !bg-[#fffdf6] !border-[#fffdf6] hover:!bg-[#edc179] hover:!border-[#edc179] hover:!text-[#1e2228]">
                Upcoming classes
              </Link>
              <Link href="/classes#completed" className="at-btn-ghost !bg-transparent !border-[#cfe0bf] !text-[#fffdf6] hover:!bg-[#fffdf6] hover:!text-[#1e2228]">
                Completed classes
              </Link>
            </div>
          </div>
          <OilScene />
        </div>
      </Stage>

      {/* ── 3. Editorial Transition ── */}
      <section className="max-w-4xl mx-auto px-6 py-32 text-center">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8a8d87] mb-6 block">
          The Angel Touch Learning Experience
        </span>
        <h2 
          className="text-[2.5rem] md:text-[3rem] font-medium text-[#1e2228] mb-8 leading-[1.2]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Learn by <span className="accent-italic">making</span>.
        </h2>
        <p className="text-[16px] text-[#5c5a58] leading-[1.9] max-w-2xl mx-auto">
          We believe true understanding comes from working directly with the elements. Our masterclasses are not theoretical lectures—they are practical, hands-on workshops where you learn to formulate, blend, and create authentic Ayurvedic remedies.
        </p>
      </section>

      {/* ── 11. Why Learn With Us (Editorial Principles) ── */}
      <section className="bg-white py-24 border-y border-[#dde7dd]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            <div className="at-tile">
              <MortarArt className="w-[84px] mb-5" />
              <h3 className="text-[1.25rem] font-medium text-[#1e2228] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Hands-on</h3>
              <p className="text-[14px] text-[#5c5a58] leading-[1.8]">Learn through the process of making, measuring, and crafting.</p>
            </div>
            <div className="at-tile">
              <BottleArt className="w-[84px] mb-5" />
              <h3 className="text-[1.25rem] font-medium text-[#1e2228] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Focused</h3>
              <p className="text-[14px] text-[#5c5a58] leading-[1.8]">Each class is centered around a specific product-making experience.</p>
            </div>
            <div className="at-tile">
              <HerbalArt className="w-[84px] mb-5" />
              <h3 className="text-[1.25rem] font-medium text-[#1e2228] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Traditional</h3>
              <p className="text-[14px] text-[#5c5a58] leading-[1.8]">Rooted in authentic Ayurvedic product-making knowledge and heritage.</p>
            </div>
            <div className="at-tile">
              <DiyaArt className="w-[84px] mb-5" />
              <h3 className="text-[1.25rem] font-medium text-[#1e2228] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Personal</h3>
              <p className="text-[14px] text-[#5c5a58] leading-[1.8]">An intimate learning environment designed for focused attention.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. Class Experience Steps ── */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div>
            <span className="text-[11px] font-bold text-[#edc179] tracking-widest block mb-2">01</span>
            <p className="text-[15px] text-[#1e2228] font-medium">Choose a class</p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#edc179] tracking-widest block mb-2">02</span>
            <p className="text-[15px] text-[#1e2228] font-medium">Join the live session</p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#edc179] tracking-widest block mb-2">03</span>
            <p className="text-[15px] text-[#1e2228] font-medium">Learn the process</p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#edc179] tracking-widest block mb-2">04</span>
            <p className="text-[15px] text-[#1e2228] font-medium">Access your recording</p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-32 space-y-32">

        {/* ── 4 & 5. Upcoming Classes ── */}
        <section id="upcoming">
          <div className="mb-12">
            <h2 
              className="text-[2.5rem] font-medium text-[#1e2228] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Upcoming <span className="accent-italic">classes</span>
            </h2>
            <p className="text-[16px] text-[#5c5a58]">
              Join a focused, hands-on learning experience.
            </p>
          </div>

          {upcoming.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {upcoming.map((cls) => {
                return (
                  <Card
                    key={cls._id}
                    title={cls.title}
                    imageUrl={cls.imageUrl || '/images/learning_hero.jpg'}
                    href={`/classes/${cls.slug}`}
                    badge={<Badge variant="live" className="tracking-widest text-[10px]">UPCOMING</Badge>}
                  >
                    <p className="text-[14px] text-[#5c5a58] mb-6 line-clamp-2 leading-[1.6]">
                      {cls.shortDescription || 'Hands-on formulation masterclass taught by Heena Thaker.'}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-[#dde7dd]">
                      <div className="flex flex-col">
                        <span className="text-[12px] text-[#8a8d87] mb-1">
                          {fmtWeekday(cls.date)}, {fmtDayMonth(cls.date)} • {fmtTime(cls.date)}
                        </span>
                        {cls.price ? (
                          <span className="text-[18px] font-medium text-[#1e2228]">
                            ₹{cls.price}
                          </span>
                        ) : (
                          <span className="text-[12px] font-semibold tracking-wider text-[#1e5f2e] uppercase">
                            Live Workshop
                          </span>
                        )}
                      </div>
                      {/* The whole card is the link, so this is only its label */}
                      <span className="inline-flex items-center justify-center shrink-0 px-4 py-2.5 min-h-[44px] text-[10px] font-semibold tracking-[0.18em] uppercase rounded-sm border border-[#dde7dd] text-[#1e2228] group-hover:border-[#2e7a3a] group-hover:text-[#2e7a3a] transition-colors duration-200">
                        View Class
                      </span>
                    </div>
                  </Card>
                )
              })}
            </div>
          ) : (
            <EmptyState 
              title="No upcoming classes are available right now." 
              description="Check back soon for new masterclasses." 
              art={CalendarArt}
            />
          )}
        </section>

        {/* ── 9. Completed classes ── */}
        <section id="completed" className="scroll-mt-28 border-t border-[#dde7dd] pt-24">
          <div className="mb-12">
            <h2
              className="text-[2.5rem] font-medium text-[#1e2228] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Completed <span className="accent-italic">classes</span>
            </h2>
            <p className="text-[16px] text-[#5c5a58] max-w-2xl">
              What we have already taught, with a photo and a short note from each class.
            </p>
          </div>

          {completed.length > 0 ? (
            <CompletedClasses classes={completed} />
          ) : (
            <EmptyState
              title="Our finished classes will appear here."
              description="After each class we add a photo and a short note about what was made."
              art={MortarArt}
            />
          )}
        </section>

        {/* ── 10. Recordings ── */}
        <section id="recorded" className="scroll-mt-28 border-t border-[#dde7dd] pt-24 grid md:grid-cols-[auto_1fr] gap-8 md:gap-14 items-center">
          <MirrorCentredArt className="w-[120px] md:w-[150px]" />
          <div>
            <h2
              className="text-[2rem] md:text-[2.5rem] font-medium text-[#1e2228] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Missed one? Ask for the <span className="accent-italic">recording</span>.
            </h2>
            <p className="text-[16px] text-[#5c5a58] max-w-2xl mb-8">
              Live classes are booked one at a time. Membership is for watching the recordings of past classes.
            </p>
            <Link href="/membership">
              <Button variant="primary">Explore Membership</Button>
            </Link>
          </div>
        </section>

      </div>
    </div>
  )
}
