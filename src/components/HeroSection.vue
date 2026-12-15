<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { profile } from '../data/content'
import { totalStars } from '../lib/stars'
import { scrollToId } from '../lib/scroll'
import AppIcon from './AppIcon.vue'

defineProps({
  ready: { type: Boolean, default: false },
})

const heroEl = ref(null)
const stageEl = ref(null)
const rotatingIndex = ref(0)
let rotateTimer = null

const terminalLines = [
  { cmd: 'whoami' },
  { out: 'wannabe programmer / professional overthinker' },
  { cmd: 'cat /proc/current_obsession' },
  { out: 'empire-earth/aoc @ 0x004A2F10', accent: true },
  { cmd: 'neofetch --short' },
  { out: 'os      Arch Linux x86_64' },
  { out: 'wm      Hyprland' },
  { out: 'editor  Neovim' },
  { out: 'uptime  3 AM streak: 12 days' },
  { cmd: '', caret: true },
]

const stats = [
  { value: '08', label: 'public repos' },
  { value: '90%', label: 'side projects abandoned' },
  { value: '∞', label: 'open rabbit holes' },
]

let frame = null
let pointer = { x: 0, y: 0 }

function onPointerMove(event) {
  if (!stageEl.value) return
  const rect = heroEl.value?.getBoundingClientRect()
  if (!rect) return
  pointer.x = (event.clientX - rect.left) / rect.width - 0.5
  pointer.y = (event.clientY - rect.top) / rect.height - 0.5
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = null
    if (!stageEl.value) return
    const rotateY = pointer.x * 7
    const rotateX = pointer.y * -5
    stageEl.value.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
    stageEl.value.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
  })
}

function onPointerLeave() {
  stageEl.value?.style.setProperty('--ry', '0deg')
  stageEl.value?.style.setProperty('--rx', '0deg')
}

onMounted(() => {
  rotateTimer = setInterval(() => {
    rotatingIndex.value = (rotatingIndex.value + 1) % profile.rotating.length
  }, 2600)

  const fine = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine && !reduced) {
    heroEl.value?.addEventListener('pointermove', onPointerMove, { passive: true })
    heroEl.value?.addEventListener('pointerleave', onPointerLeave)
  }
})

onBeforeUnmount(() => {
  if (rotateTimer) clearInterval(rotateTimer)
  if (frame) cancelAnimationFrame(frame)
  heroEl.value?.removeEventListener('pointermove', onPointerMove)
  heroEl.value?.removeEventListener('pointerleave', onPointerLeave)
})
</script>

