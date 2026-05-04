export default {
  nav: {
    home: 'Início',
    services: 'Serviços'
  },
  locale: {
    switch: 'Idioma',
    en: 'English',
    pt: 'Português (BR)'
  },
  home: {
    location: 'Brasil — São Paulo',
    heroAlias: 'Também {name} · {handle}',
    tagline:
      'Staff Backend Developer · Tech Lead · PHP, Python e Ruby · sistemas escaláveis, qualidade e impacto no negócio',
    metaYears: 'Mais de 15 anos construindo e liderando times de backend.',
    hireable: 'Aberto a oportunidades.',
    githubStatsPrefix: 'GitHub',
    githubStats:
      '{repos} repositórios públicos · {followers} seguidores · {gists} gists públicos',
    btnLinkedIn: 'LinkedIn',
    btnGitHub: 'GitHub',
    btnTwitter: 'X / Twitter',
    btnInstagram: 'Instagram',
    sectionAbout: 'Sobre',
    aboutProseBeforeSite:
      'Engenheiro de backend com forte experiência em PHP, Python e Ruby. Prezo por arquitetura clara, qualidade sustentável (testes, documentação, revisões) e entregas que movem o negócio. Atuo bem como tech lead: mentoria, design docs, trade-offs e previsibilidade na entrega. No GitHub compartilho ferramentas e experimentos — imagens Docker/Alpine, projetos em PHP e Vue e utilitários em Python. Este site está em',
    aboutProseMid: '; no Instagram uso o mesmo handle (',
    aboutProseAfter: ').',
    sectionInstagram: 'Instagram',
    sectionExp: 'Experiência',
    sectionSkills: 'Habilidades',
    languagesFootnote:
      'Idiomas: português (nativo) · inglês (profissional / working proficiency)',
    sectionEdu: 'Formação',
    sectionRepos: 'Código aberto no GitHub',
    reposLead: 'Repositórios públicos (não forks), por atualização no GitHub.',
    starsAria: 'estrelas',
    githubStatsAria: 'Atividade pública no GitHub'
  },
  instagram: {
    blurb:
      "Fotos, reels e atualizações do dia a dia — mesmo {'@'}maiky.dev do site. Acompanhe conteúdo ligado a desenvolvimento e links."
  },
  githubRepos: {
    alpinium: 'Dockerfiles baseados em Alpine Linux para imagens enxutas.',
    cornerstone: 'Suíte de testes de backend para o stack Pilar.',
    maikyguanaes_github_io: 'Este site — Vue 3, Vite, TypeScript.',
    weather: 'App PHP pequeno para experimentos de API e ferramentas.',
    laravel_test: 'Playground Laravel e spikes.'
  },
  experience: [
    {
      role: 'Tech Lead',
      company: 'CRMBonus',
      period: 'set 2025 — atual',
      summary: 'Liderança de engenharia, sistemas backend escaláveis e qualidade de entrega.'
    },
    {
      role: 'Principal Software Engineer',
      company: 'CRMBonus',
      period: 'out 2024 — set 2025',
      summary: 'IC sênior em arquitetura e engenharia de produto de alto impacto.'
    },
    {
      role: 'Tech Lead · Engenheiro de software especialista',
      company: 'Silverguard',
      period: 'abr 2023 — jul 2024',
      summary:
        'Primeiro backend do time; stack, infra e design docs. Squad SOS-Golpe, integrações (WhatsApp, OCR, LLM) e barra de qualidade.'
    },
    {
      role: 'Tech Lead · Engenheiro de software / gestor',
      company: 'Galena',
      period: 'jan 2022 — jul 2024',
      summary:
        'Squad marketplace: escopo com PMs, planejamento técnico e arquitetura para acelerar entregas.'
    },
    {
      role: 'Engenheiro de software sênior',
      company: 'Loggi',
      period: 'nov 2019 — jul 2021',
      summary: 'Plataforma logística em escala; antes Engenheiro de software → Jr SE.'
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
    'Arquitetura',
    'Liderança técnica',
    'Mentoria',
    'Documentação',
    'TDD',
    'Cultura DevOps'
  ],
  education: [
    {
      school: 'FIAP',
      detail: 'MBA — Cyber Security, DevSecOps & Secure Developer Engineering',
      years: '2021 — 2022'
    },
    {
      school: 'Gama Academy',
      detail: 'Gama Experience #10 — trilha Hacker',
      years: '2017'
    },
    {
      school: 'Universidade Anhembi Morumbi',
      detail: 'Análise e desenvolvimento de sistemas',
      years: '2014 — 2016'
    }
  ],
  services: {
    title: 'Serviços',
    ledeBefore:
      'Frentes em que mais atuo hoje. Se fizer sentido para o seu roadmap, fale comigo no ',
    ledeAfter: '.',
    items: [
      {
        title: 'Automação com IA',
        summary:
          'Fluxos e integrações guiados por IA: classificação, geração, triagem e cola entre seu stack e APIs de LLM — com guardrails, logs e controle de custo.'
      },
      {
        title: 'Melhorias em WordPress',
        summary:
          'Performance, endurecimento de segurança, higiene de tema/plugin, headless ou clássico, deploys amigáveis a CI e PHP sustentável onde importa.'
      },
      {
        title: 'Automação no WhatsApp',
        summary:
          'Mensageria de negócio: templates, webhooks, chatbots, handoff para humanos e padrões confiáveis na WhatsApp Business Platform.'
      },
      {
        title: 'RIG AI local',
        summary:
          'IA local-first: modelos e inferência no seu hardware ou VPC, residência de dados e integração com seus apps sem depender só de APIs públicas de nuvem.'
      }
    ]
  }
}
