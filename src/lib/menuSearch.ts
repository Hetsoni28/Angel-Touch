import type { MenuChapter } from './services'

/** One line the search can find: a treatment, or a category that is given on request. */
export type MenuEntry = {
  id: string
  name: string
  service: string
  category: string
  /** Extra search words from Sanity, joined with spaces */
  keywords: string
  word: 'Book' | 'Ask'
}

/** Every line of the menu, in menu order. */
export const menuEntries = (chapters: MenuChapter[]): MenuEntry[] =>
  chapters.flatMap((c) => [
    ...c.groups.flatMap((g) =>
      g.treatments.map((t) => ({ id: t.id, name: t.name, service: c.name, category: g.name, keywords: (t.keywords ?? []).join(' '), word: 'Book' as const })),
    ),
    ...c.onRequest.map((r) => ({ id: r.key, name: r.name, service: c.name, category: r.name, keywords: '', word: 'Ask' as const })),
  ])

/** Words guests use for what the menu calls something else. Tried only when their own words find nothing. */
const ALSO: Record<string, string> = {
  bride: 'bridal', wedding: 'bridal', marriage: 'bridal', shaadi: 'bridal', shadi: 'bridal', dulhan: 'bridal',
  brow: 'eyebrow', brows: 'eyebrow', bhamar: 'eyebrow',
  foot: 'feet', feet: 'pedicure', armpit: 'underarm', tummy: 'body',
  head: 'hair', champi: 'hair oil massage', mask: 'pack', hairfall: 'regrowth', baldness: 'regrowth',
  turmeric: 'haldi', sandalwood: 'chandan', cocoa: 'chocolate', coconut: 'coco',
  zit: 'pimple', breakout: 'acne', wrinkle: 'anti aging', detan: 'd tan', suntan: 'tan', dullness: 'polish',
  henna: 'mehndi', menicure: 'manicure', padicure: 'pedicure', party: 'occasion', engagement: 'occasion',
  masaj: 'massage', malish: 'massage', maalish: 'massage', nakhun: 'nail',
  acrylic: 'nail extension', chrome: 'ombre chrome',
}

/** Left out when they stop a search from finding anything. */
const FILLER = new Set(['a', 'and', 'at', 'best', 'cost', 'for', 'full', 'girl', 'i', 'in', 'ladies', 'me', 'my', 'near', 'need', 'of', 'on', 'parlour', 'price', 'rate', 'salon', 'service', 'the', 'to', 'treatment', 'want', 'with', 'women'])

/** Real services that are not on the menu: never "corrected" into something else (laser is not Layers). */
const LEAVE = new Set(['beard', 'botox', 'color', 'colour', 'filler', 'laser', 'lashes', 'peel', 'perm', 'piercing', 'tattoo'])

/** Lower case, no punctuation, one spelling for words that are written in two ways. */
const clean = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/['’̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\barms?\b/g, 'hand')
    .replace(/ageing/g, 'aging')
    .replace(/me[ahe]*ndi\b/g, 'mehndi')
    .trim()

const wordsOf = (s: string) => clean(s).split(' ').filter(Boolean)
const single = (w: string) => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w) // facials → facial

/** Is the word in the text? Joined or apart both count: "haircut" and "hair cut", "cleanup" and "Clean-Up". */
function inText(text: string, word: string): boolean {
  const spaced = clean(text)
  if (word.length < 3) return ` ${spaced}`.includes(` ${word}`)
  return spaced.includes(word) || spaced.replace(/ /g, '').includes(word)
}

/** Lines that have every word; those with more of them in their own name come first. */
function find(entries: MenuEntry[], words: string[]): MenuEntry[] {
  if (words.length === 0) return []
  return entries
    .filter((e) => words.every((w) => inText(`${e.name} ${e.category} ${e.service} ${e.keywords}`, w)))
    .map((e) => ({ e, own: words.filter((w) => inText(e.name, w)).length + (clean(e.name) === words.join(' ') ? 1 : 0) }))
    .sort((a, b) => b.own - a.own)
    .map(({ e }) => e)
}

