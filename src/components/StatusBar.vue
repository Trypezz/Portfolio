<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { sections, profile } from '../data/content'
import { scrollToId, scrollToTop, lockScroll, unlockScroll } from '../lib/scroll'
import { useTheme } from '../lib/theme'
import { useBerlinTime } from '../composables/useBerlinTime'
import AppIcon from './AppIcon.vue'

defineProps({
  active: { type: String, default: '' },
})

const emit = defineEmits(['open-palette'])

const { theme, toggleTheme } = useTheme()
const { time, date } = useBerlinTime()

const menuOpen = ref(false)
const scrolled = ref(false)
const progress = ref(0)
let ticking = false

const isMac = computed(() =>
  /Mac|iPhone|iPad/.test(navigator.userAgent),
)
const shortcut = computed(() => (isMac.value ? '⌘ K' : 'Ctrl K'))
const themeLabel = computed(() =>
  theme.value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
)

function updateScroll() {
  ticking = false
  scrolled.value = window.scrollY > 14
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

function onScroll() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(updateScroll)
}

function go(id) {
  menuOpen.value = false
  nextTick(() => scrollToId(id))
}

function goTop() {
  menuOpen.value = false
  nextTick(scrollToTop)
}

function openPalette() {
  menuOpen.value = false
  emit('open-palette')
}

function onKey(event) {
  if (event.key === 'Escape' && menuOpen.value) menuOpen.value = false
}

watch(menuOpen, (open) => {
  if (open) lockScroll()
  else unlockScroll()
})

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKey)
  if (menuOpen.value) unlockScroll()
})
</script>

<template>
  <header class="statusbar" :class="{ 'is-scrolled': scrolled, 'menu-open': menuOpen }">
    <div class="container bar-inner">
      <a class="brand" href="#home" aria-label="Trypezz, back to top" @click.prevent="goTop">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 256 256">
            <path fill="url(#bar-grad)" d="M127.976 0c-11.397 27.936-18.27 46.21-30.959 73.315c7.78 8.245 17.329 17.846 32.837 28.69c-16.673-6.859-28.045-13.746-36.544-20.892C77.07 114.992 51.63 163.25 0 256c40.579-23.422 72.035-37.863 101.35-43.373a74.3 74.3 0 0 1-1.926-17.378l.049-1.3c.644-25.992 14.168-45.98 30.188-44.624c16.02 1.357 28.473 23.542 27.83 49.535c-.122 4.89-.674 9.596-1.638 13.96C184.851 218.49 215.97 232.894 256 256c-7.893-14.529-14.938-27.626-21.666-40.1c-10.598-8.212-21.652-18.9-44.2-30.47c15.498 4.025 26.595 8.67 35.244 13.863C156.973 71.958 151.434 55.038 127.976 0" />
            <defs>
              <linearGradient id="bar-grad" x1="0" y1="1" x2="1" y2="0">
                <stop stop-color="#88c0d0" />
                <stop offset="1" stop-color="#b48ead" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <span class="brand-name">trypezz</span>
        <span class="brand-at">@arch</span>
      </a>

      <nav class="desktop-nav" aria-label="Main navigation">
        <button
          v-for="section in sections"
          :key="section.id"
          type="button"
          class="nav-link"
          :class="{ active: active === section.id }"
          :aria-current="active === section.id ? 'true' : undefined"
          @click="go(section.id)"
        >
          <span class="nav-index">{{ section.index }}</span>
          <span>{{ section.label }}</span>
        </button>
      </nav>

      <div class="bar-actions">
        <div class="clock" :title="`${date}, ${time} in Germany`">
          <span class="clock-dot"></span>
          <span>{{ time }}</span>
          <span class="clock-zone">Berlin</span>
        </div>

        <button type="button" class="cmd-trigger" aria-label="Open command menu" @click="openPalette">
          <AppIcon name="search" :size="14" />
          <span class="cmd-label">Jump to</span>
          <kbd>{{ shortcut }}</kbd>
        </button>

        <button type="button" class="icon-btn theme-btn" :aria-label="themeLabel" @click="toggleTheme">
          <span class="theme-glyph" :class="{ light: theme === 'light' }">
            <AppIcon name="moon" :size="17" class="glyph moon" />
            <AppIcon name="sun" :size="17" class="glyph sun" />
          </span>
        </button>

        <button
          type="button"
          class="icon-btn menu-btn"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="19" />
        </button>
      </div>
    </div>
    <div class="scroll-progress" aria-hidden="true">
      <i :style="{ transform: `scaleX(${progress})` }"></i>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" data-lenis-prevent>
        <div class="menu-fx" aria-hidden="true"></div>
        <div class="menu-inner">
          <div class="menu-eyebrow">
            <span class="dot"></span>
            workspace 2 / navigation
          </div>

          <nav class="menu-nav" aria-label="Mobile navigation">
            <button
              v-for="(section, index) in sections"
              :key="section.id"
              type="button"
              class="menu-link"
              :class="{ active: active === section.id }"
              :style="{ '--i': index }"
              @click="go(section.id)"
            >
              <span class="menu-num">{{ section.index }}</span>
              <span class="menu-label">{{ section.label }}</span>
              <AppIcon name="arrow" :size="22" class="menu-arrow" />
            </button>
          </nav>

          <div class="menu-footer">
            <div class="menu-meta">
              <span class="menu-clock">{{ time }} <span class="muted">Berlin</span></span>
              <span class="muted">{{ date }}</span>
            </div>

            <div class="menu-actions">
              <a :href="profile.github" target="_blank" rel="noopener" class="menu-social">
                <AppIcon name="github" :size="17" />
                GitHub
              </a>
              <a :href="profile.discord" target="_blank" rel="noopener" class="menu-social">
                <AppIcon name="discord" :size="17" />
                Discord
              </a>
              <button type="button" class="menu-social" @click="openPalette">
                <AppIcon name="command" :size="16" />
                Command menu
              </button>
            </div>

            <p class="menu-note">
              <span class="status-dot"></span>
              I use Arch btw.
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.statusbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 120;
  border-bottom: 1px solid transparent;
  background: transparent;
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease;
}

