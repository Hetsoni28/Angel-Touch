import { createClient } from '@/lib/supabase/server'
import { client } from '@/sanity/lib/client'
import { slugOf, type MasterclassListItem } from '@/sanity/lib/types'
import { connection } from 'next/server'
import Image from 'next/image'
import { DynamicBreadcrumbs } from '@/components/molecules/DynamicBreadcrumbs'
import { RecordingCard } from '@/components/organisms/RecordingCard'
import { MirrorCentredArt } from '@/components/atoms/PortalArt'
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo'
import { PAYMENTS_ENABLED } from '@/lib/features'

export const instant = false

export const metadata: Metadata = pageMetadata({
  title: 'Recorded Masterclass Library',
  description:
    'Watch past Angel Touch masterclasses on demand. Ayurvedic skincare and hair care formulation sessions led by Heena Thaker, for members and buyers.',
  path: '/recordings',
  // Paywalled library — keep it out of search results but let crawlers follow links
  noindex: true,
  image: {
    url: '/images/recordings-hero-bg.png',
    alt: 'Study desk with Ayurvedic herbs for the Angel Touch recorded masterclass library',
  },
})


export default async function RecordingsPage() {
  await connection()
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let isMember = false
  let purchasedClassIds: string[] = []

  if (user) {
    // Check Membership
    const { data: membership } = await supabase
      .from('memberships')
      .select('status, expires_at')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .order('expires_at', { ascending: false, nullsFirst: false })
      .limit(1)
      .maybeSingle()

    isMember = !!membership?.expires_at && new Date(membership.expires_at) > new Date()

    // Check Class Enrollments
    const { data: enrollments } = await supabase
      .from('class_enrollments')
      .select('class_id')
      .eq('user_id', user.id)
      .eq('status', 'confirmed')

    if (enrollments) {
      purchasedClassIds = enrollments.map(e => e.class_id)
    }
  }

  // Fetch all past masterclasses from Sanity
  const query = `
    *[_type == "masterclass" && date < now() && isCancelled != true] | order(date desc) {
      _id,
      title,
      slug,
      date,
      price,
      shortDescription,
      "imageUrl": coalesce(image.asset->url, mainImage.asset->url)
    }
  `
  const recordings = await client.fetch<MasterclassListItem[]>(query)

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden min-h-[420px] sm:min-h-[480px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/recordings-hero-bg.png"
            alt="Study desk with Ayurvedic herbs and notes for Angel Touch recorded masterclasses"
            fill
            sizes="100vw"
            className="object-cover object-center"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-[#faf8f2]/65 z-[1] backdrop-blur-[0.5px]" />

        <div className="relative z-10 py-16 md:py-28 px-6 md:px-10 max-w-7xl mx-auto w-full">
          <div className="mb-6 sm:mb-8">
            <DynamicBreadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Recorded Library' }]} />
          </div>
          
          <div className="max-w-3xl">
            <h1 className="font-playfair text-[2.2rem] xs:text-[2.6rem] sm:text-4xl md:text-5xl lg:text-6xl text-[#1e2228] mb-6 leading-[1.1]">
              Recorded <span className="accent-italic">library</span>
            </h1>
            <p className="text-[#3c3a38] text-base sm:text-lg md:text-xl leading-relaxed font-medium">
              {PAYMENTS_ENABLED
                ? 'Missed a live session? Unlock unlimited wisdom from our past masterclasses. Enjoy complimentary access with an active membership, or purchase recordings individually for lifetime access.'
                : 'Missed a live session? Browse our past masterclasses and message us on WhatsApp to get the recording of any class.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        {recordings.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-[#dde7dd]">
            <MirrorCentredArt className="w-[112px] mx-auto mb-5" />
            <p className="text-[#5c5a58]">No recordings available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recordings.map((recording) => {
              // Determine status
              let status: 'watch' | 'buy' | 'upgrade' | 'inquire' = 'buy'

              if (isMember) {
                status = 'watch'
              } else if (purchasedClassIds.includes(recording._id)) {
                status = 'watch'
              } else if (!PAYMENTS_ENABLED) {
                // Inquiry mode: access is arranged over WhatsApp
                status = 'inquire'
              } else {
                // Not a member, hasn't purchased
                // We'll prompt them to buy individually or upgrade. The prompt asks for 'upgrade' or 'buy'.
                // If you want them to have both options, the UI supports 'buy' offering both if needed, 
                // but let's default to 'buy' which shows the price, and they can always go to membership.
                // If it's a membership-ONLY recording (e.g., price = 0 or null), we show upgrade.
                if (recording.price === null || recording.price === undefined || recording.price === 0) {
                  status = 'upgrade'
                } else {
                  status = 'buy'
                }
              }

              return (
                <RecordingCard
                  key={recording._id}
                  slug={slugOf(recording.slug)}
                  title={recording.title}
                  description={recording.shortDescription || ''}
                  date={recording.date}
                  imageUrl={recording.imageUrl}
                  price={recording.price ?? 0}
                  status={status}
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
