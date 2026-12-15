import { computed, reactive } from 'vue'
import { projects } from '../data/content'

const stars = reactive(Object.fromEntries(projects.map((p) => [p.id, p.stars])))
const totalStars = computed(() => Object.values(stars).reduce((sum, n) => sum + n, 0))

let started = false

export function initStars() {
  if (started || typeof window === 'undefined') return
  started = true

  try {
    const cached = JSON.parse(sessionStorage.getItem('trypezz:stars') || 'null')
    if (cached && typeof cached === 'object') {
      Object.assign(stars, cached)
      return
    }
  } catch {
    // no cache, no problem
  }

  if (!navigator.onLine) return

  fetch('https://api.github.com/users/Trypezz/repos?per_page=100', {
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error('rate limited'))))
    .then((repos) => {
      if (!Array.isArray(repos)) return
      const next = {}
      for (const repo of repos) {
        const project = projects.find((p) => p.repoName === repo.name)
        if (project) next[project.id] = repo.stargazers_count
      }
      Object.assign(stars, next)
      sessionStorage.setItem('trypezz:stars', JSON.stringify(next))
    })
    .catch(() => {})
}

export { stars, totalStars }
