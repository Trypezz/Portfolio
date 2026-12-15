<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { useBerlinTime } from '../composables/useBerlinTime'

const emit = defineEmits(['done'])
const { time } = useBerlinTime()

const bootLines = [
  { tag: '[  OK  ]', text: 'Mounted /home/trypezz' },
  { tag: '[  OK  ]', text: 'Started theme.service' },
  { tag: '[  OK  ]', text: 'Loaded arch-btw.service' },
  { tag: '[  OK  ]', text: 'Started overthinking.service' },
  { tag: '[  OK  ]', text: 'Reached target portfolio.target' },
]

const visible = ref(0)
const progress = ref(0)
const ready = ref(false) // true, sobald der Ladebalken bei 100% ist

let raf = null
let lineTimer = null
let finishTimer = null
let leaveTimer = null
let start = 0
let finished = false

const DURATION = 2500

function cleanup() {
  if (raf) cancelAnimationFrame(raf)
  if (lineTimer) clearInterval(lineTimer)
  if (finishTimer) clearTimeout(finishTimer)
  if (leaveTimer) clearTimeout(leaveTimer)
  raf = null
  lineTimer = null
  finishTimer = null
  leaveTimer = null
}

function finish() {
  if (finished) return
  finished = true
  cleanup()
  window.removeEventListener('keydown', onKey)
  unlockScroll()
  emit('done')
}

// Animation sofort auf "fertig" setzen (Balken 100%, alle Zeilen sichtbar).
// Danach wartet der Bootscreen auf Enter / Klick / Tippen.
function fastForward() {
  if (finished || ready.value) return
  if (raf) cancelAnimationFrame(raf)
  if (lineTimer) clearInterval(lineTimer)
  raf = null
  lineTimer = null
  progress.value = 100
  visible.value = bootLines.length
  ready.value = true
}

// Den Bootscreen verlassen.
function proceed() {
  if (finished) return
  fastForward()
  leaveTimer = setTimeout(finish, 180)
}

function onKey(event) {
  if (event.metaKey || event.ctrlKey || event.altKey) return

  if (ready.value) {
    // Fertig geladen: nur Enter / Leertaste geht weiter.
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      proceed()
    }
    return
  }

  // Noch am Laden: Escape verlässt direkt, jede andere Taste spult nur vor.
  if (event.key === 'Escape') proceed()
  else fastForward()
}

// Klick / Tippen: beim Laden vorspulen, danach weiter.
function onPointer() {
  if (ready.value) proceed()
  else fastForward()
}

function tick(now) {
  const elapsed = now - start
  const t = Math.min(1, elapsed / DURATION)
  const eased = 1 - Math.pow(1 - t, 3)

  progress.value = Math.floor(eased * 100)

  if (t < 1) {
    raf = requestAnimationFrame(tick)
  } else {
    progress.value = 100
    ready.value = true // wartet jetzt auf Enter
  }
}

onMounted(() => {
  lockScroll()
  window.addEventListener('keydown', onKey)

  start = performance.now()
  raf = requestAnimationFrame(tick)

  lineTimer = setInterval(() => {
    if (visible.value < bootLines.length) visible.value += 1
    else clearInterval(lineTimer)
  }, 320)
})

onBeforeUnmount(() => {
  cleanup()
  window.removeEventListener('keydown', onKey)
  if (!finished) unlockScroll()
})
</script>