<template>
  <section id="home" ref="heroEl" class="hero" :class="{ 'is-ready': ready }">
    <div class="container">
      <div class="hero-inner">
        <div class="hero-copy">
          <div class="hero-badge">
            <span class="status-dot"></span>
            <span>Open to weird ideas</span>
            <span class="badge-rule"></span>
            <span class="badge-muted">Germany</span>
          </div>

          <h1 class="hero-title">
            <span class="title-line"><span class="title-inner">I take things</span></span>
            <span class="title-line">
              <span class="title-inner">
                <span class="serif grad">apart.</span>
                <AppIcon name="sparkle" :size="30" class="title-spark" />
              </span>
            </span>
          </h1>

          <p class="hero-sub">
            Wannabe programmer. Arch enjoyer, btw. I reverse engineer old game binaries,
            build emulators, and obsess over systems that feel right.
            <span class="hero-sub-strong">Web dev pays the bills. This is the fun part.</span>
          </p>

          <div class="hero-live">
            <span class="live-label">currently</span>
            <span class="live-slash">/</span>
            <span class="live-wrap">
              <Transition name="rot">
                <span :key="rotatingIndex" class="live-value">
                  {{ profile.rotating[rotatingIndex] }}
                </span>
              </Transition>
            </span>
            <span class="live-caret">_</span>
          </div>

          <div class="hero-actions">
            <button type="button" class="btn btn-primary" @click="scrollToId('work')">
              Explore the work
              <AppIcon name="arrow" :size="17" class="arrow" />
            </button>
            <button type="button" class="btn btn-ghost" @click="scrollToId('terminal')">
              <AppIcon name="terminal" :size="17" />
              Open terminal
            </button>
            <div class="hero-socials">
              <a
                :href="profile.github"
                target="_blank"
                rel="noopener"
                class="icon-btn"
                aria-label="Trypezz on GitHub"
              >
                <AppIcon name="github" :size="17" />
              </a>
              <a
                :href="profile.discord"
                target="_blank"
                rel="noopener"
                class="icon-btn"
                aria-label="Trypezz on Discord"
              >
                <AppIcon name="discord" :size="18" />
              </a>
            </div>
          </div>

          <div class="hero-stats">
            <div class="hero-stat">
              <strong>{{ totalStars }}</strong>
              <span>stars earned</span>
            </div>
            <div v-for="stat in stats" :key="stat.label" class="hero-stat">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
            <div class="hero-stat">
              <strong>100%</strong>
              <span>Arch, btw</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="stage" ref="stageEl">
            <div class="orbit orbit-one" aria-hidden="true"></div>
            <div class="orbit orbit-two" aria-hidden="true"></div>
            <div class="stage-glow" aria-hidden="true"></div>

            <div class="float-chip chip-a">
              <span class="chip-dot"></span>
              arch btw
            </div>
            <div class="float-chip chip-b">
              <AppIcon name="code" :size="11" />
              C / C++
            </div>
            <div class="float-chip chip-c">
              <AppIcon name="search" :size="11" />
              Ghidra
            </div>
            <div class="float-chip chip-d">
              <AppIcon name="clock" :size="11" />
              3 AM
            </div>

            <div class="terminal-tilt">
              <div class="win hero-win">
                <div class="win-bar">
                  <div class="win-dots" aria-hidden="true">
                    <span style="background: #bf616a"></span>
                    <span style="background: #ebcb8b"></span>
                    <span style="background: #a3be8c"></span>
                  </div>
                  <span class="win-title">visitor@trypezz: ~</span>
                  <span class="win-status"><span class="status-dot"></span> live</span>
                </div>

                <div class="t-body">
                  <div
                    v-for="(line, index) in terminalLines"
                    :key="index"
                    class="t-line"
                    :class="{
                      'is-cmd': line.cmd !== undefined,
                      'is-accent': line.accent,
                      'is-caret': line.caret,
                    }"
                    :style="{ '--d': `${0.18 + index * 0.1}s` }"
                  >
                    <template v-if="line.cmd !== undefined">
                      <span class="t-user">visitor@trypezz</span>
                      <span class="t-path">:~$</span>
                      <span class="t-cmd">{{ line.cmd }}</span>
                      <span v-if="line.caret" class="t-caret"></span>
                    </template>
                    <template v-else>
                      <span class="t-arrow">↳</span>
                      <span class="t-out">{{ line.out }}</span>
                    </template>
                  </div>
                </div>

                <div class="hero-win-foot">
                  <span class="foot-left"><span>zsh</span><span>utf-8</span></span>
                  <span class="foot-right"><span class="foot-dot"></span> insert</span>
                </div>
              </div>

              <div class="terminal-caption">
                <span class="status-dot"></span>
                live from /home/trypezz
                <span class="caption-sep">·</span>
                no cookies, no trackers
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button type="button" class="scroll-cue" aria-label="Scroll to about section" @click="scrollToId('about')">
      <span class="cue-line"></span>
      scroll to explore
    </button>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-top: calc(var(--header-h) + clamp(42px, 7vh, 76px));
  padding-bottom: clamp(46px, 8vh, 84px);
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(380px, 0.88fr);
  gap: clamp(42px, 6vw, 86px);
  align-items: center;
  min-height: calc(100svh - var(--header-h) - 170px);
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  opacity: 0;
  transform: translateY(10px);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: var(--ink-dim);
  transition:
    opacity 0.7s ease 0.05s,
    transform 0.7s var(--ease-out) 0.05s;
}

.hero.is-ready .hero-badge {
  opacity: 1;
  transform: none;
}

.badge-rule {
  width: 20px;
  height: 1px;
  background: var(--line-strong);
}

.badge-muted {
  color: var(--faint);
  text-transform: uppercase;
}

.hero-title {
  margin-top: 22px;
  font-size: clamp(3.1rem, 7.15vw, 7.15rem);
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: -0.058em;
}

.title-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
  margin-bottom: -0.06em;
}

.title-inner {
  display: block;
  transform: translateY(112%);
  transition: transform 1.18s var(--ease-out);
}

.hero.is-ready .title-inner {
  transform: translateY(0);
}

.title-line:nth-child(2) .title-inner {
  transition-delay: 0.1s;
}

.title-line .grad {
  padding-right: 0.04em;
}

.title-spark {
  display: inline-block;
  width: 0.32em;
  height: 0.32em;
  margin-left: 0.08em;
  vertical-align: 0.36em;
  color: var(--accent);
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 45%, transparent));
  animation: spin 14s linear infinite;
  opacity: 0;
  transform: scale(0.4) rotate(-30deg);
  transition:
    opacity 0.7s ease 0.8s,
    transform 0.9s var(--ease-out) 0.8s;
}

