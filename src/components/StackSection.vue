<script setup>
import { computed, ref } from 'vue'
import { interests, shifts } from '../data/content'
import AppIcon from './AppIcon.vue'

const active = ref('day')

const current = computed(() => shifts.find((shift) => shift.id === active.value) || shifts[0])
const currentIndex = computed(() => shifts.findIndex((shift) => shift.id === current.value.id))

const fetchRows = [
  ['OS', 'Arch Linux x86_64'],
  ['WM', 'Hyprland'],
  ['Shell', 'zsh'],
  ['Editor', 'Neovim'],
  ['Terminal', 'Kitty'],
  ['Theme', 'Dark, obviously'],
  ['Uptime', 'since the last rabbit hole'],
]
</script>

<template>
  <section id="stack" class="section stack">
    <div class="container">
      <div v-reveal class="section-head">
        <div class="eyebrow">
          <span class="num">04</span>
          <span class="rule"></span>
          <span>the stack</span>
        </div>
        <div class="head-row">
          <h2>Two shifts, one <span class="serif grad">nervous system.</span></h2>
          <p class="lead">
            The day job keeps services alive. The night shift keeps curiosity alive.
            Same person, different debugger.
          </p>
        </div>
      </div>

      <div class="stack-grid">
        <div v-reveal class="win fetch-win">
          <div class="win-bar">
            <div class="win-dots" aria-hidden="true">
              <span style="background: #bf616a"></span>
              <span style="background: #ebcb8b"></span>
              <span style="background: #a3be8c"></span>
            </div>
            <span class="win-title">trypezz@arch: ~</span>
            <span class="win-status"><span class="status-dot"></span> neofetch</span>
          </div>

          <div class="fetch-body">
            <div class="fetch-brand">
              <svg class="fetch-mark" viewBox="0 0 256 256" aria-hidden="true">
                <path fill="url(#fetch-grad)" d="M127.976 0c-11.397 27.936-18.27 46.21-30.959 73.315c7.78 8.245 17.329 17.846 32.837 28.69c-16.673-6.859-28.045-13.746-36.544-20.892C77.07 114.992 51.63 163.25 0 256c40.579-23.422 72.035-37.863 101.35-43.373a74.3 74.3 0 0 1-1.926-17.378l.049-1.3c.644-25.992 14.168-45.98 30.188-44.624c16.02 1.357 28.473 23.542 27.83 49.535c-.122 4.89-.674 9.596-1.638 13.96C184.851 218.49 215.97 232.894 256 256c-7.893-14.529-14.938-27.626-21.666-40.1c-10.598-8.212-21.652-18.9-44.2-30.47c15.498 4.025 26.595 8.67 35.244 13.863C156.973 71.958 151.434 55.038 127.976 0" />
                <defs>
                  <linearGradient id="fetch-grad" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" style="stop-color: var(--accent)" />
                    <stop offset="0.55" style="stop-color: var(--accent-3)" />
                    <stop offset="1" style="stop-color: var(--accent-2)" />
                  </linearGradient>
                </defs>
              </svg>
              <span class="fetch-user">trypezz</span>
              <span class="fetch-at">@arch</span>
              <span class="fetch-rule"></span>
            </div>

            <dl class="fetch-rows">
              <div v-for="[key, value] in fetchRows" :key="key" class="fetch-row">
                <dt>{{ key }}</dt>
                <dd>{{ value }}</dd>
              </div>
            </dl>
          </div>

          <div class="fetch-foot">
            <span class="fetch-swatches" aria-hidden="true">
              <i style="background: #88c0d0"></i>
              <i style="background: #a3be8c"></i>
              <i style="background: #ebcb8b"></i>
              <i style="background: #b48ead"></i>
              <i style="background: #bf616a"></i>
            </span>
            <span>dark // 16 colors, zero regrets</span>
          </div>
        </div>

        <div v-reveal="{ delay: 100 }" class="shift-panel">
          <div class="shift-ghost" aria-hidden="true">{{ current.id === 'day' ? 'DAY' : 'NIGHT' }}</div>

          <div class="shift-tabs" role="tablist" aria-label="Day job and night shift stack">
            <button v-for="(shift, index) in shifts" :id="`shift-tab-${shift.id}`" :key="shift.id" type="button"
              role="tab" class="shift-tab" :class="{ active: active === shift.id }" :aria-selected="active === shift.id"
              :aria-controls="`shift-panel-${shift.id}`" @click="active = shift.id">
              <span class="tab-icon">
                <AppIcon :name="shift.id === 'day' ? 'sun' : 'moon'" :size="15" />
              </span>
              <span class="tab-text">
                <span class="tab-label">{{ shift.label }}</span>
                <span class="tab-kicker">{{ shift.id === 'day' ? 'pays the bills' : 'pays in happiness' }}</span>
              </span>
              <span class="tab-index">0{{ index + 1 }}</span>
            </button>
          </div>

          <div class="shift-content">
            <div :id="`shift-panel-${current.id}`" :key="current.id" class="shift-body" role="tabpanel"
              :aria-labelledby="`shift-tab-${current.id}`">
              <div class="shift-head">
                <div>
                  <span class="shift-kicker">{{ current.kicker }}</span>
                  <h3>{{ current.title }}</h3>
                </div>
                <span class="shift-counter">0{{ currentIndex + 1 }} <span>/ 02</span></span>
              </div>

              <p class="shift-blurb">{{ current.blurb }}</p>

              <div class="shift-items">
                <div v-for="(item, index) in current.items" :key="item.name" class="shift-item"
                  :style="{ '--i': index }">
                  <span class="shift-icon">
                    <AppIcon :name="item.icon" :size="17" />
                  </span>
                  <span class="shift-item-copy">
                    <strong>{{ item.name }}</strong>
                    <span>{{ item.note }}</span>
                  </span>
                  <span class="shift-index">0{{ index + 1 }}</span>
                </div>
              </div>

              <div class="shift-note">
                <AppIcon name="sparkle" :size="13" />
                <p>{{ current.note }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-reveal class="interests">
        <div class="interests-head">
          <span class="interests-kicker">also into</span>
          <span class="interests-line"></span>
          <span class="interests-note">ask me about the Game Boy PPU. or don't. I will anyway.</span>
        </div>
        <div class="interest-chips">
          <span v-for="(interest, index) in interests" :key="interest" class="interest-chip">
            <span class="interest-index">{{ String(index + 1).padStart(2, '0') }}</span>
            {{ interest }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack {
  border-top: 1px solid var(--line);
}

.stack-grid {
  display: grid;
  grid-template-columns: minmax(300px, 0.82fr) minmax(0, 1.18fr);
  gap: clamp(18px, 2.4vw, 28px);
  align-items: stretch;
}

/* neofetch */

.fetch-win {
  display: flex;
  flex-direction: column;
}

.fetch-body {
  flex: 1;
  padding: clamp(20px, 2.6vw, 30px);
}

.fetch-brand {
  display: flex;
  align-items: baseline;
  gap: 2px;
  flex-wrap: wrap;
}

.fetch-mark {
  align-self: center;
  width: 46px;
  height: 46px;
  margin-right: 10px;
  filter: drop-shadow(0 0 18px color-mix(in srgb, var(--accent) 40%, transparent));
}

.fetch-user {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  color: #a3be8c;
}

.fetch-at {
  font-family: var(--font-mono);
  font-size: 14px;
  color: #8b99ad;
}

.fetch-rule {
  width: 100%;
  height: 1px;
  margin-top: 14px;
  background: var(--win-line);
}

.fetch-rows {
  margin-top: 14px;
}

.fetch-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 6px 0;
}

.fetch-row dt {
  flex-shrink: 0;
  width: 74px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.02em;
  color: #88c0d0;
}

.fetch-row dd {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11.5px;
  line-height: 1.5;
  color: #c3ccda;
}

.fetch-foot {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 16px;
  border-top: 1px solid var(--win-line);
  background: rgba(0, 0, 0, 0.14);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--win-dim);
}

