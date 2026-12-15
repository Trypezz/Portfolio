<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projects } from '../data/content'
import { stars } from '../lib/stars'
import { lockScroll, unlockScroll } from '../lib/scroll'
import AppIcon from './AppIcon.vue'
import ProjectVisual from './ProjectVisual.vue'

const props = defineProps({
  project: { type: Object, required: true },
})

const emit = defineEmits(['close', 'open'])

const panelEl = ref(null)
const closeEl = ref(null)
const scrollEl = ref(null)
let previousFocus = null

const projectIndex = computed(() => projects.findIndex((p) => p.id === props.project.id))
const starCount = computed(() => stars[props.project.id] ?? props.project.stars)
const nextProject = computed(() => {
  const index = projects.findIndex((p) => p.id === props.project.id)
  return projects[(index + 1) % projects.length]
})

function close() {
  emit('close')
}

function goNext() {
  emit('open', nextProject.value.id)
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }

  if (event.key !== 'Tab' || !panelEl.value) return

  const focusables = Array.from(
    panelEl.value.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null)

  if (!focusables.length) return

  const first = focusables[0]
  const last = focusables[focusables.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.project.id,
  async () => {
    await nextTick()
    if (scrollEl.value) scrollEl.value.scrollTop = 0
  },
)

onMounted(() => {
  previousFocus = document.activeElement
  lockScroll()
  window.addEventListener('keydown', onKeydown)
  nextTick(() => panelEl.value?.focus({ preventScroll: true }))
})

onBeforeUnmount(() => {
  unlockScroll()
  window.removeEventListener('keydown', onKeydown)
  if (previousFocus instanceof HTMLElement) previousFocus.focus?.()
})
</script>

<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click.self="close">
      <div
        ref="panelEl"
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabindex="-1"
      >
        <button ref="closeEl" type="button" class="modal-close" aria-label="Close case study" @click="close">
          <AppIcon name="close" :size="18" />
        </button>

        <div ref="scrollEl" class="modal-scroll" data-lenis-prevent>
          <Transition name="modal-inner" mode="out-in">
            <div :key="project.id" class="modal-inner">
              <div class="modal-art">
                <ProjectVisual :project="project" :index="projectIndex" large />
                <div class="modal-art-shade"></div>
                <div class="modal-title">
                  <div class="modal-eyebrow">
                    <span>{{ project.categoryLabel }}</span>
                    <span class="modal-sep">/</span>
                    <span class="modal-status" :class="`tone-${project.statusTone}`">
                      <span class="status-dot"></span>
                      {{ project.status }}
                    </span>
                  </div>
                  <h2 id="project-modal-title">{{ project.title }}</h2>
                  <p>{{ project.tagline }}</p>
                </div>
              </div>

              <div class="modal-body">
                <div class="modal-meta">
                  <span class="modal-lang">
                    <i :style="{ background: project.languageColor }"></i>
                    {{ project.language }}
                  </span>
                  <span class="modal-meta-item">
                    <AppIcon name="star" :size="12" />
                    {{ starCount }} stars
                  </span>
                  <span class="modal-meta-item">{{ project.repoName }}</span>
                  <span class="modal-esc">esc to close</span>
                </div>

                <div class="modal-content">
                  <div class="modal-story">
                    <span class="modal-label">the story</span>
                    <p v-for="(paragraph, index) in project.story" :key="index">
                      {{ paragraph }}
                    </p>
                    <p v-if="project.note" class="modal-note">
                      <span class="note-mark">!</span>
                      {{ project.note }}
                    </p>
                  </div>

                  <aside class="modal-side">
                    <span class="modal-label">highlights</span>
                    <ul class="modal-highlights">
                      <li v-for="highlight in project.highlights" :key="highlight">
                        <AppIcon name="check" :size="12" />
                        <span>{{ highlight }}</span>
                      </li>
                    </ul>

                    <span class="modal-label modal-label-stack">stack</span>
                    <div class="modal-stack">
                      <span v-for="tag in project.stack" :key="tag">{{ tag }}</span>
                    </div>
                  </aside>
                </div>

                <div class="modal-foot">
                  <div class="modal-links">
                    <a
                      v-for="(link, index) in project.links"
                      :key="link.label"
                      :href="link.href"
                      target="_blank"
                      rel="noopener"
                      class="modal-link"
                      :class="{ primary: index === 0 }"
                    >
                      <AppIcon :name="index === 0 ? 'github' : 'download'" :size="15" />
                      {{ link.label }}
                      <AppIcon name="external" :size="13" />
                    </a>
                  </div>

                  <button type="button" class="modal-next" @click="goNext">
                    <span class="next-label">next project</span>
                    <span class="next-title">{{ nextProject.title }}</span>
                    <AppIcon name="arrow-right" :size="16" />
                  </button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 190;
  display: grid;
  place-items: center;
  padding: clamp(12px, 3vw, 30px);
  background: rgba(7, 10, 14, 0.68);
  backdrop-filter: blur(16px) saturate(120%);
}

