import { cacheLife } from 'next/cache'
import { client } from './client'

/**
 * Published content for public pages, kept for a minute: the page is ready before it is
 * asked for, and an edit in Sanity shows about a minute after publishing.
 * Not for anything that depends on who is signed in.
 */
export async function cachedFetch<T>(query: string, params: Record<string, string> = {}): Promise<T> {
  'use cache'
  cacheLife('minutes')
  return client.fetch<T>(query, params)
}
