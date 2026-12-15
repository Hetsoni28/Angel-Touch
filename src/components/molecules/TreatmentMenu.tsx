import Image from 'next/image'
import type { MenuChapter } from '@/lib/services'
import type { TreatmentItem } from '@/lib/treatmentData'
import { book, MenuRow, ring } from './MenuRow'

function PhotoTreatment({ t, photo, itemUrl }: { t: TreatmentItem; photo: NonNullable<TreatmentItem['photo']>; itemUrl?: string }) {
  return (
    <a {...book(t.name, itemUrl)} className={`group block ${ring}`}>
      <span className="relative block aspect-[4/3] overflow-hidden bg-[#e9f3e9]">
        <Image
          src={photo.url}
          alt={photo.alt}
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 290px"
          placeholder={photo.blur ? 'blur' : 'empty'}
          blurDataURL={photo.blur}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ objectPosition: photo.focus }}
        />
      </span>
      <span className="mt-3 flex items-baseline justify-between gap-3">
        <span className="text-[16px] sm:text-[17px] leading-snug text-[#1e2228] group-hover:text-[#1e5f2e] transition-colors duration-200">
          {t.name}
          {t.duration && <span className="block text-[14px] text-[#5c5a58]">{t.duration}</span>}
        </span>
        <span className="shrink-0 text-[14px] font-semibold text-[#2e7a3a]">Book</span>
      </span>
    </a>
  )
}

/**
 * The treatments of one service, by name, each a WhatsApp booking link. Treatments with a
 * photo in Sanity come first, as pictures; the rest are lines, as on a printed menu.
 */
export function TreatmentMenu({ name, groups, onRequest, itemUrl }: Pick<MenuChapter, 'name' | 'groups' | 'onRequest'> & { itemUrl?: string }) {
  const titled = groups.length + onRequest.length > 1
  return (
    <div className="space-y-10 md:space-y-12">
      {groups.map((g) => {
        const pictured = g.treatments.filter((t) => t.photo)
        const plain = g.treatments.filter((t) => !t.photo)
        return (
          <div key={g.key} id={`menu-${g.key}`} className="at-menu-stop">
            {titled && <h4 className="mb-2 text-[16px] font-semibold leading-snug text-[#1e5f2e]" style={{ fontFamily: 'var(--font-sans)' }}>{g.name}</h4>}
            {pictured.length > 0 && (
              <ul className={`grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-5 gap-y-7 ${titled ? 'pt-3' : ''} ${plain.length ? 'mb-5' : ''}`} aria-label={titled ? g.name : name}>
                {pictured.map((t) => <li key={t.id}><PhotoTreatment t={t} photo={t.photo!} itemUrl={itemUrl} /></li>)}
              </ul>
            )}
            {plain.length > 0 && (
              <ul className="grid sm:grid-cols-2 gap-x-10" aria-label={titled ? g.name : name}>
                {plain.map((t) => <li key={t.id}><MenuRow name={t.name} note={t.duration} word="Book" itemUrl={itemUrl} /></li>)}
              </ul>
            )}
          </div>
        )
      })}
      {onRequest.length > 0 && (
        <div>
          <h4 className="mb-2 text-[16px] font-semibold leading-snug text-[#1e5f2e]" style={{ fontFamily: 'var(--font-sans)' }}>Ask us about</h4>
          <ul className="grid sm:grid-cols-2 gap-x-10" aria-label="Ask us about">
            {onRequest.map((c) => <li key={c.key} id={`menu-${c.key}`} className="at-menu-stop"><MenuRow name={c.name} word="Ask" itemUrl={itemUrl} /></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
