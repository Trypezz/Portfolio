<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { profile } from '../data/content'
import { copyText } from '../lib/clipboard'
import AppIcon from './AppIcon.vue'

const copied = ref(false)
const failed = ref(false)
let resetTimer = null

const tickerItems = [
  'say hello',
  'available for weird ideas',
  'reverse engineering',
  'emulation',
  'game dev',
  'arch btw',
]

async function copyDiscord() {
  const ok = await copyText(profile.discord)
  copied.value = ok
  failed.value = !ok
  if (resetTimer) window.clearTimeout(resetTimer)
  resetTimer = window.setTimeout(() => {
    copied.value = false
    failed.value = false
  }, 2200)
}

onBeforeUnmount(() => {
  if (resetTimer) window.clearTimeout(resetTimer)
})
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div v-reveal class="contact-panel">
        <div class="contact-glow" aria-hidden="true"></div>
        <div class="contact-grid" aria-hidden="true"></div>
        <div class="contact-ghost" aria-hidden="true">HELLO</div>

        <div class="contact-head">
          <div class="eyebrow">
            <span class="num">05</span>
            <span class="rule"></span>
            <span>contact</span>
          </div>
          <div class="contact-availability">
            <span class="status-dot"></span>
            <span>open to weird ideas</span>
            <span class="availability-sep">/</span>
            <span class="availability-muted">Germany</span>
          </div>
        </div>

        <div class="contact-main">
          <div class="contact-copy">
            <span class="contact-kicker">the part where you say hello</span>
            <h2>
              Let's make something
              <span class="serif grad">that feels right.</span>
            </h2>
            <p class="contact-lead">
              Got a strange binary, a half-formed game idea, or a side project that will not
              leave you alone? I am listening. Day-job web things are fine too. I will complain,
              then ship it.
            </p>

            <div class="contact-actions">
              <a
                :href="profile.discord"
                target="_blank"
                rel="noopener"
                class="btn btn-primary"
              >
                <AppIcon name="discord" :size="18" />
                Message me on Discord
                <AppIcon name="arrow" :size="16" class="arrow" />
              </a>
              <a
                :href="profile.github"
                target="_blank"
                rel="noopener"
                class="btn btn-ghost"
              >
                <AppIcon name="github" :size="17" />
                Find me on GitHub
              </a>
            </div>

            <div class="contact-note">
              <span class="note-mark">//</span>
              <p>
                No forms. No newsletter. Just a Discord link and a person on the other side.
                Replies may be delayed by a rabbit hole.
              </p>
            </div>
          </div>

          <div class="win contact-card">
            <div class="win-bar">
              <div class="win-dots" aria-hidden="true">
                <span style="background: #bf616a"></span>
                <span style="background: #ebcb8b"></span>
                <span style="background: #a3be8c"></span>
              </div>
              <span class="win-title">contact --list</span>
              <span class="win-status"><span class="status-dot"></span> online</span>
            </div>

            <div class="contact-card-body">
              <div class="cc-line cc-dim">trypezz@arch ~</div>
              <div class="cc-line cc-cmd">
                <span class="cc-prompt">❯</span>
                <span>contact --list</span>
              </div>

              <div class="cc-rows">
                <a
                  :href="profile.github"
                  target="_blank"
                  rel="noopener"
                  class="cc-row"
                >
                  <span class="cc-key">github</span>
                  <span class="cc-value">
                    github.com/Trypezz
                    <AppIcon name="external" :size="11" />
                  </span>
                </a>
                <a
                  :href="profile.discord"
                  target="_blank"
                  rel="noopener"
                  class="cc-row"
                >
                  <span class="cc-key">discord</span>
                  <span class="cc-value">
                    Trypezz
                    <AppIcon name="external" :size="11" />
                  </span>
                </a>
                <div class="cc-row">
                  <span class="cc-key">location</span>
                  <span class="cc-value">Germany / Berlin time</span>
                </div>
                <div class="cc-row">
                  <span class="cc-key">status</span>
                  <span class="cc-value cc-green">
                    <span class="cc-dot"></span>
                    deep in a rabbit hole
                  </span>
                </div>
                <div class="cc-row">
                  <span class="cc-key">response</span>
                  <span class="cc-value">fast, unless debugging</span>
                </div>
              </div>

              <div class="cc-line cc-cmd cc-last">
                <span class="cc-prompt">❯</span>
                <span class="cc-caret"></span>
              </div>
            </div>

            <div class="contact-card-foot">
              <button type="button" class="cc-copy" @click="copyDiscord">
                <AppIcon :name="copied ? 'check' : 'copy'" :size="12" />
                <span v-if="copied">copied to clipboard</span>
                <span v-else-if="failed">copy failed, open the link</span>
                <span v-else>copy discord link</span>
              </button>
              <span class="cc-signal"><span></span> signal strong</span>
            </div>
          </div>
        </div>

        <div class="contact-ticker" aria-hidden="true">
          <div class="contact-ticker-track">
            <div v-for="group in 2" :key="group" class="contact-ticker-group">
              <template v-for="item in tickerItems" :key="`${group}-${item}`">
                <span class="ct-item">{{ item }}</span>
                <span class="ct-star">✦</span>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  border-top: 1px solid var(--line);
}

.contact-panel {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: clamp(22px, 3vw, 34px);
  background:
    radial-gradient(ellipse 85% 110% at 88% 6%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 62%),
    radial-gradient(ellipse 70% 90% at 8% 100%, color-mix(in srgb, var(--accent-2) 11%, transparent), transparent 66%),
    color-mix(in srgb, var(--bg-2) 82%, var(--surface));
  box-shadow: var(--shadow);
  isolation: isolate;
}

