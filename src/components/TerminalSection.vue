<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { profile, projects } from '../data/content'
import { stars } from '../lib/stars'
import { lockScroll, scrollToId, unlockScroll } from '../lib/scroll'
import { useTheme } from '../lib/theme'
import AppIcon from './AppIcon.vue'

const { theme, toggleTheme } = useTheme()

const inputEl = ref(null)
const bodyEl = ref(null)
const termWinEl = ref(null)
const input = ref('')
const lines = ref([])
const history = ref([])
const inVim = ref(false)
const vimBin = ref('vim')
const vimHole = ref(null)
let lineId = 0
let histPos = -1
let draft = ''
let vimJoke = 0
let vimTrapOn = false

const quickCommands = [
  { command: 'help', desc: 'the lay of the land' },
  { command: 'whoami', desc: 'the short version' },
  { command: 'projects', desc: 'the evidence' },
  { command: 'neofetch', desc: 'system facts' },
  { command: 'theme', desc: 'commit to the bit' },
  { command: 'sudo', desc: 'do not' },
]

const knownCommands = [
  'help',
  'whoami',
  'projects',
  'open',
  'neofetch',
  'theme',
  'clear',
  'sudo',
  'ls',
  'cat',
  'uname',
  'date',
  'pwd',
  'hardware',
  'cd',
  'echo',
  'github',
  'discord',
  'contact',
  'stack',
  'history',
  'exit',
  'rm',
  'coffee',
  'arch',
]

const archAscii = String.raw`
        /\
       /  \
      / /\ \
     / /  \ \
    / /    \ \
   /_/      \_\
       arch
`.split('\n')

function add(text = '', tone = 'dim', kind = 'out') {
  lines.value.push({ id: lineId++, text, tone, kind })
  if (lines.value.length > 260) lines.value = lines.value.slice(-260)
}

function blank() {
  lines.value.push({ id: lineId++, kind: 'blank' })
}

function scrollBottom() {
  nextTick(() => {
    if (bodyEl.value) bodyEl.value.scrollTop = bodyEl.value.scrollHeight
  })
}

function welcome() {
  const motd = [
    '     /\\      Trypezz\' shell 2.0.1',
    '    /  \\     Arch Linux x86_64',
    '   / /\\ \\    zsh 5.9.2',
    '  / /  \\ \\   visitor session',
    ' /_/    \\_\\  welcome back',
  ]
  for (const line of motd) add(line, 'accent-soft')
  blank()
  add("Type 'help' for commands, or 'sudo' if you enjoy disappointment.", 'faint')
  add('last login: 03:12 on tty1, no regrets', 'faint')
  blank()
}

function openUrl(url) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

function starsFor(project) {
  return stars[project.id] ?? project.stars
}

function printHelp() {
  const rows = [
    ['help', 'this list'],
    ['whoami', 'the short version'],
    ['projects', 'list the public repos'],
    ['open <name>', 'open a repo in a new tab'],
    ['neofetch', 'system facts'],
    ['hardware', 'get my hardware info'],
    ['theme', 'toggle dark / light'],
    ['clear', 'wipe the screen'],
    ['sudo', 'try it'],
  ]
  add('available commands', 'accent')
  for (const [cmd, desc] of rows) {
    add(`  ${cmd.padEnd(13)} ${desc}`, 'dim')
  }
  blank()
  add("  tab completes, ↑ ↓ walks history, ctrl+L clears.", 'faint')
}

function printProjects() {
  add(`${projects.length} public repos, sorted by how recently I touched them`, 'accent')
  blank()
  projects.forEach((project, index) => {
    const number = String(index + 1).padStart(2, '0')
    add(
      `${number}  ${project.title.padEnd(26)} ★${starsFor(project)}  ${project.status.toLowerCase()}`,
      'dim',
    )
  })
  blank()
  add("  open <number> or open <name>   e.g. open 2", 'faint')
}