.modal {
  position: relative;
  width: min(980px, 100%);
  max-height: 90svh;
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: clamp(16px, 2vw, 26px);
  background: var(--bg-2);
  box-shadow: 0 60px 160px -40px rgba(0, 0, 0, 0.8);
  outline: none;
}

.modal-close {
  position: absolute;
  z-index: 20;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(216, 222, 233, 0.2);
  border-radius: 50%;
  background: rgba(15, 20, 26, 0.72);
  backdrop-filter: blur(12px);
  color: #d8dee9;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    transform 0.3s var(--ease-out);
}

.modal-close:hover {
  border-color: rgba(216, 222, 233, 0.4);
  background: rgba(191, 97, 106, 0.2);
  transform: rotate(90deg);
}

.modal-scroll {
  max-height: 90svh;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.modal-inner {
  min-height: 100%;
}

.modal-art {
  position: relative;
  overflow: hidden;
}

.modal-art-shade {
  position: absolute;
  inset: 0;
  z-index: 3;
  background:
    linear-gradient(180deg, rgba(10, 13, 18, 0.05) 30%, rgba(10, 13, 18, 0.88) 100%),
    linear-gradient(90deg, rgba(10, 13, 18, 0.45), transparent 45%);
  pointer-events: none;
}

.modal-title {
  position: absolute;
  z-index: 4;
  left: clamp(20px, 4vw, 38px);
  right: clamp(64px, 8vw, 90px);
  bottom: clamp(20px, 3.4vw, 32px);
  color: #eceff4;
  text-shadow: 0 2px 22px rgba(8, 11, 16, 0.82);
}

.modal-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(216, 222, 233, 0.62);
}

.modal-sep {
  color: rgba(216, 222, 233, 0.3);
}

.modal-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: rgba(216, 222, 233, 0.75);
}

.modal-status .status-dot {
  width: 4px;
  height: 4px;
  animation: none;
  background: currentColor;
}

.modal-status.tone-warn {
  color: #ebcb8b;
}

.modal-status.tone-ok {
  color: #a3be8c;
}

.modal-status.tone-info {
  color: #88c0d0;
}

.modal-status.tone-muted {
  color: #8b99ad;
}

.modal-title h2 {
  margin-top: 10px;
  font-size: clamp(2rem, 4.4vw, 3.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}

.modal-title p {
  max-width: 52ch;
  margin-top: 9px;
  font-size: clamp(12.5px, 1.4vw, 14.5px);
  color: rgba(216, 222, 233, 0.72);
}

.modal-body {
  padding: clamp(20px, 3.4vw, 38px);
}

.modal-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--faint);
}

.modal-lang,
.modal-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.modal-lang {
  color: var(--ink-dim);
}

