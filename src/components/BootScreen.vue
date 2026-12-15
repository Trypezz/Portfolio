<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { useBerlinTime } from '../composables/useBerlinTime'

const emit = defineEmits(['done'])
const { time } = useBerlinTime()

let seq = 0

function ok(text) {
  seq += 1
  return { id: seq, tag: '[  OK  ]', text }
}

function warn(text) {
  seq += 1
  return { id: seq, tag: '[ WARN ]', kind: 'warn', text }
}

function fail(text) {
  seq += 1
  return { id: seq, tag: '[FAILED]', kind: 'fail', text }
}

function detectOS() {
  const ua = navigator.userAgent || ''
  const platform = navigator.userAgentData?.platform || navigator.platform || ''
  const blob = `${ua} ${platform}`

  if (/Android/i.test(ua)) return 'android'
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios'
  // iPadOS meldet sich als Mac und verrät sich über Touch.
  if (/Mac/i.test(platform) && navigator.maxTouchPoints > 1) return 'ios'
  if (/CrOS/i.test(ua)) return 'chromeos'
  if (/Windows|Win32|Win64/i.test(blob)) return 'windows'
  if (/Mac/i.test(blob)) return 'macos'
  if (/Linux|X11/i.test(blob)) return 'linux'
  return 'unknown'
}

function osLine() {
  const os = detectOS()
  if (os === 'linux') return ok('OS: Linux. arch-btw.service approves')
  if (os === 'windows') return warn('OS: Windows. hyprland.service is judging you')
  if (os === 'macos') return ok('OS: macOS. Unix with better marketing')
  if (os === 'android') return ok('OS: Android. Linux, technically. allowed')
  if (os === 'ios') return warn('OS: iOS. no sudo. sightseeing only')
  if (os === 'chromeos') return warn('OS: ChromeOS. Linux with a hall pass')
  return warn('OS: unclassified. elite, or on fire')
}

function detectBrowser() {
  const ua = navigator.userAgent || ''
  const brands = navigator.userAgentData?.brands?.map((brand) => brand.brand).join(' ') || ''

  if (/Edg\//.test(ua) || /Microsoft Edge/i.test(brands)) return 'edge'
  if (/OPR\/|Opera/.test(ua) || /Opera/i.test(brands)) return 'opera'
  if (/Vivaldi/i.test(ua)) return 'vivaldi'
  if (navigator.brave || /Brave/i.test(brands)) return 'brave'
  if (/DuckDuckGo|Ddg\//i.test(ua)) return 'duckduckgo'
  if (/SamsungBrowser/i.test(ua)) return 'samsung'
  if (/Firefox\/|FxiOS/i.test(ua)) return 'firefox'
  if (/Chromium/i.test(brands) && !/Google Chrome/i.test(brands)) return 'chromium'
  if (/Chrome\/|CriOS/i.test(ua) || /Google Chrome/i.test(brands)) return 'chrome'
  if (/Safari\//.test(ua)) return 'safari'
  return 'unknown'
}

function browserLine() {
  const browser = detectBrowser()
  if (browser === 'firefox') return ok('Browser: Firefox. about:config. approved')
  if (browser === 'chrome') return warn('Browser: Chrome. one tab, forty processes')
  if (browser === 'edge') return warn('Browser: Edge. Chrome in a lanyard')
  if (browser === 'safari') return warn('Browser: Safari. WebKit said no. proceeding')
  if (browser === 'brave') return ok('Browser: Brave. shields up. come in')
  if (browser === 'opera') return ok('Browser: Opera. still here. that counts')
  if (browser === 'vivaldi') return ok('Browser: Vivaldi. you touched the toolbars')
  if (browser === 'samsung') return ok('Browser: Samsung Internet. unexpected, valid')
  if (browser === 'duckduckgo') return ok('Browser: DuckDuckGo. the trackers can wait')
  if (browser === 'chromium') return ok('Browser: Chromium. Chrome, minus the Google')
  return warn('Browser: unrecognized. niche, or a bot')
}

function zoneOffsetMinutes(timeZone) {
  const now = new Date()
  const there = new Date(now.toLocaleString('en-US', { timeZone }))
  const utc = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }))
  return Math.round((there.getTime() - utc.getTime()) / 60000)
}

