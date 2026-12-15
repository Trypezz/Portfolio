<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const root = ref(null)
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let raf = null
let active = false

function tick() {
  currentX += (targetX - currentX) * 0.055
  currentY += (targetY - currentY) * 0.055
  root.value?.style.setProperty('--mx', `${currentX}px`)
  root.value?.style.setProperty('--my', `${currentY}px`)

  const dx = Math.abs(targetX - currentX)
  const dy = Math.abs(targetY - currentY)

  if (dx > 0.4 || dy > 0.4) {
    raf = requestAnimationFrame(tick)
  } else {
    raf = null
  }
}

function onPointerMove(event) {
  if (!active) return
  targetX = event.clientX
  targetY = event.clientY
  if (raf === null) raf = requestAnimationFrame(tick)
}

onMounted(() => {
  const fine = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  active = fine && !reduced

  targetX = window.innerWidth * 0.55
  targetY = window.innerHeight * 0.25
  currentX = targetX
  currentY = targetY
  root.value?.style.setProperty('--mx', `${currentX}px`)
  root.value?.style.setProperty('--my', `${currentY}px`)

  if (active) window.addEventListener('pointermove', onPointerMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="root" class="fx" aria-hidden="true">
    <div class="orb orb-a"></div>
    <div class="orb orb-b"></div>
    <div class="orb orb-c"></div>
    <div class="grid"></div>
    <div class="spot"></div>
    <div class="noise"></div>
    <div class="vignette"></div>
  </div>
</template>

<style scoped>
.fx {
  --mx: 50vw;
  --my: 25vh;
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  will-change: transform;
}

.orb-a {
  top: -22vw;
  right: -12vw;
  width: 58vw;
  height: 58vw;
  background: radial-gradient(circle, rgba(136, 192, 208, 0.24), transparent 66%);
  animation: drift 26s var(--ease-in-out) infinite alternate;
}

.orb-b {
  top: 30vh;
  left: -22vw;
  width: 48vw;
  height: 48vw;
  background: radial-gradient(circle, rgba(180, 142, 173, 0.16), transparent 66%);
  animation: drift 36s var(--ease-in-out) infinite alternate-reverse;
}

.orb-c {
  right: 6vw;
  bottom: -24vw;
  width: 44vw;
  height: 44vw;
  background: radial-gradient(circle, rgba(163, 190, 140, 0.13), transparent 66%);
  animation: drift 30s var(--ease-in-out) infinite alternate;
}

[data-theme='light'] .orb-a {
  opacity: 0.75;
}

[data-theme='light'] .orb-b {
  opacity: 0.55;
}

[data-theme='light'] .orb-c {
  opacity: 0.45;
}

.grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--dot) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse 90% 55% at 50% 0%, #000 0%, transparent 78%);
  opacity: 0.45;
}

.spot {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    620px circle at var(--mx) var(--my),
    var(--glow),
    transparent 68%
  );
  opacity: 0.75;
}

.noise {
  position: absolute;
  inset: -20%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
  background-size: 180px 180px;
  opacity: 0.035;
  filter: grayscale(1);
  mix-blend-mode: overlay;
}

.vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--bg) 25%, transparent), transparent 22%),
    radial-gradient(ellipse 100% 80% at 50% 110%, color-mix(in srgb, var(--bg) 72%, transparent), transparent 62%);
}

@media (prefers-reduced-motion: reduce) {
  .orb {
    animation: none;
  }
}

@media (max-width: 700px) {
  .orb-a {
    width: 110vw;
    height: 110vw;
    top: -35vh;
    right: -30vw;
  }

  .orb-b {
    width: 90vw;
    height: 90vw;
    left: -40vw;
  }

  .grid {
    opacity: 0.3;
  }
}
</style>
