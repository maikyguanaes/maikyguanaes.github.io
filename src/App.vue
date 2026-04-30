<script setup lang="ts">
import { watch } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { persistLocale } from './i18n'

const { locale, t } = useI18n()

watch(
  locale,
  (code) => {
    document.documentElement.lang = code === 'pt-BR' ? 'pt-BR' : 'en'
    persistLocale(code)
  },
  { immediate: true }
)

function setLocale(code: 'en' | 'pt-BR') {
  locale.value = code
}
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink to="/" class="brand">Maiky Guanaes</RouterLink>
      <div class="header-right">
        <nav class="site-nav" aria-label="Primary">
          <RouterLink to="/">{{ t('nav.home') }}</RouterLink>
          <RouterLink to="/services">{{ t('nav.services') }}</RouterLink>
        </nav>
        <div class="locale" role="group" :aria-label="t('locale.switch')">
          <button
            type="button"
            class="locale-btn"
            :class="{ active: locale === 'en' }"
            @click="setLocale('en')"
          >
            {{ t('locale.en') }}
          </button>
          <button
            type="button"
            class="locale-btn"
            :class="{ active: locale === 'pt-BR' }"
            @click="setLocale('pt-BR')"
          >
            {{ t('locale.pt') }}
          </button>
        </div>
      </div>
    </header>
    <RouterView />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0 1.5rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 0;
  flex-wrap: wrap;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  font-weight: 700;
  font-size: 1.125rem;
  letter-spacing: -0.02em;
  color: var(--color-heading);
  text-decoration: none;
}

.brand:hover {
  color: var(--accent);
  background: transparent;
}

.site-nav {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.site-nav a {
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  color: var(--color-text);
  border: none;
}

.site-nav a.router-link-exact-active {
  color: var(--accent);
  background: var(--accent-muted);
}

.site-nav a.router-link-exact-active:hover {
  background: var(--accent-muted);
}

.locale {
  display: inline-flex;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}

.locale-btn {
  font: inherit;
  font-size: 0.8125rem;
  padding: 0.35rem 0.65rem;
  border: none;
  background: var(--color-background);
  color: var(--color-text);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.locale-btn:hover {
  background: var(--color-background-mute);
}

.locale-btn.active {
  background: var(--accent-muted);
  color: var(--accent);
  font-weight: 600;
}
</style>
