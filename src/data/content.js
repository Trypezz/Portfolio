import eePatchShot from '../assets/projects/ee-aoc-resolution-patch.webp'
import eeDiscordShot from '../assets/projects/ee-discord-presence.webp'
import dotsShot from '../assets/projects/dots.webp'
import doomlikeShot from '../assets/projects/doomlike.webp'
import jumpingJackShot from '../assets/projects/jumping-jack.webp'

export const profile = {
  name: 'Trypezz',
  handle: 'Trypezz',
  location: 'Germany',
  role: 'Wannabe programmer',
  status: 'Deep in a rabbit hole',
  github: 'https://github.com/Trypezz',
  discord: 'https://discord.com/users/411575050475405312',
  avatar: `${import.meta.env.BASE_URL}avatar.png`,
  tagline: 'I take things apart.',
  intro:
    'Wannabe programmer. Arch enjoyer, btw. I reverse engineer old game binaries, build emulators, and obsess over systems that feel right. Web dev pays the bills. This is the fun part.',
  manifesto:
    'I romanticize well-designed systems. If something feels wrong, I rewrite it. Superficial solutions physically pain me. Depth over convenience, every time.',
  dayNight:
    'By day I write Spring Boot services, wrestle Kubernetes, and ship Vue. By night I am in Ghidra patching a 25-year-old RTS, or pushing opcodes through a partial Game Boy CPU. One pays in money. The other pays in dopamine.',
  quote:
    'Because you never really finish learning. Pretending otherwise is just lying to yourself.',
  quoteSource: 'me, every time a side project gets interesting',
  rotating: [
    'patching Empire Earth',
    'emulating a Game Boy',
    'ricing Hyprland',
    'overthinking a rewrite',
  ],
  principles: [
    {
      index: '01',
      title: 'Depth over convenience.',
      body: 'The long way is usually the only way that survives contact with reality. (except WebDev)',
    },
    {
      index: '02',
      title: 'Taste is a feature.',
      body: 'I care how it feels, not just whether it compiles.',
    },
    {
      index: '03',
      title: 'Break it to understand it.',
      body: 'Binaries, handhelds, engines. The best documentation is a debugger.',
    },
    {
      index: '04',
      title: 'Never really finished.',
      body: 'Learning is the point. Pretending otherwise is just lying to yourself.',
    },
  ],
  exploring: [
    'Empire Earth binary internals',
    'Game Boy DMG emulation',
    'Hyprland config, again',
    'Whatever is waiting at 3 AM',
  ],
  log: [
    { time: '02:47', text: 'Empire Earth renders at 800x600? Not on my watch.' },
    { time: '03:12', text: "Found the resolution constant. Of course it's a magic number." },
    { time: '04:38', text: 'It works at 2560x1440. I am never sleeping again.' },
  ],
}

export const sections = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'terminal', label: 'Terminal', index: '03' },
  { id: 'stack', label: 'Stack', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
]

