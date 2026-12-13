<script setup lang="ts">
// One button for every call to action on the site.
// Pass `intent` for a commercial CTA (label + destination resolved centrally),
// or `to` for an internal page link.
import { computed } from 'vue'
import type { Intent } from '../../data/site'
import { useCta } from '../../composables/useCta'
import AppIcon from './AppIcon.vue'

const props = withDefaults(
  defineProps<{
    intent?: Intent
    to?: string
    label?: string
    /** Package name to mention in the prefilled message. */
    plan?: string
    variant?: 'primary' | 'secondary' | 'light' | 'outline-light'
    size?: 'md' | 'sm'
    icon?: string | false
    block?: boolean
  }>(),
  { variant: 'primary', size: 'md', icon: 'arrow-right', block: false },
)

const { resolve } = useCta()
const target = computed(() => (props.intent ? resolve(props.intent, props.label, props.plan) : null))
const classes = computed(() => [
  'btn',
  `btn--${props.variant}`,
  { 'btn--sm': props.size === 'sm', 'btn--block': props.block },
])
</script>

<template>
  <a
    v-if="target"
    :href="target.href"
    :class="classes"
    target="_blank"
    rel="noopener"
    :data-intent="intent"
  >
    <span>{{ target.label }}</span>
    <AppIcon v-if="icon" :name="icon" />
  </a>
  <NuxtLink v-else-if="to" :to="to" :class="classes">
    <span>{{ label }}</span>
    <AppIcon v-if="icon" :name="icon" />
  </NuxtLink>
</template>