function printNeofetch() {
  add('trypezz@arch', 'accent')
  add('----------------------------', 'faint')
  for (const line of archAscii) {
    if (line.trim()) add(line, 'accent-soft')
  }
  blank()
  add(`OS       Arch Linux x86_64`, 'dim')
  add(`WM       Hyprland`, 'dim')
  add(`Shell    zsh`, 'dim')
  add(`Editor   Neovim`, 'dim')
  add(`Terminal Kitty`, 'dim')
  add(`Theme    Dark, obviously`, 'dim')
  add(`Uptime   since the last rabbit hole`, 'dim')
  add(`Packages too many to list here`, 'faint')
}

function printContact() {
  add('the usual places', 'accent')
  add(`github   ${profile.github}`, 'dim')
  add(`discord  ${profile.discord}`, 'dim')
  blank()
  add("  Open an issue on any repo. I don't bite, most of the time.", 'faint')
}

function handleSudo(args) {
  if (!args) {
    add('sudo: no root here. There is only Vue and questionable decisions.', 'warn')
    return
  }
  if (/^rm\s+-rf\s+\/?$/.test(args)) {
    add('Absolutely not. I use Arch, not a death wish.', 'danger')
    return
  }
  if (/^make me a sandwich/i.test(args)) {
    add('Okay.', 'accent')
    add('sandwich acquired. sudo is powerful.', 'dim')
    return
  }
  if (/^(vim|vi|nvim)(?:\s|$)/.test(args)) {
    add('sudo will not save you from this.', 'warn')
    enterVim(args.split(/\s+/)[0])
    return
  }
  if (/^pacman(?:\s|$)/.test(args)) {
    handlePacman(args.slice('pacman'.length).trim())
    return
  }
  add(`sudo: ${args}: command not found. Also, no.`, 'warn')
}

const vimStuck = [
  'you are in vim. the exit is a colon and a letter.',
  'not that. colon, then q.',
  'still here. vim does not negotiate.',
  'ctrl+c leaves lesser programs.',
  'reload works. so does the command everyone googles.',
  'the mouse will not save you. neither did that.',
]

function nextVimJoke() {
  const line = vimStuck[vimJoke % vimStuck.length]
  vimJoke += 1
  return line
}

function isVimQuit(value) {
  return /^:q!?$/.test(value)
}

function nearQuit(value) {
  if (/^:Q!?$/.test(value)) return 'lowercase. vim is petty.'
  if (/^:wq!?$/.test(value) || /^:x!?$/.test(value) || value === 'ZZ') {
    return 'nothing to write. leaving is a different letter.'
  }
  if (value === 'ZQ') return 'close. still not it.'
  if (/^q!?$/.test(value)) return 'the colon is load-bearing.'
  if (/^:\s+q!?$/.test(value)) return 'no space. vim is not prose.'
  if (value === ':quit' || value === ':exit' || /^:qa!?$/.test(value)) {
    return 'one file. one door. it is not that one.'
  }
  return ''
}

function insideTerm(target) {
  return Boolean(termWinEl.value && target && termWinEl.value.contains(target))
}

function onVimKey(event) {
  if (!inVim.value) return
  if (event.key === 'F5' || event.key === 'F12') return
  const key = event.key.toLowerCase()
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && ['i', 'j', 'c'].includes(key)) return
  if ((event.ctrlKey || event.metaKey) && key === 'r') return
  if ((event.ctrlKey || event.metaKey) && key === 'w') return

  if ((event.ctrlKey || event.metaKey) && key === 'k') {
    event.preventDefault()
    event.stopPropagation()
    add('the command menu is outside. you are not.', 'warn')
    scrollBottom()
    return
  }

  if (event.target !== inputEl.value) {
    event.preventDefault()
    event.stopPropagation()
    inputEl.value?.focus()
  }
}

function onVimPointer(event) {
  if (!inVim.value) return
  if (insideTerm(event.target)) return
  event.preventDefault()
  event.stopPropagation()
  inputEl.value?.focus()
}

function onVimWheel(event) {
  if (!inVim.value) return
  if (bodyEl.value?.contains(event.target)) return
  event.preventDefault()
  event.stopPropagation()
}

function onVimFocus(event) {
  if (!inVim.value) return
  if (event.target === inputEl.value) return
  if (insideTerm(event.target)) return
  inputEl.value?.focus()
}