.contact-glow {
  position: absolute;
  z-index: 0;
  top: -22%;
  right: -12%;
  width: 48%;
  height: 90%;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 20%, transparent), transparent 66%);
  filter: blur(60px);
  opacity: 0.55;
  pointer-events: none;
}

.contact-grid {
  position: absolute;
  z-index: 0;
  inset: 0;
  background-image:
    linear-gradient(var(--line) 1px, transparent 1px),
    linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 90% 85% at 50% 30%, #000, transparent 78%);
  opacity: 0.28;
  pointer-events: none;
}

.contact-ghost {
  position: absolute;
  z-index: 0;
  right: -1%;
  bottom: 7%;
  font-family: var(--font-mono);
  font-size: clamp(8rem, 24vw, 23rem);
  font-weight: 600;
  line-height: 0.7;
  letter-spacing: -0.1em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in srgb, var(--ink) 6%, transparent);
  pointer-events: none;
  user-select: none;
}

.contact-head {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: clamp(20px, 2.6vw, 30px) clamp(22px, 3.6vw, 46px);
  border-bottom: 1px solid var(--line);
}

.contact-availability {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-dim);
  white-space: nowrap;
}

.contact-availability .status-dot {
  width: 5px;
  height: 5px;
}

.availability-sep {
  color: var(--faint);
}

.availability-muted {
  color: var(--faint);
}

.contact-main {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.92fr);
  gap: clamp(34px, 5.4vw, 84px);
  align-items: center;
  padding: clamp(34px, 5vw, 66px) clamp(22px, 3.6vw, 46px);
}

.contact-kicker {
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.contact-copy h2 {
  max-width: 14ch;
  margin-top: 18px;
  font-size: clamp(2.35rem, 4.8vw, 4.35rem);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.contact-copy h2 .serif {
  display: block;
  padding-right: 0.04em;
}

.contact-lead {
  max-width: 52ch;
  margin-top: 22px;
  font-size: clamp(0.95rem, 1.3vw, 1.05rem);
  line-height: 1.7;
  color: var(--ink-dim);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 30px;
}

.contact-note {
  display: flex;
  gap: 10px;
  max-width: 52ch;
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  color: var(--faint);
}

.note-mark {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent-text);
}

.contact-note p {
  font-size: 11.5px;
  line-height: 1.65;
}

/* contact card */

.contact-card {
  width: 100%;
  max-width: 440px;
  justify-self: end;
  transition: transform 0.5s var(--ease-out);
}

.contact-card:hover {
  transform: translateY(-3px) rotate(0.3deg);
}

.contact-card-body {
  padding: 20px 20px 16px;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.7;
}

.cc-line {
  display: flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}

.cc-dim {
  color: #5c6a7c;
}

.cc-cmd {
  margin-top: 4px;
  color: #d8dee9;
}

.cc-last {
  margin-top: 13px;
}

.cc-prompt {
  color: #a3be8c;
}

.cc-rows {
  display: flex;
  flex-direction: column;
  margin: 12px 0 0;
  border-top: 1px solid var(--win-line);
}

.cc-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 7px 2px;
  border-bottom: 1px solid var(--win-line);
}

a.cc-row {
  transition: background-color 0.2s ease;
}

a.cc-row:hover {
  background: rgba(136, 192, 208, 0.05);
}

.cc-key {
  flex-shrink: 0;
  color: #88c0d0;
}

.cc-value {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  overflow: hidden;
  color: #a9b5c6;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}

a.cc-row .cc-value {
  color: #c3ccda;
  transition: color 0.2s ease;
}

a.cc-row:hover .cc-value {
  color: #88c0d0;
}

.cc-green {
  color: #a3be8c;
}

.cc-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #a3be8c;
  box-shadow: 0 0 6px rgba(163, 190, 140, 0.7);
}

.cc-caret {
  display: inline-block;
  width: 6px;
  height: 12px;
  background: #88c0d0;
  animation: blink 1.1s steps(1) infinite;
}

.contact-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 14px;
  border-top: 1px solid var(--win-line);
  background: rgba(0, 0, 0, 0.16);
}

.cc-copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 7px;
  border: 1px solid var(--win-line);
  border-radius: 5px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--win-dim);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.cc-copy:hover {
  color: #d8dee9;
  border-color: rgba(216, 222, 233, 0.24);
}

.cc-signal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6d7a8d;
}

.cc-signal span {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #a3be8c;
}

/* ticker */

.contact-ticker {
  position: relative;
  z-index: 2;
  overflow: hidden;
  border-top: 1px solid var(--line);
  padding: 13px 0;
  background: color-mix(in srgb, var(--bg) 22%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.contact-ticker-track {
  display: flex;
  width: max-content;
  animation: marquee 30s linear infinite;
}

.contact-ticker:hover .contact-ticker-track {
  animation-play-state: paused;
}

.contact-ticker-group {
  display: flex;
  flex-shrink: 0;
  align-items: center;
}

.ct-item {
  padding: 0 18px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}

.ct-star {
  font-size: 10px;
  color: var(--accent);
  opacity: 0.6;
}

@media (max-width: 980px) {
  .contact-main {
    grid-template-columns: minmax(0, 1fr);
  }

  .contact-card {
    max-width: 100%;
    justify-self: stretch;
  }

  .contact-copy h2 {
    max-width: 18ch;
  }
}

@media (max-width: 640px) {
  .contact-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .contact-availability {
    font-size: 10px;
  }

  .contact-copy h2 {
    font-size: clamp(2.2rem, 11.5vw, 3rem);
  }

  .contact-actions .btn {
    width: 100%;
  }

  .contact-card-body {
    padding: 16px;
    font-size: 10.5px;
  }

  .cc-row {
    gap: 12px;
  }

  .cc-value {
    max-width: 62%;
  }

  .contact-ghost {
    display: none;
  }
}
</style>
