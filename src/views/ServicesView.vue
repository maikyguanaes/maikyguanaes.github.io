<script setup lang="ts">
const services = [
  {
    title: 'IA automation',
    summary:
      'Workflows and integrations driven by AI: classification, generation, triage, and glue between your stack and LLM APIs — with guardrails, logging, and cost awareness.'
  },
  {
    title: 'WordPress improvements',
    summary:
      'Performance, security hardening, theme/plugin hygiene, headless or classic setups, CI-friendly deploys, and maintainable PHP where it matters.'
  },
  {
    title: 'WhatsApp automation',
    summary:
      'Business messaging: templates, webhooks, chatbots, handoff to humans, and reliable delivery patterns on the WhatsApp Business Platform.'
  },
  {
    title: 'RIG AI local',
    summary:
      'Local-first AI stacks: models and inference on your own hardware or VPC, data residency, and integration with your apps without depending only on public cloud APIs.'
  }
]
</script>

<template>
  <main class="services">
    <header class="page-head">
      <h1 id="services-heading">Services</h1>
      <p class="lede">
        Engagements I focus on today. If something here fits your roadmap, reach out on
        <a href="https://www.linkedin.com/in/maikyguanaes/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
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
