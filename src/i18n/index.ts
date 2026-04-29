import { createI18n } from 'vue-i18n'
import en from '../locales/en'
import ptBR from '../locales/pt-BR'

const STORAGE_KEY = 'locale'

function initialLocale(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'pt-BR') return saved
  } catch {
    /* private mode */
  }
  if (typeof navigator !== 'undefined') {
    const lang = navigator.language?.toLowerCase() ?? ''
    if (lang.startsWith('pt')) return 'pt-BR'
  }
  return 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'en',
  messages: {
    en,
    'pt-BR': ptBR
  }
})

export function persistLocale(code: string) {
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    /* ignore */
  }
}
