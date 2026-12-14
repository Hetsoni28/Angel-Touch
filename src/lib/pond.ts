/*
 * The water in the customer's phone menu (DashboardBottomBar).
 *
 * The surface is a row of points that pull on their neighbours, so a push at one place
 * travels outwards, meets the ends and dies away. The leaf is a spring on top: it
 * pushes the water as it moves, and rides whatever comes back. Nothing is keyframed.
 *
 * It only runs while something is moving. Positions across are 0-100 (per cent of the
 * bar); heights are pixels, up is positive.
 */

const POINTS = 61
const GAP = 100 / (POINTS - 1)
const STEP = 1 / 120

/** Where the still surface sits inside the SVG, and how tall that SVG is. */
export const SURFACE_Y = 16
export const SURFACE_H = 28

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/** The calm surface: never quite flat, and pressed down a little under the leaf. */
function calm(x: number, leaf: number) {
  const s = (x - leaf) / 7.5
  return 0.9 * Math.sin(x * 0.17 + 0.8) + 0.5 * Math.sin(x * 0.39) - 2.4 * Math.exp(-s * s) + 1.1 * Math.exp(-((Math.abs(s) - 1.7) ** 2) * 3)
}

/** One smooth line through the points. `depth` moves it down, `calmness` flattens it. */
function line(heights: ArrayLike<number>, leaf: number, depth = 0, calmness = 1) {
  const y = (i: number) => SURFACE_Y + depth - (heights[i] + calm(i * GAP, leaf)) * calmness
  let d = `M0 ${y(0).toFixed(2)}`
  for (let i = 1; i < POINTS - 1; i++) d += `Q${(i * GAP).toFixed(2)} ${y(i).toFixed(2)} ${((i + 0.5) * GAP).toFixed(2)} ${((y(i) + y(i + 1)) / 2).toFixed(2)}`
  return `${d}L100 ${y(POINTS - 1).toFixed(2)}`
}

export function pondPaths(leaf: number, heights: ArrayLike<number> = new Float32Array(POINTS)) {
  const edge = line(heights, leaf)
  return { edge, water: `${edge}V${SURFACE_H}H0Z`, under: line(heights, leaf, 7, 0.55) }
}

/** How far a tab is lifted by the leaf: 1 right on it, 0 once the leaf has gone by. */
export function liftAt(tab: number, leaf: number) {
  const t = clamp(1 - Math.abs(tab - leaf) / 13, 0, 1)
  return t * t * (3 - 2 * t)
}

/** The leaf turns a little as it drifts, so it comes to rest differently on every tab. */
export const leafTurn = (leaf: number) => (leaf - 50) * 0.16

export interface PondParts {
  root: HTMLElement
  edge: SVGPathElement
  water: SVGPathElement
  under: SVGPathElement
  leaf: HTMLElement
  tabs: HTMLElement[]
}

export function createPond(parts: PondParts, start: number) {
  const height = new Float32Array(POINTS)
  const speed = new Float32Array(POINTS)
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let x = start
  let v = 0
  let target = start
  let frame = 0
  let last = 0
  let left = 0

  const at = (u: number) => {
    const i = clamp(u / GAP, 0, POINTS - 1.001)
    const k = Math.floor(i)
    return height[k] + (height[k + 1] - height[k]) * (i - k)
  }

  function draw() {
    const p = pondPaths(x, height)
    parts.edge.setAttribute('d', p.edge)
    parts.water.setAttribute('d', p.water)
    parts.under.setAttribute('d', p.under)

    const ride = (at(x - 4) + at(x) + at(x + 4)) / 3
    const tilt = clamp((at(x - 5) - at(x + 5)) * 1.6 + v * 0.035, -16, 16)
    parts.leaf.style.setProperty('--x', (x / 100).toFixed(4))
    parts.leaf.style.setProperty('--ride', ride.toFixed(2))
    parts.leaf.style.setProperty('--turn', (leafTurn(x) + tilt).toFixed(2))
    parts.tabs.forEach((tab, i) => {
      const c = ((i + 0.5) / parts.tabs.length) * 100
      const lift = liftAt(c, x)
      tab.style.setProperty('--lift', lift.toFixed(3))
      tab.style.setProperty('--ride', (at(c) * (0.4 + 0.6 * lift)).toFixed(2))
      tab.style.setProperty('--tilt', (tilt * 0.7 * lift).toFixed(2))
    })
  }

  function step() {
    v += (150 * (target - x) - 19 * v) * STEP
    x += v * STEP
    // the leaf shoves water up in front of it and leaves a hollow behind
    const push = clamp(v, -230, 230) * 19 * STEP
    for (let i = 0; i < POINTS; i++) {
      const s = (i * GAP - x) / 6
      if (s > -3 && s < 3) speed[i] += push * s * Math.exp(-s * s)
    }
    for (let i = 0; i < POINTS; i++) {
      const a = height[i === 0 ? 1 : i - 1]
      const b = height[i === POINTS - 1 ? POINTS - 2 : i + 1]
      speed[i] += (a + b - 2 * height[i]) * 5200 * STEP - height[i] * 26 * STEP
    }
    const fade = Math.exp(-3.4 * STEP)
    for (let i = 0; i < POINTS; i++) {
      speed[i] *= fade
      height[i] = clamp(height[i] + speed[i] * STEP, -9, 11)
    }
  }

  function settled() {
    if (Math.abs(target - x) > 0.05 || Math.abs(v) > 0.5) return false
    for (let i = 0; i < POINTS; i++) if (Math.abs(height[i]) > 0.06 || Math.abs(speed[i]) > 1.2) return false
    return true
  }

  function rest() {
    cancelAnimationFrame(frame)
    frame = 0
    x = target
    v = 0
    height.fill(0)
    speed.fill(0)
    draw()
  }

  function tick(now: number) {
    left += Math.min((now - last) / 1000, 0.05)
    last = now
    for (; left >= STEP; left -= STEP) step()
    if (settled()) return rest()
    draw()
    frame = requestAnimationFrame(tick)
  }

  function wake() {
    if (frame) return
    // Hidden (tablet and up) or motion turned off: just be where we should be
    if (still.matches || parts.root.clientWidth === 0) return rest()
    last = performance.now()
    left = 0
    frame = requestAnimationFrame(tick)
  }

  return {
    /** Send the leaf to a place on the water. */
    go(to: number) {
      if (to === target) return
      target = to
      wake()
    },
    /** A fingertip on the water. */
    touch(u: number) {
      if (still.matches) return
      for (let i = 0; i < POINTS; i++) {
        const s = (i * GAP - u) / 3.2
        speed[i] -= 320 * Math.exp(-s * s)
      }
      wake()
    },
    stop() {
      cancelAnimationFrame(frame)
      frame = 0
    },
  }
}
