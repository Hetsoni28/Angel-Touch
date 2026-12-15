import Image from 'next/image'
import Link from 'next/link'
import { ServiceArt } from '@/components/atoms/SalonArt'
import type { Photo } from '@/lib/photo'

/** A service as a picture with its name under it: its own photo, or a drawing until it has one. */
export function ServiceTile({ slug, name, photo, note, sizes, shape, level: Name = 'h2' }: {
  slug: string
  name: string
  photo: Photo | null
  note?: string
  sizes: string
  /** Aspect ratio classes of the picture */
  shape: string
  level?: 'h2' | 'h3'
}) {
  return (
    <Link href={`/services/${slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-4">
      <span className={`relative block overflow-hidden bg-[#e9f3e9] ${shape}`}>
        {photo ? (
          <Image
            src={photo.url}
            alt={photo.alt}
            fill
            sizes={sizes}
            placeholder={photo.blur ? 'blur' : 'empty'}
            blurDataURL={photo.blur}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            style={{ objectPosition: photo.focus }}
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <ServiceArt slug={slug} className="w-[44%] max-w-[150px]" />
          </span>
        )}
      </span>
      <Name className="mt-4 text-[1.1rem] sm:text-[1.4rem] leading-[1.25] text-[#1e2228] group-hover:text-[#1e5f2e] transition-colors duration-200">{name}</Name>
      {note && <p className="mt-1 text-[14px] sm:text-[15px] text-[#5c5a58] tabular">{note}</p>}
    </Link>
  )
}