function updateVimHole() {
  const el = termWinEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const pad = 8
  const top = Math.max(0, rect.top - pad)
  const left = Math.max(0, rect.left - pad)
  const right = Math.max(0, window.innerWidth - rect.right - pad)
  const bottom = Math.max(0, window.innerHeight - rect.bottom - pad)
  vimHole.value = {
    top,
    left,
    right,
    bottom,
    width: Math.max(0, window.innerWidth - left - right),
    height: Math.max(0, window.innerHeight - top - bottom),
  }
}

function bindVimTrap() {
  if (vimTrapOn) return
  vimTrapOn = true
  window.addEventListener('keydown', onVimKey, true)
  window.addEventListener('pointerdown', onVimPointer, true)
  window.addEventListener('click', onVimPointer, true)
  window.addEventListener('auxclick', onVimPointer, true)
  window.addEventListener('contextmenu', onVimPointer, true)
  window.addEventListener('resize', updateVimHole)
  window.addEventListener('wheel', onVimWheel, { capture: true, passive: false })
  window.addEventListener('touchmove', onVimWheel, { capture: true, passive: false })
  document.addEventListener('focusin', onVimFocus, true)
}

function unbindVimTrap() {
  if (!vimTrapOn) return
  vimTrapOn = false
  vimHole.value = null
  window.removeEventListener('keydown', onVimKey, true)
  window.removeEventListener('pointerdown', onVimPointer, true)
  window.removeEventListener('click', onVimPointer, true)
  window.removeEventListener('auxclick', onVimPointer, true)
  window.removeEventListener('contextmenu', onVimPointer, true)
  window.removeEventListener('resize', updateVimHole)
  window.removeEventListener('wheel', onVimWheel, { capture: true })
  window.removeEventListener('touchmove', onVimWheel, { capture: true })
  document.removeEventListener('focusin', onVimFocus, true)
}

function enterVim(bin) {
  if (inVim.value) return
  vimBin.value = bin
  vimJoke = 0
  inVim.value = true
  scrollToId('terminal', { immediate: true, duration: 0, force: true })
  lockScroll()
  bindVimTrap()
  add('~', 'faint')
  add('~', 'faint')
  add(`${bin}  nowhere.txt`, 'accent')
  add('"nowhere.txt" [New]', 'dim')
  blank()
  add('you opened vim. that was the mistake.', 'warn')
  nextTick(() => {
    updateVimHole()
    requestAnimationFrame(updateVimHole)
    inputEl.value?.focus()
  })
}

function exitVim() {
  if (!inVim.value) return
  inVim.value = false
  unbindVimTrap()
  unlockScroll()
}

function handleVimLine(value) {
  if (!value) {
    add('~', 'faint')
    scrollBottom()
    inputEl.value?.focus()
    return
  }

  add(value, 'cmd-text', 'vimcmd')
  input.value = ''
  histPos = -1

  if (isVimQuit(value)) {
    add('you found the door.', 'accent')
    add(
      value.endsWith('!')
        ? 'the bang was unnecessary. there was nothing to discard.'
        : 'nothing was saved. there was nothing to save.',
      'dim',
    )
    exitVim()
    scrollBottom()
    return
  }

  const near = nearQuit(value)
  add(near || nextVimJoke(), near ? 'warn' : 'dim')
  scrollBottom()
  inputEl.value?.focus()
}

function handleOpen(args) {
  if (!args) {
    add("open: what exactly? try 'projects' for the list.", 'warn')
    return
  }

  const target = args.toLowerCase()

  if (target === 'github') {
    openUrl(profile.github)
    add(`opening ${profile.github}`, 'accent')
    return
  }
  if (target === 'discord') {
    openUrl(profile.discord)
    add(`opening ${profile.discord}`, 'accent')
    return
  }

  const numeric = Number.parseInt(target, 10)
  const project =
    Number.isInteger(numeric) && numeric >= 1 && numeric <= projects.length
      ? projects[numeric - 1]
      : projects.find(
        (p) =>
          p.id === target ||
          p.repoName.toLowerCase() === target ||
          p.title.toLowerCase().includes(target),
      )

  if (!project) {
    add(`open: no project called '${args}'. try 'projects'.`, 'warn')
    return
  }

  openUrl(project.links[0].href)
  add(`opening ${project.title} -> github`, 'accent')
}

