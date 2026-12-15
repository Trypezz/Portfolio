<script setup>
import { computed } from 'vue'
import forgeImg from '../assets/SpriteForgeLogo.jpg'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
  large: { type: Boolean, default: false },
})

const number = computed(() => String(props.index + 1).padStart(2, '0'))

// ---------- SpriteForge: Code ----------
// Every line = { indent, tokens }. one token = { c: CSS-Klasse, t: Text }.
const kw = (t) => ({ c: 'fkw', t }) // Keyword (purple)
const cls = (t) => ({ c: 'fcls', t }) // Class (yellow)
const fn = (t) => ({ c: 'ffn', t }) // Method (blue)
const tx = (t) => ({ c: '', t }) // normal Text

const forgeCode = [
  { indent: 0, tokens: [kw('public class '), cls('Application')] },
  { indent: 0, tokens: [tx('{')] },
  { indent: 1, tokens: [kw('public static void '), fn('Main'), tx('()')] },
  { indent: 1, tokens: [tx('{')] },
  { indent: 2, tokens: [cls('Core'), tx(' sf = '), kw('new '), cls('SpriteForgeInitializer'), tx('()')] },
  { indent: 3, tokens: [tx('.'), fn('EnableDebugMode'), tx('()')] },
  { indent: 3, tokens: [tx('.'), fn('ShowFps'), tx('('), kw('true'), tx(')')] },
  { indent: 3, tokens: [tx('.'), fn('Create'), tx('();')] },
  { indent: 2, tokens: [] },
  { indent: 2, tokens: [cls('Color'), tx(' color = '), cls('Color'), tx('.Black;')] },
  { indent: 2, tokens: [] },
  { indent: 2, tokens: [cls('Entity'), tx(' player = '), kw('new '), cls('EntityCreator'), tx('()')] },
  { indent: 3, tokens: [tx('.'), fn('SetControllable'), tx('('), kw('true'), tx(')')] },
  { indent: 3, tokens: [tx('.'), fn('SetPosition'), tx('(Configuration.CenterX, Configuration.CenterY)')] },
  { indent: 3, tokens: [tx('.'), fn('SetCollidable'), tx('('), kw('true'), tx(')')] },
  { indent: 3, tokens: [tx('.'), fn('Create'), tx('<'), cls('Player'), tx('>();')] },
  { indent: 2, tokens: [] },
  { indent: 2, tokens: [tx('sf.'), fn('AddEntities'), tx('(player);')] },
  { indent: 2, tokens: [] },
  { indent: 2, tokens: [tx('sf.'), fn('Run'), tx('();')] },
  { indent: 1, tokens: [tx('}')] },
  { indent: 0, tokens: [tx('}')] },
]
</script>

