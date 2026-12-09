import { ENTITY_IDS, SITE_URL } from './seo'
import { SITE_INFO } from './siteInfo'

// Business entity for Google and AI search. Name, address and phone match the
// Google Business Profile exactly (NAP consistency). Everything here is also
// stated in the visible pages; no FAQ markup here because the questions are not
// shown on the home page (they live on /faq with their own FAQPage markup).
export const BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ENTITY_IDS.organization,
      name: 'Angel Touch',
      alternateName: [SITE_INFO.businessName, SITE_INFO.google.name],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
        width: 192,
        height: 192,
      },
      founder: { '@id': ENTITY_IDS.founder },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-97231-79638',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati'],
      },
      sameAs: [SITE_INFO.instagramUrl, SITE_INFO.google.placeUrl],
    },
    {
      '@type': ['BeautySalon', 'DaySpa'],
      '@id': ENTITY_IDS.business,
      // Exact name on the Google Business Profile
      name: SITE_INFO.google.name,
      alternateName: [SITE_INFO.businessName, 'Angel Touch', 'Angel Touch Beauty Parlour Satellite Ahmedabad'],
      description:
        'Women-only beauty parlour, Ayurvedic salon and beauty academy in Satellite, Ahmedabad, founded by Heena Thaker. Aesthetic skin treatments, aromatherapy facials, Shirodhara, hair spa, keratin and hair colouring, bridal and family makeup, waxing, threading, manicure, pedicure and nail art.',
      url: SITE_URL,
      telephone: '+91-97231-79638',
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI, Credit Card, Debit Card',
      image: `${SITE_URL}/og/treatment_aroma_facial.jpg`,
      logo: `${SITE_URL}/icon.png`,
      hasMap: SITE_INFO.google.placeUrl,
      sameAs: [SITE_INFO.google.placeUrl, SITE_INFO.instagramUrl],
      parentOrganization: { '@id': ENTITY_IDS.organization },
      founder: { '@id': ENTITY_IDS.founder },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'UGF-6, Policlinic Chamber, Opp. Judges Bungalow Road',
        addressLocality: 'Satellite, Ahmedabad',
        addressRegion: 'Gujarat',
        postalCode: '380015',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE_INFO.google.lat,
        longitude: SITE_INFO.google.lng,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday'],
          opens: '10:00',
          closes: '16:30',
        },
      ],
      areaServed: [
        { '@type': 'Place', name: 'Satellite, Ahmedabad' },
        { '@type': 'Place', name: 'Bodakdev, Ahmedabad' },
        { '@type': 'Place', name: 'Judges Bungalow Road, Ahmedabad' },
        { '@type': 'Place', name: 'Vastrapur, Ahmedabad' },
        { '@type': 'Place', name: 'Prahlad Nagar, Ahmedabad' },
        { '@type': 'Place', name: 'Thaltej, Ahmedabad' },
        { '@type': 'City', name: 'Ahmedabad' },
      ],
      knowsAbout: ['Ayurveda', 'Aromatherapy', 'Cosmetology', 'Trichology', 'Bridal makeup', 'Nail art', 'Skin care', 'Hair care'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Beauty parlour and salon services',
        url: `${SITE_URL}/treatments`,
        itemListElement: SITE_INFO.services.map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name },
        })),
      },
    },
  ],
}
