<script setup lang="ts">
// Live local time in Jakarta and two European cities. Filled in on the client only,
// so SSR HTML never shows a stale time.
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps<{ label: string }>()

const zones = [
  { city: 'Jakarta', tz: 'Asia/Jakarta', home: true },
  { city: 'Berlin', tz: 'Europe/Berlin' },
  { city: 'London', tz: 'Europe/London' },
]
const times = ref<string[]>(zones.map(() => '--:--'))
let timer: number | undefined

function tick() {
  const now = new Date()
  times.value = zones.map((z) =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: z.tz }).format(now),
  )
}
onMounted(() => {
  tick()
  timer = window.setInterval(tick, 20_000)
})
onBeforeUnmount(() => window.clearInterval(timer))
</script>

<template>
  <div class="zones">
    <p class="label zones-label">{{ label }}</p>
    <dl>
      <div v-for="(z, i) in zones" :key="z.city" class="zone" :class="{ home: z.home }">
        <dt>{{ z.city }}</dt>
        <dd><time>{{ times[i] }}</time></dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.zones-label { color: var(--text-muted); margin-bottom: 0.75rem; }
dl { display: flex; gap: 0; margin: 0; border-top: 1px solid var(--line); }
.zone { flex: 1; padding: 0.85rem 1rem 0 0; }
.zone + .zone { padding-left: 1rem; border-left: 1px solid var(--line); }
dt { font-size: var(--fs-label); letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); }
dd { margin: 0.2rem 0 0; font-family: var(--font-display); font-size: 1.6rem; line-height: 1.1; font-variant-numeric: tabular-nums; }
.home dt { color: var(--mocha); }
</style>
