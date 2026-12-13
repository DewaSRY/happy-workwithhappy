<script setup lang="ts">
// Inline Lucide icon from the locally bundled subset (src/assets/lucide-icons.json).
// Renders synchronously, so it works in SSR HTML and never waits on the network.
// After adding a new icon name anywhere in src/, run: node scripts/build-icons.mjs
import { computed } from 'vue'
import icons from '../../assets/lucide-icons.json'

const props = defineProps<{ name: string; size?: number | string; label?: string }>()

type IconSet = { icons: Record<string, { body: string; width?: number; height?: number }>; width?: number; height?: number }
const set = icons as unknown as IconSet

const icon = computed(() => set.icons[props.name.replace(/^i-lucide-/, '')])
const box = computed(() => `0 0 ${icon.value?.width ?? set.width ?? 24} ${icon.value?.height ?? set.height ?? 24}`)
</script>

<template>
  <svg
    v-if="icon"
    class="icon"
    xmlns="http://www.w3.org/2000/svg"
    :viewBox="box"
    :width="size ?? '1em'"
    :height="size ?? '1em'"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
    v-html="icon.body"
  />
</template>

<style scoped>
.icon { display: inline-block; flex-shrink: 0; vertical-align: -0.125em; }
</style>
