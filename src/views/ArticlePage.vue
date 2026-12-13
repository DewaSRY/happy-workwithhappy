<script setup lang="ts">
import { computed } from 'vue'
import { findArticle, publishedArticles } from '../data/articles'
import { routes, serviceIntent, whatsappLink } from '../data/site'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import ArticleCard from '../components/ui/ArticleCard.vue'
import CtaButton from '../components/ui/CtaButton.vue'
import NotFoundPage from './NotFoundPage.vue'

const props = defineProps<{ slug: string }>()
const { t } = useI18n()

const article = computed(() => findArticle(props.slug))
const more = computed(() => {
  const others = publishedArticles().filter((a) => a.slug !== props.slug)
  const sameTopic = others.filter((a) => a.related === article.value?.related)
  return [...sameTopic, ...others.filter((a) => !sameTopic.includes(a))].slice(0, 3)
})

/** The commercial page this article supports, with its matching CTA. */
const related = computed(() => {
  const r = article.value?.related
  if (!r) return null
  if (r === 'vault') {
    return { to: routes.vault, title: t.value.nav.vault, text: t.value.home.vault.text, intent: 'vault' as const }
  }
  const s = t.value.services[r]
  return { to: routes[r], title: s.nav, text: s.summary, intent: serviceIntent[r] }
})

const askLink = computed(() =>
  whatsappLink(`${t.value.messages.contact} (${article.value?.title ?? ''})`),
)
</script>

<template>
  <NotFoundPage v-if="!article" />
  <article v-else class="article">
    <header class="article-head">
      <div class="container narrow">
        <nav class="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><NuxtLink :to="routes.home">{{ t.common.home }}</NuxtLink></li>
            <li><NuxtLink :to="routes.insights">{{ t.nav.insights }}</NuxtLink></li>
            <li><span aria-current="page">{{ article.category }}</span></li>
          </ol>
        </nav>
        <p class="meta">
          <span class="label">{{ article.category }}</span>
          <span v-if="!article.published" class="status">{{ t.common.inPreparation }}</span>
          <time v-else-if="article.datePublished" :datetime="article.datePublished">{{ article.datePublished }}</time>
        </p>
        <h1 class="h1">{{ article.title }}</h1>
        <p class="lede standfirst">{{ article.description }}</p>
        <p class="byline">Happy Gultom · Work With Happy</p>
      </div>
    </header>

    <div class="container narrow body">
      <template v-if="article.published && article.body">
        <template v-for="(para, i) in article.body" :key="i">
          <h2 v-if="para.startsWith('## ')" class="h3">{{ para.slice(3) }}</h2>
          <p v-else>{{ para }}</p>
        </template>
      </template>
      <template v-else>
        <h2 class="h3">{{ t.article.covers }}</h2>
        <ol class="outline">
          <li v-for="(item, i) in article.outline" :key="item">
            <span class="num">0{{ i + 1 }}</span> {{ item }}
          </li>
        </ol>
        <aside class="status-box">
          <p class="status-title">{{ t.article.statusTitle }}</p>
          <p class="muted">{{ t.article.statusText }}</p>
          <a :href="askLink" target="_blank" rel="noopener" class="link-arrow">{{ t.article.statusCta }} <AppIcon name="arrow-right" /></a>
        </aside>
      </template>

      <aside v-if="related" class="related" :aria-label="t.article.relatedEyebrow">
        <span class="eyebrow">{{ t.article.relatedEyebrow }}</span>
        <p class="related-title"><NuxtLink :to="related.to">{{ related.title }}</NuxtLink></p>
        <p class="related-text">{{ related.text }}</p>
        <CtaButton :intent="related.intent" variant="light" size="sm" />
      </aside>
    </div>

    <section v-if="more.length" class="section section--white more" aria-labelledby="more-title">
      <div class="container">
        <h2 id="more-title" class="h2">{{ t.article.more }}</h2>
        <div class="grid">
          <ArticleCard v-for="a in more" :key="a.slug" :article="a" />
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.narrow { max-width: calc(46rem + var(--gutter) * 2); }
.article-head { padding: calc(var(--header-h) + clamp(3rem, 6vw, 5rem)) 0 var(--space-5); border-bottom: 1px solid var(--line); }
.article-head .container { display: grid; gap: 1.4rem; }
.crumbs ol { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; font-size: var(--fs-small); color: var(--text-muted); }
.crumbs li + li::before { content: '/'; margin-right: 0.5rem; }
.crumbs a { text-decoration: none; }
.crumbs a:hover { color: var(--ink); text-decoration: underline; }
.meta { display: flex; gap: 1.25rem; align-items: center; color: var(--mocha); }
.status { font-size: var(--fs-label); color: var(--text-muted); border: 1px solid var(--line-strong); padding: 0.3rem 0.6rem; }
.standfirst { font-size: 1.25rem; max-width: none; }
.byline { font-size: var(--fs-small); color: var(--text-muted); }

.body { display: grid; gap: 1.5rem; padding-block: var(--space-6); font-size: 1.1rem; line-height: 1.75; }
.body > h2 { margin-top: 1rem; }
.outline { list-style: none; border-top: 1px solid var(--line); }
.outline li { display: flex; gap: 1.25rem; padding: 1.1rem 0; border-bottom: 1px solid var(--line); }
.status-box { display: grid; gap: 0.6rem; justify-items: start; padding: 1.75rem; background: var(--oat); margin-top: 1rem; font-size: 1rem; }
.status-title { font-family: var(--font-display); font-size: 1.35rem; }
.related { display: grid; gap: 1rem; justify-items: start; margin-top: 2rem; padding: 2rem; background: var(--ink); color: var(--paper); font-size: 1rem; }
.related .eyebrow { color: var(--latte); }
.related-title { font-family: var(--font-display); font-size: 1.6rem; line-height: 1.2; }
.related-title a { text-decoration: none; }
.related-title a:hover { text-decoration: underline; text-underline-offset: 0.2em; }
.related-text { color: var(--text-on-dark-muted); }
.more .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: var(--space-4); }
.more :deep(.card) { background: var(--paper); }
@media (max-width: 60rem) { .more .grid { grid-template-columns: 1fr; } }
</style>
