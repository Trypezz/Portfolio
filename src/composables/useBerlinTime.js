import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useBerlinTime() {
  const time = ref('--:--')
  const date = ref('')
  let timer = null

  const update = () => {
    const now = new Date()
    time.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
    date.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
    }).format(now)
  }

  update()

  onMounted(() => {
    timer = window.setInterval(update, 15_000)
  })
  onBeforeUnmount(() => {
    if (timer) window.clearInterval(timer)
  })

  return { time, date }
}