function handleCat(args) {
  if (!args) {
    add('usage: cat <file>. try ls.', 'warn')
    return
  }
  if (args === 'manifesto.txt' || args === 'manifesto') {
    add(profile.quote, 'dim')
    blank()
    add(`  // ${profile.quoteSource}`, 'faint')
    return
  }
  if (args === 'rabbit_hole.log' || args === 'rabbit_hole') {
    for (const entry of profile.log) {
      add(`${entry.time}  ${entry.text}`, 'dim')
    }
    return
  }
  if (args === 'about.md' || args === 'about') {
    add(profile.manifesto, 'dim')
    blank()
    add(profile.dayNight, 'dim')
    return
  }
  add(`cat: ${args}: no such file. try ls.`, 'warn')
}

function clearTerminal() {
  if (inVim.value) {
    add('clear is a shell command. you left the shell.', 'warn')
    scrollBottom()
    inputEl.value?.focus()
    return
  }
  lines.value = []
  add('screen cleared. still here though.', 'faint')
  blank()
  add("type 'help' whenever.", 'muted')
}

function handlePacman(args) {
  if (/(^|\s)-Syy?u(\s|$)/.test(args)) {
    add(':: Synchronizing package databases...', 'dim')
    add('nothing to do. the rice is already perfect.', 'accent')
    add('lying.', 'faint')
    return
  }
  add('pacman: the rice is fine. -Syu will not change that.', 'warn')
}

function runCommand(raw) {
  const value = raw.trim()
  if (inVim.value) {
    handleVimLine(value)
    return
  }
  if (!value) return

  add(value, 'cmd-text', 'cmd')
  history.value.push(value)
  if (history.value.length > 60) history.value.shift()
  histPos = -1
  draft = ''
  input.value = ''

  const parts = value.split(/\s+/)
  const command = parts[0].toLowerCase()
  const args = parts.slice(1).join(' ')
  const rest = value.slice(parts[0].length).trim()

  switch (command) {
    case 'help':
      printHelp()
      break
    case 'whoami':
    case 'about':
      add('trypezz / wannabe programmer / professional overthinker', 'dim')
      add(profile.dayNight, 'dim')
      add('Arch Linux daily driver. Reverse engineering enthusiast.', 'dim')
      break
    case 'projects':
      printProjects()
      break
    case 'open':
      handleOpen(rest)
      break
    case 'neofetch':
      printNeofetch()
      break
    case 'theme': {
      const next = theme.value === 'dark' ? 'light' : 'dark'
      toggleTheme()
      if (next === 'light') add('theme -> light. flashbang armed. look away.', 'warn')
      else add(`theme -> ${next}. commitment issues resolved.`, 'accent')
      break
    }
    case 'clear':
      clearTerminal()
      break
    case 'sudo':
      handleSudo(rest)
      break
    case 'ls':
      add('about.md   manifesto.txt   rabbit_hole.log   projects/   dots/', 'dim')
      break
    case 'cat':
      handleCat(rest)
      break
    case 'uname':
      add('Linux 7.3.8-1-cachyos-bore #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux', 'dim')
      add('btw.', 'accent')
      break
    case 'date':
      add(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Berlin',
          dateStyle: 'full',
          timeStyle: 'medium',
        }).format(new Date()),
        'dim',
      )
      break
    case 'pwd':
      add('/home/trypezz', 'dim')
      break
    case 'hardware':
      add('Display:       2 Monitors a 2560x1440 @ 180hz')
      add('Mainboard:     ASRock x570 Pro4')
      add('CPU:           AMD Ryzen 5 3600 (12) @ 4.21 GHz')
      add('GPU:           NVIDIA GeForce RTX 2070 SUPER [Discrete]')
      add('G-Driver:      nvidia (open source) 620.85.02')
      add('RAM:           32 GB DDR4 @ 3600 MHz')
      add('Storage:       3.5 TB across 4 Disks')
      break
    case 'cd':
      add('You are already home.', 'dim')
      break
    case 'echo':
      add(rest || '', 'dim')
      break
    case 'github':
      openUrl(profile.github)
      add(`opening ${profile.github}`, 'accent')
      break
    case 'discord':
      openUrl(profile.discord)
      add(`opening ${profile.discord}`, 'accent')
      break
    case 'contact':
      printContact()
      break
    case 'stack':
      add('day job    Java · Spring Boot · Kubernetes · Vue', 'dim')
      add('night shift C · C++ · C# · Ghidra · Lua · Bash', 'dim')
      add('interests  reverse engineering · emulation · game dev', 'dim')
      break
    case 'history':
      history.value.forEach((entry, index) => {
        add(`${String(index + 1).padStart(3, ' ')}  ${entry}`, 'dim')
      })
      break
    case 'exit':
      add('There is no escape. Only scroll.', 'warn')
      break
    case 'rm':
      add('Permission denied. And emotionally, too.', 'danger')
      break
    case 'coffee':
      add("HTTP 418: I'm a teapot. Coffee is not in my system.", 'warn')
      break
    case 'arch':
      add('btw.', 'accent')
      break
    case '42':
      add('The answer. Still no idea what the question was.', 'accent')
      break
    case 'vim':
    case 'vi':
    case 'nvim':
      enterVim(command)
      break
    case 'pacman':
      handlePacman(rest)
      break
    case 'make':
      add("make: *** No rule to make target 'motivation'. Stop.", 'danger')
      break
    case 'sleep':
      add('Failed to start sleep.service.', 'danger')
      add('it failed here too.', 'faint')
      break
    case 'ghidra':
      add('ghidra  nowhere.txt', 'accent')
      add('00000000  54 52 59 50 45 5a 5a   TRYPEZZ', 'dim')
      add('00000008  e8 00 00 00 00         call    nowhere', 'dim')
      add('unimplemented. the loop stops here.', 'warn')
      break
    default:
      add(`command not found: ${command}. try 'help'.`, 'danger')
  }

  scrollBottom()
}

