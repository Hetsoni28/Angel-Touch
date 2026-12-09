import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

/**
 * robots.txt — tells crawlers what NOT to fetch.
 * Pages that should be crawlable but not indexed (login, search, recordings)
 * use <meta name="robots" content="noindex"> instead (see pageMetadata), because
 * a blocked URL can't be read, so its noindex tag would never be seen.
 */
const PRIVATE_PATHS = [
  '/admin',
  '/api/',
  '/studio',
  '/customer',
  '/account',
  '/auth/',
  '/dashboard',
  '/design-system',
  '/classes/*/checkout',
  '/membership/checkout',
]

/**
 * AI search and assistant crawlers, named explicitly so the policy is deliberate:
 * these decide whether ChatGPT Search, Claude, Perplexity, Gemini and Apple can
 * cite the site. They get exactly the same rules as everyone else (a crawler
 * with its own group ignores the "*" group, so the private paths are repeated).
 *
 * Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot,
 * Applebot-Extended) are left to the "*" group, i.e. allowed. To opt out of AI
 * training, add a group for them with disallow: '/' (this does not affect
 * Google Search or AI search citations).
 */
const AI_SEARCH_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'bingbot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: AI_SEARCH_AGENTS, allow: '/', disallow: PRIVATE_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
