const reduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null

function getObserver() {
  if (reduced || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null
  }
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
  }
  return observer
}

export default {
  mounted(el, binding) {
    const io = getObserver()
    if (!io) return

    el.classList.add('reveal')
    const options = binding.value || {}
    if (options.delay) {
      el.style.setProperty('--reveal-delay', `${options.delay}ms`)
    }
    io.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
