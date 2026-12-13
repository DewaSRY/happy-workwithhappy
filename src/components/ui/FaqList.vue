<script setup lang="ts">
import AppIcon from './AppIcon.vue'

defineProps<{ items: { q: string; a: string }[] }>()
</script>

<template>
  <div class="faq">
    <details v-for="item in items" :key="item.q" class="faq-item">
      <summary>
        <h3>{{ item.q }}</h3>
        <AppIcon name="plus" class="faq-icon" />
      </summary>
      <p>{{ item.a }}</p>
    </details>
  </div>
</template>

<style scoped>
.faq { border-top: 1px solid var(--line); }
.faq-item { border-bottom: 1px solid var(--line); }
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem 0;
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker { display: none; }
summary h3 { font-family: var(--font-sans); font-size: 1.05rem; font-weight: 500; line-height: 1.4; letter-spacing: 0; }
.faq-icon { font-size: 1.1rem; color: var(--mocha); transition: transform var(--dur) var(--ease); }
.faq-item[open] .faq-icon { transform: rotate(45deg); }
.faq-item p { padding: 0 3rem 1.75rem 0; color: var(--text-muted); max-width: var(--measure); }
</style>
