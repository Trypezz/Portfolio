<script setup>
import { computed, ref } from 'vue'
import { stars } from '../lib/stars'
import AppIcon from './AppIcon.vue'
import ProjectVisual from './ProjectVisual.vue'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
})

const emit = defineEmits(['open'])

const cardEl = ref(null)
const number = computed(() => String(props.index + 1).padStart(2, '0'))
const starCount = computed(() => stars[props.project.id] ?? props.project.stars)

function onMove(event) {
  const el = cardEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
  el.style.setProperty('--ry', `${(x - 0.5) * 1.2}deg`)
  el.style.setProperty('--rx', `${(0.5 - y) * 1.2}deg`)
}

function onLeave() {
  cardEl.value?.style.setProperty('--rx', '0deg')
  cardEl.value?.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <button
    ref="cardEl"
    type="button"
    class="project-card"
    :style="{ '--project-accent': project.accent }"
    :aria-label="`Open case study: ${project.title}`"
    @click="emit('open', project.id)"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <div class="card-art">
      <ProjectVisual :project="project" :index="index" />
      <div class="card-top">
        <div class="card-top-left">
          <span class="card-num">{{ number }}</span>
          <span class="card-cat">{{ project.categoryLabel }}</span>
        </div>
        <span class="card-stars">
          <AppIcon name="star" :size="11" />
          {{ starCount }}
        </span>
      </div>
      <span class="card-open">
        Open case study
        <AppIcon name="arrow" :size="13" />
      </span>
    </div>

    <div class="card-body">
      <div class="card-heading">
        <h3>{{ project.title }}</h3>
        <span class="card-status" :class="`tone-${project.statusTone}`">
          <span class="status-dot"></span>
          {{ project.status }}
        </span>
      </div>

      <p class="card-desc">{{ project.short }}</p>

      <div class="card-meta">
        <span class="card-lang">
          <i :style="{ background: project.languageColor }"></i>
          {{ project.language }}
        </span>
        <span class="card-meta-sep">/</span>
        <span class="card-tags">{{ project.stack.slice(0, 2).join(' · ') }}</span>
        <span class="card-go">
          <AppIcon name="arrow" :size="15" />
        </span>
      </div>
    </div>

    <span class="card-spot" aria-hidden="true"></span>
  </button>
</template>

<style scoped>
.project-card {
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  background: var(--card);
  text-align: left;
  transform: perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition:
    transform 0.35s var(--ease-out),
    border-color 0.35s ease,
    box-shadow 0.45s ease,
    background-color 0.35s ease;
}

.project-card:hover {
  border-color: color-mix(in srgb, var(--accent) 30%, var(--line));
  box-shadow:
    0 30px 80px -40px rgba(0, 0, 0, 0.55),
    0 0 0 1px color-mix(in srgb, var(--accent) 8%, transparent);
  background: color-mix(in srgb, var(--card) 70%, var(--surface));
}

.project-card:active {
  transform: perspective(1200px) scale(0.995);
}

.card-art {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

.card-top {
  position: absolute;
  z-index: 8;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;
}

.card-top-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-num,
.card-cat,
.card-stars {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border: 1px solid rgba(216, 222, 233, 0.14);
  border-radius: 6px;
  background: rgba(15, 20, 26, 0.62);
  backdrop-filter: blur(10px);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(216, 222, 233, 0.72);
}

.card-num {
  color: var(--project-accent, #88c0d0);
}

.card-stars {
  color: rgba(235, 203, 139, 0.8);
}

.card-open {
  position: absolute;
  z-index: 8;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border: 1px solid rgba(216, 222, 233, 0.17);
  border-radius: 999px;
  background: rgba(15, 20, 26, 0.78);
  backdrop-filter: blur(10px);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #eceff4;
  opacity: 0;
  transform: translateY(7px);
  transition:
    opacity 0.3s ease,
    transform 0.35s var(--ease-out),
    border-color 0.3s ease;
  pointer-events: none;
}

.project-card:hover .card-open,
.project-card:focus-visible .card-open {
  opacity: 1;
  transform: translateY(0);
  border-color: rgba(136, 192, 208, 0.45);
}

.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: clamp(17px, 2vw, 22px);
}

.card-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
}

.card-heading h3 {
  font-size: clamp(1.16rem, 1.65vw, 1.36rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.2;
  transition: color 0.25s ease;
}

.project-card:hover .card-heading h3 {
  color: var(--accent-text);
}

.card-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
  margin-top: 2px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}

.card-status .status-dot {
  width: 4px;
  height: 4px;
  animation: none;
  background: currentColor;
  box-shadow: none;
}

.tone-warn {
  color: var(--accent-4);
}

.tone-ok {
  color: var(--accent-3);
}

.tone-info {
  color: var(--accent);
}

.tone-muted {
  color: var(--faint);
}

.card-desc {
  display: -webkit-box;
  overflow: hidden;
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--muted);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 18px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.03em;
  color: var(--faint);
}

.card-lang {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink-dim);
}

.card-lang i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.card-meta-sep {
  opacity: 0.5;
}

.card-tags {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-go {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-left: auto;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--muted);
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.35s var(--ease-out),
    background-color 0.25s ease;
}

.project-card:hover .card-go {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--line));
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  color: var(--accent-text);
  transform: rotate(45deg);
}

.card-spot {
  position: absolute;
  z-index: 7;
  inset: 0;
  background: radial-gradient(
    300px circle at var(--mx) var(--my),
    color-mix(in srgb, var(--accent) 7%, transparent),
    transparent 65%
  );
  opacity: 0;
  transition: opacity 0.35s ease;
  pointer-events: none;
}

.project-card:hover .card-spot {
  opacity: 1;
}

@media (max-width: 640px) {
  .card-cat {
    display: none;
  }

  .card-open {
    display: none;
  }

  .card-heading {
    flex-direction: column;
    gap: 7px;
  }

  .card-status {
    margin-top: 0;
  }

  .card-body {
    padding: 16px;
  }
}
</style>
