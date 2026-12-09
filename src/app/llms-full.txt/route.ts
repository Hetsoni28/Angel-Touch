import { buildLlmsFullTxt } from '@/lib/llms'

// /llms-full.txt: Markdown summary of the business for AI assistants (llmstxt.org format).
// Built from site data and Sanity, cached for an hour.
export async function GET() {
  return new Response(await buildLlmsFullTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