function submit() {
  runCommand(input.value)
}

function runQuick(command) {
  if (inVim.value) {
    handleVimLine(command)
    return
  }
  runCommand(command)
  nextTick(() => inputEl.value?.focus())
}

function focusInput() {
  if (window.getSelection()?.toString()) return
  inputEl.value?.focus()
}

function complete() {
  const value = input.value
  if (!value) return
  const parts = value.split(/\s+/)

  if (parts.length === 1) {
    const match = knownCommands.find((cmd) => cmd.startsWith(parts[0].toLowerCase()))
    if (match) input.value = `${match} `
    return
  }

  if (parts[0].toLowerCase() === 'open') {
    const target = parts.slice(1).join(' ').toLowerCase()
    const match = projects.find(
      (project) =>
        project.id.startsWith(target) || project.repoName.toLowerCase().startsWith(target),
    )
    if (match) input.value = `open ${match.id}`
  }
}

function onKeydown(event) {
  if (inVim.value) {
    if (event.key === 'Tab' || event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      add('escape is not the escape.', 'warn')
      scrollBottom()
      return
    }
    if (event.key.toLowerCase() === 'l' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      event.stopPropagation()
      add('the screen stays. so do you.', 'warn')
      scrollBottom()
      return
    }
    if (event.key.toLowerCase() === 'c' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      event.stopPropagation()
      add('^C', 'faint', 'vimcmd')
      add('vim saw that. vim did not care.', 'warn')
      input.value = ''
      scrollBottom()
    }
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!history.value.length) return
    if (histPos === -1) {
      draft = input.value
      histPos = history.value.length - 1
    } else if (histPos > 0) {
      histPos -= 1
    }
    input.value = history.value[histPos] || ''
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (histPos === -1) return
    if (histPos < history.value.length - 1) {
      histPos += 1
      input.value = history.value[histPos] || ''
    } else {
      histPos = -1
      input.value = draft
    }
  } else if (event.key === 'Tab') {
    event.preventDefault()
    complete()
  } else if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
    event.preventDefault()
    clearTerminal()
    scrollBottom()
  } else if (event.key.toLowerCase() === 'c' && event.ctrlKey) {
    event.preventDefault()
    add(`${input.value}^C`, 'faint', 'cmd')
    input.value = ''
    histPos = -1
    scrollBottom()
  }
}