<template>
  <div class="boot" role="status" aria-label="Booting portfolio" @click="onPointer">
    <div class="boot-glow"></div>
    <div class="boot-scan"></div>

    <header class="boot-top">
      <span>TrypezzOS 6.12.4-arch1 <span class="hide-sm">(tty1)</span></span>
      <span class="boot-top-right">
        <span class="led"></span>
        {{ time }}
      </span>
    </header>

    <main class="boot-center">
      <svg class="boot-mark" viewBox="0 0 256 256" aria-hidden="true">
        <path class="mark-path" fill="url(#boot-gradient)" d="M127.976 0c-11.397 27.936-18.27 46.21-30.959 73.315c7.78 8.245 17.329 17.846 32.837 28.69c-16.673-6.859-28.045-13.746-36.544-20.892C77.07 114.992 51.63 163.25 0 256c40.579-23.422 72.035-37.863 101.35-43.373a74.3 74.3 0 0 1-1.926-17.378l.049-1.3c.644-25.992 14.168-45.98 30.188-44.624c16.02 1.357 28.473 23.542 27.83 49.535c-.122 4.89-.674 9.596-1.638 13.96C184.851 218.49 215.97 232.894 256 256c-7.893-14.529-14.938-27.626-21.666-40.1c-10.598-8.212-21.652-18.9-44.2-30.47c15.498 4.025 26.595 8.67 35.244 13.863C156.973 71.958 151.434 55.038 127.976 0" />
        <defs>
          <linearGradient id="boot-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop stop-color="#88c0d0" />
            <stop offset=".55" stop-color="#8fbcbb" />
            <stop offset="1" stop-color="#b48ead" />
          </linearGradient>
        </defs>
      </svg>

      <h1 class="boot-wordmark">TRYPEZZ</h1>
      <div class="boot-sub">
        <span>portfolio_v2.0</span>
        <span class="sep">/</span>
        <span>making things that feel right</span>
      </div>
    </main>

    <footer class="boot-bottom">
      <div class="boot-log" aria-hidden="true">
        <div
          v-for="(line, index) in bootLines"
          :key="line.text"
          class="boot-line"
          :class="{ on: index < visible }"
        >
          <span class="tag">{{ line.tag }}</span>
          <span>{{ line.text }}</span>
        </div>
      </div>

      <div class="boot-progress">
        <span class="progress-label" :data-ready="ready">{{ ready ? 'welcome.' : 'loading personality' }}</span>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
        </div>
        <span class="progress-value">{{ progress }}%</span>
      </div>

      <div class="boot-hint" :class="{ 'is-ready': ready }">
        <span v-if="ready" class="hint-text hint-ready">
          <span class="cursor">_</span>
          <span class="hint-key">press <kbd>enter</kbd> to continue</span>
          <span class="hint-touch">tap to continue</span>
        </span>
        <span v-else class="hint-text">
          <span class="cursor">_</span>
          <span class="hint-key">press any key to fast-forward</span>
          <span class="hint-touch">tap to fast-forward</span>
        </span>
        <button type="button" class="skip" @click.stop="proceed">
          {{ ready ? 'continue' : 'skip intro' }}
        </button>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.boot {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  grid-template-rows: auto 1fr auto;
  overflow: hidden;
  background:
    radial-gradient(ellipse 60% 50% at 50% 38%, rgba(136, 192, 208, 0.075), transparent 70%),
    radial-gradient(ellipse 40% 40% at 80% 80%, rgba(180, 142, 173, 0.06), transparent 70%),
    #10141a;
  color: #d8dee9;
  cursor: pointer;
}

.boot-glow {
  position: absolute;
  top: 30%;
  left: 50%;
  width: 60vw;
  height: 60vw;
  max-width: 780px;
  max-height: 780px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(136, 192, 208, 0.08), transparent 65%);
  pointer-events: none;
}

.boot-scan {
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.025) 0,
    rgba(255, 255, 255, 0.025) 1px,
    transparent 1px,
    transparent 4px
  );
  opacity: 0.4;
  pointer-events: none;
}

.boot-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: clamp(18px, 3.6vw, 38px) clamp(20px, 4.2vw, 54px);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6c7a8d;
}

.boot-top-right {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #8b99ad;
}

.led {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #a3be8c;
  box-shadow: 0 0 8px rgba(163, 190, 140, 0.8);
}

.boot-center {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 15px 20px;
  text-align: center;
}

.boot-mark {
  width: clamp(44px, 5.6vw, 64px);
  height: auto;
  margin-bottom: clamp(14px, 2vw, 22px);
  filter: drop-shadow(0 0 26px rgba(136, 192, 208, 0.22));
}

