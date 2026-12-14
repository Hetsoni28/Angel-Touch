/**
 * Scroll reveals without an animation library.
 * ─────────────────────────────────────────────────────────────────────────────
 * Everything is visible in the HTML. Only what is still below the screen when the
 * page wakes up is hidden, and it comes in when it is scrolled to. So the first
 * screen never waits for JavaScript. The movement itself is CSS: [data-reveal] in
 * globals.css.
 */
let watcher: IntersectionObserver | undefined

const watch = (entries: IntersectionObserverEntry[]) => {
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    const el = target as HTMLElement
    if (!isIntersecting && !el.dataset.reveal && boundingClientRect.top >= window.innerHeight) {
      el.dataset.reveal = 'wait'
    } else if (isIntersecting || el.dataset.reveal !== 'wait') {
      if (el.dataset.reveal) el.dataset.reveal = 'in'
      watcher?.unobserve(el)
    }
  }
}

/** Use as a ref: `<div ref={revealRef}>`. */
export function revealRef(el: HTMLElement | null) {
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  watcher ??= new IntersectionObserver(watch, { rootMargin: '0px 0px -10% 0px' })
  watcher.observe(el)
  return () => watcher?.unobserve(el)
}
