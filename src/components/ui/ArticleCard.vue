<script setup lang="ts">
import type { Article } from '../../data/articles'
import { routes } from '../../data/site'
import { useI18n } from '../../i18n'
import AppIcon from './AppIcon.vue'

defineProps<{ article: Article; headingLevel?: 'h2' | 'h3' }>()
const { t } = useI18n()
</script>

<template>
  <article class="card">
    <div class="card-meta">
      <span class="label">{{ article.category }}</span>
      <span v-if="!article.published" class="status">{{ t.common.inPreparation }}</span>
    </div>
    <component :is="headingLevel ?? 'h3'" class="card-title">
      <NuxtLink :to="`${routes.insights}/${article.slug}`" class="card-link">{{ article.title }}</NuxtLink>
    </component>
    <p>{{ article.description }}</p>
    <span class="card-more" aria-hidden="true">{{ t.common.readMore }} <AppIcon name="arrow-right" /></span>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 1rem;
  padding: 2rem;
  background: var(--white);
  border: 1px solid var(--line);
  transition: border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.card:hover { border-color: var(--ink); transform: translateY(-3px); }
.card-meta { display: flex; justify-content: space-between; gap: 1rem; color: var(--mocha); }
.status { font-size: var(--fs-label); color: var(--text-muted); }
.card-title { font-size: 1.4rem; line-height: 1.2; }
.card-link { text-decoration: none; }
.card-link::after { content: ''; position: absolute; inset: 0; }
.card-link:focus-visible { outline: none; }
.card:has(.card-link:focus-visible) { outline: 2px solid var(--mocha); outline-offset: 3px; }
p { font-size: var(--fs-small); color: var(--text-muted); }
.card-more { display: inline-flex; align-items: center; gap: 0.4rem; font-size: var(--fs-small); font-weight: 500; }
.card-more .icon { transition: transform var(--dur) var(--ease); }
.card:hover .card-more .icon { transform: translateX(0.2rem); }
</style>
