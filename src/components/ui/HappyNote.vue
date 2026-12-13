<script setup lang="ts">
// A signed welcome card from Happy, sliding out of its envelope, like the one waiting in a hotel room.
// Stands in for her portrait everywhere except the About page: it shows what she values, not her face.
withDefaults(
  defineProps<{
    title: string
    text?: string
    items?: { title: string; text: string }[]
    signature?: string
    role?: string
  }>(),
  { signature: 'Happy' },
)
</script>

<template>
  <figure class="note">
    <div class="card">
      <p class="title">{{ title }}</p>
      <p v-if="text" class="text">{{ text }}</p>
      <dl v-if="items" class="items">
        <div v-for="item in items" :key="item.title">
          <dt>{{ item.title }}</dt>
          <dd>{{ item.text }}</dd>
        </div>
      </dl>
      <figcaption class="sign">
        <span class="signature">{{ signature }}</span>
        <span v-if="role" class="role">{{ role }}</span>
      </figcaption>
    </div>
  </figure>
</template>

<style scoped>
.note { --pocket: 7.5rem; position: relative; isolation: isolate; width: 100%; max-width: 27rem; margin: 0; overflow: hidden; padding-top: 0.5rem; }
/* Envelope: back panel, then the front pocket with its V-shaped opening */
.note::before, .note::after { content: ''; position: absolute; inset: auto 0 0; height: var(--pocket); border-radius: var(--radius-sm); }
.note::before { z-index: -1; background: var(--charcoal); }
.note::after { background: var(--espresso); clip-path: polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%); }
.card {
  margin: 0 1.25rem 1rem;
  padding: clamp(1.5rem, 3vw, 2.25rem) clamp(1.5rem, 3vw, 2.25rem) calc(var(--pocket) + 0.25rem);
  background: var(--white);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  transition: transform 1.2s var(--ease) 0.15s;
}
.title { font-family: var(--font-display); font-size: var(--fs-h3); line-height: 1.15; text-wrap: balance; }
.text { margin-top: 0.85rem; color: var(--text-muted); }
.items { margin: 1.25rem 0 0; }
.items > div { padding: 0.85rem 0; border-top: 1px solid var(--line); }
.items dt { font-weight: 600; }
.items dd { margin: 0.15rem 0 0; font-size: var(--fs-small); color: var(--text-muted); }
.sign { display: grid; margin-top: 1.25rem; }
.signature { font-family: var(--font-display); font-style: italic; font-size: 1.8rem; line-height: 1.2; color: var(--espresso); }
.role { font-size: var(--fs-small); color: var(--text-muted); }

/* The card rises out of the envelope once, when the note is revealed */
.note.reveal:not(.is-visible) .card { transform: translateY(6rem); }
@media (prefers-reduced-motion: reduce) {
  .note.reveal:not(.is-visible) .card { transform: none; }
}
</style>
