import { FadeIn } from '@/components/atoms/FadeIn'
import { CurtainArt, DiplomaArt, DiyaArt, LepArt } from '@/components/atoms/SalonArt'

const hallmarks = [
  {
    art: LepArt,
    title: '100% Hands-On',
    description: 'Real client case studies, live chemical peel applications, and genuine machinery handling.',
  },
  {
    art: DiyaArt,
    title: 'Private Room Mentorship',
    description: 'Learn in quiet individual rooms with personalized 1-on-1 guidance from Heena Thaker.',
  },
  {
    art: DiplomaArt,
    title: 'Certified Diploma',
    description: 'Official Angel Touch certification recognized for professional salon and clinic practice.',
  },
  {
    art: CurtainArt,
    title: 'Women-Only Sanctuary',
    description: 'An exclusive, safe, and comfortable learning environment for female students and practitioners.',
  },
]

export function AcademyHallmarks() {
  return (
    <section className="bg-white py-16 md:py-20 border-b border-[#dde7dd]/70">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {hallmarks.map((h, i) => (
            <FadeIn key={h.title} delay={0.08 * (i + 1)}>
              <div className="at-tile flex flex-col">
                <h.art className="w-[84px] mb-4" />
                <h3 className="text-[1.2rem] font-medium text-[#1e2228] mb-2 leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
                  {h.title}
                </h3>
                <p className="text-[13px] text-[#5c5a58] leading-relaxed">
                  {h.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
