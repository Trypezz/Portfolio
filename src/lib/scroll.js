import Lenis from 'lenis'

let lenis = null
let lockCount = 0

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScroll() {
  if (lenis || typeof window === 'undefined') return lenis
  if (reduced()) return null

  lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  })

  const raf = (time) => {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  if (lockCount > 0) lenis.stop()
  return lenis
}

export function destroyScroll() {
  lenis?.destroy()
  lenis = null
}

export function scrollToId(id, options = {}) {
  const selector = id.startsWith('#') ? id : `#${id}`
  const el = document.querySelector(selector)
  if (!el) return

  if (lenis) {
    lenis.scrollTo(el, { offset: -84, duration: 1.25, ...options })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top, behavior: reduced() ? 'auto' : 'smooth' })
  }
}

export function scrollToTop(options = {}) {
  if (lenis) lenis.scrollTo(0, { duration: 1.2, ...options })
  else window.scrollTo({ top: 0, behavior: reduced() || options.immediate ? 'auto' : 'smooth' })
}

export function lockScroll() {
  lockCount += 1
  if (lockCount === 1) {
    lenis?.stop()
    document.documentElement.classList.add('is-locked')
  }
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    lenis?.start()
    document.documentElement.classList.remove('is-locked')
  }
}