export const projects = [
  {
    id: 'ee-resolution-patch',
    title: 'EE-AoC Resolution Patch',
    repoName: 'EE-AoC-resolution-patch',
    category: 'reverse-engineering',
    categoryLabel: 'Reverse engineering',
    short: 'Native 1440p in a 2001 RTS, done with one carefully aimed binary patch.',
    description:
      'A CLI tool that binary-patches Empire Earth: The Art of Conquest so it renders natively at modern resolutions.',
    language: 'C',
    languageColor: '#88C0D0',
    stars: 3,
    accent: '#88C0D0',
    status: 'Needs testers',
    statusTone: 'warn',
    tagline: '25-year-old RTS. 2026 resolution.',
    image: eePatchShot,
    imageFit: 'contain',
    stack: ['C', 'Ghidra', 'Binary patching', 'CLI'],
    story: [
      'Empire Earth: The Art of Conquest still renders at resolutions from the CRT era. Upscaling works, but the image stays soft and the UI keeps its old proportions. I wanted to know if the game could ask for more pixels instead of pretending.',
      'So I opened the executable, found the resolution constant, and patched it. The CLI writes the size from resolution.conf straight into EE-AOC.exe. It has apply and revert commands, changes no game data, and ships builds for Linux and Windows. The Steam Gold Edition works. Other builds still need testers.',
    ],
    highlights: [
      'Native render resolution, not upscaling',
      'Apply and revert workflow',
      'Steam Gold Edition, Linux and Windows builds',
      'Ultrawide is still unsupported. Testers welcome.',
    ],
    links: [
      { label: 'Repository', href: 'https://github.com/Trypezz/EE-AoC-resolution-patch' },
      {
        label: 'Releases',
        href: 'https://github.com/Trypezz/EE-AoC-resolution-patch/releases/latest',
      },
    ],
    note: 'Unofficial fan tool. You need a legally obtained copy of the game. Back up EE-AOC.exe before you patch it.',
  },
  {
    id: 'dots',
    title: 'dots',
    repoName: 'dots',
    category: 'linux',
    categoryLabel: 'Linux',
    short: 'Hand-written Arch and Hyprland dotfiles. Tiling, themes, and taste.',
    description: 'My daily driver, expressed as 390 files of configs, scripts, and wallpaper switchers.',
    language: 'Shell',
    languageColor: '#A3BE8C',
    stars: 12,
    accent: '#A3BE8C',
    status: 'Always evolving',
    statusTone: 'ok',
    tagline: 'Arch and Hyprland, tuned until it feels right.',
    image: dotsShot,
    stack: ['Shell', 'Hyprland', 'Waybar', 'Rofi', 'Kitty', 'Arch Linux'],
    story: [
      'My daily driver, expressed as 390 files. Hyprland rules, Waybar modules, Rofi menus, SwayNC, Kitty, Hyprlock, fastfetch, cava, and the bash glue that makes theme and wallpaper switching feel instant.',
      'Every config and script is hand-written. It is not a polished product and it is not meant to be. It is a living system that gets reworked the moment something feels off. Twelve stars later, I am still not done.',
    ],
    highlights: [
      'Hyprland, Waybar, Rofi, SwayNC, Kitty',
      'Custom theme and wallpaper switchers',
      'SDDM and lockscreen included',
      'Hand-written bash, no framework',
    ],
    links: [{ label: 'Repository', href: 'https://github.com/Trypezz/dots' }],
  },
  {
    id: 'ee-discord-presence',
    title: 'EE Discord Rich Presence',
    repoName: 'EE-Discord-Rich-Presence',
    category: 'reverse-engineering',
    categoryLabel: 'Reverse engineering',
    short: 'Civilization, epoch, and player count, pulled out of game memory and into Discord.',
    description:
      'A Linux tool that reads the Empire Earth process and publishes a proper Discord Rich Presence.',
    language: 'C',
    languageColor: '#B48EAD',
    stars: 2,
    accent: '#B48EAD',
    status: 'Linux only',
    statusTone: 'info',
    tagline: 'Let your friends know which epoch you are stuck in.',
    image: eeDiscordShot,
    imageFit: 'contain',
    imageFrame: true,
    stack: ['C', 'Discord RPC', '/proc', 'Linux'],
    story: [
      'Empire Earth does not tell Discord anything useful, so your friends just see a green dot. This Linux tool reads the running game memory and turns it into a proper Rich Presence: civilization, epoch, and player count.',
      'It launches with Steam, exits when the game does, and leaves the game folder alone. Linux only for now. Windows support sits on the pile of things I will do when motivation arrives.',
    ],
    highlights: [
      'Shows civilization, epoch, and player count',
      'Starts and exits with the game',
      'Talks to the Discord desktop app over its local socket',
      'Linux only, /proc reads and all',
    ],
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/Trypezz/EE-Discord-Rich-Presence',
      },
      {
        label: 'Releases',
        href: 'https://github.com/Trypezz/EE-Discord-Rich-Presence/releases/latest',
      },
    ],
  },
  {
    id: 'gameboy-emu',
    title: 'Gameboy-Emu',
    repoName: 'Gameboy-Emu',
    category: 'emulation',
    categoryLabel: 'Emulation',
    short: 'A Game Boy DMG emulator in C++23. No pixels yet, every opcode a lesson.',
    description:
      'A learning project that loads a ROM, parses the cartridge header, and runs a subset of the LR35902 CPU.',
    language: 'C++',
    languageColor: '#EBCB8B',
    stars: 3,
    accent: '#EBCB8B',
    status: 'In progress',
    statusTone: 'info',
    tagline: 'A Game Boy, rebuilt one opcode at a time.',
    stack: ['C++23', 'CMake', 'SDL3', 'LR35902'],
    story: [
      'A Game Boy DMG emulator in C++23, built to learn what emulation actually means. It loads a ROM, parses the cartridge header, and runs a subset of the LR35902 CPU. That is it. No video, audio, or input yet.',
      'The goal is not a playable emulator. The goal is to understand each layer: instruction decoding, the memory bus, timing, and eventually the PPU. Unimplemented opcodes stop the loop and print a message, which is a very honest progress bar.',
    ],
    highlights: [
      'Cartridge load and header parsing',
      'Partial LR35902 CPU with loads, inc/dec, some ALU, JP',
      'Memory bus stub, PPU and interrupts pending',
      'No ROMs included. Bring your own dump.',
    ],
    links: [{ label: 'Repository', href: 'https://github.com/Trypezz/Gameboy-Emu' }],
  },
  {
    id: 'spriteforge',
    title: 'SpriteForge',
    repoName: 'SpriteForge',
    category: 'game-dev',
    categoryLabel: 'Game dev',
    short: 'A C# 2D engine that hides the boilerplate so game dev stays fun. Archived.',
    description:
      'A code-first 2D game framework on Raylib with sensible defaults and an entity system.',
    language: 'C#',
    languageColor: '#D08770',
    stars: 2,
    accent: '#D08770',
    status: 'Archived',
    statusTone: 'muted',
    tagline: 'Game dev without the ceremony.',
    stack: ['C#', 'Raylib', '.NET 9'],
    story: [
      'SpriteForge started with a simple frustration. Every C# game library made me fight the setup before I could make anything fun. So I built a code-first 2D framework on Raylib with sensible defaults, an entity system, and a camera that just works.',
      'It is archived now. Time and motivation moved on. It is still the project that taught me the most about API design, defaults, and how much friction a beginner will tolerate. The README says GameDev, the way it should feel, and I still believe that.',
    ],
    highlights: [
      'Code-first 2D engine on Raylib',
      'Entity system and simple camera',
      'Sensible defaults, minimal boilerplate',
      'Archived, lessons survived',
    ],
    links: [{ label: 'Repository', href: 'https://github.com/Trypezz/SpriteForge' }],
  },
  {
    id: 'doomlike',
    title: 'DoomLike',
    repoName: 'DoomLike',
    category: 'game-dev',
    categoryLabel: 'Game dev',
    short: 'A Python raycasting experiment from the era of fake 3D and real curiosity.',
    description: 'A Python attempt at a Doom-like renderer, built to learn how raycasting works.',
    language: 'Python',
    languageColor: '#BF616A',
    stars: 2,
    accent: '#BF616A',
    status: 'Archived',
    statusTone: 'muted',
    tagline: 'Fake 3D. Real lessons.',
    image: doomlikeShot,
    stack: ['Python', 'Raycasting'],
    story: [
      'A Python experiment in raycasting. Cast a ray, find the nearest wall, draw a vertical strip, repeat. It is fake 3D, but the math is real, and building it taught me more about rendering than any tutorial.',
      'Archived once the learning goal was met. Somewhere in the history is a version that runs at a stable frame rate, which is more than I expected.',
    ],
    highlights: [
      'Raycasting renderer from scratch',
      'Walls, perspective, and a lot of debugging',
      'Python and questionable math',
      'Archived experiment',
    ],
    links: [{ label: 'Repository', href: 'https://github.com/Trypezz/DoomLike' }],
  },
  {
    id: 'jumping-jack',
    title: 'Jumping-Jack',
    repoName: 'Jumping-Jack',
    category: 'game-dev',
    categoryLabel: 'Game dev',
    short: 'A Java Swing platformer with handcrafted and generated levels. Where it began.',
    description:
      'A 2D platformer with three characters, combat, potions, and procedurally generated levels.',
    language: 'Java',
    languageColor: '#81A1C1',
    stars: 1,
    accent: '#81A1C1',
    status: 'Archived',
    statusTone: 'muted',
    tagline: 'The first game I actually finished. Mostly.',
    image: jumpingJackShot,
    imagePosition: '50% 68%',
    stack: ['Java', 'Swing', 'Gradle'],
    story: [
      'The first game I actually finished. A 2D platformer in Java Swing with three characters, health, attacks, potions, and a score system. The first five levels are handcrafted. Everything after that is generated, for better and worse.',
      'It also reports your in-game activity to Discord, which should tell you something about my priorities. Archived now, but this is where the game dev rabbit hole started.',
    ],
    highlights: [
      'Three characters, combat, potions, score',
      'Five handcrafted levels, then procedural ones',
      'Discord Rich Presence integration',
      'Java Swing and Gradle',
    ],
    links: [{ label: 'Repository', href: 'https://github.com/Trypezz/Jumping-Jack' }],
  },
]

