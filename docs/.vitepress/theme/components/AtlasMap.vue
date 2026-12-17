<script setup lang="ts">
import { ref } from 'vue'

// An original map, drawn one character per tile.
const rows = [
  '~~~~~ccc~~~~',
  '~~~ccgggcc~~',
  '~~cgffgpgcc~',
  '~cggf*gppphc',
  '~cggrrgphmmc',
  '~cfrrg*phmhc',
  '~ccrffgddhc~',
  '~~ccccddd*c~',
  '~~~~~~ccccc~'
]

const names: Record<string, string> = {
  '~': 'Ocean', c: 'Coast', g: 'Grassland', f: 'Forest', p: 'Plains',
  h: 'Hills', m: 'Mountains', d: 'Desert', r: 'River', '*': 'City'
}
const kinds: Record<string, string> = {
  '~': 'sea', c: 'coast', g: 'grass', f: 'forest', p: 'plains',
  h: 'hills', m: 'mountain', d: 'desert', r: 'grass', '*': 'grass'
}

const tiles = rows.flatMap((row, y) => [...row].map((code, x) => ({ code, x, y })))
const hovered = ref('')
</script>

<template>
  <figure class="atlas">
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="A map of square tiles: an island with grassland, forest, mountains, desert, a river and three cities."
      @pointerleave="hovered = ''"
    >
      <g
        v-for="t in tiles"
        :key="`${t.x}-${t.y}`"
        class="tile"
        :transform="`translate(${t.x * 40} ${t.y * 40})`"
        @pointerenter="hovered = names[t.code]"
      >
        <rect width="40" height="40" :fill="`var(--atlas-${kinds[t.code]})`" />
        <path v-if="t.code === '~'" class="wave" d="M9 23q5-5 10 0t10 0" />
        <g v-else-if="t.code === 'f'" fill="#274c30">
          <path d="M13 9l7 14H6zM28 17l7 14H21z" />
        </g>
        <path v-else-if="t.code === 'h'" class="hill" d="M4 29q9-15 18 0M18 31q9-13 18 0" />
        <g v-else-if="t.code === 'm'">
          <path fill="#525963" d="M3 33L19 8l18 25z" />
          <path fill="#fff" d="M19 8l-6 9 4-1 3 3 3-3 3 2z" />
        </g>
        <path v-else-if="t.code === 'p'" class="furrow" d="M8 13h9M23 22h9M11 31h9" />
        <path v-else-if="t.code === 'd'" class="dune" d="M6 17q6-5 12 0M22 28q6-5 12 0" />
        <g v-else-if="t.code === '*'">
          <rect x="5" y="5" width="30" height="30" fill="var(--atlas-brass)" stroke="#14344b" stroke-width="2.5" />
          <path fill="#14344b" d="M10 30V19l5-5 5 5v-3h4v-5h6v19z" />
        </g>
        <rect class="edge" x="0.5" y="0.5" width="39" height="39" />
      </g>
      <!-- One stream, from the city down to the coast. -->
      <path class="river" d="M220 154V180H180V220H140V286" />
    </svg>
    <figcaption aria-hidden="true">{{ hovered || 'Point at a tile to name it' }}</figcaption>
  </figure>
</template>

<style scoped>
.atlas { margin: 0; }
svg {
  display: block;
  width: 100%;
  height: auto;
  border: 6px solid var(--atlas-ink);
  background: var(--atlas-ink);
}
.wave, .hill, .river, .furrow, .dune { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.wave { stroke: #a9d2de; stroke-width: 2; opacity: 0.6; }
.hill { stroke: #5d4a26; stroke-width: 3; }
.river { stroke: var(--atlas-coast); stroke-width: 8; pointer-events: none; }
.furrow { stroke: #7f7130; stroke-width: 2.5; }
.dune { stroke: #a88844; stroke-width: 2.5; }
.edge { fill: none; stroke: rgba(10, 30, 45, 0.18); }
.tile:hover .edge { stroke: #fff; stroke-width: 3; }
figcaption {
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-style: italic;
  text-align: right;
}
</style>