<template>
  <div
    class="visual"
    :class="[`variant-${project.id}`, { 'is-large': large }]"
    :style="{ '--accent': project.accent }"
    aria-hidden="true"
  >
    <div class="v-glow"></div>
    <div class="v-grid"></div>

    <!-- screenshot cover -->
    <div
      v-if="project.image"
      class="art cover-art"
      :class="[`fit-${project.imageFit || 'cover'}`, { 'is-framed': project.imageFrame }]"
    >
      <img
        v-if="project.imageFit === 'contain'"
        class="cover-blur"
        :src="project.image"
        alt=""
        aria-hidden="true"
        :loading="large ? 'eager' : 'lazy'"
        decoding="async"
      />
      <div class="cover-frame">
        <img
          class="cover-image"
          :src="project.image"
          alt=""
          :loading="large ? 'eager' : 'lazy'"
          decoding="async"
          :style="{ objectPosition: project.imagePosition || '50% 50%' }"
        />
      </div>
      <div class="cover-grade"></div>
    </div>

    <!-- EE resolution patch -->
    <div v-else-if="project.id === 'ee-resolution-patch'" class="art res-art">
      <svg viewBox="0 0 420 260" fill="none">
        <g class="bg-code" font-family="monospace" font-size="7.5">
          <text x="12" y="18">0x004A2F10   mov [render.width], 640</text>
          <text x="12" y="30">0x004A2F14   mov [render.height], 480</text>
          <text x="290" y="244">PATCH OK // 0x50 0x5A</text>
        </g>

        <g class="monitor old">
          <text x="102" y="54" text-anchor="middle" class="art-label">BEFORE</text>
          <rect x="38" y="66" width="128" height="98" rx="7" fill="#0d1218" stroke="#2d3743" />
          <rect x="46" y="74" width="112" height="82" fill="#101a20" />
          <g shape-rendering="crispEdges">
            <rect x="46" y="74" width="112" height="82" fill="#13212a" />
            <rect x="46" y="74" width="112" height="7" fill="#1d2d36" />
            <rect x="46" y="148" width="112" height="8" fill="#1d2d36" />
            <circle cx="133" cy="94" r="8" fill="#3d4b48" />
            <polygon points="46,140 46,156 158,156 158,128" fill="#22342f" />
            <polygon points="46,146 70,130 92,142 118,124 158,146 158,156 46,156" fill="#2a3d32" />
            <rect x="58" y="126" width="4" height="4" fill="#88c0d0" />
            <rect x="66" y="126" width="4" height="4" fill="#88c0d0" />
            <rect x="110" y="118" width="4" height="4" fill="#ebcb8b" />
            <rect x="124" y="132" width="4" height="4" fill="#bf616a" />
          </g>
          <g class="scan-pixels" fill="#d8dee9" opacity="0.08">
            <rect x="46" y="86" width="112" height="1" />
            <rect x="46" y="96" width="112" height="1" />
            <rect x="46" y="106" width="112" height="1" />
            <rect x="46" y="116" width="112" height="1" />
            <rect x="46" y="126" width="112" height="1" />
            <rect x="46" y="136" width="112" height="1" />
          </g>
          <rect x="32" y="164" width="140" height="8" rx="3" fill="#29323d" />
          <rect x="92" y="172" width="20" height="7" rx="2" fill="#222a34" />
          <rect x="72" y="179" width="60" height="3" rx="1.5" fill="#222a34" />
          <text x="102" y="199" text-anchor="middle" class="dim-label">640 × 480</text>
        </g>

        <g class="patch-arrow">
          <path class="dash-line" d="M178 112h48" stroke="#88c0d0" stroke-width="1.3" stroke-dasharray="4 5" />
          <path d="m218 105 9 7-9 7" stroke="#88c0d0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          <text x="202" y="100" text-anchor="middle" class="art-label accent">apply</text>
          <rect x="180" y="126" width="45" height="15" rx="7.5" fill="rgba(136,192,208,.1)" stroke="rgba(136,192,208,.3)" />
          <text x="202.5" y="136" text-anchor="middle" class="tiny-label">0x50 0x5A</text>
        </g>

        <g class="monitor new">
          <text x="321" y="38" text-anchor="middle" class="art-label">AFTER</text>
          <rect x="244" y="50" width="154" height="114" rx="8" fill="#0d1218" stroke="#88c0d0" stroke-opacity="0.45" />
          <rect x="252" y="58" width="138" height="98" fill="#101a20" />
          <g shape-rendering="crispEdges">
            <rect x="252" y="58" width="138" height="98" fill="#16303a" />
            <rect x="252" y="58" width="138" height="8" fill="#1d3a44" />
            <rect x="252" y="148" width="138" height="8" fill="#1d3a44" />
            <circle cx="366" cy="72" r="11" fill="#162a33" stroke="#3e6975" />
            <circle cx="366" cy="72" r="7" fill="#1e3540" />
            <polygon points="252,146 252,124 280,108 306,122 330,104 364,124 390,112 390,146" fill="#25453f" />
            <polygon points="252,144 282,128 310,140 342,122 390,142 390,148 252,148" fill="#32574a" />
            <rect x="264" y="116" width="5" height="5" fill="#88c0d0" />
            <rect x="274" y="120" width="5" height="5" fill="#88c0d0" />
            <rect x="318" y="134" width="5" height="5" fill="#ebcb8b" />
            <rect x="344" y="128" width="5" height="5" fill="#ebcb8b" />
            <rect x="356" y="138" width="5" height="5" fill="#bf616a" />
            <rect x="286" y="132" width="5" height="5" fill="#bf616a" />
          </g>
          <g class="ui-detail" stroke="#88c0d0" stroke-opacity="0.5">
            <rect x="258" y="66" width="30" height="3" fill="#88c0d0" fill-opacity="0.3" stroke="none" />
            <rect x="348" y="66" width="34" height="3" fill="#88c0d0" fill-opacity="0.2" stroke="none" />
            <rect x="262" y="89" width="18" height="2" fill="#88c0d0" fill-opacity="0.18" stroke="none" />
          </g>
          <rect x="238" y="164" width="166" height="8" rx="3" fill="#29323d" />
          <rect x="304" y="172" width="34" height="7" rx="2" fill="#222a34" />
          <rect x="280" y="179" width="82" height="3" rx="1.5" fill="#222a34" />
          <text x="321" y="199" text-anchor="middle" class="dim-label">2560 × 1440</text>
        </g>

        <g class="patched-badge">
          <rect x="340" y="214" width="58" height="17" rx="8.5" fill="rgba(163,190,140,.09)" stroke="rgba(163,190,140,.35)" />
          <circle cx="350" cy="222.5" r="2.4" fill="#a3be8c" />
          <text x="356" y="225.5" class="tiny-label green">PATCHED</text>
        </g>
      </svg>
    </div>

    <!-- Discord rich presence -->
    <div v-else-if="project.id === 'ee-discord-presence'" class="art dc-art">
      <div class="dc-ghost">RP</div>
      <svg class="dc-wave" viewBox="0 0 420 260" fill="none">
        <path
          d="M8 170c42-54 72 40 108-6s56-38 90 2 58 44 94-2 50-26 70-12"
          stroke="rgba(180,142,173,.35)"
          stroke-width="1.2"
          stroke-dasharray="3 6"
        />
        <path
          d="M8 196c42-54 72 40 108-6s56-38 90 2 58 44 94-2 50-26 70-12"
          stroke="rgba(136,192,208,.14)"
          stroke-width="1"
        />
      </svg>
      <div class="dc-rings">
        <span></span><span></span><span></span>
      </div>

      <div class="dc-presence">
        <div class="dc-avatar">
          <span class="dc-avatar-inner"></span>
          <span class="dc-online"></span>
        </div>
        <div class="dc-copy">
          <span class="dc-eyebrow">playing a game</span>
          <strong>Empire Earth: AoC</strong>
          <span class="dc-sub"><span class="dc-dot"></span> Epoch IV · 4 players</span>
        </div>
        <div class="dc-eq">
          <i></i><i></i><i></i><i></i><i></i>
        </div>
      </div>

      <span class="dc-pill dc-pill-a">civilization</span>
      <span class="dc-pill dc-pill-b">epoch 04</span>
      <span class="dc-pill dc-pill-c">linux only</span>
    </div>

    <!-- dotfiles -->
    <div v-else-if="project.id === 'dots'" class="art dots-art">
      <div class="dots-screen">
        <div class="dots-bar">
          <span class="dots-ws"><i class="on"></i><i></i><i></i><i></i><i></i></span>
          <span class="dots-clock">14:32</span>
          <span class="dots-bar-right">cpu 04% <span>·</span> ram 21%</span>
        </div>
        <div class="dots-body">
          <div class="dots-win dots-main">
            <div class="dots-winbar">
              <span class="dots-win-dots"><i></i><i></i><i></i></span>
              <span>kitty</span>
              <span class="dots-win-tag">nvim</span>
            </div>
            <div class="dots-term">
              <div class="dots-term-dim">~/.config</div>
              <div><span class="dots-prompt">❯</span> <span class="dots-cmd">ls</span></div>
              <div class="dots-out">hypr/  kitty/  rofi/  nvim/</div>
              <div class="dots-out">waybar/  swaync/  fastfetch/</div>
              <div><span class="dots-prompt">❯</span> <span class="dots-cmd">nvim hyprland.lua</span></div>
              <div class="dots-file"><span class="dots-ln">1</span><span class="dots-key">local</span> colors = <span class="dots-req">require</span>(<span class="dots-str">"colors"</span>)</div>
              <div class="dots-file"><span class="dots-ln">2</span><span class="dots-key">hl</span>.config(<span class="dots-str">"general"</span>, {</div>
              <div class="dots-file"><span class="dots-ln">3</span>  gaps_in = <span class="dots-num">4</span>, gaps_out = <span class="dots-num">12</span>,</div>
              <div class="dots-file"><span class="dots-ln">4</span>  border_size = <span class="dots-num">2</span>,</div>
              <div class="dots-file"><span class="dots-ln">5</span>})<span class="dots-term-caret"></span></div>
            </div>
          </div>
          <div class="dots-side">
            <div class="dots-win dots-notif">
              <div class="dots-winbar">
                <span class="dots-win-dots"><i></i><i></i></span>
                <span>swaync</span>
              </div>
              <div class="notif">
                <span class="notif-dot"></span>
                <div>
                  <strong>Theme switched</strong>
                  <span>dark.rasi loaded</span>
                </div>
                <span class="notif-time">now</span>
              </div>
            </div>
            <div class="dots-win dots-rofi">
              <div class="dots-winbar">
                <span class="dots-win-dots"><i></i><i></i></span>
                <span>rofi</span>
              </div>
              <div class="rofi-box">
                <span class="rofi-search">❯</span>
                <span class="rofi-input">kitty</span>
                <span class="rofi-caret"></span>
              </div>
              <div class="rofi-item active"><span>Terminal</span><kbd>↵</kbd></div>
              <div class="rofi-item"><span>Editor</span><kbd>e</kbd></div>
              <div class="rofi-item"><span>Wallpaper</span><kbd>w</kbd></div>
            </div>
          </div>
        </div>
      </div>
      <div class="dots-cursor"></div>
    </div>

    <!-- Gameboy emulator -->
    <div v-else-if="project.id === 'gameboy-emu'" class="art gb-art">
      <svg viewBox="0 0 420 260" fill="none">
        <g class="bg-code" font-family="monospace" font-size="7.5">
          <text x="12" y="18">LD A, 0x00      ; clear</text>
          <text x="12" y="30">LD HL, 0xC000   ; ram</text>
          <text x="12" y="42">JP 0x0100       ; entry</text>
          <text x="318" y="244">CPU: LR35902</text>
        </g>

        <ellipse cx="210" cy="238" rx="94" ry="9" fill="rgba(235,203,139,.07)" />

        <g class="gb-console">
          <rect x="130" y="16" width="160" height="228" rx="17" fill="#c3beaa" stroke="#d8d3c0" stroke-opacity="0.55" />
          <rect x="138" y="24" width="144" height="212" rx="12" fill="#b8b39f" fill-opacity="0.35" />
          <rect x="143" y="30" width="134" height="86" rx="7" fill="#343b49" />
          <rect x="158" y="44" width="104" height="60" rx="2.5" fill="#9fbf8b" />
          <g fill="#35543b" shape-rendering="crispEdges">
            <rect x="190" y="57" width="12" height="6" />
            <rect x="208" y="57" width="12" height="6" />
            <rect x="186" y="63" width="38" height="6" />
            <rect x="186" y="69" width="38" height="6" />
            <rect x="190" y="75" width="30" height="6" />
            <rect x="196" y="81" width="18" height="6" />
            <rect x="202" y="87" width="6" height="6" />
          </g>
          <text x="210" y="99" text-anchor="middle" fill="#35543b" font-family="monospace" font-size="4" letter-spacing="1">READY</text>
          <rect class="gb-glitch" x="158" y="44" width="104" height="3" fill="rgba(236,239,244,.5)" />
          <text x="210" y="124" text-anchor="middle" fill="#c3beaa" fill-opacity="0.55" font-family="monospace" font-size="4.2" letter-spacing="1.3">DOT MATRIX WITH STEREO SOUND</text>

          <rect x="170" y="138" width="12" height="40" rx="2" fill="#3f4757" />
          <rect x="156" y="152" width="40" height="12" rx="2" fill="#3f4757" />
          <circle cx="176" cy="158" r="3" fill="#2c3442" />

          <circle cx="238" cy="154" r="9" fill="#bf616a" />
          <circle cx="238" cy="154" r="9" fill="none" stroke="#d08770" stroke-opacity="0.5" />
          <circle cx="258" cy="144" r="9" fill="#bf616a" />
          <circle cx="258" cy="144" r="9" fill="none" stroke="#d08770" stroke-opacity="0.5" />
          <text x="238" y="171" text-anchor="middle" fill="#6b6657" font-family="monospace" font-size="4.5">B</text>
          <text x="258" y="161" text-anchor="middle" fill="#6b6657" font-family="monospace" font-size="4.5">A</text>

          <rect x="196" y="194" width="18" height="4" rx="2" fill="#8f8a7a" />
          <rect x="220" y="194" width="18" height="4" rx="2" fill="#8f8a7a" />
          <text x="205" y="206" text-anchor="middle" fill="#858070" font-family="monospace" font-size="3.5">SELECT</text>
          <text x="229" y="206" text-anchor="middle" fill="#858070" font-family="monospace" font-size="3.5">START</text>

          <g stroke="#918c7c" stroke-width="1.2" stroke-linecap="round">
            <path d="M232 218 252 230" />
            <path d="M238 215 258 227" />
            <path d="M244 212 264 224" />
            <path d="M250 209 270 221" />
          </g>
          <text x="172" y="232" fill="#7f7a6a" font-family="monospace" font-size="5" letter-spacing="1">DMG-01</text>
        </g>

        <g class="gb-badge">
          <rect x="316" y="22" width="54" height="17" rx="8.5" fill="rgba(163,190,140,.09)" stroke="rgba(163,190,140,.3)" />
          <circle cx="326" cy="30.5" r="2.2" fill="#a3be8c" />
          <text x="332" y="33.5" class="tiny-label green">ROM OK</text>
        </g>
        <text x="318" y="60" fill="#ebcb8b" fill-opacity="0.55" font-family="monospace" font-size="7">PPU: NOT YET</text>
      </svg>
    </div>

    <!-- SpriteForge -->
    <div v-else-if="project.id === 'spriteforge'" class="art forge-art">
      <div class="forge-editor">
        <div class="forge-bar">
          <span class="forge-dots"><i></i><i></i><i></i></span>
          <span>SpriteForge</span>
          <span class="forge-tab">Program.cs</span>
        </div>
        <div class="forge-code">
          <div v-for="(line, i) in forgeCode" :key="i" class="forge-line">
            <span class="fln">{{ i + 1 }}</span>
            <span :style="{ paddingLeft: line.indent * 2 + 'ch' }">
              <span v-for="(t, j) in line.tokens" :key="j" :class="t.c">{{ t.t }}</span>
            </span>
          </div>
        </div>
      </div>

      <div class="forge-stage">
        <img class="forge-img" :src="forgeImg" alt="" width="1024" height="1024" decoding="async" />
      </div>

      <span class="forge-version">SpriteForge v0.9</span>
    </div>

    <!-- DoomLike -->
    <div v-else-if="project.id === 'doomlike'" class="art doom-art">
      <svg viewBox="0 0 420 260" fill="none">
        <rect width="420" height="260" fill="#150e12" />
        <polygon points="0,0 420,0 278,96 142,96" fill="#1a1014" />
        <polygon points="0,260 420,260 278,184 142,184" fill="#1c1116" />
        <polygon points="0,0 142,96 142,184 0,260" fill="#24161d" />
        <polygon points="420,0 278,96 278,184 420,260" fill="#21151b" />
        <rect x="142" y="96" width="136" height="88" fill="#120b0f" stroke="#3a2028" />
        <g stroke="#bf616a" stroke-opacity="0.16">
          <path d="M0 0 142 96M0 36 142 118M0 72 142 140M0 108 142 162M0 144 142 184M0 180 142 206M0 216 142 228" />
          <path d="M420 0 278 96M420 36 278 118M420 72 278 140M420 108 278 162M420 144 278 184M420 180 278 206M420 216 278 228" />
        </g>
        <g stroke="#bf616a" stroke-opacity="0.2">
          <path d="M210 230 142 184M210 230 170 184M210 230 210 184M210 230 250 184M210 230 278 184" />
          <path d="M210 230 53 260M210 230 129 260M210 230 210 260M210 230 291 260M210 230 367 260" />
        </g>
        <g class="doom-rays" stroke="#bf616a" stroke-opacity="0.45" stroke-width="0.8" stroke-dasharray="2 5">
          <path d="M210 230 142 96M210 230 190 96M210 230 230 96M210 230 278 96" />
        </g>

        <g class="doom-enemy" shape-rendering="crispEdges">
          <polygon points="194,132 200,122 203,134" fill="#7a3543" />
          <polygon points="226,132 220,122 217,134" fill="#7a3543" />
          <rect x="199" y="132" width="22" height="8" fill="#8f3d4b" />
          <rect x="196" y="140" width="28" height="22" fill="#6d2c39" />
          <rect x="192" y="144" width="4" height="14" fill="#5c2530" />
          <rect x="224" y="144" width="4" height="14" fill="#5c2530" />
          <rect x="200" y="162" width="8" height="10" fill="#5c2530" />
          <rect x="212" y="162" width="8" height="10" fill="#5c2530" />
          <rect x="201" y="138" width="5" height="3" fill="#ebcb8b" />
          <rect x="214" y="138" width="5" height="3" fill="#ebcb8b" />
          <rect x="204" y="148" width="12" height="3" fill="#3f1922" />
        </g>

        <g class="doom-hud">
          <rect x="0" y="238" width="420" height="22" fill="#0a0709" />
          <rect x="0" y="238" width="420" height="1" fill="#bf616a" fill-opacity="0.25" />
          <text x="12" y="252" fill="#a3be8c" font-family="monospace" font-size="6.5">HEALTH 100</text>
          <text x="408" y="252" text-anchor="end" fill="#bf616a" font-family="monospace" font-size="6.5">AMMO 48</text>
          <text x="210" y="252" text-anchor="middle" fill="#5c4a52" font-family="monospace" font-size="5.5" letter-spacing="1">DOOMLIKE // 0.0174 RAD</text>
        </g>

        <g class="crosshair" stroke="#d8dee9" stroke-opacity="0.4">
          <path d="M204 140h12M210 134v12" />
          <circle cx="210" cy="140" r="2.2" />
        </g>

        <text x="12" y="16" fill="#bf616a" fill-opacity="0.55" font-family="monospace" font-size="7">RAYCASTER.SYS</text>
        <text x="408" y="16" text-anchor="end" fill="#bf616a" fill-opacity="0.55" font-family="monospace" font-size="7">FPS 60</text>
      </svg>
    </div>

    <!-- Jumping Jack -->
    <div v-else-if="project.id === 'jumping-jack'" class="art jump-art">
      <div class="jump-sky"></div>
      <div class="jump-cloud c-one"></div>
      <div class="jump-cloud c-two"></div>
      <div class="jump-hill h-one"></div>
      <div class="jump-hill h-two"></div>

      <div class="jump-hud">
        <span>LEVEL 04</span>
        <span class="jump-score">SCORE 02350</span>
        <span class="jump-hearts"><i>♥</i><i>♥</i><i>♥</i></span>
      </div>

      <svg class="jump-arc" viewBox="0 0 420 260" fill="none">
        <path
          d="M92 198 C120 96 200 72 246 158"
          stroke="rgba(129,161,193,.55)"
          stroke-width="1.4"
          stroke-dasharray="4 5"
        />
        <circle cx="246" cy="158" r="3" fill="#ebcb8b" opacity="0.8" />
        <circle cx="170" cy="103" r="2" fill="#88c0d0" opacity="0.7" />
      </svg>

      <div class="platform p-one"></div>
      <div class="platform p-two"></div>
      <div class="platform p-three"></div>
      <div class="jump-ground"></div>

      <div class="jack">
        <span class="jack-eye"></span>
        <span class="jack-eye right"></span>
        <span class="jack-mouth"></span>
      </div>

      <div class="potion">
        <span class="potion-neck"></span>
        <span class="potion-liquid"></span>
      </div>

      <div class="orc">
        <span class="orc-eye"></span>
        <span class="orc-eye right"></span>
        <span class="orc-tusk"></span>
      </div>

      <span class="jump-label">JUMPING JACK</span>
    </div>

    <div class="v-index">{{ number }}</div>
    <div class="v-scan"></div>
    <div class="v-sheen"></div>
  </div>
