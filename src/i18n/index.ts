import { computed } from 'vue'
import { en } from './en'
import { id } from './id'

export type Locale = 'en' | 'id'

export const locales: { code: Locale; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
]

const messages = { en, id }
const STORAGE_KEY = 'wwh-locale'

// SSR always starts in English. The client locale plugin switches to the visitor's
// saved/preferred language after the initial render has hydrated.
const localeState = () => useState<Locale>('work-with-happy-locale', () => 'en')

function preferredLocale(): Locale {
  if (!import.meta.client) return 'en'
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'en' || fromUrl === 'id') return fromUrl
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'id') return saved
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
}

/** Call once in the client locale plugin. */
export function initClientLocale() {
  localeState().value = preferredLocale()
}

/** Switch language and remember the visitor's choice. */
export function setLocale(value: Locale) {
  localeState().value = value
  if (import.meta.client) localStorage.setItem(STORAGE_KEY, value)
}

/** Current language and its copy. In templates, read `t.section.key`. */
export function useI18n() {
  const locale = localeState()
  const t = computed(() => messages[locale.value])
  return { locale, t, setLocale }
}