onMounted(() => {
  welcome()
})

onBeforeUnmount(() => {
  exitVim()
})
</script>

<template>
  <Teleport to="body">
    <div v-if="inVim && vimHole" class="vim-trap" aria-hidden="true">
      <div class="vim-shade" :style="{ top: '0', left: '0', right: '0', height: `${vimHole.top}px` }"></div>
      <div class="vim-shade" :style="{ top: `${vimHole.top}px`, left: '0', width: `${vimHole.left}px`, height: `${vimHole.height}px` }"></div>
      <div class="vim-shade" :style="{ top: `${vimHole.top}px`, right: '0', width: `${vimHole.right}px`, height: `${vimHole.height}px` }"></div>
      <div class="vim-shade" :style="{ left: '0', right: '0', bottom: '0', height: `${vimHole.bottom}px` }"></div>
    </div>
  </Teleport>

  <section id="terminal" class="section terminal-section">
    <div class="container">
      <div v-reveal class="section-head">
        <div class="eyebrow">
          <span class="num">03</span>
          <span class="rule"></span>
          <span>playground</span>
        </div>
        <div class="head-row">
          <h2>Type <span class="serif grad">something.</span></h2>
          <p class="lead">
            A small fake shell with real links. Type help, or poke one of the commands
            on the side. Nothing here touches your machine. Probably.
          </p>
        </div>
      </div>

      <div class="terminal-layout">
        <div v-reveal class="term-shell" :class="{ 'is-vim': inVim }">
          <div ref="termWinEl" class="win term-win" :class="{ 'is-vim': inVim }" @click="focusInput">
            <p v-if="inVim" class="sr-only">You are stuck in vim. Type :q to leave, or reload the page.</p>
            <div class="win-bar">
              <div class="win-dots" aria-hidden="true">
                <span style="background: #bf616a"></span>
                <span style="background: #ebcb8b"></span>
                <span style="background: #a3be8c"></span>
              </div>
              <span class="win-title">{{ inVim ? `${vimBin} - nowhere.txt` : 'visitor@trypezz: ~ / zsh' }}</span>
              <span class="win-status" :class="{ 'is-stuck': inVim }">
                <span class="status-dot"></span>
                {{ inVim ? 'stuck' : 'connected' }}
              </span>
              <button type="button" class="term-clear" @click.stop="clearTerminal">
                clear
              </button>
            </div>

            <div ref="bodyEl" class="term-body" role="log" aria-live="polite" data-lenis-prevent>
              <div v-for="line in lines" :key="line.id" class="term-line" :class="[
                line.kind === 'vimcmd' ? 'kind-cmd' : `kind-${line.kind}`,
                `tone-${line.tone}`,
              ]">
                <template v-if="line.kind === 'cmd' || line.kind === 'vimcmd'">
                  <template v-if="line.kind === 'cmd'">
                    <span class="term-prompt-user">visitor@trypezz</span>
                    <span class="term-prompt-path">:~$</span>
                  </template>
                  <span class="term-cmd-text">{{ line.text }}</span>
                </template>
                <template v-else-if="line.kind === 'blank'">
                  &nbsp;
                </template>
                <template v-else>
                  {{ line.text }}
                </template>
              </div>
            </div>

            <form class="term-input-row" @submit.prevent="submit">
              <label class="sr-only" for="terminal-input">Terminal command</label>
              <span v-if="!inVim" class="term-prompt-user">visitor@trypezz</span>
              <span v-if="!inVim" class="term-prompt-path">:~$</span>
              <input id="terminal-input" ref="inputEl" v-model="input" class="term-input" type="text"
                :placeholder="inVim ? '' : 'type a command...'" autocomplete="off" autocapitalize="off"
                spellcheck="false" @keydown="onKeydown" />
              <span class="term-caret" aria-hidden="true"></span>
            </form>

            <div class="term-foot">
              <span class="term-foot-left">
                <span>{{ inVim ? vimBin : 'zsh 5.9.2' }}</span>
                <span>utf-8</span>
                <span class="hide-sm">{{ inVim ? 'no history. no tab.' : '↑↓ history · tab complete' }}</span>
              </span>
              <span class="term-foot-right">
                <span class="foot-dot" :class="{ 'is-stuck': inVim }"></span>
                {{ inVim ? 'stuck' : 'insert' }}
              </span>
            </div>
          </div>

          <div class="term-mobile-quick">
            <button v-for="item in quickCommands.slice(0, 4)" :key="item.command" type="button" class="chip term-chip"
              @click="runQuick(item.command)">
              {{ item.command }}
            </button>
          </div>
        </div>

        <aside v-reveal="{ delay: 100 }" class="term-side">
          <div class="side-card">
            <div class="side-head">
              <span class="side-kicker">cheat sheet</span>
              <span class="side-count">{{ quickCommands.length }}</span>
            </div>
            <button v-for="item in quickCommands" :key="item.command" type="button" class="side-cmd"
              @click="runQuick(item.command)">
              <span class="side-cmd-name">{{ item.command }}</span>
              <span class="side-cmd-desc">{{ item.desc }}</span>
              <AppIcon name="arrow-right" :size="12" class="side-arrow" />
            </button>
          </div>

          <div class="side-note">
            <div class="side-note-icon">
              <AppIcon name="terminal" :size="17" />
            </div>
            <p>Fake shell. Real links. No root access.</p>
            <span class="side-note-hint">psst: try <code>sudo</code></span>
          </div>

          <div class="side-shortcuts">
            <span><kbd>↑</kbd><kbd>↓</kbd> history</span>
            <span><kbd>tab</kbd> complete</span>
            <span><kbd>ctrl</kbd><kbd>L</kbd> clear</span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.vim-trap {
  position: fixed;
  inset: 0;
  z-index: 160;
  pointer-events: none;
}

