import { defineConfig } from 'vitepress'
import { sections } from './sections.ts'

// GitHub Pages serves this repository at maeerk.github.io/sir-maeer-s-civilisation-encyclopedia/
const base = '/sir-maeer-s-civilisation-encyclopedia/'

export default defineConfig({
  base,
  lang: 'en-GB',
  title: "Sir Maeer's Civilisation",
  description: "The encyclopedia of Sir Maeer's Civilisation: terrain, cities, armies and how they work.",
  cleanUrls: true,
  // the design is a white page; the switch still offers dark
  appearance: { initialValue: 'light' },
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }]],
  themeConfig: {
    logo: '/logo.svg',
    sidebar: sections.map(({ text, items }) => ({
      text,
      items: items.map(({ text, link }) => ({ text, link }))
    })),
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    footer: {
      message: 'An unofficial fan project, not affiliated with or endorsed by the makers of Sid Meier’s Civilization.'
    }
  }
})