function zoneLabel(tz) {
  if (!tz) return 'unknown'
  if (tz.length <= 22) return tz
  return tz.split('/').pop().replaceAll('_', ' ')
}

function hoursFromBerlin() {
  const local = -new Date().getTimezoneOffset()
  const berlin = zoneOffsetMinutes('Europe/Berlin')
  if (!Number.isFinite(local) || !Number.isFinite(berlin)) return null
  const minutes = local - berlin
  return Math.sign(minutes) * Math.round(Math.abs(minutes) / 60)
}

function timezoneLine() {
  let tz = 'Local'
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local'
  } catch {
    tz = 'Local'
  }

  let note = 'offset unknown. letting it slide'
  try {
    const delta = hoursFromBerlin()
    if (tz === 'Europe/Berlin' || tz === 'Europe/Busingen') note = 'either German or committed'
    else if (tz === 'UTC' || tz === 'Etc/UTC' || tz === 'Etc/GMT' || tz === 'GMT') note = 'refuses to pick a side'
    else if (tz === 'Europe/London') note = 'one argument away from me'
    else if (tz.startsWith('Europe/') && delta === 0) note = 'just not my city'
    else if (tz.startsWith('Australia/') || tz === 'Pacific/Auckland') note = 'already on tomorrow'
    else if (delta === 0) note = 'same offset as Berlin'
    else if (delta === 1) note = '1 hour ahead of Berlin'
    else if (delta === -1) note = '1 hour behind Berlin'
    else if (delta > 1) note = `${delta} hours ahead of Berlin`
    else if (delta < -1) note = `${Math.abs(delta)} hours behind Berlin`
  } catch {
    note = 'offset unknown. letting it slide'
  }

  return ok(`TZ ${zoneLabel(tz)}. ${note}`)
}

function clockLine() {
  const now = new Date()
  const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const hour = now.getHours()
  const day = now.getDay()

  if (hour < 5) return fail(`Local ${stamp}. sleep.service failed there too`)
  if (hour < 8) return warn(`Local ${stamp}. up early, or never went to bed`)
  if (hour >= 23) return warn(`Local ${stamp}. one more page. sure`)
  if (day === 0 || day === 6) return ok(`Local ${stamp}. weekend. rabbit hole is open`)
  if (hour >= 9 && hour <= 17) return warn(`Local ${stamp}. office hours. this never happened`)
  return ok(`Local ${stamp}. fine hour for a rabbit hole`)
}

function bonusLine() {
  if (navigator.webdriver) return warn('Automation detected. hello, robot')

  const w = window.innerWidth || 0
  const h = window.innerHeight || 0
  const cores = navigator.hardwareConcurrency || 0
  const lang = navigator.language || ''
  const primary = lang.toLowerCase().split('-')[0]
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  const light = window.matchMedia?.('(prefers-color-scheme: light)').matches

  if (navigator.connection?.saveData) return warn('Data saver on. personality compressed')
  if (h > 0 && w / h >= 2.05 && w >= 1400) return ok(`Viewport ${w}x${h}. ultrawide. EE still cannot`)
  if (w >= 2560 && h >= 1400) return ok(`Viewport ${w}x${h}. the EE patch gets this`)
  if (w > 0 && w < 760) return ok(`Viewport ${w}px. mobile truce accepted`)
  if (coarse && w < 1100) return warn('Touch detected. no clicky keyboard. tragic')
  if (primary === 'de') return ok('Locale: de. moin. jokes stayed in English')
  if (light) return warn('Color scheme: light. nord will cope')
  if (cores >= 16) return ok(`CPU threads: ${cores}. ghidra.service is jealous`)
  if (cores > 0 && cores <= 4) return warn(`CPU threads: ${cores}. overthinking will be patient`)
  if (primary && primary !== 'en') return ok(`Locale: ${primary}. the boot log stayed English`)
  if (cores) return ok(`CPU threads: ${cores}. enough for a bad idea`)
  return ok('Guest probe inconclusive. letting you in')
}