</template>

<style scoped>
.visual {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  container-type: inline-size;
  background:
    radial-gradient(ellipse 80% 65% at 50% 46%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 72%),
    linear-gradient(150deg, #18202a 0%, #10151c 58%, #0c1015 100%);
  isolation: isolate;
}

.visual.is-large {
  aspect-ratio: 2.35 / 1;
}

.v-glow {
  position: absolute;
  top: 12%;
  left: 50%;
  width: 70%;
  height: 66%;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%);
  filter: blur(40px);
  opacity: 0.55;
  pointer-events: none;
}

.v-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(216, 222, 233, 0.14) 0.7px, transparent 0.8px);
  background-size: 22px 22px;
  mask-image: radial-gradient(ellipse 76% 76% at 50% 50%, #000, transparent 76%);
  opacity: 0.35;
  pointer-events: none;
}

.art {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.art svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.cover-art {
  overflow: hidden;
  background: #0b1015;
}

.cover-art.is-framed {
  background:
    radial-gradient(ellipse 60% 80% at 50% 45%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 72%),
    #0b1015;
}

.cover-blur {
  position: absolute;
  inset: -30px;
  z-index: 0;
  width: calc(100% + 60px);
  height: calc(100% + 60px);
  object-fit: cover;
  filter: blur(30px) saturate(0.72) brightness(0.42);
  opacity: 0.9;
  transform: scale(1.05);
}

.cover-frame {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.cover-art.is-framed .cover-frame {
  inset: 9% 7%;
  overflow: hidden;
  border: 1px solid rgba(216, 222, 233, 0.18);
  border-radius: clamp(7px, 1.6cqw, 13px);
  background: #0a0e13;
  box-shadow:
    0 24px 60px -18px rgba(0, 0, 0, 0.75),
    0 0 0 1px rgba(0, 0, 0, 0.3);
}

.cover-image {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s var(--ease-out);
}

.fit-contain .cover-image {
  padding: clamp(8px, 3cqw, 20px);
  object-fit: contain;
}

.cover-art.is-framed .cover-image {
  padding: 0;
}

.cover-grade {
  position: absolute;
  inset: 0;
  z-index: 2;
  background:
    linear-gradient(180deg, rgba(10, 13, 18, 0.28) 0%, transparent 24%, transparent 68%, rgba(10, 13, 18, 0.5) 100%),
    linear-gradient(90deg, rgba(10, 13, 18, 0.14), transparent 18%, transparent 82%, rgba(10, 13, 18, 0.14));
  pointer-events: none;
}

.visual:hover .cover-image {
  transform: scale(1.02);
}

.visual:hover .is-framed .cover-image {
  transform: scale(1.035);
}

.bg-code {
  fill: #d8dee9;
  opacity: 0.1;
  letter-spacing: 0.02em;
}

.art-label {
  fill: #7d8a9e;
  font-family: var(--font-mono);
  font-size: 6.5px;
  letter-spacing: 1.1px;
}

.art-label.accent {
  fill: #88c0d0;
}

.dim-label {
  fill: #6b788b;
  font-family: var(--font-mono);
  font-size: 6px;
  letter-spacing: 0.6px;
}

.tiny-label {
  fill: #8b99ad;
  font-family: var(--font-mono);
  font-size: 5.8px;
  letter-spacing: 0.8px;
}

.tiny-label.green {
  fill: #a3be8c;
}

/* ---------- resolution patch ---------- */

.res-svg .dash-line {
  animation: res-dash 3s linear infinite;
}

@keyframes res-dash {
  to {
    stroke-dashoffset: -18;
  }
}

.monitor-new {
  transition: transform 0.6s var(--ease-out);
}

.visual:hover .monitor-new {
  transform: translateY(-3px);
}

.patched-badge {
  animation: soft-pulse 3.5s ease-in-out infinite;
}

/* ---------- discord ---------- */

.dc-art {
  display: flex;
  align-items: center;
  justify-content: center;
}

.dc-ghost {
  position: absolute;
  top: 12%;
  right: 7%;
  font-family: var(--font-mono);
  font-size: 24cqw;
  font-weight: 600;
  line-height: 0.8;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(180, 142, 173, 0.14);
}

.dc-wave {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.9;
}

.dc-rings {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}

.dc-rings span {
  position: absolute;
  width: 48cqw;
  height: 48cqw;
  border: 1px solid rgba(180, 142, 173, 0.18);
  border-radius: 50%;
  animation: dc-ring 5s ease-out infinite;
}

.dc-rings span:nth-child(2) {
  width: 64cqw;
  height: 64cqw;
  animation-delay: 1.6s;
}

.dc-rings span:nth-child(3) {
  width: 80cqw;
  height: 80cqw;
  animation-delay: 3.2s;
}

@keyframes dc-ring {
  0% {
    opacity: 0.6;
    transform: scale(0.92);
  }
  100% {
    opacity: 0;
    transform: scale(1.12);
  }
}

.dc-presence {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 3.2cqw;
  width: 72%;
  padding: 4.2cqw 4.6cqw;
  border: 1px solid rgba(216, 222, 233, 0.13);
  border-radius: 2.8cqw;
  background: rgba(24, 30, 39, 0.82);
  box-shadow:
    0 16px 50px -20px rgba(0, 0, 0, 0.8),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  transition: transform 0.5s var(--ease-out);
}

.visual:hover .dc-presence {
  transform: translateY(-4px) scale(1.012);
}

.dc-avatar {
  position: relative;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 8.6cqw;
  height: 8.6cqw;
  min-width: 28px;
  min-height: 28px;
  border-radius: 50%;
  background: linear-gradient(140deg, #b48ead, #5e81ac);
}

.dc-avatar-inner {
  width: 56%;
  height: 56%;
  border-radius: 50%;
  background: #1a2029;
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.08);
}

.dc-online {
  position: absolute;
  right: 0;
  bottom: 1px;
  width: 2.4cqw;
  height: 2.4cqw;
  min-width: 8px;
  min-height: 8px;
  border: 2px solid #1a2029;
  border-radius: 50%;
  background: #a3be8c;
}

.dc-copy {
  display: flex;
  flex-direction: column;
  gap: 0.6cqw;
  min-width: 0;
}

.dc-eyebrow {
  font-family: var(--font-mono);
  font-size: 1.6cqw;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: #8b99ad;
}

.dc-copy strong {
  overflow: hidden;
  font-size: 3.1cqw;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: #eceff4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dc-sub {
  display: flex;
  align-items: center;
  gap: 0.8cqw;
  font-family: var(--font-mono);
  font-size: 1.8cqw;
  color: #b48ead;
  white-space: nowrap;
}

.dc-dot {
  width: 1.3cqw;
  height: 1.3cqw;
  min-width: 4px;
  min-height: 4px;
  border-radius: 50%;
  background: #b48ead;
}

.dc-eq {
  display: flex;
  align-items: flex-end;
  gap: 0.7cqw;
  height: 4.6cqw;
  margin-left: auto;
}

.dc-eq i {
  width: 0.9cqw;
  min-width: 2px;
  border-radius: 1px;
  background: #b48ead;
  animation: eq 1.1s ease-in-out infinite alternate;
}

.dc-eq i:nth-child(1) {
  height: 34%;
  animation-delay: -0.2s;
}

.dc-eq i:nth-child(2) {
  height: 72%;
  animation-delay: -0.6s;
}

.dc-eq i:nth-child(3) {
  height: 100%;
  animation-delay: -0.35s;
}

.dc-eq i:nth-child(4) {
  height: 54%;
  animation-delay: -0.8s;
}

.dc-eq i:nth-child(5) {
  height: 82%;
  animation-delay: -0.1s;
}

@keyframes eq {
  from {
    transform: scaleY(0.45);
    opacity: 0.55;
  }
  to {
    transform: scaleY(1);
    opacity: 1;
  }
}

.dc-pill {
  position: absolute;
  z-index: 3;
  padding: 1.1cqw 1.8cqw;
  border: 1px solid rgba(216, 222, 233, 0.12);
  border-radius: 99px;
  background: rgba(23, 28, 36, 0.72);
  backdrop-filter: blur(8px);
  font-family: var(--font-mono);
  font-size: 1.5cqw;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #8b99ad;
}

.dc-pill-a {
  top: 12%;
  left: 7%;
}

.dc-pill-b {
  right: 6%;
  bottom: 14%;
  color: #b48ead;
}

.dc-pill-c {
  left: 6%;
  bottom: 12%;
  color: #a3be8c;
}

/* ---------- dotfiles ---------- */

.dots-screen {
  position: absolute;
  inset: 7% 6%;
  overflow: hidden;
  border: 1px solid rgba(216, 222, 233, 0.12);
  border-radius: 1.6cqw;
  background:
    radial-gradient(ellipse 80% 80% at 80% 20%, rgba(163, 190, 140, 0.1), transparent 60%),
    linear-gradient(140deg, #151c23, #0d1218);
  box-shadow: 0 18px 50px -20px rgba(0, 0, 0, 0.8);
}

.dots-bar {
  display: flex;
  align-items: center;
  gap: 2cqw;
  height: 10%;
  padding: 0 2.4cqw;
  border-bottom: 1px solid rgba(216, 222, 233, 0.07);
  background: rgba(20, 27, 35, 0.9);
  font-family: var(--font-mono);
  font-size: 1.4cqw;
  color: #6b788b;
}

.dots-ws {
  display: flex;
  gap: 0.7cqw;
}

.dots-ws i {
  width: 1.1cqw;
  height: 1.1cqw;
  min-width: 3px;
  min-height: 3px;
  border-radius: 50%;
  background: #3b4654;
}

.dots-ws i.on {
  background: #a3be8c;
  box-shadow: 0 0 5px rgba(163, 190, 140, 0.7);
}

.dots-clock {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  color: #aab6c6;
  letter-spacing: 0.08em;
}

.dots-bar-right {
  margin-left: auto;
  letter-spacing: 0.04em;
}

.dots-bar-right span {
  color: #3e4b5a;
}

.dots-body {
  display: grid;
  grid-template-columns: 1.62fr 0.78fr;
  gap: 1.4cqw;
  height: 90%;
  padding: 1.8cqw;
}

.dots-win {
  overflow: hidden;
  border: 1px solid rgba(216, 222, 233, 0.09);
  border-radius: 0.9cqw;
  background: rgba(23, 30, 39, 0.82);
  transition:
    border-color 0.4s ease,
    transform 0.5s var(--ease-out);
}

.dots-main {
  border-color: rgba(163, 190, 140, 0.26);
  box-shadow: 0 0 0 1px rgba(163, 190, 140, 0.06);
}

.visual:hover .dots-main {
  transform: translateY(-2px);
  border-color: rgba(163, 190, 140, 0.42);
}

.dots-winbar {
  display: flex;
  align-items: center;
  gap: 1.2cqw;
  height: 2.8cqw;
  padding: 0 1.4cqw;
  border-bottom: 1px solid rgba(216, 222, 233, 0.06);
  background: rgba(255, 255, 255, 0.018);
  font-family: var(--font-mono);
  font-size: 1.25cqw;
  color: #7f8c9f;
}

.dots-win-dots {
  display: flex;
  gap: 0.5cqw;
}

.dots-win-dots i {
  width: 0.8cqw;
  height: 0.8cqw;
  min-width: 2px;
  min-height: 2px;
  border-radius: 50%;
  background: #566273;
}

.dots-win-dots i:first-child {
  background: #bf616a;
}

.dots-win-dots i:nth-child(2) {
  background: #ebcb8b;
}

.dots-win-dots i:nth-child(3) {
  background: #a3be8c;
}

.dots-win-tag {
  margin-left: auto;
  color: #a3be8c;
}

.dots-term {
  padding: 1.4cqw 1.8cqw;
  font-family: var(--font-mono);
  font-size: 1.55cqw;
  line-height: 1.8;
  color: #aab6c6;
}

.dots-term-dim {
  color: #5c6a7c;
}

.dots-prompt {
  color: #a3be8c;
}

.dots-cmd {
  color: #d8dee9;
}

.dots-out {
  color: #7d8a9e;
}

.dots-file {
  color: #9aa8ba;
}

.dots-ln {
  display: inline-block;
  width: 2.4cqw;
  color: #465362;
}

.dots-key {
  color: #b48ead;
}

.dots-req {
  color: #88c0d0;
}

.dots-str {
  color: #a3be8c;
}

.dots-num {
  color: #ebcb8b;
}

.dots-term-caret {
  display: inline-block;
  width: 0.8cqw;
  height: 1.55cqw;
  margin-left: 0.2cqw;
  background: #88c0d0;
  vertical-align: -0.2cqw;
  animation: blink 1.1s steps(1) infinite;
}

.dots-side {
  display: flex;
  flex-direction: column;
  gap: 1.4cqw;
}

.dots-notif {
  flex: 0.8;
}

.notif {
  display: flex;
  align-items: flex-start;
  gap: 1.1cqw;
  padding: 1.4cqw;
  font-family: var(--font-mono);
  font-size: 1.35cqw;
}

.notif-dot {
  flex-shrink: 0;
  width: 1.2cqw;
  height: 1.2cqw;
  min-width: 3px;
  min-height: 3px;
  margin-top: 0.4cqw;
  border-radius: 50%;
  background: #88c0d0;
}

.notif div {
  display: flex;
  flex-direction: column;
  gap: 0.3cqw;
}

.notif strong {
  font-weight: 500;
  color: #d8dee9;
}

.notif div span {
  color: #718096;
}

.notif-time {
  margin-left: auto;
  color: #536173;
}

.dots-rofi {
  flex: 1;
}

.rofi-box {
  display: flex;
  align-items: center;
  gap: 0.8cqw;
  margin: 1.1cqw;
  padding: 0.9cqw 1.1cqw;
  border: 1px solid rgba(136, 192, 208, 0.22);
  border-radius: 0.5cqw;
  background: rgba(136, 192, 208, 0.05);
  font-family: var(--font-mono);
  font-size: 1.4cqw;
}

.rofi-search {
  color: #88c0d0;
}

.rofi-input {
  color: #d8dee9;
}

.rofi-caret {
  width: 0.6cqw;
  height: 1.5cqw;
  background: #88c0d0;
  animation: blink 1.1s steps(1) infinite;
}

.rofi-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 1.1cqw 0.5cqw;
  padding: 0.55cqw 0.9cqw;
  border-radius: 0.4cqw;
  font-family: var(--font-mono);
  font-size: 1.3cqw;
  color: #7d8a9e;
}

.rofi-item.active {
  background: rgba(136, 192, 208, 0.09);
  color: #d8dee9;
}

.rofi-item kbd {
  font-family: var(--font-mono);
  font-size: 1cqw;
  color: #5c6a7c;
}

.dots-cursor {
  position: absolute;
  z-index: 4;
  top: 55%;
  left: 58%;
  width: 1.6cqw;
  height: 1.6cqw;
  min-width: 5px;
  min-height: 5px;
  border: 1.5px solid rgba(236, 239, 244, 0.9);
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(236, 239, 244, 0.08);
  animation: cursor-drift 9s ease-in-out infinite alternate;
  pointer-events: none;
}

@keyframes cursor-drift {
  0% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(-16%, 24%);
  }
  100% {
    transform: translate(8%, 58%);
  }
}

/* ---------- gameboy ---------- */

.gb-console {
  transform: rotate(-3deg);
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.7s var(--ease-out);
}

.visual:hover .gb-console {
  transform: rotate(-1deg) translateY(-3px);
}

.gb-glitch {
  animation: gb-glitch 5.5s steps(1) infinite;
}

@keyframes gb-glitch {
  0%,
  88%,
  100% {
    transform: translateY(0);
    opacity: 0;
  }
  89% {
    transform: translateY(12px);
    opacity: 0.7;
  }
  91% {
    transform: translateY(34px);
    opacity: 0.35;
  }
  93% {
    transform: translateY(8px);
    opacity: 0.55;
  }
  95% {
    transform: translateY(48px);
    opacity: 0;
  }
}

.gb-badge {
  animation: soft-pulse 4s ease-in-out infinite;
}

/* ---------- spriteforge ---------- */

.forge-art {
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  gap: 3cqw;
  align-items: center;
  padding: 6cqw;
}

/* Im grossen Detail-Fenster liegt der Titel ueber dem unteren Teil:
   Editor beginnt oben und blendet nach unten aus. */
.is-large .forge-art {
  align-items: start;
  padding: 3.4cqw 3cqw;
}

.is-large .forge-editor {
  max-height: 100%;
  -webkit-mask-image: linear-gradient(#000 38%, transparent 80%);
  mask-image: linear-gradient(#000 38%, transparent 80%);
}

.is-large .forge-stage {
  align-self: center;
}

.forge-editor {
  overflow: hidden;
  border: 1px solid rgba(216, 222, 233, 0.11);
  border-radius: 1.2cqw;
  background: rgba(18, 24, 31, 0.9);
  box-shadow: 0 14px 36px -18px rgba(0, 0, 0, 0.8);
  transform: rotate(-1.5deg);
  transition: transform 0.6s var(--ease-out);
}

.visual:hover .forge-editor {
  transform: rotate(-0.5deg) translateY(-2px);
}

.forge-bar {
  display: flex;
  align-items: center;
  gap: 1.3cqw;
  padding: 1.2cqw 1.6cqw;
  border-bottom: 1px solid rgba(216, 222, 233, 0.07);
  font-family: var(--font-mono);
  font-size: 1.4cqw;
  color: #8b99ad;
}

.forge-dots {
  display: flex;
  gap: 0.5cqw;
}

.forge-dots i {
  width: 0.7cqw;
  height: 0.7cqw;
  min-width: 2px;
  min-height: 2px;
  border-radius: 50%;
  background: #4c566a;
}

.forge-dots i:first-child {
  background: #bf616a;
}

.forge-dots i:nth-child(2) {
  background: #ebcb8b;
}

.forge-tab {
  margin-left: auto;
  color: #d08770;
}

.forge-code {
  padding: 1.4cqw 1.8cqw;
  font-family: var(--font-mono);
  font-size: clamp(4px, 1.12cqw, 11px);
  line-height: 1.5;
  color: #9fabbd;
}

.forge-line {
  white-space: pre;
  min-height: 1.5em; /* leere Zeilen behalten ihre Hoehe */
}

.fln {
  display: inline-block;
  width: 2.6cqw;
  color: #42505f;
}

.fkw {
  color: #b48ead;
}

.fcls {
  color: #ebcb8b;
}

.ffn {
  color: #88c0d0;
}

.fstr {
  color: #a3be8c;
}

.fcaret {
  display: inline-block;
  width: 0.7cqw;
  height: 1.6cqw;
  background: #d08770;
  vertical-align: -0.2cqw;
  animation: blink 1.1s steps(1) infinite;
}

.forge-stage {
  position: relative;
  height: 100%;
  max-width: 100%;
  aspect-ratio: 1 / 1; /* Bild ist 1024x1024 */
  justify-self: center;
  overflow: hidden;
  border: 1px solid rgba(216, 222, 233, 0.12);
  border-radius: 1.2cqw;
  box-shadow: 0 14px 36px -18px rgba(0, 0, 0, 0.8);
}

.forge-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.forge-version {
  position: absolute;
  bottom: 2.4cqw;
  left: 6cqw;
  font-family: var(--font-mono);
  font-size: 1.4cqw;
  letter-spacing: 0.06em;
  color: rgba(208, 135, 112, 0.7);
}

/* ---------- doom ---------- */

.doom-art::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 54%, rgba(191, 97, 106, 0.14), transparent 55%);
  pointer-events: none;
}

.doom-rays {
  animation: doom-sweep 5s linear infinite;
}

@keyframes doom-sweep {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -70;
  }
}

