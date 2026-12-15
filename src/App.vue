<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import BackgroundFX from './components/BackgroundFX.vue'
import BootScreen from './components/BootScreen.vue'
import Flashbang from './components/Flashbang.vue'
import StatusBar from './components/StatusBar.vue'
import CommandPalette from './components/CommandPalette.vue'
import HeroSection from './components/HeroSection.vue'
import TechTicker from './components/TechTicker.vue'
import AboutSection from './components/AboutSection.vue'
import WorkSection from './components/WorkSection.vue'
import TerminalSection from './components/TerminalSection.vue'
import StackSection from './components/StackSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import ProjectModal from './components/ProjectModal.vue'
import { profile, projects, sections } from './data/content'
import { initScroll, scrollToId, scrollToTop } from './lib/scroll'
import { initStars } from './lib/stars'
import { useTheme } from './lib/theme'
import { copyText } from './lib/clipboard'
import { useScrollSpy } from './composables/useScrollSpy'

const { active } = useScrollSpy(sections.map((section) => section.id))
const { theme, toggleTheme } = useTheme()

const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const params = new URLSearchParams(window.location.search)

let bootedBefore = false
try {
  bootedBefore = sessionStorage.getItem('trypezz:booted') === '1'
} catch {
  bootedBefore = false
}

const skipBoot = params.has('skipboot') || reducedMotion || bootedBefore

const showBoot = ref(!skipBoot)
const heroReady = ref(false)
const paletteOpen = ref(false)
const selectedId = ref(null)
const toast = ref('')
let toastTimer = null
let readyTimer = null
const pendingTimers = new Set()

const selectedProject = computed(
  () => projects.find((project) => project.id === selectedId.value) || null,
)

function schedule(fn, delay = 90) {
  const id = window.setTimeout(() => {
    pendingTimers.delete(id)
    fn()
  }, delay)
  pendingTimers.add(id)
  return id
}

function showToast(message) {
  toast.value = message
  if (toastTimer) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.value = ''
  }, 2400)
}

function afterPalette(fn) {
  if (!paletteOpen.value) {
    fn()
    return
  }
  paletteOpen.value = false
  schedule(fn, 110)
}

function openPalette() {
  if (showBoot.value) return
  if (selectedId.value) selectedId.value = null
  paletteOpen.value = true
}

function navigate(id) {
  afterPalette(() => {
    if (id === 'home') scrollToTop()
    else scrollToId(id)
  })
}

function selectProject(id) {
  selectedId.value = id
}

function openProject(id) {
  afterPalette(() => selectProject(id))
}

function closeProject() {
  selectedId.value = null
}

function onBootDone() {
  showBoot.value = false
  try {
    sessionStorage.setItem('trypezz:booted', '1')
  } catch {
    // private mode, no problem
  }
  if (readyTimer) window.clearTimeout(readyTimer)
  readyTimer = window.setTimeout(() => {
    heroReady.value = true
  }, 120)
}

function replayBoot() {
  afterPalette(() => {
    scrollToTop({ immediate: true })
    heroReady.value = false
    showBoot.value = true
  })
}

function runTheme() {
  afterPalette(() => {
    toggleTheme({
      clientX: window.innerWidth - 54,
      clientY: 54,
    })
  })
}

async function copyDiscord() {
  const ok = await copyText(profile.discord)
  if (paletteOpen.value) paletteOpen.value = false
  showToast(ok ? 'Discord link copied' : 'Copy failed, open the link instead')
}

async function copyPage() {
  const ok = await copyText(window.location.href)
  if (paletteOpen.value) paletteOpen.value = false
  showToast(ok ? 'Page link copied' : 'Copy failed, use the address bar')
}