function probe(fn) {
  try {
    return fn()
  } catch {
    return warn('Probe glitched. continuing anyway')
  }
}

function buildBootLines() {
  const guest =
    typeof navigator === 'undefined'
      ? []
      : [bonusLine, clockLine, osLine, browserLine, timezoneLine].map(probe)

  return [
    ok('Mounted /home/trypezz'),
    ok('Started hyprland.service'),
    ok('Loaded arch-btw.service'),
    ok('Started ghidra.service'),
    ok('Started overthinking.service'),
    ...guest,
    warn('side-projects.service: 90% abandoned, continuing anyway'),
    fail('Failed to start sleep.service'),
    ok('Reached target portfolio.target'),
  ]
}

const bootLines = buildBootLines()
const visible = ref(0)
const progress = ref(0)
const ready = ref(false)

let raf = null
let leaveTimer = null
let start = 0
let finished = false

const LINE_MS = 230
const DURATION = Math.max(2500, LINE_MS * bootLines.length)

function cleanup() {
  if (raf) cancelAnimationFrame(raf)
  if (leaveTimer) clearTimeout(leaveTimer)
  raf = null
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
  raf = null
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
  visible.value = Math.min(bootLines.length, Math.floor(elapsed / LINE_MS) + 1)

  if (t < 1) {
    raf = requestAnimationFrame(tick)
  } else {
    progress.value = 100
    visible.value = bootLines.length
    ready.value = true // wartet jetzt auf Enter
  }
}

onMounted(() => {
  lockScroll()
  window.addEventListener('keydown', onKey)

  start = performance.now()
  raf = requestAnimationFrame(tick)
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
      <span>Trypezz Portfolio @ Linux 7.3.8-1-cachyos-bore <span class="hide-sm">(tty1)</span></span>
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
          :key="line.id"
          class="boot-line"
          :class="[line.kind, { on: index < visible }]"
        >
          <span class="tag">{{ line.tag }}</span>
          <span class="msg">{{ line.text }}</span>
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
  grid-template-rows: auto minmax(0, 1fr) auto;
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
  min-height: 0;
  padding: 8px 20px;
  overflow: hidden;
  text-align: center;
}

.boot-mark {
  width: clamp(32px, 4.2vh, 52px);
  height: auto;
  margin-bottom: clamp(8px, 1.2vh, 16px);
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
  font-size: clamp(2rem, min(9vw, 9vh), 6.5rem);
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
  margin-top: clamp(8px, 1.4vh, 16px);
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
  margin-bottom: clamp(12px, 1.6vh, 20px);
  font-family: var(--font-mono);
  font-size: clamp(12.5px, 1.7vh, 15px);
  line-height: 1.45;
  letter-spacing: 0.01em;
  color: #6f7d90;
}

.boot-line {
  display: flex;
  gap: 12px;
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 0.3s ease,
    transform 0.3s var(--ease-out);
}

.boot-line + .boot-line {
  margin-top: 4px;
}

.boot-line.on {
  opacity: 1;
  transform: none;
}

.boot-line .tag {
  flex: none;
  color: #a3be8c;
}

.boot-line.warn {
  color: #ebcb8b;
}

.boot-line.warn .tag {
  color: #ebcb8b;
}

.boot-line.fail {
  color: #bf616a;
}

.boot-line.fail .tag {
  color: #bf616a;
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

@media (prefers-reduced-motion: reduce) {
  .boot-line {
    transition: none;
  }
}

@media (max-width: 620px) {
  .boot-log {
    font-size: 12.5px;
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

@media (max-height: 760px) {
  .boot-top {
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .boot-mark {
    display: none;
  }

  .boot-bottom {
    padding-bottom: 12px;
  }

  .boot-log {
    margin-bottom: 10px;
    font-size: 13px;
    line-height: 1.35;
  }

  .boot-line + .boot-line {
    margin-top: 2px;
  }

  .boot-hint {
    margin-top: 10px;
  }
}

@media (max-height: 560px) {
  .boot {
    overflow: auto;
  }

  .boot-log {
    font-size: 12px;
  }
}
</style>