.crosshair {
  animation: soft-pulse 2.4s ease-in-out infinite;
}

/* ---------- jumping jack ---------- */

.jump-art {
  overflow: hidden;
}

.jump-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 50% 100%, rgba(129, 161, 193, 0.14), transparent 70%),
    linear-gradient(180deg, #192635 0%, #1a2b39 55%, #14202a 100%);
}

.jump-cloud {
  position: absolute;
  height: 2.2cqw;
  border-radius: 99px;
  background: rgba(236, 239, 244, 0.08);
  box-shadow:
    2.4cqw -1.2cqw 0 -0.4cqw rgba(236, 239, 244, 0.06),
    -2cqw -0.9cqw 0 -0.3cqw rgba(236, 239, 244, 0.06);
  animation: cloud-drift 18s linear infinite;
}

.jump-cloud.c-one {
  top: 22%;
  left: 54%;
  width: 11cqw;
}

.jump-cloud.c-two {
  top: 34%;
  left: 14%;
  width: 8cqw;
  opacity: 0.6;
  animation-duration: 24s;
  animation-direction: reverse;
}

@keyframes cloud-drift {
  0% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-7cqw);
  }
  100% {
    transform: translateX(0);
  }
}

.jump-hill {
  position: absolute;
  bottom: 10%;
  width: 60%;
  height: 30%;
  background: #1c2c33;
  clip-path: polygon(0 100%, 18% 48%, 36% 72%, 54% 28%, 74% 64%, 100% 100%);
  opacity: 0.75;
}

