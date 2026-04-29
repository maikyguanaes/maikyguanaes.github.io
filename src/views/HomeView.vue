<script setup lang="ts">
const linkedInUrl = 'https://www.linkedin.com/in/maikyguanaes/'

/**
 * Public profile https://www.instagram.com/maiky.dev/ — Instagram does not expose bio/followers
 * without auth; copy here when you update your IG bio.
 */
const instagram = {
  url: 'https://www.instagram.com/maiky.dev/',
  handle: '@maiky.dev',
  /** Same handle as personal domain (see CNAME / site). */
  siteUrl: 'https://maiky.dev',
  siteLabel: 'maiky.dev',
  /** Edit to match your Instagram bio when you change it. */
  blurb:
    'Photos, reels, and casual updates — same @maiky.dev handle as my site. Follow for dev-adjacent content and links.'
}

/** Public profile from https://api.github.com/users/maikyguanaes (refresh if you change GitHub bio). */
const github = {
  login: 'maikyguanaes',
  htmlUrl: 'https://github.com/maikyguanaes',
  displayName: 'Maiky Guanaes',
  avatarUrl: 'https://avatars.githubusercontent.com/u/11684353?v=4',
  location: 'Brazil — São Paulo',
  hireable: true,
  publicRepos: 13,
  followers: 29,
  publicGists: 12,
  twitterUrl: 'https://twitter.com/maikyguanaes'
}

/** Non-fork repos from GitHub API (updated field), strongest first. */
const githubRepos = [
  {
    name: 'alpinium',
    description: 'Dockerfiles based on Alpine Linux for lean images.',
    href: 'https://github.com/maikyguanaes/alpinium',
    language: 'Shell',
    stars: 0
  },
  {
    name: 'cornerstone',
    description: "Backend test harness for Pilar's stack.",
    href: 'https://github.com/maikyguanaes/cornerstone',
    language: 'Python',
    stars: 0
  },
  {
    name: 'maikyguanaes.github.io',
    description: 'This site — Vue 3, Vite, TypeScript.',
    href: 'https://github.com/maikyguanaes/maikyguanaes.github.io',
    language: 'Vue',
    stars: 0
  },
  {
    name: 'weather',
    description: 'Small PHP app for API and tooling experiments.',
    href: 'https://github.com/maikyguanaes/weather',
    language: 'PHP',
    stars: 1
  },
  {
    name: 'laravel-test',
    description: 'Laravel playground and spikes.',
    href: 'https://github.com/maikyguanaes/laravel-test',
    language: 'PHP',
    stars: 0
  }
]

const experience = [
  {
    role: 'Tech Lead',
    company: 'CRMBonus',
    period: 'Sep 2025 — Present',
    summary: 'Engineering leadership, scalable backend systems, delivery quality.'
  },
  {
    role: 'Principal Software Engineer',
    company: 'CRMBonus',
    period: 'Oct 2024 — Sep 2025',
    summary: 'Senior IC work across architecture and high-impact product engineering.'
  },
  {
    role: 'Tech Lead · Specialist Software Engineer',
    company: 'Silverguard',
    period: 'Apr 2023 — Jul 2024',
    summary:
      'First backend hire; stack, infra, design docs. Led SOS-Golpe squad, integrations (WhatsApp, OCR, LLM), quality bar.'
  },
  {
    role: 'Tech Lead · Software Engineer Manager',
    company: 'Galena',
    period: 'Jan 2022 — Jul 2024',
    summary: 'Marketplace squad: scope with PMs, technical planning, architecture for faster delivery.'
  },
  {
    role: 'Senior Software Engineer',
    company: 'Loggi',
    period: 'Nov 2019 — Jul 2021',
    summary: 'Logistics platform at scale; prior roles Software Engineer → Jr SE.'
  }
]

const skills = [
  'PHP',
  'Python',
  'Ruby',
  'Laravel',
  'Vue',
  'APIs',
  'Docker',
  'Shell',
  'Git',
  'Architecture',
  'Tech leadership',
  'Mentoring',
  'Documentation',
  'TDD',
  'DevOps culture'
]

