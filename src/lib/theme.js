import { nextTick, ref } from 'vue'

const STORAGE_KEY = 'trypezz:theme'
const theme = ref('dark')
export const flashbang = ref(0)

let flashTimer = null
let flashPoint = null

function paint(next) {
  theme.value = next
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // storage can be blocked, theme still applies for this session
  }
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', next === 'dark' ? '#171b22' : '#ECEFF4')
}

export function initTheme() {
  let stored = null
  try {
    stored = localStorage.getItem(STORAGE_KEY)
  } catch {
    stored = null
  }
  const initial = stored === 'light' || stored === 'dark' ? stored : 'dark'
  paint(initial)
}

export function useTheme() {
  return { theme, toggleTheme, flashbang, cancelFlashbang }
}

export function cancelFlashbang() {
  if (flashTimer) window.clearInterval(flashTimer)
  flashTimer = null
  flashPoint = null
  flashbang.value = 0
}

function armFlashbang(event) {
  flashPoint = {
    clientX: event?.clientX ?? window.innerWidth - 48,
    clientY: event?.clientY ?? 48,
  }
  flashbang.value = 5
  flashTimer = window.setInterval(() => {
    if (flashbang.value <= 1) {
      const point = flashPoint
      if (flashTimer) window.clearInterval(flashTimer)
      flashTimer = null
      flashPoint = null
      flashbang.value = 0
      nextTick(() => commitTheme('light', point))
      return
    }
    flashbang.value -= 1
  }, 1000)
}

export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  if (next === 'dark') {
    cancelFlashbang()
    commitTheme('dark', event)
    return
  }
  if (flashbang.value > 0) return
  armFlashbang(event)
}

function commitTheme(next, event) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!document.startViewTransition || reduced) {
    paint(next)
    return
  }

  const x = event?.clientX ?? window.innerWidth - 48
  const y = event?.clientY ?? 48
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  const transition = document.startViewTransition(() => paint(next))

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(.65, 0, .35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      )
    })
    .catch(() => { })
}