.jump-hill.h-one {
  left: -10%;
}

.jump-hill.h-two {
  right: -12%;
  bottom: 8%;
  background: #18262d;
  transform: scaleX(-1);
}

.jump-hud {
  position: absolute;
  z-index: 4;
  top: 5%;
  left: 6%;
  right: 6%;
  display: flex;
  align-items: center;
  gap: 4cqw;
  font-family: var(--font-mono);
  font-size: 1.5cqw;
  letter-spacing: 0.1em;
  color: rgba(236, 239, 244, 0.6);
}

.jump-score {
  color: #ebcb8b;
}

.jump-hearts {
  display: flex;
  gap: 0.8cqw;
  margin-left: auto;
  font-size: 1.8cqw;
  font-style: normal;
  color: #bf616a;
}

.jump-hearts i {
  font-style: normal;
}

.jump-arc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}

.jump-arc path {
  animation: dash-drift 8s linear infinite;
}

@keyframes dash-drift {
  to {
    stroke-dashoffset: -90;
  }
}

.platform {
  position: absolute;
  z-index: 3;
  height: 1.8cqw;
  border-top: 2px solid #a3be8c;
  border-radius: 2px;
  background: linear-gradient(180deg, #374335, #222c24);
  box-shadow: 0 5px 12px rgba(0, 0, 0, 0.35);
}

.p-one {
  left: 8%;
  bottom: 20%;
  width: 25%;
}

.p-two {
  left: 44%;
  bottom: 40%;
  width: 18%;
}

.p-three {
  right: 6%;
  bottom: 26%;
  width: 24%;
}

.jump-ground {
  position: absolute;
  z-index: 1;
  left: 0;
  right: 0;
  bottom: 0;
  height: 8%;
  border-top: 2px solid rgba(163, 190, 140, 0.5);
  background: linear-gradient(180deg, #263324, #151d17);
}

.jack {
  position: absolute;
  z-index: 4;
  left: 16%;
  bottom: 26%;
  width: 4.4cqw;
  height: 5.2cqw;
  min-width: 18px;
  min-height: 21px;
  border: 1px solid #a9c2da;
  border-radius: 0.35cqw;
  background: linear-gradient(180deg, #8fb1cf, #6b8dab);
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.3);
  animation: jack-bob 2.4s ease-in-out infinite;
}

@keyframes jack-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4%);
  }
}