.vim-shade {
  position: absolute;
  background: rgba(8, 10, 14, 0.72);
  pointer-events: auto;
  cursor: not-allowed;
}

.term-shell.is-vim {
  position: relative;
  z-index: 230;
  transform: none;
}

.term-win.is-vim {
  outline: 1px solid rgba(235, 203, 139, 0.45);
}

.term-shell.is-vim .term-mobile-quick {
  pointer-events: none;
  opacity: 0.4;
}

.win-status.is-stuck {
  color: #ebcb8b;
}

.foot-dot.is-stuck {
  background: #ebcb8b;
  box-shadow: 0 0 8px rgba(235, 203, 139, 0.8);
}

.terminal-section {
  border-top: 1px solid var(--line);
}

.terminal-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 274px;
  gap: clamp(18px, 2.4vw, 28px);
  align-items: start;
}

.term-shell {
  min-width: 0;
}

.term-win {
  transition:
    border-color 0.3s ease,
    box-shadow 0.4s ease;
}

.term-win:focus-within {
  border-color: rgba(136, 192, 208, 0.28);
  box-shadow:
    0 36px 90px -42px rgba(0, 0, 0, 0.9),
    0 0 0 1px rgba(136, 192, 208, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.045);
}

.term-clear {
  padding: 3px 7px;
  border: 1px solid var(--win-line);
  border-radius: 5px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--win-dim);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.term-clear:hover {
  color: #d8dee9;
  border-color: rgba(216, 222, 233, 0.24);
}

.term-body {
  height: clamp(330px, 42vh, 400px);
  overflow-y: auto;
  padding: 18px 20px 12px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.7;
  color: #9aa8ba;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  mask-image: linear-gradient(180deg, transparent 0, #000 14px);
}

.term-line {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  animation: term-line-in 0.18s ease both;
}

