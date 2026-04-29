<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const linkedInUrl = 'https://www.linkedin.com/in/maikyguanaes/'

const { t, tm } = useI18n()

type ServiceItem = { title: string; summary: string }
const services = computed(() => tm('services.items') as ServiceItem[])
</script>

<template>
  <main class="services">
    <header class="page-head">
      <h1 id="services-heading">{{ t('services.title') }}</h1>
      <p class="lede">
        {{ t('services.ledeBefore') }}
        <a :href="linkedInUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>{{ t('services.ledeAfter') }}
      </p>
    </header>

    <ul class="service-grid" role="list">
      <li v-for="item in services" :key="item.title" class="service-card">
        <h2>{{ item.title }}</h2>
        <p>{{ item.summary }}</p>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.services {
  flex: 1;
  padding-bottom: 3rem;
}

.page-head {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.page-head h1 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.03em;
  margin-bottom: 0.75rem;
}

.lede {
  max-width: 40rem;
  line-height: 1.6;
  color: var(--color-text);
}

.service-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.service-card {
  padding: 1.25rem 1.35rem;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.service-card h2 {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 0.5rem;
  padding-bottom: 0.35rem;
  border-bottom: 2px solid var(--accent);
  display: inline-block;
}

.service-card p {
  font-size: 0.9375rem;
  line-height: 1.55;
  margin: 0;
  color: var(--color-text);
}
</style>
