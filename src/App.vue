<script setup lang="ts">
import SiteHeader from './components/layout/SiteHeader.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import PriceDialog from './components/sections/PriceDialog.vue'
import { useI18n } from './i18n'
import { headFor } from './seo'

const { t, locale } = useI18n()
const route = useRoute()

const pageHead = computed(() => headFor(route, t.value))

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  title: pageHead.value.title,
  meta: [
    { name: 'description', content: pageHead.value.description },
    { name: 'robots', content: pageHead.value.noindex ? 'noindex, follow' : 'index, follow' },
    { property: 'og:site_name', content: 'Work With Happy' },
    { property: 'og:type', content: pageHead.value.type === 'article' ? 'article' : 'website' },
    { property: 'og:title', content: pageHead.value.title },
    { property: 'og:description', content: pageHead.value.description },
    { property: 'og:url', content: `${pageHead.value.origin}${pageHead.value.path}` },
    { property: 'og:image', content: pageHead.value.image },
    { property: 'og:locale', content: locale.value === 'id' ? 'id_ID' : 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageHead.value.title },
    { name: 'twitter:description', content: pageHead.value.description },
    { name: 'twitter:image', content: pageHead.value.image },
  ],
  link: [{ rel: 'canonical', href: `${pageHead.value.origin}${pageHead.value.path}` }],
  script: pageHead.value.jsonLd.map((value) => ({
    type: 'application/ld+json',
    textContent: JSON.stringify(value).replace(/</g, '\\u003c'),
  })),
}))
</script>

<template>
  <a href="#main" class="skip-link">{{ t.common.skip }}</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <NuxtPage />
  </main>
  <SiteFooter />
  <PriceDialog />
</template>
