<script setup>
import { computed, ref } from 'vue'
import { categories, profile, projects } from '../data/content'
import { totalStars } from '../lib/stars'
import AppIcon from './AppIcon.vue'
import ProjectCard from './ProjectCard.vue'

const emit = defineEmits(['open'])

const activeFilter = ref('all')

const filtered = computed(() =>
  activeFilter.value === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter.value),
)

const counts = computed(() => ({
  testers: projects.filter((p) => p.status === 'Needs testers').length,
  progress: projects.filter((p) => p.status === 'In progress').length,
  archived: projects.filter((p) => p.status === 'Archived').length,
}))

function setFilter(id) {
  activeFilter.value = id
}
</script>

<template>
  <section id="work" class="section work">
    <div class="container">
      <div v-reveal class="section-head">
        <div class="eyebrow">
          <span class="num">02</span>
          <span class="rule"></span>
          <span>selected work</span>
        </div>
        <div class="head-row">
          <h2>Things I broke, then <span class="serif grad">rebuilt.</span></h2>
          <div class="head-aside">
            <p class="lead">
              Old games, handhelds, engines, dotfiles. Different rabbit holes, same instinct.
              Find out how it works, then make it feel right.
            </p>
            <div class="work-statusline">
              <span><i class="status-mark warn"></i>{{ counts.testers }} need testers</span>
              <span><i class="status-mark info"></i>{{ counts.progress }} in progress</span>
              <span><i class="status-mark muted"></i>{{ counts.archived }} archived</span>
            </div>
          </div>
        </div>
      </div>

      <div class="work-toolbar" v-reveal="{ delay: 80 }">
        <div class="filters" role="group" aria-label="Filter projects by category">
          <button
            v-for="category in categories"
            :key="category.id"
            type="button"
            class="filter"
            :class="{ active: activeFilter === category.id }"
            :aria-pressed="activeFilter === category.id"
            @click="setFilter(category.id)"
          >
            {{ category.label }}
            <span class="filter-count">{{ String(category.count).padStart(2, '0') }}</span>
          </button>
        </div>
        <span class="work-count" aria-live="polite">
          {{ String(filtered.length).padStart(2, '0') }} / {{ String(projects.length).padStart(2, '0') }}
          <span class="work-count-label">projects</span>
        </span>
      </div>

      <Transition name="grid" mode="out-in">
        <div :key="activeFilter" class="work-grid">
          <div
            v-for="(project, index) in filtered"
            :key="project.id"
            class="card-wrap"
            :style="{ '--i': index }"
          >
            <ProjectCard
              :project="project"
              :index="projects.findIndex((p) => p.id === project.id)"
              @open="emit('open', $event)"
            />
          </div>
        </div>
      </Transition>

      <div v-reveal class="work-foot">
        <div class="work-foot-copy">
          <span class="foot-kicker">the pile</span>
          <p>
            There is always one more half-finished experiment on GitHub.
            <span class="foot-dim">Currently: {{ totalStars }} stars across the public repos.</span>
          </p>
        </div>
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener"
          class="btn btn-ghost work-foot-btn"
        >
          <AppIcon name="github" :size="17" />
          Browse all repos
          <AppIcon name="arrow" :size="15" class="arrow" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work {
  border-top: 1px solid var(--line);
}

.head-aside {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.work-statusline {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  padding-top: 16px;
  border-top: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--faint);
}

.work-statusline span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.status-mark {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}

.status-mark.warn {
  color: var(--accent-4);
}

.status-mark.info {
  color: var(--accent);
}

.status-mark.muted {
  color: var(--faint);
}

.work-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.filter {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 11px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.03em;
  color: var(--muted);
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background-color 0.25s ease;
}

.filter:hover {
  color: var(--ink);
  background: color-mix(in srgb, var(--ink) 4%, transparent);
}

.filter.active {
  color: var(--ink);
  border-color: var(--line-strong);
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}

.filter-count {
  font-size: 10px;
  color: var(--faint);
}

.filter.active .filter-count {
  color: var(--accent-text);
}

.work-count {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-dim);
}

.work-count-label {
  margin-left: 4px;
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--faint);
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(14px, 1.8vw, 22px);
}

.card-wrap {
  min-width: 0;
  animation: card-in 0.6s var(--ease-out) both;
  animation-delay: calc(var(--i) * 55ms);
}

.grid-enter-active {
  transition: opacity 0.25s ease;
}

.grid-leave-active {
  transition: opacity 0.18s ease;
}

.grid-enter-from,
.grid-leave-to {
  opacity: 0;
}

.work-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  margin-top: clamp(32px, 4vw, 52px);
  padding-top: 26px;
  border-top: 1px solid var(--line);
}

.work-foot-copy {
  max-width: 54ch;
}

.foot-kicker {
  display: block;
  margin-bottom: 7px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.work-foot-copy p {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--ink-dim);
}

.foot-dim {
  display: block;
  margin-top: 3px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
}

.work-foot-btn {
  flex-shrink: 0;
}

@media (max-width: 900px) {
  .work-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .work-toolbar {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .work-foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
  }
}

@media (max-width: 640px) {
  .filters {
    gap: 3px;
  }

  .filter {
    height: 30px;
    padding: 0 9px;
    font-size: 10.5px;
  }

  .work-statusline {
    gap: 10px;
    font-size: 10px;
  }
}
</style>
