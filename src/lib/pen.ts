/* Helpers for the drawn scenes (atoms/GardenScene, OilScene, ShelfScene). Angles in degrees. */

export type At = { x: number; y: number; a: number }

/** One decimal: small files, and the same text on the server and in the browser. */
export const r = (n: number) => Math.round(n * 10) / 10

/** A leaf from its stalk: length, half-width. */
export function leaf({ x, y, a }: At, len: number, w: number) {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180)
  const p = (u: number, v: number) => `${r(x + u * c - v * s)} ${r(y + u * s + v * c)}`
  return {
    d: `M${p(0, 0)}C${p(len * 0.2, -w)} ${p(len * 0.62, -w * 1.05)} ${p(len, 0)}C${p(len * 0.66, w * 0.9)} ${p(len * 0.24, w)} ${p(0, 0)}Z`,
    vein: `M${p(0, 0)}Q${p(len * 0.5, w * 0.12)} ${p(len * 0.86, 0)}`,
    ribs: [0.28, 0.48, 0.68].map((t) => `M${p(len * t, 0)}L${p(len * (t + 0.13), -w * 0.5)}M${p(len * t, 0)}L${p(len * (t + 0.13), w * 0.48)}`).join(''),
  }
}

/** A stem bent once; `at` walks along it, `turn` degrees off its direction. */
export function stem(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number) {
  return {
    d: `M${r(x0)} ${r(y0)}Q${r(cx)} ${r(cy)} ${r(x1)} ${r(y1)}`,
    at: (t: number, turn = 0): At => {
      const k = 1 - t
      const dx = 2 * k * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * k * (cy - y0) + 2 * t * (y1 - cy)
      return { x: r(k * k * x0 + 2 * k * t * cx + t * t * x1), y: r(k * k * y0 + 2 * k * t * cy + t * t * y1), a: r((Math.atan2(dy, dx) * 180) / Math.PI + turn) }
    },
  }
}

/** Wicker: rows of small bumps, each row half a bump along. */
export function weave(left: (y: number) => number, right: (y: number) => number, top: number, foot: number, row = 9, bump = 13) {
  let d = ''
  for (let y = top, i = 0; y <= foot; y += row, i++) {
    const a = left(y), n = Math.max(2, Math.round((right(y) - a) / bump)), w = (right(y) - a) / n
    d += `M${r(a)} ${r(y)}` + Array.from({ length: n }, (_, k) => `q${r(w / 2)} ${(k + i) % 2 ? 4 : -4} ${r(w)} 0`).join('')
  }
  return d
}

/** The same numbers every time, so a drawing never changes between visits. */
export function dice(seed: number) {
  let n = seed
  return () => {
    n = (n * 16807) % 2147483647
    return n / 2147483647
  }
}
