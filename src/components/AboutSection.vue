<script setup>
import { profile } from '../data/content'
import { useBerlinTime } from '../composables/useBerlinTime'
import AppIcon from './AppIcon.vue'

const { time } = useBerlinTime()
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <div v-reveal class="section-head">
        <div class="eyebrow">
          <span class="num">01</span>
          <span class="rule"></span>
          <span>whoami</span>
        </div>
        <div class="head-row">
          <h2>Taste is a <span class="serif grad">feature.</span></h2>
          <p class="lead">
            I romanticize well-designed systems. If something feels wrong, I rewrite it.
            Superficial solutions physically pain me. Depth over convenience, every time.
          </p>
        </div>
      </div>

      <div class="about-grid">
        <div class="about-main">
          <div v-reveal class="about-lede">
            <p>
              By day I write Spring Boot services, wrestle Kubernetes, and ship Vue.
              By night I am in Ghidra patching a 25-year-old RTS, or pushing opcodes
              through a partial Game Boy CPU.
            </p>
            <p class="about-coda serif">One pays in money. The other pays in dopamine.</p>
          </div>

          <div class="principles">
            <article
              v-for="(principle, index) in profile.principles"
              :key="principle.index"
              v-reveal="{ delay: index * 70 }"
              class="principle"
            >
              <span class="principle-index">{{ principle.index }}</span>
              <h3>{{ principle.title }}</h3>
              <p>{{ principle.body }}</p>
            </article>
          </div>

          <div v-reveal class="about-note">
            <span class="note-mark">//</span>
            <p>
              The side projects are not abandoned. They are waiting for a very specific
              burst of motivation at an unreasonable hour.
            </p>
          </div>
        </div>

        <aside v-reveal="{ delay: 120 }" class="operator">
          <div class="operator-top">
            <div class="avatar-wrap">
              <img :src="profile.avatar" alt="Trypezz avatar" loading="lazy" />
              <span class="avatar-status"></span>
            </div>
            <div class="operator-id">
              <span class="operator-label">operator.profile</span>
              <h3>{{ profile.name }}</h3>
              <p>@{{ profile.handle }} · {{ profile.role }}</p>
            </div>
            <span class="operator-arch">
              <AppIcon name="check" :size="11" />
              arch
            </span>
          </div>

          <div class="operator-status">
            <span class="status-dot"></span>
            <span>{{ profile.status }}</span>
            <span class="operator-time">{{ time }} Berlin</span>
          </div>

          <dl class="operator-rows">
            <div>
              <dt>location</dt>
              <dd>{{ profile.location }}</dd>
            </div>
            <div>
              <dt>os</dt>
              <dd>Arch Linux, btw</dd>
            </div>
            <div>
              <dt>editor</dt>
              <dd>Neovim</dd>
            </div>
            <div>
              <dt>shell</dt>
              <dd>zsh</dd>
            </div>
          </dl>

          <div class="exploring">
            <span class="operator-label">currently exploring</span>
            <ul>
              <li v-for="(item, index) in profile.exploring" :key="item">
                <span class="explore-index">0{{ index + 1 }}</span>
                <span>{{ item }}</span>
                <AppIcon name="arrow" :size="12" class="explore-arrow" />
              </li>
            </ul>
          </div>

          <div class="operator-foot">
            <a :href="profile.github" target="_blank" rel="noopener" class="link-underline">
              <AppIcon name="github" :size="13" />
              GitHub
            </a>
            <a :href="profile.discord" target="_blank" rel="noopener" class="link-underline">
              <AppIcon name="discord" :size="14" />
              Discord
            </a>
            <span class="operator-uptime">uptime 3 AM</span>
          </div>
        </aside>
      </div>

      <div class="about-bottom">
        <blockquote v-reveal class="quote">
          <div class="quote-label">
            <AppIcon name="sparkle" :size="13" />
            no finish line
          </div>
          <p class="quote-text serif">{{ profile.quote }}</p>
          <footer class="quote-source">
            <span>//</span>
            {{ profile.quoteSource }}
          </footer>
        </blockquote>

        <div v-reveal="{ delay: 100 }" class="win log-win">
          <div class="win-bar">
            <div class="win-dots" aria-hidden="true">
              <span style="background: #bf616a"></span>
              <span style="background: #ebcb8b"></span>
              <span style="background: #a3be8c"></span>
            </div>
            <span class="win-title">rabbit_hole.log</span>
            <span class="win-status"><span class="status-dot"></span> tail -f</span>
          </div>
          <div class="log-body">
            <div v-for="entry in profile.log" :key="entry.time" class="log-line">
              <span class="log-time">{{ entry.time }}</span>
              <span class="log-text">{{ entry.text }}</span>
            </div>
            <div class="log-line log-cursor-line">
              <span class="log-time">...</span>
              <span class="log-cursor">_</span>
            </div>
          </div>
          <div class="log-foot">
            <span>12 days without a full night of sleep</span>
            <span class="log-foot-status">still going</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  border-top: 1px solid var(--line);
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.14fr) minmax(330px, 0.86fr);
  gap: clamp(36px, 5vw, 76px);
  align-items: start;
}

.about-main {
  min-width: 0;
}

.about-lede p {
  max-width: 32ch;
  font-size: clamp(1.45rem, 2.5vw, 2.1rem);
  line-height: 1.32;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.about-coda {
  margin-top: 18px;
  font-size: clamp(1.45rem, 2.5vw, 2.1rem);
  line-height: 1.25;
  color: var(--accent-text);
}

.principles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: clamp(34px, 4.5vw, 54px);
  border-top: 1px solid var(--line);
  border-left: 1px solid var(--line);
}

.principle {
  position: relative;
  padding: clamp(20px, 2.4vw, 28px);
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  transition: background-color 0.35s ease;
}