.fetch-swatches {
  display: flex;
  gap: 4px;
}

.fetch-swatches i {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}

/* shift panel */

.shift-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background:
    radial-gradient(ellipse 100% 90% at 100% 0%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 68%),
    var(--card);
  backdrop-filter: blur(16px);
  box-shadow: var(--shadow);
}

.shift-ghost {
  position: absolute;
  z-index: 0;
  right: -1%;
  bottom: -9%;
  font-family: var(--font-mono);
  font-size: clamp(7rem, 17vw, 15rem);
  font-weight: 600;
  line-height: 0.75;
  letter-spacing: -0.09em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in srgb, var(--ink) 7%, transparent);
  pointer-events: none;
  user-select: none;
}

.shift-tabs {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-bottom: 1px solid var(--line);
}

.shift-tab {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 15px clamp(16px, 2vw, 22px);
  border: 0;
  border-right: 1px solid var(--line);
  background: transparent;
  text-align: left;
  transition: background-color 0.3s ease;
}

.shift-tab:last-child {
  border-right: 0;
}

.shift-tab:hover {
  background: color-mix(in srgb, var(--ink) 3%, transparent);
}

.shift-tab.active {
  background: color-mix(in srgb, var(--accent) 7%, transparent);
}

.tab-icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border: 1px solid var(--line);
  border-radius: 9px;
  color: var(--muted);
  transition:
    color 0.3s ease,
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.shift-tab.active .tab-icon {
  border-color: color-mix(in srgb, var(--accent) 34%, var(--line));
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  color: var(--accent-text);
}

