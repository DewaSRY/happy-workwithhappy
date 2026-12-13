<script setup lang="ts">
// Hero for inner pages: breadcrumb, H1, lede, actions and an optional `aside` slot.
// `stage` gives the aside a milk-white backdrop and stands it on the section's bottom edge.
import { vReveal } from '../../directives/reveal'

defineProps<{
  eyebrow: string
  title: string
  accent?: string
  lede?: string
  crumbs?: { label: string; to?: string }[]
  stage?: boolean
}>()
</script>

<template>
  <section class="page-hero" :class="{ 'has-aside': $slots.aside, stage }">
    <div class="container hero-grid">
      <div class="hero-copy">
        <nav v-if="crumbs?.length" class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li v-for="(c, i) in crumbs" :key="i">
              <NuxtLink v-if="c.to" :to="c.to">{{ c.label }}</NuxtLink>
              <span v-else aria-current="page">{{ c.label }}</span>
            </li>
          </ol>
        </nav>
        <span v-reveal class="eyebrow">{{ eyebrow }}</span>
        <h1 v-reveal="80" class="h1">
          {{ title }}{{ accent ? " " : "" }}<span v-if="accent" class="accent">{{ accent }}</span>
        </h1>
        <p v-if="lede" v-reveal="160" class="lede">{{ lede }}</p>
        <div v-if="$slots.default" v-reveal="240" class="hero-actions"><slot /></div>
      </div>
      <div v-if="$slots.aside" class="hero-aside"><slot name="aside" /></div>
    </div>
  </section>
</template>

<style scoped>
.page-hero { padding: calc(var(--header-h) + clamp(3rem, 7vw, 6rem)) 0 clamp(3.5rem, 7vw, 6rem); border-bottom: 1px solid var(--line); }
.hero-grid { display: grid; gap: var(--space-6); align-items: end; }
.has-aside .hero-grid { grid-template-columns: 1.25fr 0.75fr; }
.hero-copy { display: grid; gap: 1.5rem; justify-items: start; max-width: 50rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.5rem; }
.hero-aside { display: grid; justify-items: end; }
.stage { padding-bottom: 0; background: var(--milk); overflow: clip; }
.stage .hero-copy { padding-bottom: clamp(3.5rem, 7vw, 6rem); }
.stage .hero-aside { justify-items: center; }
.crumbs ol { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; font-size: var(--fs-small); color: var(--text-muted); }
.crumbs li + li::before { content: '/'; margin-right: 0.5rem; color: var(--warm-grey); }
.crumbs a { text-decoration: none; }
.crumbs a:hover { color: var(--ink); text-decoration: underline; }
@media (max-width: 56rem) {
  .has-aside .hero-grid { grid-template-columns: minmax(0, 1fr); }
  .hero-aside { justify-items: start; }
  .stage .hero-grid { gap: 0; }
  .stage .hero-copy { padding-bottom: var(--space-5); }
}
</style>