/** How many letters are wrong, missing, extra or swapped. */
function slips(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length]
}

/** The menu's own words, and each pair of neighbours joined ("3dmakeup"), as they should be spelt. */
function menuTerms(entries: MenuEntry[]): Map<string, string> {
  const terms = new Map<string, string>()
  for (const e of entries)
    for (const text of [e.name, e.category, e.service, e.keywords]) {
      const ws = wordsOf(text)
      ws.forEach((w, i) => {
        if (w.length > 3) terms.set(w, w)
        if (i > 0 && !terms.has(ws[i - 1] + w)) terms.set(ws[i - 1] + w, `${ws[i - 1]} ${w}`)
      })
    }
  for (const w of Object.keys(ALSO)) if (w.length > 4 && !terms.has(w)) terms.set(w, w)
  return terms
}

/** The menu word nearest to a misspelt one, also while it is still being typed. Null if none is near. */
function nearest(word: string, terms: Map<string, string>): { text: string; cost: number } | null {
  if (word.length < 4 || LEAVE.has(word)) return null
  const limit = word.length < 6 ? 1 : word.length < 9 ? 2 : 3
  let best: { text: string; cost: number } | null = null
  for (const [term, text] of terms) {
    if (word.length < 6 && term[0] !== word[0]) continue
    const whole = slips(word, term)
    const begun = term.length > word.length ? slips(word, term.slice(0, word.length)) + 0.5 : Infinity
    const cost = Math.min(whole, begun) + (term[0] === word[0] ? 0 : 0.25)
    if (Math.min(whole, begun - 0.5) <= limit && (!best || cost < best.cost)) best = { text, cost }
  }
  return best
}

export type MenuResult = {
  found: MenuEntry[]
  /** What was searched for, when it isn't what was typed: "3D makeup" for "3dmakcuo" */
  instead?: string
}

/**
 * Searches the menu. If the words as typed find nothing, it tries the menu's own words for
 * them, then leaves out filler, then corrects the spelling.
 */
export function searchMenu(entries: MenuEntry[], typed: string): MenuResult {
  const words = wordsOf(typed)
  const exact = find(entries, words)
  if (exact.length > 0 || words.length === 0) return { found: exact }

  const also = (ws: string[]) => ws.flatMap((w) => (ALSO[w] ?? ALSO[single(w)] ?? single(w)).split(' '))
  const useful = (ws: string[]) => ws.filter((w) => !FILLER.has(w) && !FILLER.has(single(w)))
  const tries = [words.map(single), also(words), useful(words).map(single), also(useful(words))]

  // Spelling: word by word, and with neighbours joined ("make upp", "hare cut")
  const terms = menuTerms(entries)
  const fix = (ws: string[]) => {
    let cost = 0
    const text = ws.map((w) => {
      if (entries.some((e) => inText(`${e.name} ${e.category} ${e.service} ${e.keywords}`, w))) return w
      const near = nearest(w, terms)
      cost += near ? near.cost : 100
      return near ? near.text : w
    })
    return { ws: text.join(' ').split(' '), cost }
  }
  const base = useful(words)
  const joined = base.slice(1).map((_, i) => [...base.slice(0, i), base[i] + base[i + 1], ...base.slice(i + 2)])
  const fixes = [base, ...joined]
    .filter((ws) => ws.length > 0)
    .map(fix)
    .filter((f) => f.cost < 100)
    .sort((a, b) => a.cost - b.cost)
  tries.push(...fixes.flatMap((f) => [f.ws, also(f.ws)]))

  for (const ws of tries) {
    const found = find(entries, ws)
    if (found.length > 0) return { found, instead: ws.join(' ').replace(/\b(3d|hd|rf)\b/g, (s) => s.toUpperCase()) }
  }
  return { found: [] }
}
