<script setup lang="ts">
import { withBase } from 'vitepress'
import { sections } from '../../sections'
import AtlasMap from './AtlasMap.vue'
</script>

<template>
  <div class="home">
    <header class="hero">
      <div>
        <h1>Sir Maeer Civilisation</h1>
        <p class="lead">
          The encyclopedia of a game about founding a people on an unknown map and
          carrying them from their first city to the stars.
        </p>
        <div class="actions">
          <a class="primary" :href="withBase('/world/terrain')">Start with terrain</a>
          <a class="secondary" href="#contents">See all articles</a>
        </div>
      </div>
      <AtlasMap />
    </header>

    <nav id="contents" class="contents" aria-label="All articles">
      <section v-for="s in sections" :key="s.text" :style="{ '--key': `var(--atlas-${s.terrain})` }">
        <h2>{{ s.text }}</h2>
        <ul>
          <li v-for="item in s.items" :key="item.link">
            <a :href="withBase(item.link)">{{ item.text }}</a>
            <span>{{ item.about }}</span>
          </li>
        </ul>
      </section>
    </nav>
  </div>
</template>

<style scoped>
.home { max-width: 1152px; margin: 0 auto; padding: 0 24px; }

.hero {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  align-items: center;
  gap: 56px;
  padding: 56px 0 64px;
}
h1 {
  font-family: var(--atlas-font-display);
  font-size: clamp(2.75rem, 5.5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.02;
  text-wrap: balance;
}
.lead {
  max-width: 34ch;
  margin: 20px 0 28px;
  font-size: 1.3rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
.actions a {
  padding: 10px 20px;
  border: 2px solid var(--vp-c-brand-3);
  font-size: 1.05rem;
  font-weight: 700;
}
.primary { background: var(--vp-c-brand-3); color: #fff; }
.primary:hover { background: var(--vp-c-brand-2); }
.secondary { color: var(--vp-c-brand-1); }
.secondary:hover { background: var(--vp-c-brand-soft); }

.contents {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px;
  padding-bottom: 72px;
  scroll-margin-top: 80px;
}
section { border-top: 8px solid var(--key); padding-top: 14px; }
h2 { font-family: var(--atlas-font-display); font-size: 1.5rem; font-weight: 700; }
ul { list-style: none; padding: 0; margin: 12px 0 0; }
li { margin-bottom: 14px; line-height: 1.35; }
li a { display: block; color: var(--vp-c-brand-1); font-size: 1.1rem; font-weight: 700; }
li a:hover { text-decoration: underline; }
li span { color: var(--vp-c-text-2); }

@media (max-width: 960px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 32px; padding-top: 32px; }
  .contents { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 520px) {
  .contents { grid-template-columns: minmax(0, 1fr); }
}
</style>
