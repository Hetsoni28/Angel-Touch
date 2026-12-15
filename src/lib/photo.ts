/** A photo from Sanity, as the PHOTO part of the queries returns it. */
export type SanityPhoto = {
  url?: string | null
  alt?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  blur?: string | null
  x?: number | null
  y?: number | null
}

export interface Photo {
  url: string
  alt: string
  caption?: string
  width: number
  height: number
  blur?: string
  /** Where the subject is, from the focus point set in Sanity, e.g. "40% 30%" */
  focus: string
}

/** Null when the field is empty or its file was removed. */
export function photoFromSanity(p: SanityPhoto | null | undefined, fallbackAlt: string): Photo | null {
  if (!p?.url) return null
  return {
    url: p.url,
    alt: p.alt || p.caption || fallbackAlt,
    ...(p.caption ? { caption: p.caption } : {}),
    width: p.width || 1200,
    height: p.height || 900,
    ...(p.blur ? { blur: p.blur } : {}),
    focus: `${Math.round((p.x ?? 0.5) * 100)}% ${Math.round((p.y ?? 0.5) * 100)}%`,
  }
}

export const photosFromSanity = (list: (SanityPhoto | null)[] | null | undefined, fallbackAlt: string): Photo[] =>
  (list ?? []).map((p) => photoFromSanity(p, fallbackAlt)).filter((p): p is Photo => p !== null)
