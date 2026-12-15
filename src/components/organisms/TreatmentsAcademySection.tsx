import Link from 'next/link'
import { getAcademyCourses } from '@/lib/academyData'

/** On the treatments page: the academy courses by name, each opening on the Academy page. */
export async function TreatmentsAcademySection() {
  const courses = await getAcademyCourses()
  if (courses.length === 0) return null

  return (
    <section id="academy" className="border-t border-[#dde7dd] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-x-16 gap-y-10">
        <div>
          <h2 className="text-[2rem] md:text-[2.6rem] text-[#1e2228] leading-[1.1]" style={{ letterSpacing: '-0.015em' }}>
            Want to learn <span className="accent-italic">this work</span>?
          </h2>
          <p className="mt-5 mb-7 text-[16px] text-[#4a4846] leading-[1.75]">
            Heena Thaker also teaches. The academy has {courses.length} courses for beauticians and beginners.
          </p>
          <Link href="/academy" className="at-link min-h-[44px]">
            Visit the academy <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="sm:columns-2 gap-x-12">
          {courses.map((c) => (
            <li key={c._id} className="break-inside-avoid border-t border-[#dde7dd]">
              <Link
                href={`/academy?category=${c.categoryKey}`}
                className="flex gap-4 py-3.5 text-[16px] leading-snug text-[#1e2228] hover:text-[#1e5f2e] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
              >
                <span className="w-6 shrink-0 text-[#1e5f2e] tabular">{c.num}</span>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
