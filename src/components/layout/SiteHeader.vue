<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { routes, type ServiceKey } from '../../data/site'
import { locales, useI18n } from '../../i18n'
import AppIcon from '../ui/AppIcon.vue'
import CtaButton from '../ui/CtaButton.vue'
import BrandMark from './BrandMark.vue'

const { t, locale, setLocale } = useI18n()
const route = useRoute()

const scrolled = ref(false)
const mobileOpen = ref(false)
const openMenu = ref<'services' | 'resources' | null>(null)

const serviceKeys: ServiceKey[] = ['va', 'b2b', 'bahasa']
const serviceLinks = computed(() =>
  serviceKeys.map((k) => ({ to: routes[k], label: t.value.services[k].nav, desc: t.value.nav.serviceDesc[k], num: t.value.services[k].number })),
)
const resourceLinks = computed(() => [
  { to: routes.insights, label: t.value.nav.insights, desc: t.value.nav.insightsDesc },
  { to: routes.vault, label: t.value.nav.vault, desc: t.value.nav.vaultDesc },
])

// Light text while the header floats over the homepage's dark photo hero.
const overHero = computed(() => route.name === 'home' && !scrolled.value && !mobileOpen.value && !openMenu.value)

const inServices = computed(() => route.path.startsWith('/services'))
const inResources = computed(() => route.path.startsWith('/resources'))

function onScroll() {
  scrolled.value = window.scrollY > 16
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openMenu.value = null
    mobileOpen.value = false
  }
}
function toggle(menu: 'services' | 'resources') {
  openMenu.value = openMenu.value === menu ? null : menu
}

watch(() => route.fullPath, () => {
  openMenu.value = null
  mobileOpen.value = false
})
watch(mobileOpen, (open) => document.body.style.setProperty('overflow', open ? 'hidden' : ''))

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="header" :class="{ 'is-solid': scrolled || mobileOpen || openMenu, 'is-inverse': overHero }">
    <div class="container bar">
      <NuxtLink :to="routes.home" class="brand" :aria-label="t.nav.homeLabel">
        <BrandMark :inverse="overHero" />
      </NuxtLink>

      <nav class="nav" :aria-label="t.nav.main">
        <ul class="nav-list">
          <li class="has-menu" @mouseenter="openMenu = 'services'" @mouseleave="openMenu = null">
            <button
              type="button"
              class="nav-link"
              :class="{ active: inServices }"
              :aria-expanded="openMenu === 'services'"
              aria-controls="menu-services"
              @click="toggle('services')"
            >
              {{ t.nav.services }} <AppIcon name="chevron-down" class="chev" />
            </button>
            <div id="menu-services" class="menu" :class="{ open: openMenu === 'services' }">
              <ul>
                <li v-for="l in serviceLinks" :key="l.to">
                  <NuxtLink :to="l.to" class="menu-link">
                    <span class="num">{{ l.num }}</span>
                    <span><strong>{{ l.label }}</strong><small>{{ l.desc }}</small></span>
                  </NuxtLink>
                </li>
                <li>
                  <NuxtLink :to="routes.jakarta" class="menu-link">
                    <span class="num"><AppIcon name="map-pin" /></span>
                    <span><strong>{{ t.jakarta.nav }}</strong><small>{{ t.jakarta.navDesc }}</small></span>
                  </NuxtLink>
                </li>
              </ul>
              <NuxtLink :to="routes.services" class="link-arrow menu-all">
                {{ t.nav.servicesOverview }} <AppIcon name="arrow-right" />
              </NuxtLink>
            </div>
          </li>
          <li class="has-menu" @mouseenter="openMenu = 'resources'" @mouseleave="openMenu = null">
            <button
              type="button"
              class="nav-link"
              :class="{ active: inResources }"
              :aria-expanded="openMenu === 'resources'"
              aria-controls="menu-resources"
              @click="toggle('resources')"
            >
              {{ t.nav.resources }} <AppIcon name="chevron-down" class="chev" />
            </button>
            <div id="menu-resources" class="menu" :class="{ open: openMenu === 'resources' }">
              <ul>
                <li v-for="l in resourceLinks" :key="l.to">
                  <NuxtLink :to="l.to" class="menu-link">
                    <span><strong>{{ l.label }}</strong><small>{{ l.desc }}</small></span>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </li>
          <li><NuxtLink :to="routes.about" class="nav-link">{{ t.nav.about }}</NuxtLink></li>
          <li><NuxtLink :to="routes.contact" class="nav-link">{{ t.nav.contact }}</NuxtLink></li>
        </ul>
      </nav>

      <div class="actions">
        <div class="lang" role="group" :aria-label="t.nav.language">
          <button
            v-for="l in locales"
            :key="l.code"
            type="button"
            class="lang-btn"
            :class="{ active: locale === l.code }"
            :aria-pressed="locale === l.code"
            :aria-label="l.name"
            :lang="l.code"
            @click="setLocale(l.code)"
          >
            {{ l.label }}
          </button>
        </div>
        <CtaButton intent="discovery" :label="t.cta.discoveryShort" size="sm" :icon="false" :variant="overHero ? 'light' : 'primary'" class="bar-cta" />
        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          :aria-label="mobileOpen ? t.nav.close : t.nav.menu"
          @click="mobileOpen = !mobileOpen"
        >
          <AppIcon :name="mobileOpen ? 'x' : 'menu'" />
        </button>
      </div>
    </div>

    <div id="mobile-nav" class="mobile" :class="{ open: mobileOpen }" :inert="!mobileOpen || undefined">
      <div class="container mobile-inner">
        <p class="label mobile-label">{{ t.nav.services }}</p>
        <NuxtLink v-for="l in serviceLinks" :key="l.to" :to="l.to" class="mobile-link">
          <span class="num">{{ l.num }}</span> {{ l.label }}
        </NuxtLink>
        <NuxtLink :to="routes.jakarta" class="mobile-link">
          <span class="num"><AppIcon name="map-pin" /></span> {{ t.jakarta.nav }}
        </NuxtLink>
        <p class="label mobile-label">{{ t.nav.resources }}</p>
        <NuxtLink v-for="l in resourceLinks" :key="l.to" :to="l.to" class="mobile-link">{{ l.label }}</NuxtLink>
        <hr class="rule" />
        <NuxtLink :to="routes.about" class="mobile-link">{{ t.nav.about }}</NuxtLink>
        <NuxtLink :to="routes.contact" class="mobile-link">{{ t.nav.contact }}</NuxtLink>
        <CtaButton intent="discovery" block class="mobile-cta" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  transition: background-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
}
.header.is-solid {
  background: rgba(250, 249, 246, 0.94);
  backdrop-filter: saturate(1.2) blur(12px);
  box-shadow: 0 1px 0 var(--line);
}
.is-inverse .nav-link, .is-inverse .menu-toggle { color: var(--paper); }
.is-inverse .chev { color: var(--text-on-dark-muted); }
.is-inverse .nav-link::after { background: var(--latte); }
.is-inverse .lang { border-color: var(--line-on-dark); }
.is-inverse .lang-btn { color: var(--text-on-dark-muted); }
.is-inverse .lang-btn.active { background: var(--paper); color: var(--ink); }
.bar { display: flex; align-items: center; gap: 2rem; height: var(--header-h); }
.brand { text-decoration: none; margin-right: auto; }

