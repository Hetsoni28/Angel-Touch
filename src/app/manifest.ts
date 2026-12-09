import type { MetadataRoute } from 'next'
import { SITE_INFO } from '@/lib/siteInfo'

/** Web app manifest: name, colours and icons when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.google.name,
    short_name: SITE_INFO.shortName,
    description: "Women's beauty parlour, Ayurvedic salon and beauty academy in Satellite, Ahmedabad.",
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#faf8f2',
    theme_color: '#1e5f2e',
    lang: 'en-IN',
    categories: ['beauty', 'health', 'lifestyle', 'education'],
    icons: [
      { src: '/icon.png', sizes: '192x192', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}