.modal-lang i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.modal-esc {
  margin-left: auto;
  color: var(--faint);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.modal-content {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(250px, 0.7fr);
  gap: clamp(28px, 4vw, 52px);
  padding: clamp(24px, 3.4vw, 38px) 0;
}

.modal-label {
  display: block;
  margin-bottom: 15px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.modal-story p {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ink-dim);
}

.modal-story p + p {
  margin-top: 15px;
}

.modal-story p:first-of-type {
  color: var(--ink);
  font-size: 15.5px;
}

.modal-note {
  display: flex;
  gap: 10px;
  margin-top: 22px;
  padding: 13px 15px;
  border: 1px solid color-mix(in srgb, var(--accent-4) 24%, var(--line));
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent-4) 6%, transparent);
  font-family: var(--font-mono);
  font-size: 11px !important;
  line-height: 1.7 !important;
  color: var(--muted) !important;
}

.note-mark {
  flex-shrink: 0;
  color: var(--accent-4);
}

.modal-highlights {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-highlights li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ink-dim);
}

.modal-highlights svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--accent-3);
}

.modal-label-stack {
  margin-top: 28px;
}

.modal-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.modal-stack span {
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: color-mix(in srgb, var(--surface) 35%, transparent);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.modal-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.modal-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.modal-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 38px;
  padding: 0 13px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--ink-dim);
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background-color 0.25s ease;
}

.modal-link:hover {
  color: var(--ink);
  border-color: var(--line-strong);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.modal-link.primary {
  border-color: color-mix(in srgb, var(--accent) 30%, var(--line));
  background: color-mix(in srgb, var(--accent) 7%, transparent);
  color: var(--ink);
}

.modal-link.primary:hover {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
  background: color-mix(in srgb, var(--accent) 12%, transparent);
}

.modal-next {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: right;
  color: var(--ink-dim);
}

.next-label {
  font-family: var(--font-mono);
  font-size: 9.5px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--faint);
}

.next-title {
  font-size: 13px;
  transition: color 0.2s ease;
}

.modal-next svg {
  position: absolute;
  opacity: 0;
}

.modal-next:hover .next-title {
  color: var(--accent-text);
}

.modal-next:hover svg {
  opacity: 1;
}

.modal-next {
  position: relative;
  padding-right: 0;
  transition: padding-right 0.3s var(--ease-out);
}

.modal-next:hover {
  padding-right: 24px;
}

.modal-next svg {
  right: 0;
  bottom: 1px;
  transition:
    opacity 0.2s ease,
    transform 0.3s var(--ease-out);
}

.modal-next:hover svg {
  transform: translateX(2px);
}

.modal-inner-enter-active {
  transition:
    opacity 0.28s ease,
    transform 0.35s var(--ease-out);
}

.modal-inner-leave-active {
  transition: opacity 0.14s ease;
}

.modal-inner-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.modal-inner-leave-to {
  opacity: 0;
}

@media (max-width: 820px) {
  .modal-content {
    grid-template-columns: minmax(0, 1fr);
  }

  .modal-side {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0 24px;
  }

  .modal-side .modal-label {
    grid-column: auto;
  }

  .modal-label-stack {
    margin-top: 0;
  }

  .modal-stack {
    align-content: start;
  }

  .modal-foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }

  .modal-next {
    align-items: flex-start;
    text-align: left;
  }
}

@media (max-width: 560px) {
  .modal-backdrop {
    padding: 0;
  }

  .modal {
    max-height: 100svh;
    border-radius: 0;
    border: 0;
  }

  .modal-scroll {
    max-height: 100svh;
  }

  .modal-art {
    aspect-ratio: 16 / 10;
  }

  .modal-close {
    top: 10px;
    right: 10px;
  }

  .modal-title {
    right: 20px;
  }

  .modal-meta {
    gap: 10px;
    font-size: 10px;
  }

  .modal-esc {
    display: none;
  }

  .modal-side {
    grid-template-columns: minmax(0, 1fr);
  }

  .modal-label-stack {
    margin-top: 24px;
  }

  .modal-story p {
    font-size: 14px;
  }
}
</style>
