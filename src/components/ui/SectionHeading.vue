<script setup lang="ts">
import { vReveal } from '../../directives/reveal'

withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    accent?: string
    lede?: string
    level?: 'h1' | 'h2'
    size?: 'display' | 'h1' | 'h2'
    align?: 'left' | 'center'
    id?: string
  }>(),
  { level: 'h2', size: 'h2', align: 'left' },
)
</script>

<template>
  <header class="heading" :class="`heading--${align}`">
    <span v-if="eyebrow" v-reveal class="eyebrow">{{ eyebrow }}</span>
    <component :is="level" :id="id" v-reveal="80" :class="size">
      {{ title }}{{ accent ? " " : "" }}<span v-if="accent" class="accent">{{ accent }}</span>
    </component>
    <p v-if="lede" v-reveal="160" class="lede">{{ lede }}</p>
    <slot />
  </header>
</template>

<style scoped>
.heading { display: grid; gap: 1.25rem; justify-items: start; align-content: start; max-width: 48rem; }
.heading--center { justify-items: center; text-align: center; margin-inline: auto; }
.heading--center .lede { margin-inline: auto; }
</style>
