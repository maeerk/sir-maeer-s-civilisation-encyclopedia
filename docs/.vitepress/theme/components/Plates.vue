<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { withBase } from 'vitepress'
import { sets, slug, type SetName } from '../../plates'

defineProps<{ set: SetName }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const open = ref('')
const src = (name: string) => withBase(`/plates/${slug(name)}.webp`)

function show(name: string) {
  open.value = name
  dialog.value?.showModal()
}
</script>

<template>
  <ul class="plates" :class="set">
    <li v-for="name in sets[set]" :key="name">
      <button type="button" @click="show(name)">
        <img :src="src(name)" alt="" loading="lazy" />
        <span>{{ name }}</span>
      </button>
    </li>
  </ul>
  <dialog ref="dialog" class="plate-view" :aria-label="open" @click="dialog?.close()">
    <figure v-if="open">
      <img :src="src(open)" :alt="open" />
      <figcaption>{{ open }}</figcaption>
    </figure>
    <form method="dialog"><button>Close</button></form>
  </dialog>
</template>

<style scoped>
.plates {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 12px;
  margin: 20px 0 28px;
  padding: 0;
  list-style: none;
}
.plates.terrain { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
.plates li { margin: 0; }
.plates button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 100%;
  cursor: zoom-in;
  font-family: var(--vp-font-family-base);
  font-size: 0.82rem;
  line-height: 1.25;
  color: var(--vp-c-text-2);
}
/* game pixel art on a white card, in dark mode too */
.plates img {
  width: 100%;
  image-rendering: pixelated;
  background: #fff;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 4px;
}
.plates button:hover img { border-color: var(--vp-c-brand-1); }

.plate-view {
  margin: auto;
  padding: 16px;
  max-width: min(440px, 92vw);
  border: 0;
  border-radius: 8px;
  background: #fff;
  color: #17202a;
  text-align: center;
}
.plate-view::backdrop { background: rgb(10 16 24 / 0.7); }
.plate-view figure { margin: 0 0 8px; }
.plate-view img { width: 100%; image-rendering: pixelated; }
.plate-view figcaption { font-weight: 700; }
.plate-view form button { font-size: 0.9rem; color: #1255a8; cursor: pointer; }
</style>
