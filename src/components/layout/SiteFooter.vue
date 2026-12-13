<script setup lang="ts">
import { contact, routes, whatsappLink } from '../../data/site'
import { useI18n } from '../../i18n'
import AppIcon from '../ui/AppIcon.vue'
import BrandMark from './BrandMark.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="top">
        <div class="intro">
          <NuxtLink :to="routes.home" :aria-label="t.nav.homeLabel" class="brand"><BrandMark inverse /></NuxtLink>
          <p class="tagline">{{ t.footer.tagline }}</p>
          <p class="label bridge">{{ t.footer.bridge }}</p>
        </div>

        <nav class="col" :aria-label="t.nav.services">
          <h2 class="label">{{ t.nav.services }}</h2>
          <NuxtLink :to="routes.va">{{ t.services.va.nav }}</NuxtLink>
          <NuxtLink :to="routes.jakarta">{{ t.jakarta.nav }}</NuxtLink>
          <NuxtLink :to="routes.b2b">{{ t.services.b2b.nav }}</NuxtLink>
          <NuxtLink :to="routes.bahasa">{{ t.services.bahasa.nav }}</NuxtLink>
        </nav>

        <nav class="col" :aria-label="t.footer.explore">
          <h2 class="label">{{ t.footer.explore }}</h2>
          <NuxtLink :to="routes.insights">{{ t.nav.insights }}</NuxtLink>
          <NuxtLink :to="routes.vault">{{ t.nav.vault }}</NuxtLink>
          <NuxtLink :to="routes.about">{{ t.nav.about }}</NuxtLink>
          <NuxtLink :to="routes.contact">{{ t.nav.contact }}</NuxtLink>
        </nav>

        <div class="col">
          <h2 class="label">{{ t.footer.connect }}</h2>
          <a :href="whatsappLink(t.messages.contact)" target="_blank" rel="noopener">
            <AppIcon name="message-circle" /> {{ contact.whatsappDisplay }}
          </a>
          <a :href="`mailto:${contact.email}`"><AppIcon name="mail" /> {{ contact.email }}</a>
          <a :href="contact.linkedin" target="_blank" rel="noopener"><AppIcon name="linkedin" /> LinkedIn</a>
          <p class="based"><AppIcon name="map-pin" /> {{ t.footer.based }}</p>
        </div>
      </div>

      <div class="bottom">
        <p>© {{ year }} Work With Happy · Happy Gultom. {{ t.footer.rights }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--ink); color: var(--text-on-dark-muted); padding-top: clamp(4rem, 8vw, 6rem); border-top: 1px solid var(--line-on-dark); }
.top { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1.4fr; gap: var(--space-5); padding-bottom: var(--space-6); }
.brand { text-decoration: none; }
.tagline { margin-top: 1.5rem; max-width: 20rem; font-family: var(--font-display); font-size: 1.35rem; line-height: 1.3; color: var(--paper); }
.bridge { margin-top: 1.5rem; color: var(--latte); }
.col { display: grid; align-content: start; gap: 0.8rem; font-size: var(--fs-small); }
.col h2 { color: var(--paper); margin-bottom: 0.5rem; font-family: var(--font-sans); }
.col a, .based { display: inline-flex; align-items: center; gap: 0.6rem; text-decoration: none; transition: color 0.2s var(--ease); word-break: break-word; }
.col a:hover { color: var(--paper); }
.col .icon { color: var(--latte); }
.bottom { display: flex; justify-content: space-between; gap: 1rem; padding: 1.75rem 0; border-top: 1px solid var(--line-on-dark); font-size: 0.8rem; }
@media (max-width: 60rem) {
  .top { grid-template-columns: 1fr 1fr; }
  .intro { grid-column: 1 / -1; }
}
@media (max-width: 36rem) {
  .top { grid-template-columns: 1fr; }
}
</style>