.statusbar.is-scrolled {
  border-bottom-color: var(--line);
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(22px) saturate(150%);
}

.bar-inner {
  display: flex;
  align-items: center;
  gap: 22px;
  height: var(--header-h);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: color-mix(in srgb, var(--surface) 50%, transparent);
  transition:
    border-color 0.25s ease,
    transform 0.35s var(--ease-out);
}

.brand:hover .brand-mark {
  border-color: var(--accent);
  transform: rotate(-4deg) scale(1.04);
}

.brand-mark svg {
  width: 18px;
  height: 18px;
}

.brand-name {
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.brand-at {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--muted);
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-inline: auto;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  font-size: 12.5px;
  color: var(--muted);
  transition:
    color 0.25s ease,
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.nav-link:hover {
  color: var(--ink);
}

.nav-link.active {
  color: var(--ink);
  border-color: var(--line);
  background: color-mix(in srgb, var(--surface) 48%, transparent);
}

.nav-index {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
  transition: color 0.25s ease;
}

.nav-link.active .nav-index {
  color: var(--accent-text);
}

.nav-link.active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -19px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent);
  transform: translateX(-50%);
  box-shadow: 0 0 8px var(--accent);
}

.bar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.clock {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-right: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-dim);
}

.clock-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent-3);
  box-shadow: 0 0 6px color-mix(in srgb, var(--accent-3) 70%, transparent);
}

.clock-zone {
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--faint);
}

.cmd-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 8px 0 10px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: color-mix(in srgb, var(--surface) 32%, transparent);
  font-size: 11.5px;
  color: var(--muted);
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background-color 0.25s ease;
}

