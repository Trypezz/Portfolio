<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { lockScroll, unlockScroll } from '../lib/scroll'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  actions: { type: Array, required: true },
})

const emit = defineEmits(['close'])

const query = ref('')
const activeIndex = ref(0)
const inputEl = ref(null)
const listEl = ref(null)
let previousFocus = null

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.actions
  return props.actions.filter((action) =>
    `${action.label} ${action.hint || ''} ${action.keywords || ''}`.toLowerCase().includes(q),
  )
})

const grouped = computed(() => {
  const groups = []
  let index = 0
  for (const action of filtered.value) {
    let group = groups.find((g) => g.name === action.group)
    if (!group) {
      group = { name: action.group, items: [] }
      groups.push(group)
    }
    group.items.push({ ...action, flatIndex: index })
    index += 1
  }
  return groups
})

const total = computed(() => filtered.value.length)

function scrollActive() {
  nextTick(() => {
    listEl.value
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' })
  })
}

function move(delta) {
  if (!total.value) return
  activeIndex.value = (activeIndex.value + delta + total.value) % total.value
  scrollActive()
}

function run(action) {
  action.run?.()
  emit('close')
}

function onKeydown(event) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    move(1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    move(-1)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const action = filtered.value[activeIndex.value]
    if (action) run(action)
  } else if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
  }
}

watch(query, () => {
  activeIndex.value = 0
  scrollActive()
})

onMounted(() => {
  previousFocus = document.activeElement
  lockScroll()
  nextTick(() => inputEl.value?.focus())
})

onBeforeUnmount(() => {
  unlockScroll()
  if (previousFocus instanceof HTMLElement) previousFocus.focus?.()
})
</script>

<template>
  <Teleport to="body">
    <div class="palette-overlay" @click.self="emit('close')">
      <div class="palette" role="dialog" aria-modal="true" aria-label="Command menu">
        <div class="palette-search">
          <AppIcon name="search" :size="17" class="search-icon" />
          <input
            ref="inputEl"
            v-model="query"
            type="text"
            placeholder="Jump to a section, project, or command"
            aria-label="Search commands"
            autocomplete="off"
            spellcheck="false"
            @keydown="onKeydown"
          />
          <button type="button" class="esc" @click="emit('close')">ESC</button>
        </div>

        <div ref="listEl" class="palette-list" data-lenis-prevent>
          <template v-for="group in grouped" :key="group.name">
            <div class="group-label">
              <span>{{ group.name }}</span>
              <span class="group-count">{{ group.items.length }}</span>
            </div>
            <button
              v-for="action in group.items"
              :key="action.id"
              type="button"
              class="palette-item"
              :class="{ 'is-active': action.flatIndex === activeIndex }"
              :data-active="action.flatIndex === activeIndex ? 'true' : 'false'"
              @mouseenter="activeIndex = action.flatIndex"
              @click="run(action)"
            >
              <span class="item-icon">
                <AppIcon :name="action.icon || 'arrow-right'" :size="15" />
              </span>
              <span class="item-label">{{ action.label }}</span>
              <span v-if="action.hint" class="item-hint">{{ action.hint }}</span>
              <AppIcon name="arrow-right" :size="14" class="item-enter" />
            </button>
          </template>

          <div v-if="!total" class="palette-empty">
            <span class="empty-icon"><AppIcon name="search" :size="18" /></span>
            <p>No results for "{{ query }}".</p>
            <span>Try a section, a project name, or "theme".</span>
          </div>
        </div>

        <div class="palette-foot">
          <span class="hint"><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span class="hint"><kbd>↵</kbd> select</span>
          <span class="hint"><kbd>esc</kbd> close</span>
          <span class="foot-brand">trypezz <span>//</span> command</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.palette-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(72px, 13vh, 150px) 18px 24px;
  background: rgba(8, 11, 16, 0.62);
  backdrop-filter: blur(14px) saturate(120%);
}

.palette {
  width: min(660px, 100%);
  overflow: hidden;
  border: 1px solid var(--line-strong);
  border-radius: 18px;
  background: color-mix(in srgb, var(--bg-2) 96%, var(--surface));
  box-shadow:
    0 48px 120px -30px rgba(0, 0, 0, 0.65),
    0 0 0 1px color-mix(in srgb, var(--ink) 4%, transparent) inset;
  animation: palette-in 0.42s var(--ease-out) both;
}

@keyframes palette-in {
  from {
    opacity: 0;
    transform: translateY(-12px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.palette-search {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 16px;
  border-bottom: 1px solid var(--line);
}

.search-icon {
  flex-shrink: 0;
  color: var(--accent-text);
}

.palette-search input {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  font-size: 15px;
  color: var(--ink);
}

.palette-search input::placeholder {
  color: var(--muted);
}

.esc {
  flex-shrink: 0;
  padding: 4px 7px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--muted);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.esc:hover {
  color: var(--ink);
  border-color: var(--line-strong);
}

.palette-list {
  max-height: min(52vh, 430px);
  overflow-y: auto;
  padding: 8px;
  overscroll-behavior: contain;
}

.group-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 10px 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--faint);
}

.group-count {
  color: var(--faint);
  opacity: 0.7;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  min-height: 44px;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  text-align: left;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.palette-item.is-active {
  border-color: color-mix(in srgb, var(--accent) 22%, var(--line));
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.item-icon {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: color-mix(in srgb, var(--surface) 42%, transparent);
  color: var(--muted);
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.palette-item.is-active .item-icon {
  color: var(--accent-text);
  border-color: color-mix(in srgb, var(--accent) 32%, var(--line));
}

.item-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13.5px;
  color: var(--ink-dim);
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.palette-item.is-active .item-label {
  color: var(--ink);
}

.item-hint {
  overflow: hidden;
  max-width: 42%;
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-enter {
  flex-shrink: 0;
  color: var(--faint);
  opacity: 0;
  transform: translateX(-4px);
  transition:
    opacity 0.15s ease,
    transform 0.2s var(--ease-out);
}

.palette-item.is-active .item-enter {
  opacity: 1;
  transform: translateX(0);
  color: var(--accent);
}

.palette-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 42px 20px 48px;
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 8px;
  border: 1px solid var(--line);
  border-radius: 12px;
  color: var(--muted);
}

.palette-empty p {
  font-size: 14px;
  color: var(--ink-dim);
}

.palette-empty > span:last-child {
  font-family: var(--font-mono);
  font-size: 10.5px;
  color: var(--faint);
}

.palette-foot {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 16px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--surface) 22%, transparent);
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 3px;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: color-mix(in srgb, var(--bg) 40%, transparent);
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--muted);
}

.foot-brand {
  margin-left: auto;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.foot-brand span {
  color: var(--accent-text);
}

@media (max-width: 640px) {
  .palette-overlay {
    padding-top: 70px;
  }

  .item-hint {
    display: none;
  }

  .foot-brand {
    display: none;
  }

  .palette-foot {
    justify-content: space-between;
    gap: 6px;
  }

  .palette-search input {
    font-size: 14px;
  }
}
</style>
