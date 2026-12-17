import { defineConfig } from 'vitepress'
import { sections } from './sections.ts'

// GitHub Pages serves this repository at maeerk.github.io/sir-maeer-civilisation/
const base = '/sir-maeer-civilisation/'

export default defineConfig({
  base,
  lang: 'en-GB',
  title: 'Sir Maeer Civilisation',
  description: 'The encyclopedia of Sir Maeer Civilisation: terrain, cities, armies and how they work.',
  cleanUrls: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }]],
  themeConfig: {
    logo: '/logo.svg',
    nav: sections.map((s) => ({
      text: s.text,
      link: s.items[0].link,
      activeMatch: `^/${s.items[0].link.split('/')[1]}/`
    })),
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
