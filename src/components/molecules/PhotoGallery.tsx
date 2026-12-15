'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import type { Photo } from '@/lib/photo'

/**
 * Photos in rows of equal height, each at its own shape, so nothing is cropped.
 * Tap one to see it large; arrow keys and the buttons move between them.
 */
export function PhotoGallery({ photos, label, size = 'large' }: { photos: Photo[]; label: string; size?: 'large' | 'small' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState<number | null>(null)
  const shown = at === null ? null : photos[at]
  const many = photos.length > 1
  const step = (n: number) => setAt((i) => (i === null ? i : (i + n + photos.length) % photos.length))

  return (
    <>
      <ul className={`at-photo-rows ${size === 'small' ? 'at-photo-rows-small' : ''}`} aria-label={label}>
        {photos.map((p, i) => (
          <li key={p.url + i} style={{ '--shape': Math.min(Math.max(p.width / p.height, 0.6), 2.2) } as React.CSSProperties}>
            <button
              type="button"
              onClick={() => {
                setAt(i)
                dialog.current?.showModal()
              }}
              aria-label={`See photo ${i + 1} of ${photos.length} large: ${p.alt}`}
              className="group relative block w-full overflow-hidden bg-[#e9f3e9] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2"
            >
              <Image
                src={p.url}
                alt={p.alt}
                fill
                sizes={size === 'small' ? '(max-width: 767px) 50vw, 260px' : '(max-width: 767px) 100vw, 560px'}
                placeholder={p.blur ? 'blur' : 'empty'}
                blurDataURL={p.blur}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                style={{ objectPosition: p.focus }}
              />
            </button>
            {p.caption && <p className="mt-2.5 text-[14px] leading-snug text-[#5c5a58]">{p.caption}</p>}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={label}
        onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (!many) return
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="at-photo-view"
      >
        {shown && (
          <div className="flex h-full flex-col text-white">
            <div className="flex items-center justify-between px-5 sm:px-8 h-16 shrink-0">
              <p className="text-[14px] tabular" aria-live="polite">{many ? `${at! + 1} of ${photos.length}` : ''}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-[44px] px-2 text-[14px] underline underline-offset-4 decoration-white/40 hover:decoration-white">
                Close
              </button>
            </div>
            <div className="relative flex-1 min-h-0 mx-5 sm:mx-8" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
              <Image key={shown.url} src={shown.url} alt={shown.alt} fill sizes="100vw" placeholder={shown.blur ? 'blur' : 'empty'} blurDataURL={shown.blur} className="object-contain pointer-events-none" />
            </div>
            <div className="flex items-center justify-between gap-6 px-5 sm:px-8 min-h-[76px] shrink-0">
              <p className="text-[15px] leading-snug text-white/85">{shown.caption}</p>
              {many && (
                <div className="flex shrink-0 gap-2">
                  {([['Previous photo', -1, '←'], ['Next photo', 1, '→']] as const).map(([name, n, sign]) => (
                    <button key={name} type="button" onClick={() => step(n)} aria-label={name} className="grid place-items-center w-12 h-12 border border-white/30 hover:bg-white hover:text-[#1e2228] transition-colors">
                      <span aria-hidden="true">{sign}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
