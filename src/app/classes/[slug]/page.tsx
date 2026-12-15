import { client } from '@/sanity/lib/client'
import { MASTERCLASS_BY_SLUG_QUERY } from '@/sanity/lib/queries'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import Image from 'next/image'
import { Button } from '@/components/atoms/Button'
import { Badge } from '@/components/atoms/Badge'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import Link from 'next/link'
import { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { PAYMENTS_ENABLED } from '@/lib/features'
import { isFinished } from '@/lib/classData'
import { fmtDate, fmtTime, fmtWeekday } from '@/lib/portalFormat'
import { getRecordedClassIds } from '@/lib/recordings'
import { generateWhatsAppLink } from '@/utils/whatsapp'
import { JsonLd } from '@/components/atoms/JsonLd'
import {
  sanityPageMetadata,
  breadcrumbJsonLd,
  absoluteUrl,
  clampText,
  MAX_ALT,
  ORGANIZATION_REF,
  type SanitySeo,
} from '@/lib/seo'

export const instant = false // Replaces revalidate in Next.js 16

interface Props {
  params: Promise<{ slug: string }>
}

type MasterclassDoc = {
  _id: string
  title: string
  slug?: string
  imageUrl?: string | null
  imageAlt?: string | null
  shortDescription?: string
  /** Rich-text body (Portable Text) */
  description?: Parameters<typeof PortableText>[0]['value']
  whatYouWillLearn?: string[]
  whatIsIncluded?: string[]
  date: string
  duration?: string
  price?: number
  capacity?: number
  isCancelled?: boolean
  completedPhotoUrl?: string | null
  completedPhotoAlt?: string | null
  completedNote?: string | null
  seo?: SanitySeo
}

/** Alt text: the editor's text from Sanity when set, otherwise a descriptive default. */
function heroAlt(masterclass: MasterclassDoc): string {
  return clampText(
    masterclass.imageAlt || `${masterclass.title} – Ayurvedic formulation masterclass with Heena Thaker`,
    MAX_ALT
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const masterclass = await client.fetch<MasterclassDoc | null>(MASTERCLASS_BY_SLUG_QUERY, { slug })

  if (!masterclass) {
    return { title: 'Class not found', robots: { index: false } }
  }

  return sanityPageMetadata(masterclass.seo, {
    title: `${masterclass.title} – Ayurvedic Masterclass`,
    description:
      masterclass.shortDescription ||
      `Join "${masterclass.title}", a hands-on Ayurvedic formulation masterclass with Heena Thaker at Angel Touch, Ahmedabad.`,
    path: `/classes/${slug}`,
    image: {
      url: masterclass.imageUrl || '/images/learning_hero.jpg',
      alt: heroAlt(masterclass),
    },
  })
}


export default async function MasterclassDetailPage({ params }: Props) {
  // Await params as required by Next.js 16 / Turbopack
  const resolvedParams = await params
  
  const masterclass = await client.fetch<MasterclassDoc | null>(MASTERCLASS_BY_SLUG_QUERY, {
    slug: resolvedParams.slug,
  })

  if (!masterclass) {
    notFound()
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  await connection() // today's date may only be read once there is a real visit
  const isPast = isFinished(masterclass.date)
  const hasRecording = isPast && (await getRecordedClassIds([masterclass._id])).has(masterclass._id)
  const isCancelled = !!masterclass.isCancelled

  // Check enrollment & capacity
  let isEnrolled = false
  if (user) {
    const { data: enrollment } = await supabase
      .from('class_enrollments')
      .select('id')
      .eq('user_id', user.id)
      .eq('class_id', masterclass._id)
      .eq('status', 'confirmed')
      .maybeSingle()
    isEnrolled = !!enrollment
  }

  let isFull = false
  if (masterclass.capacity) {
    const { count: confirmedCount } = await supabase
      .from('class_enrollments')
      .select('*', { count: 'exact', head: true })
      .eq('class_id', masterclass._id)
      .eq('status', 'confirmed')

    if (confirmedCount !== null && confirmedCount >= masterclass.capacity) {
      isFull = true
    }
  }

  // Custom styling for Sanity block content
  const portableTextComponents: PortableTextComponents = {
    block: {
      normal: ({ children }) => <p className="text-[15px] text-[#5c5a58] leading-[1.8] mb-6">{children}</p>,
      h3: ({ children }) => <h3 className="text-[1.5rem] font-medium text-[#1e2228] mt-10 mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{children}</h3>,
    },
    list: {
      bullet: ({ children }) => <ul className="list-disc pl-5 mb-8 text-[#5c5a58] space-y-2">{children}</ul>,
    },
  }

  const educationEventSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationEvent',
    name: masterclass.title,
    description: masterclass.shortDescription || masterclass.title,
    startDate: masterclass.date,
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: isCancelled
      ? 'https://schema.org/EventCancelled'
      : 'https://schema.org/EventScheduled', // schema.org has no "completed"; the date says it
    image: absoluteUrl(masterclass.imageUrl || '/images/learning_hero.jpg'),
    // Google requires a location for events; these classes are held online.
    location: {
      '@type': 'VirtualLocation',
      url: absoluteUrl(`/classes/${resolvedParams.slug}`),
    },
    // An Offer without a price is a Search Console error, so only add it when priced.
    ...(masterclass.price
      ? {
          offers: {
            '@type': 'Offer',
            price: masterclass.price,
            priceCurrency: 'INR',
            availability: isFull ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
            url: absoluteUrl(`/classes/${resolvedParams.slug}`),
          },
        }
      : {}),
    organizer: ORGANIZATION_REF,
    performer: {
      '@type': 'Person',
      name: 'Heena Thaker',
      jobTitle: 'Founder & Ayurvedic Expert',
    },
  }

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <JsonLd
        data={[
          educationEventSchema,
          breadcrumbJsonLd([
            { name: 'Classes', path: '/classes' },
            { name: masterclass.title, path: `/classes/${resolvedParams.slug}` },
          ]),
        ]}
      />
      
      {/* ── 1. Class Hero ── */}
      <section className="relative w-full h-[50vh] min-h-[350px] sm:min-h-[400px] md:h-[60vh] bg-[#1e2228]">
        <Image
          src={masterclass.imageUrl || '/images/learning_hero.jpg'}
          alt={heroAlt(masterclass)}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-60 mix-blend-overlay"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e2228]/85 via-[#1e2228]/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <Badge variant={isPast ? 'neutral' : 'live'} className="mb-4 sm:mb-6 bg-white/10 text-white border-white/20">
              {isPast ? 'Completed class' : 'Upcoming Live Class'}
            </Badge>
            <h1 
              className="text-[2rem] xs:text-[2.4rem] sm:text-[3.2rem] md:text-[4rem] lg:text-[5rem] font-medium text-white leading-[1.1] max-w-4xl"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {masterclass.title}
            </h1>
          </div>
        </div>
      </section>

      {/* ── 2. Content & Sidebar Grid ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-24 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-7 xl:col-span-8">

            {/* After the class: the photo and note from Sanity */}
            {isPast && (masterclass.completedPhotoUrl || masterclass.completedNote) && (
              <figure className="mb-14 pb-14 border-b border-[#dde7dd]">
                {masterclass.completedPhotoUrl && (
                  <div className="relative aspect-[3/2] bg-[#e9f3e9] overflow-hidden">
                    <Image
                      src={masterclass.completedPhotoUrl}
                      alt={masterclass.completedPhotoAlt || `${masterclass.title}, taught by Heena Thaker`}
                      fill
                      sizes="(max-width: 1023px) 100vw, 760px"
                      className="object-cover"
                    />
                  </div>
                )}
                {masterclass.completedNote && (
                  <figcaption className={`text-[17px] text-[#1e2228] leading-[1.75] whitespace-pre-line ${masterclass.completedPhotoUrl ? 'mt-6' : ''}`}>
                    {masterclass.completedNote}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="prose prose-lg max-w-none">
              {masterclass.description ? (
                <PortableText value={masterclass.description} components={portableTextComponents} />
              ) : (
                <p className="text-[15px] text-[#5c5a58] leading-[1.8]">{masterclass.shortDescription || 'Details for this masterclass will be shared soon.'}</p>
              )}
            </div>

            {/* What You&apos;ll Learn */}
            {masterclass.whatYouWillLearn && masterclass.whatYouWillLearn.length > 0 && (
              <div className="mt-16 pt-16 border-t border-[#dde7dd]">
                <h3 
                  className="text-[2rem] font-medium text-[#1e2228] mb-8"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  What You&apos;ll Learn
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {masterclass.whatYouWillLearn.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#e9f3e9] flex items-center justify-center mr-4 mt-0.5">
                        <svg className="w-3 h-3 text-[#2e7a3a]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-[15px] text-[#5c5a58] leading-[1.6]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What Is Included */}
            {masterclass.whatIsIncluded && masterclass.whatIsIncluded.length > 0 && (
              <div className="mt-16 pt-16 border-t border-[#dde7dd]">
                <h3 
                  className="text-[2rem] font-medium text-[#1e2228] mb-8"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  What Is Included
                </h3>
                <ul className="space-y-4">
                  {masterclass.whatIsIncluded.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-center text-[15px] text-[#5c5a58]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#edc179] mr-4" />
                      {item}
                    </li>
                  ))}
                  {/* Always included */}
                  <li className="flex items-center text-[15px] text-[#5c5a58]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#edc179] mr-4" />
                    Permanent access to the class recording
                  </li>
                </ul>

                <div className="mt-8 p-6 bg-[#faf8f2] border border-[#dde7dd] rounded-sm">
                  <p className="text-[14px] text-[#5c5a58] leading-[1.6]">
                    <strong className="font-medium text-[#1e2228]">Your class recording is included.</strong><br/>
                    Missed something during the live session? Your class recording is available in your dashboard after the class concludes.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Sidebar (Right) */}
          <div className="lg:col-span-5 xl:col-span-4 relative">
            <div className="sticky top-32 bg-white border border-[#dde7dd] p-8 shadow-sm">
              
              <div className="mb-8">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8a8d87] mb-2">Class Access</p>
                {isPast ? (
                  <p className="text-[1.8rem] font-medium text-[#2e7a3a]" style={{ fontFamily: 'var(--font-heading)' }}>
                    Completed
                  </p>
                ) : masterclass.price ? (
                  <p className="text-[2.5rem] font-medium text-[#2e7a3a]" style={{ fontFamily: 'var(--font-heading)' }}>
                    ₹{masterclass.price}
                  </p>
                ) : (
                  <p className="text-[1.8rem] font-medium text-[#2e7a3a]" style={{ fontFamily: 'var(--font-heading)' }}>
                    Live Workshop
                  </p>
                )}
              </div>

              <div className="space-y-6 mb-8 border-y border-[#dde7dd] py-6">
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#8a8d87]">Date</span>
                  <span className="text-[14px] font-medium text-[#1e2228]">{fmtWeekday(masterclass.date)}, {fmtDate(masterclass.date)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#8a8d87]">Time</span>
                  <span className="text-[14px] font-medium text-[#1e2228]">{fmtTime(masterclass.date)} IST</span>
                </div>
                {masterclass.duration && (
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] text-[#8a8d87]">Duration</span>
                    <span className="text-[14px] font-medium text-[#1e2228]">{masterclass.duration}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#8a8d87]">Location</span>
                  <span className="text-[14px] font-medium text-[#1e2228]">Online (Zoom)</span>
                </div>
              </div>

              {isCancelled ? (
                <div className="bg-[#fef2f2] border border-red-200 p-4 text-center">
                  <p className="text-[11px] font-bold tracking-widest uppercase text-red-700 mb-1">
                    Class Cancelled
                  </p>
                  <p className="text-[13px] text-[#5c5a58]">
                    This masterclass has been cancelled.
                  </p>
                </div>
              ) : isEnrolled ? (
                <div className="space-y-4">
                  <div className="bg-[#f0f9f0] border border-[#2e7a3a]/40 p-4 text-center">
                    <p className="text-[11px] font-bold tracking-widest uppercase text-[#2e7a3a] mb-1">
                      Seat Confirmed
                    </p>
                    <p className="text-[13px] text-[#5c5a58]">
                      You are enrolled in this live cohort.
                    </p>
                  </div>
                  <Link href="/customer/classes">
                    <Button variant="primary" size="lg" className="w-full">
                      View in My Classes
                    </Button>
                  </Link>
                </div>
              ) : isPast ? (
                <div>
                  <p className="text-[14px] text-[#5c5a58] leading-[1.7] mb-5">
                    {hasRecording
                      ? 'This class is finished. Its recording can be watched with a membership.'
                      : 'This class is finished. Ask us when it runs next.'}
                  </p>
                  {hasRecording ? (
                    <Link href="/membership">
                      <Button variant="primary" size="lg" className="w-full">
                        View Membership Plans
                      </Button>
                    </Link>
                  ) : (
                    <a
                      href={generateWhatsAppLink({ type: 'GENERAL', message: `I would like to know when *${masterclass.title}* runs next.` })}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Ask on WhatsApp when this class runs next (opens in a new tab)"
                      className="block w-full"
                    >
                      <Button variant="primary" size="lg" className="w-full">
                        Ask on WhatsApp
                      </Button>
                    </a>
                  )}
                </div>
              ) : isFull ? (
                <div className="space-y-4">
                  <div className="bg-[#faf8f2] border border-[#edc179]/60 p-4 text-center">
                    <p className="text-[11px] font-bold tracking-widest uppercase text-[#b38538] mb-1">
                      Cohort at Capacity
                    </p>
                    <p className="text-[13px] text-[#5c5a58]">
                      Live seats are full. Unlock recording via Membership.
                    </p>
                  </div>
                  <Link href="/membership">
                    <Button variant="primary" size="lg" className="w-full">
                      View Membership Plans
                    </Button>
                  </Link>
                </div>
              ) : PAYMENTS_ENABLED && masterclass.price ? (
                <Link href={`/classes/${masterclass.slug}/checkout`}>
                  <Button variant="primary" size="lg" className="w-full">
                    Join This Class
                  </Button>
                </Link>
              ) : (
                <a
                  href={`https://wa.me/919723179638?text=${encodeURIComponent(`Hello Angel Touch, I would like to register for the masterclass: ${masterclass.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button variant="primary" size="lg" className="w-full">
                    Register on WhatsApp
                  </Button>
                </a>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