.cmd-trigger:hover {
  color: var(--ink);
  border-color: var(--line-strong);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.cmd-label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.03em;
}

.cmd-trigger kbd {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 5px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: color-mix(in srgb, var(--bg) 55%, transparent);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
}

.theme-glyph {
  position: relative;
  display: block;
  width: 17px;
  height: 17px;
}

.glyph {
  position: absolute;
  inset: 0;
  transition:
    transform 0.5s var(--ease-out),
    opacity 0.35s ease;
}

.glyph.sun {
  opacity: 0;
  transform: rotate(-70deg) scale(0.5);
}

.theme-glyph.light .moon {
  opacity: 0;
  transform: rotate(70deg) scale(0.5);
}

.theme-glyph.light .sun {
  opacity: 1;
  transform: rotate(0) scale(1);
}

.menu-btn {
  display: none;
}

.scroll-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1.5px;
  overflow: hidden;
  pointer-events: none;
}

.scroll-progress i {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  transform-origin: left;
  transition: transform 0.08s linear;
}

/* mobile menu */

.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 110;
  overflow-y: auto;
  background:
    radial-gradient(ellipse 110% 65% at 88% -8%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 62%),
    var(--bg);
}

.menu-fx {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--dot) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse 80% 60% at 70% 20%, #000, transparent 75%);
  opacity: 0.5;
  pointer-events: none;
}

.menu-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding: calc(var(--header-h) + 34px) clamp(22px, 6vw, 48px) 32px;
}

.menu-eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  animation: menu-in 0.5s var(--ease-out) both;
}

.menu-eyebrow .dot {
  width: 5px;
  height: 5px;
}

.menu-nav {
  display: flex;
  flex-direction: column;
  margin: auto 0;
  padding: 34px 0;
}

.menu-link {
  display: flex;
  align-items: baseline;
  gap: 18px;
  width: 100%;
  padding: 11px 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  text-align: left;
  color: var(--ink);
  animation: menu-link-in 0.62s var(--ease-out) both;
  animation-delay: calc(0.06s + var(--i) * 0.045s);
}

.menu-num {
  width: 24px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--faint);
}

.menu-label {
  font-size: clamp(2.6rem, 10vw, 4.2rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
  transition: color 0.25s ease;
}

.menu-link.active .menu-label,
.menu-link:hover .menu-label {
  color: var(--accent-text);
}

.menu-arrow {
  margin-left: auto;
  color: var(--faint);
  transform: translate(0, 0);
  transition:
    transform 0.3s var(--ease-out),
    color 0.3s ease;
}

.menu-link:hover .menu-arrow {
  color: var(--accent);
  transform: translate(4px, -4px);
}

.menu-footer {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
  animation: menu-in 0.6s var(--ease-out) 0.28s both;
}

.menu-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-dim);
}

.menu-clock {
  letter-spacing: 0.03em;
}

.menu-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.menu-social {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 13px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: transparent;
  font-size: 11.5px;
  color: var(--ink-dim);
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.menu-social:hover {
  color: var(--ink);
  border-color: var(--line-strong);
  background: color-mix(in srgb, var(--surface) 50%, transparent);
}

.menu-note {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  color: var(--faint);
}

@keyframes menu-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes menu-link-in {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.32s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

@media (max-width: 1080px) {
  .desktop-nav {
    display: none;
  }

  .bar-inner {
    justify-content: space-between;
  }

  .menu-btn {
    display: grid;
  }

  .brand {
    margin-right: auto;
  }
}

@media (max-width: 900px) {
  .clock {
    display: none;
  }
}

@media (max-width: 640px) {
  .cmd-trigger {
    width: 38px;
    height: 38px;
    justify-content: center;
    padding: 0;
    border-radius: 11px;
  }

  .cmd-label,
  .cmd-trigger kbd {
    display: none;
  }

  .brand-at {
    display: none;
  }

  .bar-inner {
    gap: 10px;
  }
}
</style>
