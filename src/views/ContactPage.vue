<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { contact, mailtoLink, routes, whatsappLink, type Intent } from '../data/site'
import { useCta } from '../composables/useCta'
import { vReveal } from '../directives/reveal'
import { useI18n } from '../i18n'
import AppIcon from '../components/ui/AppIcon.vue'
import HappyNote from '../components/ui/HappyNote.vue'
import PageHero from '../components/sections/PageHero.vue'

const { t } = useI18n()
const { resolve } = useCta()

const routeIcons: Record<Intent, string> = {
  discovery: 'briefcase',
  marketEntry: 'compass',
  language: 'languages',
  vault: 'file-text',
  contact: 'handshake',
}
const options = computed(() =>
  t.value.contact.routes.map((r) => ({ ...r, intent: r.intent as Intent, cta: resolve(r.intent as Intent) })),
)

// The form only composes a message; the visitor sends it from their own WhatsApp or email.
const form = reactive({ name: '', company: '', topic: 'discovery' as Intent, message: '' })
const error = ref(false)

function compose() {
  const topic = options.value.find((o) => o.intent === form.topic)?.title ?? ''
  return [
    `${t.value.contact.form.from}: ${form.name}${form.company ? ` (${form.company})` : ''}`,
    `${t.value.contact.form.topic}: ${topic}`,
    '',
    form.message,
  ].join('\n')
}
function send(channel: 'whatsapp' | 'email') {
  error.value = !form.name.trim() || !form.message.trim()
  if (error.value) return
  const body = compose()
  const topic = options.value.find((o) => o.intent === form.topic)?.title ?? 'Enquiry'
  if (channel === 'whatsapp') window.open(whatsappLink(body), '_blank', 'noopener')
  else window.location.href = mailtoLink(`${topic} — ${form.name}`, body)
}
</script>