export const categories = [
  { id: 'all', label: 'All', count: projects.length },
  {
    id: 'reverse-engineering',
    label: 'Reverse engineering',
    count: projects.filter((p) => p.category === 'reverse-engineering').length,
  },
  {
    id: 'game-dev',
    label: 'Game dev',
    count: projects.filter((p) => p.category === 'game-dev').length,
  },
  {
    id: 'emulation',
    label: 'Emulation',
    count: projects.filter((p) => p.category === 'emulation').length,
  },
  {
    id: 'linux',
    label: 'Linux',
    count: projects.filter((p) => p.category === 'linux').length,
  },
]

export const shifts = [
  {
    id: 'day',
    label: 'Day job',
    kicker: '9 to 5, pays the bills',
    title: 'Web dev, apparently.',
    blurb:
      'Spring Boot services, Kubernetes YAML, and Vue frontends. Yes, I know. The irony is not lost on me.',
    note: 'The bills get paid. The taste stays intact.',
    items: [
      { name: 'Java', note: 'The workhorse', icon: 'coffee' },
      { name: 'Spring Boot', note: 'Services that stay up', icon: 'server' },
      { name: 'Kubernetes', note: 'YAML, but at scale', icon: 'box' },
      { name: 'Vue.js', note: "The day job's plot twist", icon: 'layers' },
    ],
  },
  {
    id: 'night',
    label: 'Night shift',
    kicker: 'After hours, pays in happiness',
    title: 'Closer to the metal.',
    blurb:
      'C, C++, and Ghidra. Binaries, emulators, and the kind of bugs you can only find at 3 AM.',
    note: 'No standups. Just a debugger and questionable decisions.',
    items: [
      { name: 'C / C++', note: 'Binaries, emulators, memory', icon: 'cpu' },
      { name: 'Ghidra', note: 'Where the magic numbers live', icon: 'search' },
      { name: 'C#', note: "SpriteForge's legacy", icon: 'gamepad' },
      { name: 'Lua / Bash', note: 'Neovim and glue', icon: 'terminal' },
    ],
  },
]

export const interests = [
  'Reverse engineering',
  'Game dev and custom engines',
  'Software architecture',
  'Tasteful over-engineering',
  'Linux ricing',
  '3 AM debugging',
]

export const socials = [
  { id: 'github', label: 'GitHub', handle: 'Trypezz', href: profile.github },
  { id: 'discord', label: 'Discord', handle: 'Trypezz', href: profile.discord },
]
