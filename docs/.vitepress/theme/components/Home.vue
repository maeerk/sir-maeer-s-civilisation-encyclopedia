<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { sections } from '../../sections'
import { slug } from '../../plates'

const { theme } = useData()

// three illustrations head each subject
const pictures: Record<string, string[]> = {
  'The world': ['Grassland', 'Mountains', 'River'],
  Cities: ['City, size 5', 'Walled city', 'City in disorder'],
  Armies: ['Legion', 'Knights', 'Battleship'],
  Civilisation: ['Diplomat', 'Great Library', 'Palace']
}
</script>

<template>
  <div class="home">
    <header>
      <!-- 40px pixel art shown at a whole multiple, so its pixels stay even -->
      <img class="logo" :src="withBase('/logo.svg')" alt="" width="120" height="120" />
      <div>
        <h1>Sir Maeer's Civilisation</h1>
        <p>
          The encyclopedia of a game about founding a people on an unknown map and
          carrying them from their first city to the stars.
        </p>
      </div>
    </header>

    <nav class="contents" aria-label="All articles">
      <section v-for="s in sections" :key="s.text">
        <h2>{{ s.text }}</h2>
        <div class="pictures">
          <img v-for="name in pictures[s.text]" :key="name" :src="withBase(`/plates/${slug(name)}.webp`)" :alt="name" />
        </div>
        <ul>
          <li v-for="item in s.items" :key="item.link">
            <a :href="withBase(item.link)">{{ item.text }}</a>
            <span>{{ item.about }}</span>
          </li>
        </ul>
      </section>
    </nav>

    <!-- VitePress hides its footer beside a sidebar, so the notice is set here -->
    <footer>{{ theme.footer.message }}</footer>
  </div>
</template>

<style scoped>
header { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-bottom: 40px; }
.logo { flex: none; }
header div { flex: 1; min-width: 260px; }
h1 { font-family: var(--atlas-font-serif); font-size: clamp(2rem, 4.5vw, 2.9rem); font-weight: 700; line-height: 1.15; }
header p { max-width: 56ch; margin-top: 8px; font-family: var(--atlas-font-serif); font-size: 1.15rem; color: var(--vp-c-text-2); }

.contents { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; }
section h2 { padding-bottom: 6px; border-bottom: 2px solid var(--vp-c-text-1); font-family: var(--atlas-font-serif); font-size: 1.45rem; font-weight: 700; }
.pictures { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: center; gap: 8px; margin: 14px 0; }
.pictures img { width: 100%; image-rendering: pixelated; background: #fff; border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 4px; }
ul { list-style: none; padding: 0; }
li { margin-bottom: 10px; line-height: 1.45; }
li a { display: block; font-weight: 600; color: var(--vp-c-brand-1); }
li a:hover { text-decoration: underline; }
li span { font-size: 0.92rem; color: var(--vp-c-text-2); }
footer { margin-top: 56px; padding-top: 16px; border-top: 1px solid var(--vp-c-divider); font-size: 0.85rem; color: var(--vp-c-text-2); }
</style>