.mark-path {
  transform-box: fill-box;
  transform-origin: 50% 60%;
  animation: mark-in 1.1s var(--ease-out) 0.15s both;
}

@keyframes mark-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.86);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.boot-wordmark {
  margin: 0;
  background-image: linear-gradient(100deg, #d8dee9 0%, #88c0d0 42%, #b48ead 82%, #d8dee9 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: clamp(3.2rem, 11vw, 9rem);
  font-weight: 600;
  line-height: 0.86;
  letter-spacing: -0.065em;
  animation:
    boot-word-in 1.1s var(--ease-out) 0.2s both,
    shimmer 6s linear 1.3s infinite;
}

@keyframes boot-word-in {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.985);
    filter: blur(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.boot-sub {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: clamp(14px, 2vw, 22px);
  font-family: var(--font-mono);
  font-size: clamp(9px, 1vw, 10.5px);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #738196;
  animation: boot-sub-in 0.8s var(--ease-out) 0.6s both;
}

.boot-sub .sep {
  color: #455063;
}

@keyframes boot-sub-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.boot-bottom {
  position: relative;
  z-index: 1;
  width: min(820px, 100%);
  margin-inline: auto;
  padding: 0 clamp(20px, 4vw, 40px) clamp(18px, 3.4vw, 34px);
}

.boot-log {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-height: 88px;
  margin-bottom: clamp(18px, 3vw, 28px);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.7;
  letter-spacing: 0.02em;
  color: #6f7d90;
}

.boot-line {
  display: flex;
  gap: 10px;
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s var(--ease-out);
}

.boot-line.on {
  opacity: 1;
  transform: none;
}

.boot-line .tag {
  color: #a3be8c;
}

.boot-progress {
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6f7d90;
}

.progress-label {
  min-width: 20ch;
}

.progress-track {
  position: relative;
  flex: 1;
  height: 2px;
  overflow: hidden;
  background: rgba(216, 222, 233, 0.1);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #88c0d0, #8fbcbb 55%, #b48ead);
  box-shadow: 0 0 12px rgba(136, 192, 208, 0.7);
  transition: width 0.12s linear;
}

.progress-value {
  min-width: 4ch;
  text-align: right;
  color: #8b99ad;
}

.boot-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 18px;
}

.hint-text {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #4e5b6e;
}

.cursor {
  color: #88c0d0;
  animation: blink 1.1s steps(1) infinite;
}

.hint-touch {
  display: none;
}

/* Wenn fertig geladen: Hinweis hervorheben */
.hint-ready {
  color: #aab6c8;
  animation: hint-pulse 1.8s ease-in-out infinite;
}

.hint-ready kbd {
  padding: 2px 6px;
  border: 1px solid rgba(136, 192, 208, 0.45);
  border-radius: 5px;
  font-family: inherit;
  color: #88c0d0;
}

.boot-hint.is-ready .skip {
  color: #88c0d0;
}

@keyframes hint-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.55;
  }
}

/* Touch-Geräte haben keine Enter-Taste */
@media (hover: none) {
  .hint-key {
    display: none;
  }

  .hint-touch {
    display: inline;
  }
}

.skip {
  padding: 4px 0;
  border: 0;
  background: none;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6c7a8d;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s ease;
}

.skip:hover {
  color: #d8dee9;
}

@media (max-width: 620px) {
  .boot-log {
    min-height: 78px;
    font-size: 10px;
  }

  .boot-line:nth-child(n + 5) {
    display: none;
  }

  .progress-label {
    min-width: 0;
  }

  .progress-label {
    font-size: 0;
  }

  .progress-label::after {
    content: 'loading';
    font-size: 10.5px;
  }

  .progress-label[data-ready='true']::after {
    content: 'welcome.';
  }

  .hide-sm {
    display: none;
  }

  .boot-sub span:last-child,
  .boot-sub .sep {
    display: none;
  }
}
</style>
