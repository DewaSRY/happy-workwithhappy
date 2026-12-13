<script setup lang="ts">
import { computed, ref } from 'vue'
import { articles, type Article } from '../data/articles'
import { routes } from '../data/site'
import { useI18n } from '../i18n'
import ArticleCard from '../components/ui/ArticleCard.vue'
import PageHero from '../components/sections/PageHero.vue'
import CtaBand from '../components/sections/CtaBand.vue'

const { t } = useI18n()
const categories = [...new Set(articles.map((a) => a.category))] as Article['category'][]
const active = ref<Article['category'] | null>(null)
const shown = computed(() => (active.value ? articles.filter((a) => a.category === active.value) : articles))
</script>

<template>
  <PageHero
    :eyebrow="t.insights.eyebrow"
    :title="t.insights.title"
    :accent="t.insights.titleAccent"
    :lede="t.insights.lede"
    :crumbs="[{ label: t.common.home, to: routes.home }, { label: t.common.resources }, { label: t.nav.insights }]"
  />

  <section class="section section--white">
    <div class="container">
      <div class="filters" role="group" :aria-label="t.insights.all">
        <button type="button" class="chip" :aria-pressed="active === null" @click="active = null">{{ t.insights.all }}</button>
        <button v-for="c in categories" :key="c" type="button" class="chip" :aria-pressed="active === c" @click="active = c">{{ c }}</button>
      </div>
      <div class="grid">
        <ArticleCard v-for="a in shown" :key="a.slug" :article="a" heading-level="h2" />
      </div>
    </div>
  </section>

  <CtaBand :title="t.home.final.title" :accent="t.home.final.titleAccent" :text="t.home.final.text" intent="discovery" :label="t.cta.final" />
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: var(--space-4); }
.chip {
  padding: 0.55rem 1rem;
  border: 1px solid var(--line-strong);
  background: transparent;
  font: 500 0.85rem/1 var(--font-sans);
  color: var(--ink);
  cursor: pointer;
  transition: background-color 0.2s var(--ease), color 0.2s var(--ease);
}
.chip:hover { border-color: var(--ink); }
.chip[aria-pressed='true'] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
.grid :deep(.card) { background: var(--paper); }
@media (max-width: 64rem) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 40rem) { .grid { grid-template-columns: 1fr; } }
</style>
