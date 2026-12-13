<script setup lang="ts">
import SiteHeader from './components/layout/SiteHeader.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import PriceDialog from './components/sections/PriceDialog.vue'
import { ogImage } from './data/site'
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
    ...(pageHead.value.canonical ? [{ property: 'og:url', content: pageHead.value.canonical }] : []),
    { property: 'og:image', content: pageHead.value.image },
    { property: 'og:image:width', content: ogImage.width },
    { property: 'og:image:height', content: ogImage.height },
    { property: 'og:image:alt', content: ogImage.alt },
    { property: 'og:locale', content: locale.value === 'id' ? 'id_ID' : 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageHead.value.title },
    { name: 'twitter:description', content: pageHead.value.description },
    { name: 'twitter:image', content: pageHead.value.image },
  ],
  link: pageHead.value.canonical ? [{ rel: 'canonical', href: pageHead.value.canonical }] : [],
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
