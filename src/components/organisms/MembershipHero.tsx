import Image from 'next/image'

/** `placeholder`: used by loading.tsx — renders no <h1> so the page keeps exactly one. */
export function MembershipHero({ placeholder = false }: { placeholder?: boolean } = {}) {
  const Heading = placeholder ? 'p' : 'h1'
  return (
    <section className="relative w-full overflow-hidden min-h-[440px] sm:min-h-[480px] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/membership-hero-bg.png"
          alt="Ayurvedic herbs, oils and botanicals on a formulation table"
          fill
          sizes="100vw"
          className="object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-[#faf8f2]/65 z-[1] backdrop-blur-[0.5px]" />

      <div className="relative z-10 py-16 md:py-28 px-6 md:px-10 max-w-7xl mx-auto text-center w-full">
        <Heading className="font-playfair text-[2.2rem] xs:text-[2.6rem] sm:text-4xl md:text-5xl lg:text-6xl text-[#1e2228] mb-6 leading-[1.1]">
          The Ayurvedic Formulator <span className="accent-italic">Vault</span>
        </Heading>
        <p className="text-[#3c3a38] text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-4 font-medium">
          Membership provides exclusive, unlimited access to our <strong>entire library of past recorded Ayurvedic product-making classes.</strong>
        </p>
        <p className="text-[#6a6d67] text-[12px] sm:text-[13px] uppercase tracking-widest font-bold max-w-2xl mx-auto mt-6">
          * Note: Membership does NOT include access to upcoming live interactive masterclasses.
        </p>
      </div>
    </section>
  )
}
