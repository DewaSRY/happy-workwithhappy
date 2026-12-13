import { initClientLocale } from '~/i18n'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', initClientLocale)
})
