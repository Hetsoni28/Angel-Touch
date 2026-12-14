import { createClient } from 'next-sanity'

/**
 * Sanity read client (server-side).
 *
 * SECURITY: the dataset is PUBLIC, so anyone can read everything in it. Never
 * add private data (video links, customer details) to a Sanity document.
 * Recording links live in Supabase: see src/lib/recordings.ts.
 *
 * SANITY_API_READ_TOKEN — optional "Viewer" token, only needed if the dataset is
 * ever made private (a paid Sanity feature).
 * Server-only: never prefix it with NEXT_PUBLIC_.
 */
const isServer = typeof window === 'undefined'
const token = isServer ? process.env.SANITY_API_READ_TOKEN : undefined

if (isServer && !token && process.env.NODE_ENV === 'production') {
  console.warn(
    '[Sanity] SANITY_API_READ_TOKEN is not set. If the dataset is private, all content queries will return empty.'
  )
}

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '12345678',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token,
  // A token-authenticated client would otherwise also see unpublished drafts.
  perspective: 'published',
  // Authenticated reads go to the live API; anonymous reads can use the CDN.
  useCdn: !token,
})
