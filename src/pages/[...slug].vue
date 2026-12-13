<script setup lang="ts">
import NotFoundPage from '~/views/NotFoundPage.vue'

definePageMeta({ name: 'not-found' })

const event = useRequestEvent()
if (event) setResponseStatus(event, 404)
</script>

<template>
  <NotFoundPage />
</template>
