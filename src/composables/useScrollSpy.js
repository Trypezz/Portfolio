import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useScrollSpy(ids) {
  const active = ref('')
  let ticking = false

  const update = () => {
    ticking = false
    const line = window.scrollY + window.innerHeight * 0.34
    let current = ''

    for (const id of ids) {
      const el = document.getElementById(id)
      if (!el) continue
      const top = el.getBoundingClientRect().top + window.scrollY
      if (top <= line) current = id
    }

    active.value = current
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return { active }
}
