<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { images, navLinks, whatsappLink } from '../data/site'

const scrolled = ref(false)
const open = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled || open }">
    <div class="container header-inner">
      <a href="#top" class="brand" aria-label="Work With Happy — home" @click="open = false">
        <img :src="images.logo" alt="Work With Happy" width="250" height="136" />
      </a>

      <nav class="nav" :class="{ 'is-open': open }" aria-label="Main">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="nav-link" @click="open = false">
          {{ link.label }}
        </a>
        <a :href="whatsappLink()" target="_blank" rel="noopener" class="btn btn-primary nav-cta">
          <UIcon name="i-lucide-message-circle" />
          Let's talk
        </a>
      </nav>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="open"
        aria-label="Toggle menu"
        @click="open = !open"
      >
        <UIcon :name="open ? 'i-lucide-x' : 'i-lucide-menu'" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 50;
  transition: background-color 0.4s var(--ease), box-shadow 0.4s var(--ease);
}
.header.is-scrolled {
  background: rgba(255, 248, 240, 0.9);
  backdrop-filter: blur(0.75rem);
  box-shadow: 0 0.0625rem 0 var(--color-border);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 5rem;
}
.brand img { height: 4.25rem; width: auto; margin-left: -0.75rem; }

.nav {
  display: flex;
  align-items: center;
  gap: 2.25rem;
}
.nav-link {
  position: relative;
  font-size: 0.9em;
  text-decoration: none;
  color: var(--color-text-primary);
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -0.25rem;
  width: 100%;
  height: 0.0625rem;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s var(--ease);
}
.nav-link:hover::after { transform: scaleX(1); transform-origin: left; }
.nav-cta { padding: 0.7rem 1.3rem; }

.menu-toggle {
  display: none;
  background: none;
  border: 0;
  padding: 0.5rem;
  font-size: 1.5em;
  color: var(--color-text-primary);
  cursor: pointer;
}

@media (max-width: 48rem) {
  .menu-toggle { display: inline-flex; }
  .nav {
    position: absolute;
    top: 5rem;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
    padding: 1.5rem var(--container-padding) 2rem;
    background: var(--color-cream);
    box-shadow: 0 1rem 1.5rem -1rem rgba(85, 67, 74, 0.2);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-0.5rem);
    transition: opacity 0.3s var(--ease), transform 0.3s var(--ease), visibility 0.3s;
  }
  .nav.is-open { opacity: 1; visibility: visible; transform: none; }
  .nav-link { font-size: 1.1em; }
}
</style>
