import Link from 'next/link'
import { ServiceArt } from '@/components/atoms/SalonArt'
import { MenuIndex } from '@/components/molecules/MenuIndex'
import { TreatmentMenu } from '@/components/molecules/TreatmentMenu'
import { MenuSearch } from '@/components/organisms/MenuSearch'
import { menuEntries } from '@/lib/menuSearch'
import type { MenuChapter } from '@/lib/services'
import { generateWhatsAppLink } from '@/utils/whatsapp'

/** The whole menu on one page, by service. Names, order and photos all come from Sanity. */
export function TreatmentsCatalogue({ chapters, count }: { chapters: MenuChapter[]; count: number }) {
  // Sanity can't be reached, or nothing is published
  if (count === 0) {
    return (
      <section id="catalogue" className="bg-[#faf8f2] py-20 md:py-28 border-t border-[#dde7dd]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-[1.9rem] md:text-[2.4rem] text-[#1e2228] leading-tight mb-4">
            Ask us for the <span className="accent-italic">menu</span>.
          </h2>
          <p className="text-[16px] text-[#4a4846] leading-[1.75] mb-8">Message us on WhatsApp and we will send you the treatments and available times.</p>
          <a href={generateWhatsAppLink({ type: 'GENERAL', message: 'I would like to see the treatment menu.' })} target="_blank" rel="noopener noreferrer" className="at-btn at-hero-book">
            Ask on WhatsApp
          </a>
        </div>
      </section>
    )
  }

  return (
    <section id="catalogue" className="scroll-mt-16 bg-[#faf8f2] border-t border-[#dde7dd]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <MenuSearch
          entries={menuEntries(chapters)}
          heading={
            <>
              <h2 className="text-[2.2rem] md:text-[3.1rem] text-[#1e2228] leading-[1.08]" style={{ letterSpacing: '-0.015em' }}>
                Treatments &amp; <span className="accent-italic">services</span>
              </h2>
              <p className="mt-5 text-[16px] md:text-[17px] text-[#4a4846] leading-[1.75]">
                {count} treatments, by appointment. Tap one to book it on WhatsApp.
              </p>
            </>
          }
        >
          <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-x-20">
            <MenuIndex items={chapters.map(({ id, name }) => ({ id, name }))} />
            <div>
              {chapters.map((c, i) => (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-name`} className={`at-menu-stop ${i > 0 ? 'mt-16 md:mt-24' : 'mt-10 lg:mt-0'}`}>
                  <div className="flex items-end gap-5 sm:gap-6 mb-6 md:mb-8">
                    <ServiceArt slug={c.id} className="w-[68px] sm:w-[88px] shrink-0" />
                    <div>
                      <h3 id={`${c.id}-name`} className="text-[1.7rem] sm:text-[2.1rem] leading-[1.12] text-[#1e2228]" style={{ letterSpacing: '-0.01em' }}>{c.name}</h3>
                      {c.slug && (
                        <Link
                          href={`/services/${c.slug}`}
                          className="inline-flex items-center min-h-[44px] -mb-2 text-[15px] text-[#1e5f2e] underline decoration-[#1e5f2e]/30 underline-offset-[6px] hover:decoration-[#1e5f2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a]"
                        >
                          About this service<span className="sr-only">: {c.name}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                  <TreatmentMenu name={c.name} groups={c.groups} onRequest={c.onRequest} />
                </section>
              ))}
            </div>
          </div>
        </MenuSearch>
      </div>
    </section>
  )
}
