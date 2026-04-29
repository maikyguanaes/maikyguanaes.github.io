<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const linkedInUrl = 'https://www.linkedin.com/in/maikyguanaes/'

const instagram = {
  url: 'https://www.instagram.com/maiky.dev/',
  handle: '@maiky.dev',
  siteUrl: 'https://maiky.dev',
  siteLabel: 'maiky.dev'
}

const github = {
  login: 'maikyguanaes',
  htmlUrl: 'https://github.com/maikyguanaes',
  displayName: 'Maiky Guanaes',
  avatarUrl: 'https://avatars.githubusercontent.com/u/11684353?v=4',
  hireable: true,
  publicRepos: 13,
  followers: 29,
  publicGists: 12,
  twitterUrl: 'https://twitter.com/maikyguanaes'
}

const { t, tm } = useI18n()

type Exp = { role: string; company: string; period: string; summary: string }
type Edu = { school: string; detail: string; years: string }
type RepoBase = { name: string; href: string; language: string; stars: number }

const repoBase: RepoBase[] = [
  {
    name: 'alpinium',
    href: 'https://github.com/maikyguanaes/alpinium',
    language: 'Shell',
    stars: 0
  },
  {
    name: 'cornerstone',
    href: 'https://github.com/maikyguanaes/cornerstone',
    language: 'Python',
    stars: 0
  },
  {
    name: 'maikyguanaes.github.io',
    href: 'https://github.com/maikyguanaes/maikyguanaes.github.io',
    language: 'Vue',
    stars: 0
  },
  {
    name: 'weather',
    href: 'https://github.com/maikyguanaes/weather',
    language: 'PHP',
    stars: 1
  },
  {
    name: 'laravel-test',
    href: 'https://github.com/maikyguanaes/laravel-test',
    language: 'PHP',
    stars: 0
  }
]

function repoMessageKey(name: string): string {
  return name.replace(/\./g, '_').replace(/-/g, '_')
}

const githubRepos = computed(() =>
  repoBase.map((r) => ({
    ...r,
    description: t(`githubRepos.${repoMessageKey(r.name)}`)
  }))
)

const experience = computed(() => tm('experience') as Exp[])
const skills = computed(() => tm('skills') as string[])
const education = computed(() => tm('education') as Edu[])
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
          <p class="hero-kicker">{{ t('home.location') }}</p>
          <h1 id="hero-heading" data-testid="hero-heading">Maiky Willian Guanaes Costa Leite</h1>
          <p class="hero-alias">
            {{ t('home.heroAlias', { name: github.displayName, handle: `@${github.login}` }) }}
          </p>
        </div>
      </div>
      <p class="hero-tagline">
        {{ t('home.tagline') }}
      </p>
      <p class="hero-meta">
        {{ t('home.metaYears') }}
        <span v-if="github.hireable" class="hireable">{{ t('home.hireable') }}</span>
      </p>
      <p class="github-stats" :aria-label="t('home.githubStatsAria')">
        <a :href="github.htmlUrl" target="_blank" rel="noopener noreferrer">{{ t('home.githubStatsPrefix') }}</a
        >:
        {{
          t('home.githubStats', {
            repos: github.publicRepos,
            followers: github.followers,
            gists: github.publicGists
          })
        }}
      </p>
      <div class="hero-actions">
        <a
          class="btn btn-primary"
          :href="linkedInUrl"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-linkedin"
        >
          {{ t('home.btnLinkedIn') }}
        </a>
        <a
          class="btn btn-secondary"
          :href="github.htmlUrl"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-github"
        >
          {{ t('home.btnGitHub') }}
        </a>
        <a class="btn btn-secondary" :href="github.twitterUrl" target="_blank" rel="noopener noreferrer">{{
          t('home.btnTwitter')
        }}</a>
        <a
          class="btn btn-secondary"
          :href="instagram.url"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-instagram"
        >
          {{ t('home.btnInstagram') }}
        </a>
      </div>
    </section>

    <section class="section" aria-labelledby="about-heading">
      <h2 id="about-heading">{{ t('home.sectionAbout') }}</h2>
      <p class="prose">
        {{ t('home.aboutProseBeforeSite') }}
        <a :href="instagram.siteUrl" target="_blank" rel="noopener noreferrer">{{ instagram.siteLabel }}</a
        >{{ t('home.aboutProseMid')
        }}<a :href="instagram.url" target="_blank" rel="noopener noreferrer">{{ instagram.handle }}</a
        >{{ t('home.aboutProseAfter') }}
      </p>
    </section>

    <section class="section" aria-labelledby="instagram-heading">
      <h2 id="instagram-heading">{{ t('home.sectionInstagram') }}</h2>
      <p class="prose">
        <a :href="instagram.url" target="_blank" rel="noopener noreferrer">{{ instagram.handle }}</a>
        — {{ t('instagram.blurb') }}
      </p>
    </section>

    <section class="section" aria-labelledby="exp-heading">
      <h2 id="exp-heading">{{ t('home.sectionExp') }}</h2>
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
      <h2 id="skills-heading">{{ t('home.sectionSkills') }}</h2>
      <ul class="tags" role="list">
        <li v-for="s in skills" :key="s">{{ s }}</li>
      </ul>
      <p class="muted languages">{{ t('home.languagesFootnote') }}</p>
    </section>

    <section class="section" aria-labelledby="edu-heading">
      <h2 id="edu-heading">{{ t('home.sectionEdu') }}</h2>
      <ul class="list-plain">
        <li v-for="(e, i) in education" :key="i">
          <strong>{{ e.school }}</strong> — {{ e.detail }}
          <span class="muted"> · {{ e.years }}</span>
        </li>
      </ul>
    </section>

    <section class="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{{ t('home.sectionRepos') }}</h2>
      <p class="muted section-lead">{{ t('home.reposLead') }}</p>
      <ul class="repo-cards">
        <li v-for="r in githubRepos" :key="r.name">
          <a :href="r.href" class="repo-card" target="_blank" rel="noopener noreferrer">
            <div class="repo-card-top">
              <span class="repo-name">{{ r.name }}</span>
              <span v-if="r.language" class="repo-lang">{{ r.language }}</span>
              <span v-if="r.stars > 0" class="repo-stars" :aria-label="t('home.starsAria')">{{ r.stars }} ★</span>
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
