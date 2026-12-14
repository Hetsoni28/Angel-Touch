/**
 * The Angel Touch butterfly on the sign-in pages.
 *
 * It rests on the lotus. When someone clicks into a box it flies over and lands on the
 * edge of it. On a hidden password it folds its wings; when the password is shown, it
 * opens them again. The flight is worked out
 * every frame (steering, not a fixed path), so it never takes the same route twice.
 * Decoration only: it can't be clicked and screen readers don't see it.
 */
export type Butterfly = {
  /** Fly to this element, or back to the flower when null. */
  perch: (el: Element | null) => void
  /** Jump up in surprise, then land again. */
  startle: () => void
  stop: () => void
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

export function createButterfly(root: HTMLElement, el: HTMLElement): Butterfly {
  const wings = [...el.querySelectorAll<SVGGElement>('[data-wing]')]
  const pos = { x: 0, y: 0 }
  const vel = { x: 0, y: 0 }
  let target: Element | null = null
  let landed = false
  let placed = false
  let phase = 0
  let tilt = 0
  let spread = 1
  let drift = Math.random() * 10
  let last = 0
  let frame = 0

  /** Where its feet go, measured inside the page so scrolling doesn't matter. */
  const goal = () => {
    const perch = target?.isConnected ? target : root.querySelector('[data-perch="flower"]')
    if (!perch) return null
    const box = perch.getBoundingClientRect()
    const page = root.getBoundingClientRect()
    const onField = perch === target
    return {
      x: (onField ? box.right - 30 : box.left + box.width / 2) - page.left,
      y: box.top - page.top - (onField ? 9 : 6),
    }
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016)
    last = now
    const to = goal()
    if (!to) return
    if (!placed) {
      // First sight: it comes in from above, on the side of the flower
      placed = true
      pos.x = to.x - 220
      pos.y = -60
    }

    const dx = to.x - pos.x
    const dy = to.y - pos.y
    const far = Math.hypot(dx, dy)

    if (landed && far > 5) landed = false
    if (landed) {
      pos.x = to.x
      pos.y = to.y
      vel.x = vel.y = 0
      phase += dt
      const shy = target?.querySelector('input')?.type === 'password'
      // Breathing: wings open slowly, with a rest between
      const open = shy ? 0.14 : 0.62 + 0.38 * Math.sin(phase * 1.7) ** 3
      spread += (open - spread) * Math.min(1, dt * 7)
      tilt += ((shy ? 6 : 16) - tilt) * Math.min(1, dt * 6)
    } else {
      drift += dt
      const near = clamp(far / 170, 0, 1)
      const speed = 90 + 470 * near
      // Head for the perch, wandering to the side while there is still room
      const side = Math.sin(drift * 3.1) * 0.75 * near
      const ux = dx / (far || 1)
      const uy = dy / (far || 1)
      vel.x += ((ux - uy * side) * speed - vel.x) * Math.min(1, dt * 5.5)
      vel.y += ((uy + ux * side - 0.28 * near) * speed - vel.y) * Math.min(1, dt * 5.5)
      phase += dt * (17 + 9 * near)
      pos.x += vel.x * dt
      // Each beat lifts it a little
      pos.y += vel.y * dt + Math.cos(phase) * 95 * near * dt
      spread = 0.2 + 0.8 * Math.abs(Math.cos(phase / 2))
      tilt += (clamp(vel.x / 11, -38, 38) - tilt) * Math.min(1, dt * 6)
      if (far < 4) {
        landed = true
        phase = 0
      }
    }

    el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`
    el.style.opacity = '1'
    const s = spread.toFixed(3)
    wings[0]?.setAttribute('transform', `scale(${s} 1)`)
    wings[1]?.setAttribute('transform', `scale(-${s} 1)`)
  }
  frame = requestAnimationFrame(tick)

  return {
    perch: (next) => {
      target = next
    },
    startle: () => {
      landed = false
      pos.y -= 8
      vel.y = -420
      vel.x = -160
    },
    stop: () => cancelAnimationFrame(frame),
  }
}
