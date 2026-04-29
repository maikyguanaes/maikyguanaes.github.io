<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink to="/" class="brand">Maiky Guanaes</RouterLink>
      <nav class="site-nav" aria-label="Primary">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/services">Services</RouterLink>
      </nav>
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
</style>