@keyframes term-line-in {
  from {
    opacity: 0;
    transform: translateY(2px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.kind-blank {
  height: 0.9em;
}

.kind-cmd {
  margin-top: 4px;
  color: #d8dee9;
}

.kind-cmd:first-child {
  margin-top: 0;
}

.term-prompt-user {
  color: #a3be8c;
}

.term-prompt-path {
  margin-right: 7px;
  color: #5e81ac;
}

.term-cmd-text {
  color: #eceff4;
}

.tone-accent {
  color: #88c0d0;
}

.tone-accent-soft {
  color: #6f9aa4;
}

.tone-muted {
  color: #a7b4c5;
}

.tone-faint {
  color: #637185;
}

.tone-warn {
  color: #ebcb8b;
}

.tone-danger {
  color: #bf616a;
}

.term-input-row {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 10px 20px 14px;
  border-top: 1px solid transparent;
  font-family: var(--font-mono);
  font-size: 12.5px;
}

.term-input {
  flex: 1;
  min-width: 0;
  height: 26px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: #eceff4;
  caret-color: transparent;
}

.term-input::placeholder {
  color: #4f5c6e;
}

.term-caret {
  width: 6px;
  height: 13px;
  margin-left: 1px;
  background: #88c0d0;
  animation: blink 1.1s steps(1) infinite;
}

.term-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 8px 14px;
  border-top: 1px solid var(--win-line);
  background: rgba(0, 0, 0, 0.16);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--win-dim);
}

.term-foot-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.term-foot-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #a3be8c;
}

.foot-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #a3be8c;
}

.term-mobile-quick {
  display: none;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.term-chip {
  height: 28px;
  cursor: pointer;
  background: transparent;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.term-chip:hover {
  color: var(--ink);
  border-color: var(--accent);
}

/* sidebar */

.term-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.side-card {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--surface) 30%, transparent);
}

.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 15px;
  border-bottom: 1px solid var(--line);
}

.side-kicker {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent-text);
}

.side-count {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.side-cmd {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 9px 15px;
  border: 0;
  border-bottom: 1px solid var(--line);
  background: transparent;
  text-align: left;
  transition: background-color 0.2s ease;
}

.side-cmd:last-child {
  border-bottom: 0;
}

.side-cmd:hover {
  background: color-mix(in srgb, var(--accent) 5%, transparent);
}

.side-cmd-name {
  min-width: 62px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-dim);
  transition: color 0.2s ease;
}

.side-cmd:hover .side-cmd-name {
  color: var(--accent-text);
}

.side-cmd-desc {
  flex: 1;
  font-size: 11.5px;
  color: var(--faint);
}

.side-arrow {
  color: var(--faint);
  opacity: 0;
  transform: translateX(-3px);
  transition:
    opacity 0.2s ease,
    transform 0.25s var(--ease-out);
}

.side-cmd:hover .side-arrow {
  opacity: 1;
  transform: translateX(0);
  color: var(--accent);
}

.side-note {
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background:
    radial-gradient(ellipse 100% 100% at 0% 0%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 70%),
    color-mix(in srgb, var(--surface) 22%, transparent);
}

.side-note-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin-bottom: 11px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--accent-text);
}

.side-note p {
  font-size: 12px;
  line-height: 1.55;
  color: var(--ink-dim);
}

.side-note-hint {
  display: block;
  margin-top: 9px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.side-note code {
  padding: 1px 4px;
  border: 1px solid var(--line);
  border-radius: 4px;
  color: var(--accent-text);
}

.side-shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 4px 2px;
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--faint);
}

.side-shortcuts span {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.side-shortcuts kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 15px;
  height: 15px;
  padding: 0 3px;
  border: 1px solid var(--line);
  border-radius: 3px;
  background: color-mix(in srgb, var(--bg) 40%, transparent);
  font-family: var(--font-mono);
  font-size: 9.5px;
  color: var(--muted);
}

@media (max-width: 980px) {
  .terminal-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .term-side {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  }

  .side-shortcuts {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .term-body {
    height: 330px;
    padding: 15px 15px 10px;
    font-size: 11.5px;
  }

  .term-input-row {
    padding: 9px 15px 12px;
    font-size: 11.5px;
  }

  .term-input {
    font-size: 11.5px;
  }

  .term-foot {
    font-size: 9.5px;
  }

  .term-foot-left {
    gap: 10px;
  }

  .hide-sm {
    display: none;
  }

  .term-mobile-quick {
    display: flex;
  }

  .term-side {
    grid-template-columns: minmax(0, 1fr);
  }

  .term-clear {
    display: none;
  }
}
</style>