const education = [
  { school: 'FIAP', detail: 'MBA — Cyber Security, DevSecOps & Secure Developer Engineering', years: '2021 — 2022' },
  { school: 'Gama Academy', detail: 'Gama Experience #10 — Hacker track', years: '2017' },
  { school: 'Universidade Anhembi Morumbi', detail: 'Systems Analysis & Development', years: '2014 — 2016' }
]
</script>

<template>
  <main class="home">
    <section class="hero" aria-labelledby="hero-heading">
      <div class="hero-intro">
        <img
          class="hero-avatar"
          :src="github.avatarUrl"
          width="80"
          height="80"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div class="hero-intro-text">
          <p class="hero-kicker">{{ github.location }}</p>
          <h1 id="hero-heading" data-testid="hero-heading">Maiky Willian Guanaes Costa Leite</h1>
          <p class="hero-alias">Also {{ github.displayName }} · @{{ github.login }}</p>
        </div>
      </div>
      <p class="hero-tagline">
        Staff Backend Developer · Tech Lead · PHP, Python & Ruby · scalable systems, quality & business impact
      </p>
      <p class="hero-meta">
        15+ years building and leading backend teams.
        <span v-if="github.hireable" class="hireable">Open to opportunities.</span>
      </p>
      <p class="github-stats" aria-label="GitHub public activity">
        <a :href="github.htmlUrl" target="_blank" rel="noopener noreferrer">GitHub</a>:
        {{ github.publicRepos }} public repos · {{ github.followers }} followers · {{ github.publicGists }} gists
      </p>
      <div class="hero-actions">
        <a
          class="btn btn-primary"
          :href="linkedInUrl"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-linkedin"
        >
          LinkedIn
        </a>
        <a
          class="btn btn-secondary"
          :href="github.htmlUrl"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-github"
        >
          GitHub
        </a>
        <a class="btn btn-secondary" :href="github.twitterUrl" target="_blank" rel="noopener noreferrer">X / Twitter</a>
        <a
          class="btn btn-secondary"
          :href="instagram.url"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-instagram"
        >
          Instagram
        </a>
      </div>
    </section>

    <section class="section" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>
      <p class="prose">
        Backend engineer with deep experience in PHP, Python, and Ruby. I care about clear architecture, sustainable
        quality (tests, docs, reviews), and shipping work that moves the business. Comfortable as tech lead: mentoring,
        design docs, trade-offs, and predictable delivery. On GitHub I share small tools and experiments—Docker/Alpine
        images, PHP and Vue side projects, and Python utilities. This site lives at
        <a :href="instagram.siteUrl" target="_blank" rel="noopener noreferrer">{{ instagram.siteLabel }}</a>; on Instagram I
        use the same handle (<a :href="instagram.url" target="_blank" rel="noopener noreferrer">{{ instagram.handle }}</a>).
      </p>
    </section>

    <section class="section" aria-labelledby="instagram-heading">
      <h2 id="instagram-heading">Instagram</h2>
      <p class="prose">
        <a :href="instagram.url" target="_blank" rel="noopener noreferrer">{{ instagram.handle }}</a>
        — {{ instagram.blurb }}
      </p>
    </section>

    <section class="section" aria-labelledby="exp-heading">
      <h2 id="exp-heading">Experience</h2>
      <ul class="timeline">
        <li v-for="(job, i) in experience" :key="i" class="timeline-item">
          <div class="timeline-marker" aria-hidden="true" />
          <div class="timeline-body">
            <h3>{{ job.role }}</h3>
            <p class="timeline-company">{{ job.company }} · {{ job.period }}</p>
            <p class="timeline-summary">{{ job.summary }}</p>
          </div>
        </li>
      </ul>
    </section>

    <section class="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skills</h2>
      <ul class="tags" role="list">
        <li v-for="s in skills" :key="s">{{ s }}</li>
      </ul>
      <p class="muted languages">Languages: Portuguese (native) · English (professional working proficiency)</p>
    </section>

    <section class="section" aria-labelledby="edu-heading">
      <h2 id="edu-heading">Education</h2>
      <ul class="list-plain">
        <li v-for="(e, i) in education" :key="i">
          <strong>{{ e.school }}</strong> — {{ e.detail }}
          <span class="muted"> · {{ e.years }}</span>
        </li>
      </ul>
    </section>

    <section class="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Open source on GitHub</h2>
      <p class="muted section-lead">Public repositories (non-forks), by recency on GitHub.</p>
      <ul class="repo-cards">
        <li v-for="r in githubRepos" :key="r.name">
          <a :href="r.href" class="repo-card" target="_blank" rel="noopener noreferrer">
            <div class="repo-card-top">
              <span class="repo-name">{{ r.name }}</span>
              <span v-if="r.language" class="repo-lang">{{ r.language }}</span>
              <span v-if="r.stars > 0" class="repo-stars" aria-label="stars">{{ r.stars }} ★</span>
            </div>
            <span class="repo-desc">{{ r.description }}</span>
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.home {
  flex: 1;
  padding-bottom: 3rem;
}

