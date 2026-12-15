<script setup>
import { sections } from '../data/content'
import { scrollToId, scrollToTop } from '../lib/scroll'
import AppIcon from './AppIcon.vue'

const emit = defineEmits(['open-palette'])

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-top">
        <button type="button" class="footer-back" @click="scrollToTop">
          <AppIcon name="arrow" :size="14" class="back-arrow" />
          Back to top
        </button>

        <nav class="footer-nav" aria-label="Footer navigation">
          <button
            v-for="section in sections"
            :key="section.id"
            type="button"
            class="footer-link"
            @click="scrollToId(section.id)"
          >
            <span>{{ section.index }}</span>
            {{ section.label }}
          </button>
        </nav>

        <button
          type="button"
          class="footer-palette"
          aria-label="Open command menu"
          @click="emit('open-palette')"
        >
          <AppIcon name="command" :size="14" />
          <span>Command menu</span>
          <kbd>Ctrl K</kbd>
        </button>
      </div>

      <div class="footer-word">
        <span class="word-text">trypezz</span>
        <span class="word-dot">.</span>
        <span class="word-glyph" aria-hidden="true">
          <svg viewBox="0 0 256 256">
            <path fill="url(#footer-grad)" d="M127.976 0c-11.397 27.936-18.27 46.21-30.959 73.315c7.78 8.245 17.329 17.846 32.837 28.69c-16.673-6.859-28.045-13.746-36.544-20.892C77.07 114.992 51.63 163.25 0 256c40.579-23.422 72.035-37.863 101.35-43.373a74.3 74.3 0 0 1-1.926-17.378l.049-1.3c.644-25.992 14.168-45.98 30.188-44.624c16.02 1.357 28.473 23.542 27.83 49.535c-.122 4.89-.674 9.596-1.638 13.96C184.851 218.49 215.97 232.894 256 256c-7.893-14.529-14.938-27.626-21.666-40.1c-10.598-8.212-21.652-18.9-44.2-30.47c15.498 4.025 26.595 8.67 35.244 13.863C156.973 71.958 151.434 55.038 127.976 0" />
            <defs>
              <linearGradient id="footer-grad" x1="0" y1="1" x2="1" y2="0">
                <stop stop-color="#88c0d0" />
                <stop offset=".55" stop-color="#8fbcbb" />
                <stop offset="1" stop-color="#b48ead" />
              </linearGradient>
            </defs>
          </svg>
        </span>
        <span class="word-note">
          <span class="status-dot"></span>
          arch btw
        </span>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">
          <span class="footer-year">© {{ year }} Trypezz</span>
          <span class="footer-sep">/</span>
          Built with Vue, Vite, and an unreasonable amount of CSS.
        </p>
        <p class="footer-promise">
          No cookies. No trackers. Just static files and opinions.
        </p>
        <span class="footer-sig">
          <span class="sig-dot"></span>
          all systems nominal
        </span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--line);
  padding-top: clamp(30px, 4vw, 46px);
  padding-bottom: 26px;
}

.footer::before {
  content: '';
  position: absolute;
  top: -30%;
  left: 50%;
  width: 72%;
  height: 120%;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, var(--glow), transparent 68%);
  opacity: 0.35;
  pointer-events: none;
}

.footer .container {
  position: relative;
  z-index: 1;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
}

.footer-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.25s ease;
}

.footer-back:hover {
  color: var(--ink);
}

.back-arrow {
  transform: rotate(-45deg);
  transition: transform 0.3s var(--ease-out);
}

.footer-back:hover .back-arrow {
  transform: rotate(-45deg) translate(2px, -2px);
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--muted);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.footer-link span {
  color: var(--faint);
}

.footer-link:hover {
  color: var(--ink);
  background: color-mix(in srgb, var(--ink) 4%, transparent);
}

.footer-link:hover span {
  color: var(--accent-text);
}

.footer-palette {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 9px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--muted);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.footer-palette:hover {
  color: var(--ink);
  border-color: var(--line-strong);
}

.footer-palette kbd {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 4px;
  border: 1px solid var(--line);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 9.5px;
  color: var(--faint);
}

.footer-word {
  display: flex;
  align-items: baseline;
  gap: 2px;
  padding: clamp(24px, 4vw, 46px) 0 clamp(28px, 5vw, 56px);
  line-height: 0.74;
  letter-spacing: -0.075em;
}

.word-text {
  background-image: linear-gradient(
    100deg,
    var(--ink) 0%,
    var(--accent) 38%,
    var(--accent-2) 68%,
    var(--ink) 100%
  );
  background-size: 220% 100%;
  background-position: 0% 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: clamp(4.4rem, 17vw, 15.5rem);
  font-weight: 600;
  /* Platz unter der Grundlinie, damit der Schwanz vom "y" nicht abgeschnitten wird.
     Der negative margin gleicht das aus, das Layout bleibt gleich. */
  padding-bottom: 0.25em;
  margin-bottom: -0.25em;
  transition: background-position 1.2s var(--ease-out);
}

.footer-word:hover .word-text {
  background-position: 100% 0;
}

.word-dot {
  font-size: clamp(4.4rem, 17vw, 15.5rem);
  font-weight: 600;
  color: var(--accent);
}

.word-glyph {
  align-self: flex-start;
  display: block;
  width: clamp(28px, 4.4vw, 58px);
  margin-left: 0.08em;
  margin-top: 0.2em;
  opacity: 0.7;
  transition: transform 0.6s var(--ease-out);
}

.footer-word:hover .word-glyph {
  transform: rotate(-8deg) translateY(-4px);
}

.word-note {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
  padding-bottom: 0.5em;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--faint);
  white-space: nowrap;
}

.word-note .status-dot {
  width: 5px;
  height: 5px;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1.6;
  color: var(--faint);
}

.footer-copy {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.footer-year {
  color: var(--ink-dim);
}

.footer-sep {
  opacity: 0.5;
}

.footer-promise {
  text-align: center;
}

.footer-sig {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.sig-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent-3);
  box-shadow: 0 0 6px color-mix(in srgb, var(--accent-3) 70%, transparent);
}

@media (max-width: 900px) {
  .footer-top {
    flex-wrap: wrap;
    gap: 14px;
  }

  .footer-nav {
    order: 3;
    width: 100%;
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .footer-promise {
    text-align: left;
  }
}

@media (max-width: 560px) {
  .footer-palette span {
    display: none;
  }

  .word-note {
    display: none;
  }

  .footer-nav {
    gap: 2px;
  }

  .footer-link {
    padding: 5px 6px;
    font-size: 10px;
  }

  .footer-word {
    padding-block: 28px 22px;
  }
}
</style>
