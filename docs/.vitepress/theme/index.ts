import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import '@fontsource-variable/source-serif-4/wght.css'
import '@fontsource-variable/source-serif-4/wght-italic.css'
import './custom.css'

import Home from './components/Home.vue'
import Plates from './components/Plates.vue'
import SeeAlso from './components/SeeAlso.vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, { 'aside-outline-after': () => h(SeeAlso) }),
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('Plates', Plates)
  }
} satisfies Theme
