<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cancelFlashbang, flashbang } from '../lib/theme'
import { lockScroll, unlockScroll } from '../lib/scroll'

const stayEl = ref(null)
let locked = false

function onKey(event) {
  if (!flashbang.value) return
  if (event.key !== 'Escape') return
  event.preventDefault()
  event.stopPropagation()
  cancelFlashbang()
}

watch(flashbang, (next, prev) => {
  if (next > 0 && !prev) {
    lockScroll()
    locked = true
    nextTick(() => stayEl.value?.focus())
    return
  }
  if (!next && prev && locked) {
    unlockScroll()
    locked = false
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKey, true)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey, true)
  if (flashbang.value) cancelFlashbang()
  if (locked) {
    unlockScroll()
    locked = false
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="flashbang"
      class="flash"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="flash-title"
      aria-describedby="flash-note"
    >
      <div class="flash-card">
        <p class="flash-kicker">warning</p>
        <h2 id="flash-title">Flashbang inbound.</h2>
        <p class="flash-count" aria-live="assertive">{{ flashbang }}</p>
        <p id="flash-note">Light mode applies when this ends. Look away if you want to.</p>
        <button ref="stayEl" type="button" class="flash-stay" @click="cancelFlashbang">
          stay dark
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.flash {
  position: fixed;
  inset: 0;
  z-index: 360;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(8, 10, 14, 0.82);
  color: #d8dee9;
}

.flash-card {
  width: min(420px, 100%);
  text-align: center;
}

.flash-kicker {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #ebcb8b;
}

.flash-card h2 {
  margin: 10px 0 0;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 560;
  letter-spacing: -0.04em;
}

.flash-count {
  margin: 18px 0 0;
  font-family: var(--font-mono);
  font-size: clamp(4.5rem, 14vw, 7rem);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.06em;
  color: #ebcb8b;
}

.flash-card p:last-of-type {
  margin: 16px auto 0;
  max-width: 34ch;
  color: #8b99ad;
  font-size: 0.98rem;
  line-height: 1.5;
}

.flash-stay {
  margin-top: 22px;
  padding: 4px 0;
  border: 0;
  background: none;
  color: #8b99ad;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.flash-stay:hover {
  color: #d8dee9;
}

@media (prefers-reduced-motion: reduce) {
  .flash-count {
    transition: none;
  }
}
</style>
