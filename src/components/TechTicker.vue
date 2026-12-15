<script setup>
const items = [
  'Arch Linux',
  'Reverse engineering',
  'C / C++',
  'Emulation',
  'Game dev',
  'Neovim',
  'Hyprland',
  '3 AM rabbit holes',
  'Ghidra',
  'Bash',
]
</script>

<template>
  <div class="ticker" aria-hidden="true">
    <div class="ticker-track">
      <div v-for="group in 2" :key="group" class="ticker-group">
        <template v-for="item in items" :key="`${group}-${item}`">
          <span class="ticker-item">{{ item }}</span>
          <span class="ticker-star">✦</span>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ticker {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 17px 0;
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  background: color-mix(in srgb, var(--bg-2) 35%, transparent);
}

.ticker-track {
  display: flex;
  width: max-content;
  animation: marquee 38s linear infinite;
}

.ticker:hover .ticker-track {
  animation-play-state: paused;
}

.ticker-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.ticker-item {
  padding: 0 22px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  white-space: nowrap;
}

.ticker-star {
  font-size: 11px;
  color: var(--accent);
  opacity: 0.55;
}

@media (max-width: 640px) {
  .ticker {
    padding: 14px 0;
  }

  .ticker-item {
    padding: 0 16px;
    font-size: 10.5px;
  }
}
</style>
