<script setup lang="ts">
import { routes } from '../data/site'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section class="nf">
    <div class="container">
      <p class="num code">404</p>
      <h1 class="h1">{{ t.notFound.title }}</h1>
      <p class="lede">{{ t.notFound.text }}</p>
      <ul>
        <li><NuxtLink :to="routes.services" class="link-arrow">{{ t.nav.services }} <AppIcon name="arrow-right" /></NuxtLink></li>
        <li><NuxtLink :to="routes.insights" class="link-arrow">{{ t.nav.insights }} <AppIcon name="arrow-right" /></NuxtLink></li>
        <li><NuxtLink :to="routes.contact" class="link-arrow">{{ t.nav.contact }} <AppIcon name="arrow-right" /></NuxtLink></li>
      </ul>
      <NuxtLink :to="routes.home" class="btn btn--primary">{{ t.notFound.home }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.nf { padding: calc(var(--header-h) + 6rem) 0 8rem; }
.nf .container { display: grid; gap: 1.5rem; justify-items: start; }
.code { font-size: 5rem; line-height: 1; }
ul { list-style: none; display: flex; flex-wrap: wrap; gap: 1.5rem; margin: 1rem 0; }
</style>
