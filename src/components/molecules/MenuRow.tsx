import { generateWhatsAppLink } from '@/utils/whatsapp'

export const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7a3a] focus-visible:ring-offset-2'

export const book = (itemName: string, itemUrl?: string) => ({
  href: generateWhatsAppLink({ type: 'TREATMENT', itemName, ...(itemUrl ? { itemUrl } : {}) }),
  target: '_blank',
  rel: 'noopener noreferrer',
  'aria-label': `Book ${itemName} on WhatsApp (opens in a new tab)`,
})

/** One line of the menu: a treatment that books itself on WhatsApp. */
export function MenuRow({ name, note, word, itemUrl }: { name: string; note?: string | null; word: string; itemUrl?: string }) {
  return (
    <a {...book(name, itemUrl)} className={`group flex items-center justify-between gap-5 min-h-[54px] py-2.5 border-b border-[#dde7dd] hover:border-[#2e7a3a] transition-colors duration-200 ${ring}`}>
      <span className="text-[16px] sm:text-[17px] leading-snug text-[#1e2228] group-hover:text-[#1e5f2e] transition-colors duration-200">
        {name}
        {note && <span className="block text-[14px] text-[#5c5a58]">{note}</span>}
      </span>
      <span className="shrink-0 text-[14px] font-semibold text-[#2e7a3a]">{word}</span>
    </a>
  )
}