.principle:hover {
  background: color-mix(in srgb, var(--accent) 4%, transparent);
}

.principle-index {
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  color: var(--accent-text);
}

.principle h3 {
  margin-top: 14px;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.3;
}

.principle p {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--muted);
}

.about-note {
  display: flex;
  gap: 12px;
  max-width: 58ch;
  margin-top: 26px;
  color: var(--faint);
}

.note-mark {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent-text);
}

.about-note p {
  font-size: 12.5px;
  line-height: 1.65;
}

/* operator card */

.operator {
  position: sticky;
  top: calc(var(--header-h) + 26px);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background:
    radial-gradient(ellipse 120% 60% at 20% 0%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 70%),
    var(--card);
  backdrop-filter: blur(18px);
  box-shadow: var(--shadow);
}

.operator-top {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 20px 20px 17px;
}

.avatar-wrap {
  position: relative;
  flex-shrink: 0;
  width: 58px;
  height: 58px;
}

.avatar-wrap img {
  width: 100%;
  height: 100%;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  object-fit: cover;
  filter: saturate(0.9);
}

.avatar-status {
  position: absolute;
  right: 1px;
  bottom: 2px;
  width: 10px;
  height: 10px;
  border: 2px solid var(--card-solid);
  border-radius: 50%;
  background: var(--accent-3);
}

.operator-id {
  min-width: 0;
}

.operator-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--faint);
}

.operator-id h3 {
  margin-top: 5px;
  font-size: 1.2rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1;
}

.operator-id p {
  margin-top: 5px;
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.operator-arch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  height: 22px;
  padding: 0 8px;
  border: 1px solid color-mix(in srgb, var(--accent) 25%, var(--line));
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--accent-text);
}

.operator-status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 20px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: color-mix(in srgb, var(--bg) 16%, transparent);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink-dim);
}

.operator-time {
  margin-left: auto;
  font-size: 10px;
  color: var(--faint);
  white-space: nowrap;
}

.operator-rows {
  margin: 12px 20px 0;
}

.operator-rows > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  padding: 7px 0;
  border-bottom: 1px solid var(--line);
}

.operator-rows dt {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--faint);
}

.operator-rows dd {
  margin: 0;
  font-size: 12px;
  color: var(--ink-dim);
  text-align: right;
}

.exploring {
  padding: 20px;
}

.exploring ul {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 10px;
}

.exploring li {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 0;
  font-size: 12.5px;
  color: var(--ink-dim);
  transition:
    color 0.25s ease,
    transform 0.3s var(--ease-out);
}

.exploring li:hover {
  color: var(--ink);
  transform: translateX(3px);
}

.explore-index {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.explore-arrow {
  margin-left: auto;
  color: var(--faint);
}

.operator-foot {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 20px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg) 14%, transparent);
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
}

.operator-foot a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-dim);
  transition: color 0.2s ease;
}

.operator-foot a:hover {
  color: var(--accent-text);
}

.operator-uptime {
  margin-left: auto;
  color: var(--faint);
  white-space: nowrap;
}

/* quote + log */

.about-bottom {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(36px, 5vw, 76px);
  align-items: center;
  margin-top: clamp(66px, 9vw, 118px);
}

.quote {
  position: relative;
  padding-left: clamp(18px, 2.4vw, 30px);
  border-left: 1px solid var(--line-strong);
}

.quote-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.quote-text {
  max-width: 19ch;
  margin-top: 18px;
  font-size: clamp(1.75rem, 3.25vw, 2.9rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.quote-source {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--faint);
}

.quote-source span {
  color: var(--accent);
}

.log-win {
  width: 100%;
}

.log-body {
  padding: 18px 20px 16px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  line-height: 1.75;
}

.log-line {
  display: flex;
  gap: 12px;
  padding: 4px 0;
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity 0.45s ease,
    transform 0.45s var(--ease-out);
}

.log-win.is-visible .log-line {
  opacity: 1;
  transform: none;
}

.log-win.is-visible .log-line:nth-child(1) {
  transition-delay: 0.2s;
}

.log-win.is-visible .log-line:nth-child(2) {
  transition-delay: 0.36s;
}

.log-win.is-visible .log-line:nth-child(3) {
  transition-delay: 0.52s;
}

.log-win.is-visible .log-line:nth-child(4) {
  transition-delay: 0.68s;
}

.log-win.is-visible .log-line:nth-child(5) {
  transition-delay: 0.84s;
}

.log-time {
  flex-shrink: 0;
  color: #5e81ac;
}

.log-text {
  color: #a9b5c6;
}

.log-cursor-line {
  color: var(--win-dim);
}

.log-cursor {
  color: #88c0d0;
  animation: blink 1.1s steps(1) infinite;
}

.log-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 9px 20px;
  border-top: 1px solid var(--win-line);
  background: rgba(0, 0, 0, 0.14);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--win-dim);
}

.log-foot-status {
  color: #a3be8c;
}

@media (max-width: 1000px) {
  .about-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .operator {
    position: relative;
    top: auto;
    max-width: 560px;
  }

  .about-bottom {
    grid-template-columns: minmax(0, 1fr);
    gap: 44px;
  }

  .quote-text {
    max-width: 26ch;
  }
}

@media (max-width: 640px) {
  .principles {
    grid-template-columns: minmax(0, 1fr);
  }

  .about-lede p {
    max-width: 100%;
  }

  .quote {
    padding-left: 18px;
  }

  .quote-text {
    max-width: 100%;
  }

  .log-body {
    font-size: 10.5px;
    padding: 15px 16px;
  }

  .log-line {
    gap: 10px;
  }

  .operator-uptime {
    display: none;
  }

  .log-foot span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
