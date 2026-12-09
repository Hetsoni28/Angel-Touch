/**
 * Dedicated service pages (/services/[slug]) — one page per core service, the
 * #1 local-ranking factor for a salon. Each page combines:
 *  - the live treatment list for its Sanity categories (src/lib/treatmentData.ts),
 *  - a short, general explanation of the service (no medical or "best" claims),
 *  - matching real Google reviews (src/lib/reviews.ts, by reviewer name),
 *  - the salon's real address, hours and WhatsApp booking.
 *
 * Only state facts that are true for Angel Touch. Prices are given on enquiry.
 */
export type ServicePage = {
  slug: string
  /** Short name used in menus, cards and breadcrumbs */
  name: string
  /** Page <title> (the layout adds " | Angel Touch"); keep under ~46 characters */
  title: string
  /** Meta description, under 160 characters */
  description: string
  /** Visible H1 (small eyebrow heading) — service + location */
  h1: string
  /** Large display line under the H1; the last word is set in the accent italic */
  headline: string
  /** One-line summary for cards on /services and in menus */
  summary: string
  /** 2–3 short paragraphs: what the service is, and how Angel Touch does it */
  intro: string[]
  /** Sanity treatment categories whose treatments are listed on the page */
  categories: string[]
  /** Optional note shown under the menu (e.g. services booked on enquiry) */
  menuNote?: string
  /** Optional photo (must show no third-party brand labels) */
  image?: { src: string; alt: string }
  /** Reviewer names from GUEST_REVIEWS to quote on this page */
  reviews: string[]
  /** Related service slugs */
  related: string[]
  /** schema.org serviceType */
  serviceType: string
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'shirodhara',
    name: 'Shirodhara',
    title: 'Shirodhara Therapy in Satellite, Ahmedabad',
    description:
      'Shirodhara at Angel Touch, a women-only Ayurvedic salon in Satellite, Ahmedabad: oil, herbal or aroma-oil Shirodhara in a private room. Book on WhatsApp.',
    h1: 'Shirodhara Therapy in Satellite, Ahmedabad',
    headline: 'Shirodhara, the Ayurvedic way to unwind.',
    summary: 'Warm oil poured in a slow, steady stream over the forehead.',
    intro: [
      'Shirodhara is a traditional Ayurvedic therapy in which warm oil, or a warm herbal liquid, is poured in a slow, steady stream over the forehead while you lie down. It is traditionally used to help the mind and body relax.',
      'At Angel Touch it is given in a private room at our women-only studio in Satellite, Ahmedabad. You can choose oil, herbal-extract or aroma-oil Shirodhara, as a single session or a package.',
    ],
    categories: ['shirodhara'],
    image: { src: '/images/treatment_shirodhara.jpg', alt: 'Shirodhara: warm oil poured over the forehead at Angel Touch, Satellite, Ahmedabad' },
    reviews: ['Hirvita S.'],
    related: ['body-spa', 'aroma-facial', 'hair-spa'],
    serviceType: 'Shirodhara',
  },
  {
    slug: 'aroma-facial',
    name: 'Aroma facials & clean-ups',
    title: 'Aroma Facials & Clean-Ups in Ahmedabad',
    description:
      'Aroma facials, herbal facials and clean-ups (including Hydra clean-up and anti-ageing with RF) at our women-only beauty parlour in Satellite, Ahmedabad.',
    h1: 'Aroma Facials & Clean-Ups in Satellite, Ahmedabad',
    headline: 'Facials, built around aromatherapy.',
    summary: 'Aroma, herbal and machine-assisted facials, and quick clean-ups.',
    intro: [
      'An aroma facial is a facial that uses essential oils, blended into a carrier oil, alongside the usual steps of cleansing, exfoliation, massage and a mask. Aromatherapy is at the heart of Angel Touch, and founder Heena Thaker designs our aroma facials.',
      'Choose from a quick clean-up for a fresh look, herbal and aroma facials, or machine-assisted options such as the Hydra clean-up and anti-ageing with RF. Tell us about your skin when you book and we will suggest one.',
    ],
    categories: ['facial', 'clean-up'],
    image: { src: '/images/treatment_aroma_facial.jpg', alt: 'Aroma facial with a gentle face and head massage at Angel Touch, Ahmedabad' },
    reviews: ['Bijal B.'],
    related: ['skin-treatment', 'waxing-threading', 'bridal-makeup'],
    serviceType: 'Facial treatment',
  },
  {
    slug: 'skin-treatment',
    name: 'Skin treatments',
    title: 'Skin Treatments in Satellite, Ahmedabad',
    description:
      'Treatments for oily and acne-prone skin, tanning, pigmentation, dark circles and signs of ageing, plus bleach and D-tan, at Angel Touch, Satellite, Ahmedabad.',
    h1: 'Skin Treatments in Satellite, Ahmedabad',
    headline: 'Treatments for one concern at a time.',
    summary: 'Oily and acne-prone skin, tan, pigmentation, dark circles, ageing.',
    intro: [
      'Our skin treatments focus on a specific concern rather than general pampering: oily or acne-prone skin, tanning, pigmentation, dark circles or the signs of ageing. Each one starts with a look at your skin so the treatment suits it, and bleach and D-tan options are available too.',
      'These are salon skin treatments. For a medical skin condition, please see a dermatologist.',
    ],
    categories: ['skin', 'bleach-dtan'],
    image: { src: '/images/treatment_clean_up.jpg', alt: 'Herbal face pack applied during a skin treatment at Angel Touch, Ahmedabad' },
    reviews: ['Mitali P.'],
    related: ['aroma-facial', 'hair-fall-treatment', 'waxing-threading'],
    serviceType: 'Skin care treatment',
  },
  {
    slug: 'hair-spa',
    name: 'Hair spa & keratin',
    title: 'Hair Spa & Keratin in Satellite, Ahmedabad',
    description:
      'Regular, booster, aroma and keratin hair spa, plus protein and deep-conditioning treatments, at our women-only beauty parlour in Satellite, Ahmedabad.',
    h1: 'Hair Spa & Keratin Treatments in Satellite, Ahmedabad',
    headline: 'Soft, healthy hair, starting at the scalp.',
    summary: 'Regular, booster, aroma and keratin spa; protein and conditioning care.',
    intro: [
      'A hair spa is a deep-conditioning treatment for the hair and scalp: usually an oil massage, a steam or heat step, a nourishing mask and a wash. Choose a regular, booster, aroma or keratin spa, or a protein or deep-conditioning treatment for dry, rough or chemically treated hair.',
      'We also do hair smoothening, re-moulding and hair colouring. Ask on WhatsApp and we will help you choose.',
    ],
    categories: ['hair-spa', 'special-hair-care', 'hair-care-style'],
    image: { src: '/images/treatment_hair_spa.jpg', alt: 'Hair spa with a scalp massage at Angel Touch, Satellite, Ahmedabad' },
    reviews: ['Vidhi S.'],
    related: ['hair-fall-treatment', 'haircut', 'skin-treatment'],
    serviceType: 'Hair treatment',
  },
  {
    slug: 'hair-fall-treatment',
    name: 'Hair fall & regrowth',
    title: 'Hair Fall & Regrowth Treatment, Ahmedabad',
    description:
      'Hair fall treatment that starts with a digital scalp analysis and root-cause check, then a customised hair regrowth plan, at Angel Touch, Satellite, Ahmedabad.',
    h1: 'Hair Fall & Hair Regrowth Treatment in Satellite, Ahmedabad',
    headline: 'Find the cause, then treat it.',
    summary: 'Digital scalp analysis, root-cause check, customised regrowth treatment.',
    intro: [
      'Hair fall has many possible causes, so treatment here starts with finding the likely one: an advanced digital scalp analysis and a hair root-cause analysis. A customised hair regrowth treatment, or a hydra hair spa, is then suggested for your scalp.',
      'Results differ from person to person. If your hair loss may be linked to a medical condition, please also see a doctor.',
    ],
    categories: ['scalp-analysis-hair-regrowth'],
    image: { src: '/images/treatment_hair_spa.jpg', alt: 'Scalp treatment for hair fall at Angel Touch, Satellite, Ahmedabad' },
    reviews: [],
    related: ['hair-spa', 'haircut', 'skin-treatment'],
    serviceType: 'Hair loss treatment',
  },
  {
    slug: 'haircut',
    name: 'Ladies haircuts',
    title: 'Ladies Haircuts in Satellite, Ahmedabad',
    description:
      "Women's haircuts in a women-only studio in Satellite, Ahmedabad: step, U-shape, layered and other cuts. Not sure what suits you? Ask us on WhatsApp.",
    h1: 'Ladies Haircuts in Satellite, Ahmedabad',
    headline: 'A cut that suits you.',
    summary: 'Step, U-shape, layered and other cuts for women.',
    intro: [
      "Women's haircuts in a women-only studio: step, U-shape, layered and other cuts, from a small trim to a new look.",
      'Not sure which cut suits your face and hair? Send us a message on WhatsApp and we will suggest one before your visit.',
    ],
    categories: ['hair-cut'],
    reviews: [],
    related: ['hair-spa', 'hair-fall-treatment', 'bridal-makeup'],
    serviceType: 'Haircut',
  },
  {
    slug: 'bridal-makeup',
    name: 'Bridal & party makeup',
    title: 'Bridal & Party Makeup Artist, Ahmedabad',
    description:
      "Bridal makeup, makeup for the bride's family and party makeup, with hair styling: HD, airbrush, Indian and premium looks. Destination weddings too. Ahmedabad.",
    h1: 'Bridal & Party Makeup in Ahmedabad',
    headline: 'Makeup for the day you will remember.',
    summary: "Bridal, family and party makeup with hair styling; destination weddings.",
    intro: [
      "We do bridal makeup, makeup for the bride's family and party or occasion makeup, together with hair styling. Choose from HD, airbrush, Indian and premium makeup looks.",
      'Getting married away from Ahmedabad? We also do destination wedding makeup. Message us on WhatsApp with your date and the number of people.',
    ],
    categories: ['family-makeup', 'bridal-makeup', 'occasion-makeup', 'bridal-packages'],
    image: { src: '/images/treatment_bridal_styling.jpg', alt: 'Bride with bridal makeup and hair styling by Angel Touch, Ahmedabad' },
    reviews: ['Neepa P.'],
    related: ['nail-art', 'aroma-facial', 'waxing-threading'],
    serviceType: 'Bridal makeup',
  },
  {
    slug: 'nail-art',
    name: 'Nail art & extensions',
    title: 'Nail Art & Extensions in Satellite, Ahmedabad',
    description:
      'Nail extensions, gel nails, cat-eye nails and nail art designs, plus gel manicure and pedicure, at our women-only beauty parlour in Satellite, Ahmedabad.',
    h1: 'Nail Art & Nail Extensions in Satellite, Ahmedabad',
    headline: 'Nails, done in detail.',
    summary: 'Extensions, gel and cat-eye nails, nail art, gel manicure and pedicure.',
    intro: [
      'Nail extensions, gel polish, cat-eye nails and nail art designs, plus gel manicure and gel pedicure.',
      'Have a design in mind? Send a photo on WhatsApp when you book and we will tell you what is possible.',
    ],
    categories: ['nail-art'],
    reviews: [],
    related: ['manicure-pedicure', 'bridal-makeup', 'waxing-threading'],
    serviceType: 'Nail art',
  },
  {
    slug: 'manicure-pedicure',
    name: 'Manicure & pedicure',
    title: 'Manicure & Pedicure in Satellite, Ahmedabad',
    description:
      'Manicure and pedicure, including aroma pedicure, spa pedicure and D-tan manicure, at our women-only beauty parlour in Satellite, Ahmedabad. Book on WhatsApp.',
    h1: 'Manicure & Pedicure in Satellite, Ahmedabad',
    headline: 'Care for hands and feet.',
    summary: 'Classic, aroma, spa and D-tan manicures and pedicures.',
    intro: [
      'Manicures and pedicures range from a classic clean, shape and polish to aroma and spa pedicures with a soak, scrub and massage, and D-tan treatments for tanned hands and feet.',
      'For gel polish and nail extensions, see nail art.',
    ],
    categories: ['hand-feet-care'],
    reviews: [],
    related: ['nail-art', 'waxing-threading', 'body-spa'],
    serviceType: 'Manicure and pedicure',
  },
  {
    slug: 'waxing-threading',
    name: 'Waxing & threading',
    title: 'Waxing & Threading in Satellite, Ahmedabad',
    description:
      'Full and half body waxing, bikini wax, and eyebrow, upper-lip, chin and full-face threading, in a private room at our women-only parlour, Satellite, Ahmedabad.',
    h1: 'Waxing & Threading in Satellite, Ahmedabad',
    headline: 'Quick, gentle and private.',
    summary: 'Full and half body waxing, bikini wax, face and eyebrow threading.',
    intro: [
      'Full and half body waxing, bikini wax and hand and leg waxing, plus eyebrow, upper-lip, chin and full-face threading.',
      'Waxing is done in a private room at our women-only studio.',
    ],
    categories: ['waxing', 'threading'],
    reviews: ['Dhruvi P.', 'Mitali P.'],
    related: ['aroma-facial', 'manicure-pedicure', 'skin-treatment'],
    serviceType: 'Hair removal',
  },
  {
    slug: 'body-spa',
    name: 'Body spa & massage',
    title: 'Body Spa & Massage in Satellite, Ahmedabad',
    description:
      'Aroma and hot stone massage, body polishing, fruit, chocolate and herbal scrubs, herbal, chandan and mud wraps, steam bath. Women only, Satellite, Ahmedabad.',
    h1: 'Body Spa & Massage in Satellite, Ahmedabad',
    headline: 'Time out, from head to toe.',
    summary: 'Massage, body polishing, scrubs, wraps and steam bath.',
    intro: [
      'Relaxing aroma massage and hot stone massage, body polishing, fruit, chocolate and herbal body scrubs, herbal, chandan and mud body wraps, and a steam bath.',
      'Every body treatment is given in a private room at our women-only studio.',
    ],
    categories: ['body-care-spa', 'body-spa', 'body-scrub', 'body-wrap', 'steam-bath'],
    image: { src: '/images/ayurvedic_abhyanga.jpg', alt: 'Warm herbal oil prepared for an Ayurvedic body massage at Angel Touch, Ahmedabad' },
    reviews: ['Mitali P.'],
    related: ['shirodhara', 'manicure-pedicure', 'waxing-threading'],
    serviceType: 'Body massage and spa',
  },
]

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug)
}

/** The service page that covers a Sanity treatment category, if any. */
export function serviceForCategory(category: string): ServicePage | undefined {
  return SERVICE_PAGES.find((s) => s.categories.includes(category))
}