.hero.is-ready .title-spark {
  opacity: 1;
  transform: scale(1) rotate(0);
}

.hero-sub {
  max-width: 54ch;
  margin-top: 26px;
  font-size: clamp(0.98rem, 1.25vw, 1.08rem);
  line-height: 1.7;
  color: var(--ink-dim);
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 0.8s ease 0.32s,
    transform 0.8s var(--ease-out) 0.32s;
}

.hero-sub-strong {
  color: var(--ink);
}

.hero.is-ready .hero-sub {
  opacity: 1;
  transform: none;
}

.hero-live {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  letter-spacing: 0.02em;
  color: var(--muted);
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.8s ease 0.42s,
    transform 0.8s var(--ease-out) 0.42s;
}

.hero.is-ready .hero-live {
  opacity: 1;
  transform: none;
}

.live-label {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 10.5px;
  color: var(--faint);
}

.live-slash {
  color: var(--faint);
}

.live-wrap {
  display: inline-grid;
  min-width: 17ch;
  color: var(--accent-text);
}

.live-value {
  display: inline-block;
  grid-area: 1 / 1;
  white-space: nowrap;
}

.live-caret {
  color: var(--accent);
  animation: blink 1.1s steps(1) infinite;
}

.rot-enter-active,
.rot-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.3s var(--ease-out);
}

.rot-enter-from {
  opacity: 0;
  transform: translateY(7px);
}

.rot-leave-to {
  opacity: 0;
  transform: translateY(-7px);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 0.8s ease 0.5s,
    transform 0.8s var(--ease-out) 0.5s;
}

.hero.is-ready .hero-actions {
  opacity: 1;
  transform: none;
}

.hero-socials {
  display: flex;
  gap: 7px;
  margin-left: 4px;
}

.hero-socials .icon-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, auto));
  justify-content: start;
  gap: clamp(18px, 2.8vw, 34px);
  margin-top: 38px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 0.8s ease 0.6s,
    transform 0.8s var(--ease-out) 0.6s;
}

.hero.is-ready .hero-stats {
  opacity: 1;
  transform: none;
}

.hero-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hero-stat strong {
  font-size: clamp(1.15rem, 1.8vw, 1.45rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--ink);
}

.hero-stat span {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--faint);
  white-space: nowrap;
}

.hero-visual {
  position: relative;
  z-index: 1;
  opacity: 0;
  transform: translateY(22px) scale(0.985);
  transition:
    opacity 1s ease 0.35s,
    transform 1s var(--ease-out) 0.35s;
}

.hero.is-ready .hero-visual {
  opacity: 1;
  transform: none;
}

.stage {
  --rx: 0deg;
  --ry: 0deg;
  position: relative;
}

.orbit {
  position: absolute;
  border: 1px dashed color-mix(in srgb, var(--accent) 22%, transparent);
  border-radius: 50%;
  pointer-events: none;
}

.orbit::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 10px var(--accent);
}

.orbit-one {
  inset: -15% -12% -13% -12%;
  animation: spin 60s linear infinite;
}

.orbit-two {
  inset: -6% -4% -6% -4%;
  border-color: color-mix(in srgb, var(--accent-2) 18%, transparent);
  animation: spin 46s linear infinite reverse;
}

.orbit-two::before {
  background: var(--accent-2);
  box-shadow: 0 0 10px var(--accent-2);
}

.stage-glow {
  position: absolute;
  inset: 8% -6% -4% -6%;
  border-radius: 30px;
  background: radial-gradient(ellipse at 50% 55%, rgba(136, 192, 208, 0.16), transparent 66%);
  filter: blur(36px);
  pointer-events: none;
}

.terminal-tilt {
  position: relative;
  z-index: 2;
  transform: perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.4s var(--ease-out);
}

.hero-win {
  width: 100%;
}

.t-body {
  padding: 20px 20px 22px;
  font-family: var(--font-mono);
  font-size: clamp(10.5px, 0.94vw, 12px);
  line-height: 1.9;
  letter-spacing: -0.01em;
}

.t-line {
  display: flex;
  flex-wrap: wrap;
  gap: 0 6px;
  white-space: pre-wrap;
  word-break: break-word;
  opacity: 0;
  transform: translateX(-5px);
  transition:
    opacity 0.42s ease var(--d),
    transform 0.42s var(--ease-out) var(--d);
}

.hero.is-ready .t-line {
  opacity: 1;
  transform: none;
}

.t-line.is-cmd {
  margin-top: 4px;
}