.tab-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.tab-label {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--ink-dim);
  transition: color 0.25s ease;
}

.shift-tab.active .tab-label {
  color: var(--ink);
}

.tab-kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--faint);
  white-space: nowrap;
}

.tab-index {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.shift-tab.active .tab-index {
  color: var(--accent-text);
}

.shift-content {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 330px;
  padding: clamp(20px, 2.8vw, 32px);
}

.shift-body {
  display: flex;
  flex-direction: column;
  height: 100%;
  animation: shift-body-in 0.45s var(--ease-out) both;
}

@keyframes shift-body-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.shift-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.shift-kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.shift-head h3 {
  margin-top: 9px;
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1;
}

.shift-counter {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-dim);
}

.shift-counter span {
  color: var(--faint);
}

.shift-blurb {
  max-width: 48ch;
  margin-top: 14px;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--muted);
}

.shift-items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: clamp(20px, 2.6vw, 28px);
  border-top: 1px solid var(--line);
  border-left: 1px solid var(--line);
}

.shift-item {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  padding: 13px 14px;
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg) 10%, transparent);
  animation: shift-item-in 0.5s var(--ease-out) both;
  animation-delay: calc(0.05s + var(--i) * 0.06s);
}

@keyframes shift-item-in {
  from {
    opacity: 0;
    transform: translateY(7px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.shift-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--accent-text);
  background: color-mix(in srgb, var(--accent) 6%, transparent);
}

.shift-item-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.shift-item-copy strong {
  overflow: hidden;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--ink);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.shift-item-copy span {
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--faint);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.shift-index {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.shift-note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-top: auto;
  padding-top: clamp(18px, 2.4vw, 26px);
  color: var(--faint);
}

.shift-note svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--accent-4);
}

.shift-note p {
  font-family: var(--font-mono);
  font-size: 10.5px;
  line-height: 1.6;
}

/* interests */

.interests {
  margin-top: clamp(32px, 4.6vw, 58px);
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.interests-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.interests-kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent-text);
  white-space: nowrap;
}

.interests-line {
  flex: 1;
  height: 1px;
  background: var(--line);
}

.interests-note {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
  white-space: nowrap;
}

.interest-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 16px;
}

.interest-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: color-mix(in srgb, var(--surface) 28%, transparent);
  font-size: 12px;
  color: var(--ink-dim);
  transition:
    border-color 0.25s ease,
    background-color 0.25s ease,
    color 0.25s ease,
    transform 0.3s var(--ease-out);
}

.interest-chip:hover {
  border-color: color-mix(in srgb, var(--accent) 38%, var(--line));
  background: color-mix(in srgb, var(--accent) 6%, transparent);
  color: var(--ink);
  transform: translateY(-2px);
}

.interest-index {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

@media (max-width: 980px) {
  .stack-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .fetch-win {
    max-width: none;
  }

  .fetch-body {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 20px;
  }

  .fetch-brand {
    justify-content: center;
    max-width: 150px;
  }

  .fetch-rule {
    display: none;
  }

  .fetch-rows {
    margin-top: 0;
  }
}

@media (max-width: 640px) {
  .fetch-body {
    display: block;
  }

  .fetch-brand {
    justify-content: flex-start;
    max-width: none;
  }

  .fetch-mark {
    width: 42px;
    height: 42px;
  }

  .fetch-rows {
    margin-top: 14px;
  }

  .shift-tabs {
    grid-template-columns: minmax(0, 1fr);
  }

  .shift-tab {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .shift-tab:last-child {
    border-bottom: 0;
  }

  .tab-kicker {
    display: none;
  }

  .shift-items {
    grid-template-columns: minmax(0, 1fr);
  }

  .shift-item {
    padding: 11px 12px;
  }

  .interests-head {
    flex-wrap: wrap;
    gap: 8px;
  }

  .interests-line {
    display: none;
  }

  .interests-note {
    white-space: normal;
  }

  .interest-chip {
    font-size: 11px;
    padding: 6px 10px;
  }
}
</style>
