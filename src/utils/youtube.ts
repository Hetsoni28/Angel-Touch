const ID = /^[A-Za-z0-9_-]{11}$/
const HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'www.youtube-nocookie.com', 'youtu.be'])

/**
 * Gets the video id out of a YouTube link (watch, share, live, shorts, embed or
 * Studio). Returns null for anything that isn't a YouTube video.
 */
export function parseYouTubeId(input: string): string | null {
  const text = input.trim()
  if (!text) return null

  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`)
  } catch {
    return null
  }

  const parts = url.pathname.split('/').filter(Boolean)
  let id: string | null | undefined = null
  if (url.hostname === 'youtu.be') id = parts[0]
  else if (url.hostname === 'studio.youtube.com') id = parts[0] === 'video' ? parts[1] : null
  else if (HOSTS.has(url.hostname)) {
    id = parts[0] === 'watch' ? url.searchParams.get('v') : ['embed', 'live', 'shorts', 'v'].includes(parts[0]) ? parts[1] : null
  }
  return id && ID.test(id) ? id : null
}

export const youTubeLink = (id: string) => `https://youtu.be/${id}`