.t-line.is-cmd:first-child {
  margin-top: 0;
}

.t-user {
  color: #88c0d0;
}

.t-path {
  color: #5e81ac;
}

.t-cmd {
  color: #eceff4;
}

.t-arrow {
  color: #5e81ac;
}

.t-out {
  margin-left: 10px;
  color: #8b99ad;
}

.t-line.is-accent .t-out {
  color: #ebcb8b;
}

.t-caret {
  display: inline-block;
  width: 7px;
  height: 13px;
  margin-left: 2px;
  background: #88c0d0;
  vertical-align: -1px;
  animation: blink 1.1s steps(1) infinite;
}

.hero-win-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 14px;
  border-top: 1px solid var(--win-line);
  background: rgba(0, 0, 0, 0.14);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--win-dim);
}

.foot-left {
  display: inline-flex;
  gap: 14px;
}

.foot-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #a3be8c;
}

.foot-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #a3be8c;
}

.float-chip {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: color-mix(in srgb, var(--bg-2) 82%, transparent);
  box-shadow: 0 12px 30px -16px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-dim);
  animation: float 6.5s ease-in-out infinite;
  opacity: 0;
  transition: opacity 0.7s ease;
}

.hero.is-ready .float-chip {
  opacity: 1;
}

.chip-a {
  top: -20px;
  right: -18px;
  animation-delay: -1.2s;
}

.chip-b {
  top: 30%;
  left: -74px;
  animation-delay: -2.4s;
}

.chip-c {
  right: -34px;
  bottom: 26%;
  animation-delay: -3.1s;
}

.chip-d {
  left: 8%;
  bottom: -22px;
  animation-delay: -4.3s;
}

.chip-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-3);
  box-shadow: 0 0 6px var(--accent-3);
}

.terminal-caption {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 14px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--faint);
}

.caption-sep {
  opacity: 0.6;
}

.scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: clamp(30px, 5vh, 54px);
  padding: 0;
  border: 0;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--faint);
  transition: color 0.25s ease;
}

.scroll-cue:hover {
  color: var(--ink-dim);
}

.cue-line {
  width: 28px;
  height: 1px;
  background: var(--line-strong);
  transition: width 0.35s var(--ease-out);
}

.scroll-cue:hover .cue-line {
  width: 44px;
  background: var(--accent);
}

@media (max-width: 1180px) {
  .chip-b {
    left: -28px;
  }

  .chip-c {
    right: -16px;
  }
}

@media (max-width: 1000px) {
  .hero-inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 64px;
    min-height: 0;
  }

  .hero-copy {
    max-width: 720px;
  }

  .hero-title {
    font-size: clamp(3.4rem, 10.5vw, 6.4rem);
  }

  .hero-visual {
    max-width: 620px;
    margin-inline: auto;
    width: 100%;
  }

  .chip-a {
    top: -18px;
    right: 0;
  }

  .chip-b {
    left: 4px;
    top: 34%;
  }

  .chip-c {
    right: 2px;
  }

  .chip-d {
    display: none;
  }
}

@media (max-width: 680px) {
  .hero {
    padding-top: calc(var(--header-h) + 32px);
  }

  .hero-title {
    font-size: clamp(2.9rem, 13.4vw, 4.6rem);
  }

  .hero-sub {
    font-size: 15px;
    margin-top: 22px;
  }

  .hero-actions {
    margin-top: 26px;
  }

  .hero-actions .btn {
    height: 46px;
    padding: 0 17px;
    font-size: 13px;
  }

  .hero-socials {
    width: 100%;
    margin-top: 2px;
    margin-left: 0;
  }

  .hero-socials .icon-btn {
    width: 38px;
    height: 38px;
  }

  .hero-stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 30px;
  }

  .hero-stat:nth-child(4),
  .hero-stat:nth-child(5) {
    display: none;
  }

  .hero-stat span {
    white-space: normal;
    line-height: 1.35;
  }

  .float-chip {
    font-size: 10px;
    padding: 5px 7px;
  }

  .chip-b {
    display: none;
  }

  .orbit-one {
    inset: -8% -5% -8% -5%;
  }

  .orbit-two {
    display: none;
  }

  .t-body {
    padding: 16px 15px 18px;
    font-size: 11px;
    line-height: 1.8;
  }

  .scroll-cue {
    margin-top: 34px;
  }

  .live-wrap {
    min-width: 0;
  }
}

@media (max-width: 420px) {
  .hero-badge {
    flex-wrap: wrap;
  }

  .hero-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-stat:nth-child(3) {
    display: none;
  }

  .chip-c {
    display: none;
  }
}
</style>