.hero {
  padding: 2rem 0 2.5rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 2rem;
}

.hero-intro {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 1rem;
}

.hero-avatar {
  border-radius: 50%;
  border: 2px solid var(--color-border);
  flex-shrink: 0;
  object-fit: cover;
}

.hero-intro-text {
  min-width: 0;
}

.hero-kicker {
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text);
  opacity: 0.85;
  margin-bottom: 0.5rem;
}

.hero h1 {
  font-size: clamp(1.75rem, 4vw, 2.35rem);
  line-height: 1.15;
  color: var(--color-heading);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 0.35rem;
}

.hero-alias {
  font-size: 0.9rem;
  color: var(--color-text);
  opacity: 0.88;
}

.hero-tagline {
  font-size: 1.05rem;
  color: var(--color-text);
  max-width: 42rem;
  margin-bottom: 0.5rem;
}

.hero-meta {
  font-size: 0.9375rem;
  opacity: 0.9;
  margin-bottom: 0.5rem;
}

.hireable {
  display: inline-block;
  margin-left: 0.35rem;
  padding: 0.1rem 0.45rem;
  border-radius: 4px;
  font-size: 0.8125rem;
  font-weight: 600;
  background: var(--accent-muted);
  color: var(--accent);
}

.github-stats {
  font-size: 0.875rem;
  margin-bottom: 1.25rem;
  line-height: 1.5;
}

.github-stats a {
  font-weight: 600;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.55rem 1.15rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9375rem;
  text-decoration: none;
  border: 1px solid transparent;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.btn-primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #fff;
}

.btn-secondary {
  background: transparent;
  color: var(--color-heading);
  border-color: var(--color-border-hover);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-muted);
}

.section {
  margin-bottom: 2.5rem;
}

.section h2 {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-heading);
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
  padding-bottom: 0.35rem;
  border-bottom: 2px solid var(--accent);
  display: inline-block;
}

.section-lead {
  margin-top: -0.35rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
}

.prose {
  max-width: 48rem;
  line-height: 1.65;
}

.timeline {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: 12px 1fr;
  gap: 1rem;
  align-items: start;
}

.timeline-marker {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  margin-top: 0.4rem;
  box-shadow: 0 0 0 3px var(--accent-muted);
}

.timeline-body h3 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
  margin-bottom: 0.2rem;
}

.timeline-company {
  font-size: 0.875rem;
  color: var(--color-text);
  opacity: 0.9;
  margin-bottom: 0.35rem;
}

.timeline-summary {
  font-size: 0.9375rem;
  line-height: 1.55;
  max-width: 40rem;
}

.tags {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tags li {
  font-size: 0.8125rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  background: var(--color-background-mute);
  border: 1px solid var(--color-border);
  color: var(--color-heading);
}

.muted {
  opacity: 0.85;
  font-size: 0.9rem;
}

.languages {
  margin-top: 0.25rem;
}

.list-plain {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-width: 48rem;
  line-height: 1.5;
}

.repo-cards {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
}

.repo-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1rem 1.1rem;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.repo-card:hover {
  border-color: var(--accent);
  box-shadow: 0 4px 20px rgba(13, 148, 136, 0.12);
  background: var(--color-background-soft);
}

.repo-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.repo-name {
  font-weight: 700;
  color: var(--color-heading);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.9rem;
}

.repo-lang {
  font-size: 0.75rem;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  background: var(--color-background-mute);
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.repo-stars {
  font-size: 0.75rem;
  margin-left: auto;
  color: var(--color-text);
}

.repo-desc {
  font-size: 0.875rem;
  opacity: 0.9;
  line-height: 1.45;
}
</style>