.nav-list { display: flex; align-items: center; gap: 0.25rem; list-style: none; }
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.8rem;
  background: none;
  border: 0;
  font: 500 0.9rem/1 var(--font-sans);
  color: var(--ink);
  text-decoration: none;
  cursor: pointer;
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 0.8rem;
  right: 0.8rem;
  bottom: 0.2rem;
  height: 1px;
  background: var(--mocha);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--dur) var(--ease);
}
.nav-link:hover::after,
.nav-link.active::after,
.nav-link.router-link-active::after { transform: scaleX(1); transform-origin: left; }
.chev { font-size: 0.85rem; color: var(--text-muted); transition: transform var(--dur) var(--ease); }
.nav-link[aria-expanded='true'] .chev { transform: rotate(180deg); }

.has-menu { position: relative; }
.menu {
  position: absolute;
  top: 100%;
  left: -0.5rem;
  min-width: 21rem;
  padding: 0.75rem;
  background: var(--white);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  opacity: 0;
  visibility: hidden;
  transform: translateY(0.4rem);
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease), visibility 0.25s;
}
.menu.open { opacity: 1; visibility: visible; transform: none; }
.menu ul { list-style: none; display: grid; }
.menu-link {
  display: flex;
  gap: 0.9rem;
  padding: 0.85rem 0.9rem;
  text-decoration: none;
  transition: background-color 0.2s var(--ease);
}
.menu-link:hover, .menu-link.router-link-active { background: var(--paper); }
.menu-link .num { font-size: 0.95rem; line-height: 1.4; }
.menu-link strong { display: block; font-weight: 500; font-size: 0.92rem; }
.menu-link small { display: block; color: var(--text-muted); font-size: 0.8rem; margin-top: 0.15rem; }
.menu-all { margin: 0.5rem 0.9rem 0.4rem; }

.actions { display: flex; align-items: center; gap: 0.9rem; }
.lang { display: inline-flex; border: 1px solid var(--line); }
.lang-btn {
  padding: 0.35rem 0.55rem;
  border: 0;
  background: none;
  font: 600 0.7rem/1 var(--font-sans);
  letter-spacing: 0.08em;
  color: var(--text-muted);
  cursor: pointer;
  transition: background-color 0.2s var(--ease), color 0.2s var(--ease);
}
.lang-btn.active { background: var(--ink); color: var(--paper); }

.menu-toggle {
  display: none;
  padding: 0.5rem;
  margin-right: -0.5rem;
  background: none;
  border: 0;
  font-size: 1.5rem;
  color: var(--ink);
  cursor: pointer;
}

.mobile {
  position: fixed;
  inset: var(--header-h) 0 0;
  background: var(--paper);
  overflow-y: auto;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s var(--ease), visibility 0.3s;
}
.mobile.open { opacity: 1; visibility: visible; }
.mobile-inner { display: grid; gap: 0.25rem; padding-block: 1.5rem 3rem; }
.mobile-label { color: var(--mocha); margin: 1.25rem 0 0.5rem; }
.mobile-link {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
  padding: 0.6rem 0;
  font-family: var(--font-display);
  font-size: 1.6rem;
  line-height: 1.2;
  text-decoration: none;
}
.mobile-link .num { font-size: 1rem; }
.mobile .rule { margin: 1rem 0; }
.mobile-cta { margin-top: 2rem; }

@media (max-width: 68rem) {
  .nav, .bar-cta { display: none; }
  .menu-toggle { display: inline-flex; }
}
@media (min-width: 68.01rem) {
  .mobile { display: none; }
}
</style>