.jack-eye {
  position: absolute;
  top: 22%;
  left: 22%;
  width: 20%;
  height: 16%;
  background: #1d2732;
}

.jack-eye.right {
  left: auto;
  right: 22%;
}

.jack-mouth {
  position: absolute;
  bottom: 20%;
  left: 35%;
  width: 30%;
  height: 8%;
  background: #334556;
}

.potion {
  position: absolute;
  z-index: 4;
  left: 48%;
  bottom: 43.5%;
  width: 2.4cqw;
  height: 3.2cqw;
  min-width: 9px;
  min-height: 12px;
  border: 1px solid rgba(236, 239, 244, 0.35);
  border-radius: 0.4cqw 0.4cqw 0.8cqw 0.8cqw;
  background: rgba(236, 239, 244, 0.08);
  animation: potion-float 3s ease-in-out infinite;
}

.potion-neck {
  position: absolute;
  top: -30%;
  left: 30%;
  width: 40%;
  height: 35%;
  border: 1px solid rgba(236, 239, 244, 0.3);
  border-bottom: 0;
  border-radius: 2px 2px 0 0;
  background: rgba(236, 239, 244, 0.12);
}

.potion-liquid {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 8%;
  height: 55%;
  border-radius: 0.3cqw 0.3cqw 0.6cqw 0.6cqw;
  background: #bf616a;
  box-shadow: 0 0 10px rgba(191, 97, 106, 0.5);
}

