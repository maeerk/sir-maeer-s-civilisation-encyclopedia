<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { sections } from '../../sections'

// The articles a reader is likely to want next.
const related: Record<string, string[]> = {
  terrain: ['resources', 'exploration', 'units'],
  resources: ['terrain', 'growth', 'production'],
  exploration: ['terrain', 'combat', 'technology'],
  growth: ['production', 'buildings', 'terrain'],
  production: ['growth', 'buildings', 'units'],
  buildings: ['production', 'technology', 'growth'],
  units: ['combat', 'technology', 'production'],
  combat: ['units', 'terrain', 'buildings'],
  nations: ['diplomacy', 'governments', 'winning'],
  technology: ['units', 'governments', 'buildings'],
  governments: ['technology', 'growth', 'diplomacy'],
  diplomacy: ['nations', 'combat', 'winning'],
  winning: ['nations', 'technology', 'diplomacy']
}

const { page } = useData()
const slug = (path: string) => path.split('/').pop()!.replace(/\.md$/, '')
const items = sections.flatMap((s) => s.items)
const links = computed(() =>
  (related[slug(page.value.relativePath)] ?? []).map((name) => items.find((i) => slug(i.link) === name)!)
)
</script>

<template>
  <nav v-if="links.length" class="see-also" aria-labelledby="see-also">
    <p id="see-also">See also</p>
    <ul>
      <li v-for="item in links" :key="item.link">
        <a :href="withBase(item.link)">{{ item.text }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.see-also { margin-top: 20px; padding-left: 16px; font-size: 14px; line-height: 2; }
p { font-weight: 600; }
a { color: var(--vp-c-text-2); }
a:hover { color: var(--vp-c-brand-1); }
</style>