<template>
  <PageHero
    :eyebrow="t.contact.eyebrow"
    :title="t.contact.title"
    :accent="t.contact.titleAccent"
    :lede="t.contact.lede"
    :crumbs="[{ label: t.common.home, to: routes.home }, { label: t.nav.contact }]"
  >
    <template #aside><HappyNote v-reveal="120" v-bind="t.notes.contact" /></template>
  </PageHero>

  <section class="section section--white" aria-labelledby="routes-title">
    <div class="container">
      <h2 id="routes-title" v-reveal class="h2">{{ t.contact.routesTitle }}</h2>
      <ul class="routes">
        <li v-for="(o, i) in options" :key="o.intent" v-reveal="i * 60">
          <a :href="o.cta.href" target="_blank" rel="noopener" class="route" :data-intent="o.intent">
            <AppIcon :name="routeIcons[o.intent]" class="route-icon" />
            <span class="route-title">{{ o.title }}</span>
            <span class="route-text">{{ o.text }}</span>
            <span class="route-cta">{{ o.cta.label }} <AppIcon name="arrow-up-right" /></span>
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="form-title">
    <div class="container contact-grid">
      <div class="direct">
        <span v-reveal class="eyebrow">{{ t.contact.direct }}</span>
        <ul class="channels">
          <li>
            <a :href="whatsappLink(t.messages.contact)" target="_blank" rel="noopener">
              <span class="label">{{ t.contact.whatsapp }}</span>
              <span class="channel-value">{{ contact.whatsappDisplay }}</span>
            </a>
          </li>
          <li>
            <a :href="`mailto:${contact.email}`">
              <span class="label">{{ t.contact.email }}</span>
              <span class="channel-value">{{ contact.email }}</span>
            </a>
          </li>
          <li>
            <a :href="contact.linkedin" target="_blank" rel="noopener">
              <span class="label">{{ t.contact.linkedin }}</span>
              <span class="channel-value">Happy Gultom</span>
            </a>
          </li>
        </ul>
        <p class="hours"><AppIcon name="clock" /> {{ t.contact.hours }}</p>
      </div>

      <form v-reveal="100" class="form" novalidate @submit.prevent="send('whatsapp')">
        <h2 id="form-title" class="h3">{{ t.contact.form.title }}</h2>
        <p class="form-intro">{{ t.contact.form.intro }}</p>
        <div class="row">
          <label>
            <span>{{ t.contact.form.name }} *</span>
            <input v-model="form.name" type="text" autocomplete="name" required />
          </label>
          <label>
            <span>{{ t.contact.form.company }}</span>
            <input v-model="form.company" type="text" autocomplete="organization" />
          </label>
        </div>
        <label>
          <span>{{ t.contact.form.topic }}</span>
          <select v-model="form.topic">
            <option v-for="o in options" :key="o.intent" :value="o.intent">{{ o.title }}</option>
          </select>
        </label>
        <label>
          <span>{{ t.contact.form.message }} *</span>
          <textarea v-model="form.message" rows="5" :placeholder="t.contact.form.messagePlaceholder" required />
        </label>
        <p v-if="error" class="error" role="alert">{{ t.contact.form.required }}</p>
        <div class="form-actions">
          <button type="submit" class="btn btn--primary">
            <AppIcon name="message-circle" /> <span>{{ t.contact.form.sendWhatsapp }}</span>
          </button>
          <button type="button" class="btn btn--secondary" @click="send('email')">
            <AppIcon name="mail" /> <span>{{ t.contact.form.sendEmail }}</span>
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.routes { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 1px; margin-top: var(--space-5); background: var(--line); border: 1px solid var(--line); }
.route {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 0.6rem;
  height: 100%;
  padding: 1.75rem 1.5rem;
  background: var(--white);
  text-decoration: none;
  transition: background-color var(--dur) var(--ease), color var(--dur) var(--ease);
}
.route:hover { background: var(--ink); color: var(--paper); }
.route-icon { font-size: 1.4rem; color: var(--mocha); }
.route:hover .route-icon { color: var(--latte); }
.route-title { font-family: var(--font-display); font-size: 1.35rem; line-height: 1.2; }
.route-text { font-size: var(--fs-small); color: var(--text-muted); }
.route:hover .route-text { color: var(--text-on-dark-muted); }
.route-cta { display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.75rem; font-size: 0.8rem; font-weight: 600; }

.contact-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: var(--space-6); align-items: start; }
.channels { list-style: none; margin-top: 1.5rem; border-top: 1px solid var(--line); }
.channels a { display: grid; gap: 0.25rem; padding: 1.25rem 0; border-bottom: 1px solid var(--line); text-decoration: none; }
.channels .label { color: var(--mocha); }
.channel-value { font-family: var(--font-display); font-size: 1.4rem; overflow-wrap: anywhere; transition: color 0.2s var(--ease); }
.channels a:hover .channel-value { color: var(--mocha); }
.hours { display: flex; gap: 0.6rem; margin-top: 1.5rem; font-size: var(--fs-small); color: var(--text-muted); }
.hours .icon { margin-top: 0.25rem; }

.form { display: grid; gap: 1.25rem; padding: clamp(1.75rem, 4vw, 3rem); background: var(--white); border: 1px solid var(--line); }
.form-intro { font-size: var(--fs-small); color: var(--text-muted); }
.row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
label { display: grid; gap: 0.4rem; font-size: var(--fs-small); font-weight: 500; }
input, select, textarea {
  width: 100%;
  padding: 0.85rem 0.9rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--paper);
  font: 400 1rem/1.4 var(--font-sans);
  color: var(--ink);
  transition: border-color 0.2s var(--ease), background-color 0.2s var(--ease);
}
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--ink); background: var(--white); }
textarea { resize: vertical; }
.error { color: #8A2E1F; font-size: var(--fs-small); }
.form-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
@media (max-width: 68rem) { .routes { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 56rem) { .contact-grid { grid-template-columns: 1fr; } }
@media (max-width: 40rem) {
  .routes { grid-template-columns: 1fr; }
  .row { grid-template-columns: 1fr; }
}
</style>
