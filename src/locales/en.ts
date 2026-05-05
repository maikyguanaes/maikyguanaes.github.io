export default {
  nav: {
    home: 'Home',
    services: 'Services'
  },
  locale: {
    switch: 'Language',
    en: 'English',
    pt: 'Português (BR)'
  },
  home: {
    location: 'Brazil — São Paulo',
    heroAlias: 'Also {name} · {handle}',
    tagline:
      'Staff Backend Developer · Tech Lead · PHP, Python & Ruby · scalable systems, quality & business impact',
    metaYears: '15+ years building and leading backend teams.',
    hireable: 'Open to opportunities.',
    githubStatsPrefix: 'GitHub',
    githubStats:
      '{repos} public repos · {followers} followers · {gists} gists',
    btnLinkedIn: 'LinkedIn',
    btnGitHub: 'GitHub',
    btnTwitter: 'X / Twitter',
    btnInstagram: 'Instagram',
    sectionAbout: 'About',
    aboutProseBeforeSite:
      'Backend engineer with deep experience in PHP, Python, and Ruby. I care about clear architecture, sustainable quality (tests, docs, reviews), and shipping work that moves the business. Comfortable as tech lead: mentoring, design docs, trade-offs, and predictable delivery. On GitHub I share small tools and experiments—Docker/Alpine images, PHP and Vue side projects, and Python utilities. This site lives at',
    aboutProseMid: '; on Instagram I use the same handle (',
    aboutProseAfter: ').',
    sectionInstagram: 'Instagram',
    sectionExp: 'Experience',
    sectionSkills: 'Skills',
    languagesFootnote:
      'Languages: Portuguese (native) · English (professional working proficiency)',
    sectionEdu: 'Education',
    sectionRepos: 'Open source on GitHub',
    reposLead: 'Public repositories (non-forks), by recency on GitHub.',
    starsAria: 'stars',
    githubStatsAria: 'GitHub public activity'
  },
  instagram: {
    blurb:
      "Photos, reels, and casual updates — same {'@'}maiky.dev handle as my site. Follow for dev-adjacent content and links."
  },
  githubRepos: {
    alpinium: 'Dockerfiles based on Alpine Linux for lean images.',
    cornerstone: "Backend test harness for Pilar's stack.",
    maikyguanaes_github_io: 'This site — Vue 3, Vite, TypeScript.',
    weather: 'Small PHP app for API and tooling experiments.',
    laravel_test: 'Laravel playground and spikes.'
  },
  experience: [
    {
      role: 'Tech Lead',
      company: 'CRMBonus',
      period: 'Sep 2025 — Present',
      summary:
        'Engineering leadership, scalable backend systems, delivery quality.'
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
      summary:
        'Marketplace squad: scope with PMs, technical planning, architecture for faster delivery.'
    },
    {
      role: 'Senior Software Engineer',
      company: 'Loggi',
      period: 'Nov 2019 — Jul 2021',
      summary: 'Logistics platform at scale; prior roles Software Engineer → Jr SE.'
    }
  ],
  skills: [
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
  ],
  education: [
    {
      school: 'FIAP',
      detail: 'MBA — Cyber Security, DevSecOps & Secure Developer Engineering',
      years: '2021 — 2022'
    },
    {
      school: 'Gama Academy',
      detail: 'Gama Experience #10 — Hacker track',
      years: '2017'
    },
    {
      school: 'Universidade Anhembi Morumbi',
      detail: 'Systems Analysis & Development',
      years: '2014 — 2016'
    }
  ],
  services: {
    title: 'Services',
    ledeBefore:
      'Engagements I focus on today. If something here fits your roadmap, reach out on ',
    ledeAfter: '.',
    items: [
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
  }
}