const paletteActions = computed(() => [
  {
    id: 'nav-home',
    group: 'Navigate',
    label: 'Home',
    hint: 'top of page',
    icon: 'arch',
    keywords: 'start hero top',
    run: () => navigate('home'),
  },
  {
    id: 'nav-about',
    group: 'Navigate',
    label: 'About',
    hint: 'whoami',
    icon: 'user',
    keywords: 'profile manifesto principles',
    run: () => navigate('about'),
  },
  {
    id: 'nav-work',
    group: 'Navigate',
    label: 'Work',
    hint: 'selected projects',
    icon: 'folder',
    keywords: 'projects github repositories portfolio',
    run: () => navigate('work'),
  },
  {
    id: 'nav-terminal',
    group: 'Navigate',
    label: 'Terminal',
    hint: 'the fake shell',
    icon: 'terminal',
    keywords: 'playground commands shell',
    run: () => navigate('terminal'),
  },
  {
    id: 'nav-stack',
    group: 'Navigate',
    label: 'Stack',
    hint: 'day job / night shift',
    icon: 'layers',
    keywords: 'tools java spring kubernetes vue c cpp ghidra',
    run: () => navigate('stack'),
  },
  {
    id: 'nav-contact',
    group: 'Navigate',
    label: 'Contact',
    hint: 'say hello',
    icon: 'mail',
    keywords: 'discord github email message hello',
    run: () => navigate('contact'),
  },
  ...projects.map((project) => ({
    id: `project-${project.id}`,
    group: 'Projects',
    label: project.title,
    hint: project.categoryLabel,
    icon: 'folder',
    keywords: `${project.repoName} ${project.language} ${project.stack.join(' ')} ${project.short}`,
    run: () => openProject(project.id),
  })),
  {
    id: 'link-github',
    group: 'Links',
    label: 'GitHub profile',
    hint: '@Trypezz',
    icon: 'github',
    keywords: 'code repos repositories source',
    run: () => {
      if (paletteOpen.value) paletteOpen.value = false
      window.open(profile.github, '_blank', 'noopener,noreferrer')
    },
  },
  {
    id: 'link-discord',
    group: 'Links',
    label: 'Discord profile',
    hint: 'Trypezz',
    icon: 'discord',
    keywords: 'chat message contact dm',
    run: () => {
      if (paletteOpen.value) paletteOpen.value = false
      window.open(profile.discord, '_blank', 'noopener,noreferrer')
    },
  },
  {
    id: 'action-theme',
    group: 'Actions',
    label: theme.value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
    hint: 'appearance',
    icon: theme.value === 'dark' ? 'sun' : 'moon',
    keywords: 'dark light nord toggle colors',
    run: runTheme,
  },
  {
    id: 'action-copy-discord',
    group: 'Actions',
    label: 'Copy Discord link',
    hint: 'to clipboard',
    icon: 'copy',
    keywords: 'clipboard share contact',
    run: copyDiscord,
  },
  {
    id: 'action-copy-page',
    group: 'Actions',
    label: 'Copy page link',
    hint: 'share this site',
    icon: 'copy',
    keywords: 'clipboard share url',
    run: copyPage,
  },
  {
    id: 'action-replay-boot',
    group: 'Actions',
    label: 'Replay boot intro',
    hint: 'again, with feeling',
    icon: 'power',
    keywords: 'restart intro animation loading',
    run: replayBoot,
  },
])

function onGlobalKey(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (paletteOpen.value) paletteOpen.value = false
    else openPalette()
  }
}

onMounted(() => {
  initScroll()
  initStars()
  window.addEventListener('keydown', onGlobalKey)

  if (!showBoot.value) {
    nextTick(() => {
      requestAnimationFrame(() => {
        heroReady.value = true
      })
    })
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKey)
  if (toastTimer) window.clearTimeout(toastTimer)
  if (readyTimer) window.clearTimeout(readyTimer)
  for (const timer of pendingTimers) window.clearTimeout(timer)
  pendingTimers.clear()
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>

  <BackgroundFX />
  <StatusBar :active="active" @open-palette="openPalette" />

  <Transition name="boot-fade">
    <BootScreen v-if="showBoot" @done="onBootDone" />
  </Transition>

  <main id="main" tabindex="-1">
    <HeroSection :ready="heroReady" />
    <TechTicker />
    <AboutSection />
    <WorkSection @open="openProject" />
    <TerminalSection />
    <StackSection />
    <ContactSection />
  </main>

  <AppFooter @open-palette="openPalette" />

  <CommandPalette v-if="paletteOpen" :actions="paletteActions" @close="paletteOpen = false" />
  <Flashbang />

  <ProjectModal
    v-if="selectedProject"
    :project="selectedProject"
    @close="closeProject"
    @open="openProject"
  />

  <Transition name="toast">
    <div v-if="toast" class="toast" role="status">
      <span class="toast-dot"></span>
      {{ toast }}
    </div>
  </Transition>
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
  outline: none;
}

.boot-fade-leave-active {
  transition:
    opacity 0.55s ease,
    transform 0.7s var(--ease-out);
}

.boot-fade-leave-to {
  opacity: 0;
  transform: scale(1.015);
}

.toast {
  position: fixed;
  z-index: 180;
  left: 50%;
  bottom: 24px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: color-mix(in srgb, var(--bg-2) 92%, transparent);
  box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(16px);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.05em;
  color: var(--ink-dim);
  transform: translateX(-50%);
  white-space: nowrap;
}

.toast-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-3);
  box-shadow: 0 0 7px color-mix(in srgb, var(--accent-3) 70%, transparent);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.35s var(--ease-out);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
