<script setup lang="ts">
import ArticlePage from '~/views/ArticlePage.vue'
import { findArticle } from '~/data/articles'

definePageMeta({ name: 'article' })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const event = useRequestEvent()

if (!findArticle(slug.value) && event) {
  setResponseStatus(event, 404)
}
</script>

<template>
  <ArticlePage :slug="slug" />
</template>
