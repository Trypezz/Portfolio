import { createApp } from 'vue'

import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import 'lenis/dist/lenis.css'
import './assets/main.css'

import App from './App.vue'
import reveal from './directives/reveal'
import { initTheme } from './lib/theme'

initTheme()

createApp(App).directive('reveal', reveal).mount('#app')