@keyframes potion-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6%);
  }
}

.orc {
  position: absolute;
  z-index: 4;
  right: 15%;
  bottom: 31%;
  width: 4.2cqw;
  height: 4.8cqw;
  min-width: 17px;
  min-height: 19px;
  border: 1px solid #4f6b3f;
  border-radius: 0.35cqw;
  background: linear-gradient(180deg, #5b7a45, #3e5a31);
  animation: orc-bob 3.2s ease-in-out infinite;
}

@keyframes orc-bob {
  0%,
  100% {
    transform: translateY(0) scaleY(1);
  }
  50% {
    transform: translateY(-3%) scaleY(0.98);
  }
}

.orc-eye {
  position: absolute;
  top: 26%;
  left: 20%;
  width: 22%;
  height: 14%;
  background: #ebcb8b;
  box-shadow: 0 0 5px rgba(235, 203, 139, 0.5);
}

.orc-eye.right {
  left: auto;
  right: 20%;
}

.orc-tusk {
  position: absolute;
  bottom: 18%;
  left: 42%;
  width: 16%;
  height: 12%;
  background: #d8dee9;
}

.jump-label {
  position: absolute;
  z-index: 4;
  right: 6%;
  bottom: 5%;
  font-family: var(--font-mono);
  font-size: 1.3cqw;
  letter-spacing: 0.16em;
  color: rgba(129, 161, 193, 0.6);
}

/* ---------- shared overlays ---------- */

.v-index {
  position: absolute;
  z-index: 1;
  right: 2%;
  bottom: -6%;
  font-family: var(--font-mono);
  font-size: 26cqw;
  font-weight: 600;
  line-height: 0.7;
  letter-spacing: -0.08em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(216, 222, 233, 0.07);
  pointer-events: none;
}

.v-scan {
  position: absolute;
  inset: 0;
  z-index: 5;
  background-image: repeating-linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.018) 0,
    rgba(255, 255, 255, 0.018) 1px,
    transparent 1px,
    transparent 3px
  );
  opacity: 0.35;
  pointer-events: none;
}

.v-sheen {
  position: absolute;
  z-index: 6;
  top: -30%;
  left: -70%;
  width: 46%;
  height: 160%;
  transform: translateX(0) rotate(16deg);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent);
  transition: transform 0.9s var(--ease-out);
  pointer-events: none;
}

.visual:hover .v-sheen {
  transform: translateX(340%) rotate(16deg);
}

@media (max-width: 600px) {
  .forge-art {
    gap: 2.2cqw;
    padding: 4.5cqw;
  }

  .forge-code .fln {
    width: 2.2cqw;
  }

  .dc-pill {
    font-size: 5px;
    padding: 3px 6px;
  }

  .forge-version {
    font-size: 5px;
  }
}
</style>
