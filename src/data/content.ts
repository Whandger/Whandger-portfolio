import portraitImg from '../assets/media/whandger-portrait.webp'

// Rune Legacy static WebP assets (CurseForge + GitHub SimpleSkills-Enhanced)
import abyssalCastleImg from '../assets/media/rune-legacy/abyssal-castle.webp'
import abyssalCastleInImg from '../assets/media/rune-legacy/abyssal-castle-in.webp'
import abyssalCristalImg from '../assets/media/rune-legacy/abyssal-cristal.webp'
import abyssalKingImg from '../assets/media/rune-legacy/abyssal-king.webp'
import abyssalSamuraiImg from '../assets/media/rune-legacy/abyssal-samurai.webp'
import bookPageImg from '../assets/media/rune-legacy/book-page.webp'
import craftingHudImg from '../assets/media/rune-legacy/crafting-hud.webp'
import crimsonColossusImg from '../assets/media/rune-legacy/crimson-colossus.webp'
import grimoireSummonsImg from '../assets/media/rune-legacy/grimoire-summons.webp'
import infusionAltarImg from '../assets/media/rune-legacy/infusion-altar.webp'
import modIconImg from '../assets/media/rune-legacy/mod-icon.webp'
import seraphimSanctuaryImg from '../assets/media/rune-legacy/seraphim-sanctuary.webp'
import skillHudImg from '../assets/media/rune-legacy/skill-hud.webp'
import transcendentSwordImg from '../assets/media/rune-legacy/transcendent-sword.webp'

// Bespoke editorial project covers
import aiAgentsGoldImg from '../assets/media/projects/ai-agents-gold.webp'
import arcanaGoldImg from '../assets/media/projects/arcana-gold.webp'
import easyGymGoldImg from '../assets/media/projects/easygym-gold.webp'
import emailAiGoldImg from '../assets/media/projects/email-ai-gold.webp'
import fxStudioGoldImg from '../assets/media/projects/fx-studio-gold.webp'
import matchMoviesGoldImg from '../assets/media/projects/match-movies-gold.webp'
import psicologiaGoldImg from '../assets/media/projects/psicologia-gold.webp'

import type { LightboxItem } from '../components/Lightbox'

export type Locale = 'pt' | 'en'
export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'games' | 'web'

export const PROFILE_LINKS = {
  name: 'Whandger Wolffenbüttel',
  shortName: 'Whandger',
  email: 'whandger@gmail.com',
  linkedin: 'https://www.linkedin.com/in/whandger',
  github: 'https://github.com/Whandger',
  curseforge: 'https://www.curseforge.com/minecraft/mc-mods/rune-legacy',
  runeLegacyRepo: 'https://github.com/Whandger/SimpleSkills-Enhanced',
  discord: 'whandger',
  portrait: portraitImg,
  modIcon: modIconImg,
  aiAgentsVisual: aiAgentsGoldImg,
} as const

export interface CapabilityPillar {
  id: string
  index: string
  tabLabel: string
  title: string
  summary: string
  deliverables: string[]
  stack: string[]
  proofLabel: string
}

export interface RuneLegacyChapter {
  id: string
  index: string
  tab: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  featuredMediaId: string
  secondaryMediaIds: string[]
}

export interface FeaturedProject {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  year: string
  badge?: string
  summary: string
  highlights: string[]
  stack: string[]
  image: string
  githubUrl?: string
  secondaryRepoUrl?: string
  secondaryRepoLabel?: string
  liveUrl?: string
  statusNote?: string
  spanWide?: boolean
}

export interface ArchiveProject {
  id: string
  title: string
  domain: string
  year: string
  summary: string
  stack: string[]
  githubUrl: string
  liveUrl?: string
}

export interface TimelineItem {
  period: string
  institution: string
  role: string
  detail: string
  highlight?: string
}

export interface StackGroup {
  label: string
  items: string[]
}

export interface BriefOption {
  id: string
  label: string
  subjectLine: string
  promptSnippet: string
}

export interface PortfolioContent {
  nav: {
    adaptability: string
    runeLegacy: string
    projects: string
    trajectory: string
    contact: string
    cta: string
    menuOpen: string
    menuClose: string
  }
  hero: {
    eyebrow: string
    headlineStart: string
    headlineGold: string
    headlineEnd: string
    lead: string
    primaryCta: string
    secondaryCta: string
    availability: string
    location: string
    portraitRole: string
    portraitMeta: string
    metrics: Array<{ value: string; label: string }>
    marqueeItems: string[]
  }
  adaptability: {
    index: string
    eyebrow: string
    title: string
    accent: string
    subtitle: string
    visualCaption: string
    visualSubcaption: string
    processSteps: Array<{ num: string; title: string; detail: string }>
    deliverablesTitle: string
    inviteLine: string
    inviteCta: string
    pillars: CapabilityPillar[]
  }
  runeLegacy: {
    index: string
    eyebrow: string
    title: string
    accent: string
    lead: string
    versionTag: string
    curseforgeCta: string
    githubCta: string
    galleryHeading: string
    gallerySub: string
    filterAll: string
    filterAnimated: string
    filterScreens: string
    showAllGallery: string
    showLessGallery: string
    openFullscreen: string
    animatedBadge: string
    screenshotBadge: string
    conceptBadge: string
    stats: Array<{ id: string; value: number; prefix?: string; suffix?: string; label: string }>
    chapters: RuneLegacyChapter[]
    media: LightboxItem[]
  }
  projects: {
    index: string
    eyebrow: string
    title: string
    accent: string
    subtitle: string
    liveCta: string
    codeCta: string
    filters: Array<{ id: ProjectCategory; label: string }>
    featured: FeaturedProject[]
    archiveTitle: string
    archiveSubtitle: string
    archive: ArchiveProject[]
  }
  trajectory: {
    index: string
    eyebrow: string
    title: string
    accent: string
    subtitle: string
    experienceTitle: string
    educationTitle: string
    stackTitle: string
    experience: {
      company: string
      role: string
      period: string
      location: string
      summary: string
      bullets: string[]
      stack: string[]
    }
    education: TimelineItem[]
    stackGroups: StackGroup[]
    quote: {
      text: string
      author: string
    }
  }
  contact: {
    index: string
    eyebrow: string
    title: string
    accent: string
    subtitle: string
    scopeLabel: string
    noteLabel: string
    notePlaceholder: string
    sendEmailCta: string
    copyBriefCta: string
    copiedToast: string
    discordCopiedToast: string
    directChannelsLabel: string
    briefOptions: BriefOption[]
    emailGreeting: string
    emailClosing: string
    responseGuarantee: string
  }
  footer: {
    tagline: string
    rights: string
    backToTop: string
  }
  lightbox: {
    close: string
    previous: string
    next: string
    animatedBadge: string
    screenshotBadge: string
    conceptBadge: string
  }
}

const buildRuneLegacyMedia = (locale: Locale): LightboxItem[] => {
  const pt = locale === 'pt'
  return [
    {
      id: 'seraphim-sanctuary',
      src: seraphimSanctuaryImg,
      kind: 'concept',
      tag: pt ? 'Aetherial Sanctuary' : 'Aetherial Sanctuary',
      title: pt
        ? 'Celestial Seraphim & Ilhas Voadoras (Arena 150×150)'
        : 'Celestial Seraphim & Floating Sky Islands (150×150 Arena)',
      caption: pt
        ? 'Arquipélago celeste com 13 ilhas flutuantes, 7 pontes e Coliseu Celestial: ao invocar o chefe Ophanim (32 blocos de envergadura, 6 asas, 3 anéis e 8 olhos), uma arena aérea procedural 150×150×60 se ergue em Y = 250.'
        : 'Sky archipelago of 13 floating islands, 7 bridges, and a Celestial Colosseum: summoning the 32-block Ophanim boss (6 wings, 3 rings, 8 weakpoint eyes) constructs a dedicated 150×150×60 Refractor sky arena at Y = 250.',
    },
    {
      id: 'grimoire-summons',
      src: grimoireSummonsImg,
      kind: 'concept',
      tag: pt ? 'Grimório & Summoning' : 'Grimoire & Summoning',
      title: pt
        ? 'Grimório 3D de Magias & Extração de Sombras'
        : '3D Spell Grimoire & Shadow Extraction Summoning',
      caption: pt
        ? 'Profissão Summoning (Lv. 1–99) com extração de sombras em 3 tentativas, Shadow Grimoire 3D rotacionável, 5 estilos, Spell Grimoire animado na mão com 2 encaixes de runa (Carmesim e Angelical) e a 4ª escola Summoner.'
        : 'Level 1–99 Summoning profession with 3-attempt shadow extraction, rotatable 3D Shadow Grimoire, 5 visual styles, animated main-hand Spell Grimoire with Crimson & Angelic rune sockets, and the 4th Summoner school.',
    },
    {
      id: 'abyssal-castle',
      src: abyssalCastleImg,
      kind: 'screenshot',
      tag: pt ? 'O Abismo' : 'The Abyss',
      title: pt ? 'Castelo Abissal & Reino em Ruínas' : 'The Abyssal Castle & Ruined Kingdom',
      caption: pt
        ? 'Fortaleza multinível gerada proceduralmente entre Y = -80 e Y = -255, cercada por mais de 119 estruturas e 7 estilos arquitetônicos.'
        : 'Multi-level fortress procedurally generated between Y = -80 and Y = -255, surrounded by 119+ structures across 7 architectural styles.',
    },
    {
      id: 'big-scale-magic',
      src: './media/rune-legacy/big-scale-magic.webp',
      kind: 'animated',
      tag: pt ? 'Artes Arcanas' : 'Arcane Arts',
      title: pt ? 'Magia Procedural 3D em Grande Escala' : 'Large-Scale 3D Procedural Magic',
      caption: pt
        ? '40 magias divididas em 4 disciplinas (Divine, Unholy, Elementalist e Summoner), conjuradas pelo Grimório 3D com geometria procedural e iluminação dinâmica.'
        : '40 spells across 4 disciplines (Divine, Unholy, Elementalist & Summoner), cast via the 3D Spell Grimoire with procedural geometry and dynamic world lighting.',
    },
    {
      id: 'abyssal-castle-in',
      src: abyssalCastleInImg,
      kind: 'screenshot',
      tag: pt ? 'Arquitetura' : 'Architecture',
      title: pt ? 'Salão do Trono do Rei Caído' : 'Throne Hall of the Fallen King',
      caption: pt
        ? 'Salão monumental com passarela dourada, restauração mágica de estruturas e arenas com destruição progressiva durante a luta.'
        : 'Monumental throne chamber featuring a gilded walkway, magical castle restoration, and dynamic terrain destruction during boss phases.',
    },
    {
      id: 'enchant-minigame',
      src: './media/rune-legacy/enchant-minigame.webp',
      kind: 'animated',
      tag: pt ? 'Encantamento' : 'Enchanting',
      title: pt ? 'Minigame Interativo de Infusão Rúnica' : 'Interactive Rune Infusion Minigame',
      caption: pt
        ? 'Substitui o RNG padrão por uma mecânica de precisão: estabilize rachaduras mágicas em tempo real para conquistar notas até Perfect e bônus gratuitos.'
        : 'Replaces vanilla RNG with skill-based precision: stabilize magical cracks in real time to earn up to a Perfect grade and free bonus enchantment tiers.',
    },
    {
      id: 'parry-arrow',
      src: './media/rune-legacy/parry-arrow.webp',
      kind: 'animated',
      tag: pt ? 'Combate & Defesa' : 'Combat & Defense',
      title: pt ? 'Perfect Parry & Reflexão de Projéteis' : 'Perfect Parry & Projectile Reflection',
      caption: pt
        ? 'Bloqueio instantâneo com janela escalável até 22 ticks: atordoa inimigos, reflete flechas, tridentes e bolas de fogo de volta ao atacante.'
        : 'Zero-delay shield blocking with a scaling 22-tick parry window: stuns attackers and reflects arrows, tridents, and fireballs back to their source.',
    },
    {
      id: 'katana-draw',
      src: './media/rune-legacy/katana-draw.webp',
      kind: 'animated',
      tag: pt ? 'Animação 3D' : '3D Animation',
      title: pt ? 'Katana do Último Juramento — Rig de 11 Clips' : 'Katana of the Last Oath — 11-Clip Rig',
      caption: pt
        ? 'Rig compartilhado em 1ª e 3ª pessoa com saque, guarda de combate, combo encadeado de 3 golpes e técnica especial de 6 cortes rápidos.'
        : 'Shared first- and third-person animation rig featuring draw, combat stance, 3-hit buffered combo, relaxed guard, and a 6-slash dash finisher.',
    },
    {
      id: 'abyssal-samurai',
      src: abyssalSamuraiImg,
      kind: 'screenshot',
      tag: pt ? 'Chefe Lendário' : 'Legendary Boss',
      title: pt ? 'Samurai Abissal — Armadura Dourada' : 'The Abyssal Samurai — Golden Armor',
      caption: pt
        ? 'Desperta de uma carapaça petrificada revelando armadura dourada com detalhes emissivos, técnica Lankai e drop garantido da Katana do Último Juramento.'
        : 'Awakens from a petrified stone shell revealing emissive golden armor, custom katana combat animations, and guaranteed Katana of the Last Oath drops.',
    },
    {
      id: 'crimson-colossus',
      src: crimsonColossusImg,
      kind: 'screenshot',
      tag: pt ? 'Chefe Lendário' : 'Legendary Boss',
      title: pt ? 'Colosso Carmesim — Arena de Cristais' : 'Crimson Colossus — Crystal Arena',
      caption: pt
        ? 'Chefe quadrúpede articulado com 5 ataques exclusivos (Crystal Laser, Seismic Slam, Barrage, Leap e Swipe), barra segmentada e drop da Crimson Rune.'
        : 'Articulated quadrupedal stone-and-crystal boss with 5 custom attacks (Crystal Laser, Seismic Slam, Barrage, Leap & Swipe) and guaranteed Crimson Rune.',
    },
    {
      id: 'abyssal-king',
      src: abyssalKingImg,
      kind: 'screenshot',
      tag: pt ? 'Chefe Lendário' : 'Legendary Boss',
      title: pt ? 'Rei Caído Abissal — VFX Multiface' : 'Abyssal Fallen King — Multi-Phase VFX',
      caption: pt
        ? 'Encontro em 3 fases com anéis arcanos orbitais, arcos de energia, levitação e VFX adaptativos ao FPS e distância da câmera.'
        : 'Three-phase throne encounter with orbiting arcane rings, levitation VFX, and performance-aware effects adapting to FPS and camera distance.',
    },
    {
      id: 'enchant-effects',
      src: './media/rune-legacy/enchant-effects.webp',
      kind: 'animated',
      tag: pt ? 'Glint Styles' : 'Glint Styles',
      title: pt ? 'Estilos Cosméticos de Brilho (6 Temas)' : 'Cosmetic Glint Styles (6 Themes)',
      caption: pt
        ? 'Arcane, Inferno, Frost, Storm, Divine (auréolas e asas douradas) e Shadow — salvos no item, visíveis em armaduras vestidas e armas em mão.'
        : 'Arcane, Inferno, Frost, Storm, Divine (golden halos & wings), and Shadow — persisted on items and rendered across equipped armor and weapons.',
    },
    {
      id: 'fish-minigame',
      src: './media/rune-legacy/fish-minigame.webp',
      kind: 'animated',
      tag: pt ? 'Ecossistema' : 'Ecosystem',
      title: pt ? 'Minigame de Pesca com Peixes Reais & Tensão' : 'Real-Time Fishing Minigame & Line Tension',
      caption: pt
        ? '16+ espécies com peso e tamanho individuais, IA de aproximação, HUD dinâmica de tensão/fadiga e mamíferos marinhos (baleias e orcas).'
        : '16+ fish species with individual weight & length scaling, directional fighting, line tension HUD, and ambient ocean wildlife (whales & orcas).',
    },
    {
      id: 'dash',
      src: './media/rune-legacy/dash.webp',
      kind: 'animated',
      tag: pt ? 'Agilidade' : 'Agility',
      title: pt ? 'Dash Direcional & Double Jump Escalável' : 'Directional Dash & Scaling Double Jump',
      caption: pt
        ? 'Mobilidade fluida escalando até o nível 99 (até 2,86× de impulso, redução de cooldown e janela breve de invulnerabilidade).'
        : 'Fluid movement scaling to level 99 (up to 2.86× burst strength, cooldown reduction, and brief damage immunity during dashes).',
    },
    {
      id: 'skill-hud',
      src: skillHudImg,
      kind: 'screenshot',
      tag: pt ? 'Interface RPG' : 'RPG Interface',
      title: pt ? 'Skills Overview HUD — 15 Profissões até Lv. 99' : 'Skills Overview HUD — 15 Professions to Lv. 99',
      caption: pt
        ? 'Interface redesenhada em painéis escuros com molduras douradas, barras de XP, títulos de rank, modo Ironman, Prestígio e suporte a 6 idiomas.'
        : 'Redesigned dark-and-gold interface displaying all 15 professions, XP bars, rank titles, Ironman & Prestige tracking, translated into 6 languages.',
    },
    {
      id: 'crafting-hud',
      src: craftingHudImg,
      kind: 'screenshot',
      tag: pt ? 'Forja & Raridades' : 'Crafting & Rarities',
      title: pt ? 'Tela de Revelação — 7 Raridades até Transcendent' : 'Equipment Reveal — 7 Rarities to Transcendent',
      caption: pt
        ? 'Sistema de raridades (Common a Transcendent) com atributos rolados, destaques em dourado para Max Roll e habilidades assinatura únicas.'
        : 'Seven-tier rarity crafting (Common to Transcendent) with randomized stat rolls, golden Max Roll highlights, and signature endgame abilities.',
    },
    {
      id: 'infusion-altar',
      src: infusionAltarImg,
      kind: 'screenshot',
      tag: pt ? 'Endgame' : 'Endgame',
      title: pt ? 'Altar Celestial — Ascensão, Reforja & Aprimoramento' : 'Celestial Altar — Ascension, Reforge & Enhance',
      caption: pt
        ? 'Três modos com animações rituais confirmadas no servidor para ascender equipamentos a Transcendent, reciclar Essências e aprimorar atributos.'
        : 'Three server-confirmed ritual modes to ascend gear to Transcendent, salvage Essence catalysts, and enhance attributes or reroll perks in place.',
    },
    {
      id: 'book-page',
      src: bookPageImg,
      kind: 'screenshot',
      tag: pt ? 'Narrativa' : 'Lore System',
      title: pt ? 'Crônicas Perdidas de Vhal’Kareth' : 'The Lost Records of Vhal’Kareth',
      caption: pt
        ? 'Livro ilustrado in-game com capítulos desbloqueáveis sincronizados pelo servidor, navegação de páginas e pistas de coordenadas para chefes.'
        : 'Illustrated in-game chronicle with server-synchronized story unlocks, custom page transitions, and discovery hints for endgame regions.',
    },
    {
      id: 'abyssal-cristal',
      src: abyssalCristalImg,
      kind: 'screenshot',
      tag: pt ? 'Biomas & Luz' : 'Biomes & Lighting',
      title: pt ? 'Cavernas de Cristais Carmesim & ColorLight' : 'Crimson Crystal Caverns & ColorLight',
      caption: pt
        ? 'Formações cristalinas gigantes com integração opcional ao ColorLight para iluminação colorida vermelha e brilho dourado dos braseiros.'
        : 'Giant subterranean crystal formations with optional ColorLight integration emitting crimson glow alongside warm golden Abyssal Braziers.',
    },
    {
      id: 'transcendent-sword',
      src: transcendentSwordImg,
      kind: 'screenshot',
      tag: pt ? 'Equipamento' : 'Equipment',
      title: pt ? 'Espada Transcendente Assinada pelo Artesão' : 'Crafter-Signed Transcendent Sword',
      caption: pt
        ? 'Equipamentos forjados carregam a assinatura do jogador, faixa de rolls em dourado e poderes exclusivos como Celestial Range.'
        : 'Forged gear carries the crafter’s signature and rank, golden stat roll indicators, and signature powers such as Celestial Range.',
    },
  ]
}

export const CONTENT: Record<Locale, PortfolioContent> = {
  pt: {
    nav: {
      adaptability: 'Soluções & IA',
      runeLegacy: 'Rune Legacy',
      projects: 'Projetos',
      trajectory: 'Trajetória',
      contact: 'Contato',
      cta: 'Iniciar Projeto',
      menuOpen: 'Abrir menu de navegação',
      menuClose: 'Fechar menu de navegação',
    },
    hero: {
      eyebrow: 'Engenharia Full Stack · Agentes de IA · Soluções Sob Medida',
      headlineStart: 'Engenharia versátil, acabamento de',
      headlineGold: 'alta precisão',
      headlineEnd: 'do código ao impacto real.',
      lead: 'Sou Whandger Wolffenbüttel — desenvolvedor Full Stack na AutoU, pós-graduando pela PUC-Rio e criador do mod RPG Rune Legacy. Adapto-me rapidamente a qualquer desafio técnico: de fluxos autônomos de agentes de IA e plataformas web escaláveis a sistemas 3D complexos e páginas sob medida para clientes.',
      primaryCta: 'Vamos Conversar Sobre Seu Projeto',
      secondaryCta: 'Explorar Rune Legacy',
      availability: 'Aberto a projetos sob medida, consultoria e parcerias',
      location: 'Santa Cruz do Sul, RS · Brasil · Atendimento Global',
      portraitRole: 'Whandger Wolffenbüttel',
      portraitMeta: 'Full Stack · AI Workflows · Java & React',
      metrics: [
        { value: '10/10', label: 'Nota Máxima · PUC-Rio Front-End & Back-End Avançados' },
        { value: '688+', label: 'Downloads · Rune Legacy no CurseForge' },
        { value: '4 Regiões', label: 'Plataforma global na AutoU (NA · SA · IAP · MEA)' },
      ],
      marqueeItems: [
        'Fluxos de Agentes de IA',
        'React · TypeScript · Vite',
        'Python · FastAPI · Flask',
        'PostgreSQL · MySQL · AWS S3',
        'Java 21 · Fabric Modding · JavaFX 3D',
        'Rust · Bevy ECS (Arcana)',
        'Orquestração LLM · Automação',
        'Landing Pages & Produtos Sob Medida',
        'Internacionalização (i18n) & Clean Code',
      ],
    },
    adaptability: {
      index: '01',
      eyebrow: 'Convite para Clientes & Versatilidade',
      title: 'Adaptativo por natureza. Do conceito ao sistema',
      accent: 'em produção.',
      subtitle:
        'Não trabalho preso a uma única caixinha. Minha combinação de Engenharia de Software, formação em Administração e mentalidade autodidata me permite mergulhar em qualquer domínio — seja estruturar fluxos de agentes de IA para automatizar operações, criar uma plataforma SaaS completa ou desenvolver arquiteturas complexas sob demanda.',
      visualCaption: 'Arquitetura sob medida',
      visualSubcaption: 'Agentes Autônomos · Full Stack · Engenharia 3D · Experiência Editorial',
      processSteps: [
        {
          num: '01',
          title: 'Diagnóstico & Arquitetura',
          detail: 'Entendimento do negócio e desenho técnico antes da primeira linha de código.',
        },
        {
          num: '02',
          title: 'Construção Transparente',
          detail: 'Entregas iterativas com código limpo, previsibilidade e comunicação direta.',
        },
        {
          num: '03',
          title: 'Produção & Escala Real',
          detail: 'Deploy automatizado, performance mobile/desktop e documentação clara.',
        },
      ],
      deliverablesTitle: 'O que posso construir para você',
      inviteLine: 'Tem uma ideia fora do comum ou um gargalo operacional complexo?',
      inviteCta: 'Montar proposta agora',
      pillars: [
        {
          id: 'ai-agents',
          index: '01',
          tabLabel: 'Agentes de IA & Automação',
          title: 'Fluxos de Agentes de IA & Inteligência Aplicada',
          summary:
            'Desenho e implemento pipelines com LLMs e agentes autônomos capazes de triar dados, tomar decisões estruturadas, acionar ferramentas/APIs e eliminar horas de trabalho manual com confiabilidade.',
          deliverables: [
            'Orquestração de fluxos multi-agente, roteamento inteligente e automação de processos',
            'Integração com APIs de LLMs (Perplexity, Groq, OpenAI, Gemini) com validação e segurança',
            'Classificação automática de documentos, e-mails, PDFs e atendimento inteligente',
            'Dashboards operacionais e webhooks conectando IA ao seu banco de dados ou CRM',
          ],
          stack: ['Python', 'FastAPI', 'LLMs & Tool Calling', 'NLP (spaCy)', 'Automação de Fluxos'],
          proofLabel: 'Comprovado em: Perplexity Email Analyzer · EasyGym AI Coach (Groq LLM)',
        },
        {
          id: 'fullstack',
          index: '02',
          tabLabel: 'Web Full Stack & SaaS',
          title: 'Plataformas Web, APIs & Sistemas Corporativos',
          summary:
            'Construo aplicações completas de ponta a ponta com arquitetura limpa, autenticação robusta, modelagem relacional sólida e interfaces rápidas preparadas para escalar globalmente.',
          deliverables: [
            'Front-end reativo com React, TypeScript, Vite, lazy loading e internacionalização (i18n)',
            'APIs RESTful seguras em FastAPI ou Flask com JWT, SQLAlchemy e documentação Swagger',
            'Modelagem e manutenção de bancos PostgreSQL e MySQL com scripts de automação',
            'Deploy contínuo, integração com Amazon S3 e foco absoluto em performance e UX',
          ],
          stack: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'AWS S3', 'i18n'],
          proofLabel: 'Comprovado em: AutoU (Global) · EasyGym (10/10 PUC-Rio) · PersonalFinances',
        },
        {
          id: 'systems',
          index: '03',
          tabLabel: 'Sistemas Complexos & 3D',
          title: 'Engenharia Profunda, Games, Mods & Ferramentas Desktop',
          summary:
            'Quando o desafio exige sair do convencional — renderização 3D, motores de física, compiladores em memória ou mods de larga escala — entro fundo no código e entrego engenharia de alto calibre.',
          deliverables: [
            'Sistemas complexos em Java 21 (arquitetura orientada a eventos, máquinas de estado, shaders/VFX)',
            'Geração procedural de mundos, algoritmos de balanceamento e sincronização cliente-servidor',
            'Ferramentas desktop especializadas com JavaFX, compilação dinâmica e viewports 3D',
            'Protótipos interativos de jogos, minigames em tempo real e animações customizadas',
          ],
          stack: ['Java 21', 'Rust', 'Bevy (ECS)', 'Fabric API', 'JavaFX 3D', 'JOML'],
          proofLabel: 'Comprovado em: Rune Legacy (688+ downloads) · Minecraft FX Studio · Arcana (em desenvolvimento)',
        },
        {
          id: 'client-web',
          index: '04',
          tabLabel: 'Landing Pages & Marca',
          title: 'Sites Institucionais & Portfólios de Alto Padrão',
          summary:
            'Transformo a identidade do seu negócio em uma presença digital memorável, responsiva no celular e no desktop, com tipografia refinada, animações fluidas e foco total em conversão de clientes.',
          deliverables: [
            'Direção visual autoral com identidade sob medida — zero templates genéricos',
            'Experiência impecável em smartphones e desktops com carregamento ultrarrápido (WebP/Vite)',
            'Micro-interações, SEO técnico, acessibilidade e canais diretos de agendamento/contato',
            'Entrega completa com domínio, hospedagem e fluxo automatizado de publicação',
          ],
          stack: ['Vite', 'React', 'CSS Design Systems', 'SEO', 'Mobile-First UX'],
          proofLabel: 'Comprovado em: Página Clínica Eduarda Priebe (Em produção na Vercel)',
        },
      ],
    },
    runeLegacy: {
      index: '02',
      eyebrow: 'Projeto Emblema · CurseForge & GitHub',
      title: 'Rune Legacy —',
      accent: 'Um RPG Completo em Java.',
      lead: 'Meu projeto autoral de maior escala: um mod RPG completo para Minecraft Fabric (v1.3.2 · Minecraft 26.3) publicado no CurseForge. Do subsolo profundo do Abismo (Y = -255) às 13 ilhas voadoras do Aetherial Sanctuary acima das nuvens, reúne 4 chefes lendários — incluindo o colossal Celestial Seraphim (32 blocos de envergadura) em arena aérea própria 150×150 — profissão Summoning com extração de sombras, Grimório 3D na mão, 40 magias em 4 escolas, combate com Perfect Parry e Katana, World Danger, Loot Bags, Culinária em frigideira e 40 conquistas próprias.',
      versionTag: 'v1.3.2 · Fabric 26.3 · Client & Server · Apache 2.0',
      curseforgeCta: 'Ver no CurseForge',
      githubCta: 'Código-Fonte no GitHub',
      galleryHeading: 'Vitrine Visual — Screenshots, Animações & Artes dos Novos Sistemas',
      gallerySub:
        'Capturas e animações reais extraídas do CurseForge e do GitHub, além de artes conceituais dos updates mais recentes (Aetherial Sanctuary, Celestial Seraphim e Grimório/Summoning). Clique em qualquer item para ampliar.',
      filterAll: 'Tudo',
      filterAnimated: 'Animações (GIF/WebP)',
      filterScreens: 'Screenshots & Artes',
      showAllGallery: 'Ver toda a galeria',
      showLessGallery: 'Recolher galeria',
      openFullscreen: 'Ampliar em tela cheia',
      animatedBadge: 'Animação',
      screenshotBadge: 'Screenshot',
      conceptBadge: 'Arte Conceitual',
      stats: [
        { id: 'downloads', value: 688, suffix: '+', label: 'Downloads no CurseForge' },
        { id: 'bosses', value: 4, label: 'Chefes Lendários 3D' },
        { id: 'spells', value: 40, label: 'Magias 3D · 4 Escolas' },
        { id: 'skills', value: 15, label: 'Skills RPG (até Lv. 99)' },
        { id: 'islands', value: 13, label: 'Ilhas Voadoras + Abismo' },
        { id: 'advancements', value: 40, label: 'Conquistas · 6 Idiomas' },
      ],
      chapters: [
        {
          id: 'aetherial-seraphim',
          index: 'I',
          tab: 'Ilhas Voadoras & Seraphim',
          title: 'Aetherial Sanctuary & Celestial Seraphim — Chefe Colossal em Arena Própria',
          subtitle: '13 Ilhas Flutuantes · 7 Pontes · Arena Aérea 150×150×60 em Y = 250 · Chefe 32×24 Blocos',
          description:
            'Acima das nuvens nasce um arquipélago celestial determinístico com Coliseu monumental, florestas douradas de cerejeira, Lagoa Prismática, Harpias e 4 Elemental Wisps. No topo do templo, o Seraphim Altar ergue em tempo real uma arena fechada de Refractor (150×150×60 blocos) para enfrentar o Celestial Seraphim — um Ophanim gigante com 6 asas, 3 anéis concêntricos rotativos, 8 olhos como pontos fracos multi-hitbox e 15 estados de combate.',
          highlights: [
            'Celestial Seraphim (32 blocos de envergadura × 24 de altura): 3 fases travadas por HP, ataque Final Light (12% HP) com sigilos de abrigo e cinemática de morte em 4 estágios',
            'Arena Aérea Dinâmica (SeraphimArenaManager): teleporta jogadores para Y = 250, bloqueia quebra/colocação de blocos durante a luta e desmonta a arena com Queda Lenta ao vencer',
            'Seraphic Blade (cortes de luz 3D dourados + ColorLight) e Seraphic Angel Wings (Elytra angelical com super-boost 2,35× sem foguetes e decolagem vertical)',
            'Angelic Runestone (drop das Harpias): desbloqueia Holy Convergence e Spears of Light e amplifica dano de magias Divinas em +25%',
          ],
          featuredMediaId: 'seraphim-sanctuary',
          secondaryMediaIds: ['big-scale-magic', 'skill-hud', 'infusion-altar'],
        },
        {
          id: 'grimoire-summoning',
          index: 'II',
          tab: 'Grimório & Summoning',
          title: 'Extração de Sombras, Grimório 3D & Escola Summoner',
          subtitle: 'Profissão Summoning (Lv. 1–99) · Grimório Animado na Mão · World Danger 0–100%',
          description:
            'Summoning substitui Alchemy como profissão completa até o nível 99: criaturas derrotadas deixam Shadow Auras para um ritual de extração em até 3 tentativas no servidor, formando sua coleção no Shadow Grimoire (tecla G) com preview 3D rotacionável em círculo mágico. Já o Spell Grimoire é segurado na mão principal com virada de páginas animada pela rodinha do mouse e dois encaixes para as runas Carmesim e Angelical.',
          highlights: [
            'Extração de Sombras & Shadow Grimoire (G): ranks 1–10 absorvendo duplicatas, 5 estilos visuais (Void, Spectral, Crimson, Galactic, Astral), Shadow Staff e sombras aquáticas com hidratação na HUD',
            'Spell Grimoire 3D + 4ª Escola Summoner: folheie as 8 magias equipadas na mão principal, encaixe Runas Carmesim e Angelical e conjure Shadow Legion e Shadow Mend',
            'World Danger (0–100%): HUD evolutiva de caveira até coroa que escala nível, raridade e poderes naturais de mobs selvagens com barras de vida em linha de visão',
            'Loot Bags por raridade com abertura animada acima da mira, efeitos visuais por raridade e novo atributo Magic Defense em armaduras',
          ],
          featuredMediaId: 'grimoire-summons',
          secondaryMediaIds: ['enchant-effects', 'crafting-hud', 'big-scale-magic'],
        },
        {
          id: 'abyss',
          index: 'III',
          tab: 'O Abismo & 3 Chefes',
          title: 'Expansão Subterrânea Completa Abaixo do Overworld',
          subtitle: 'Y = -80 até Y = -255 · 119+ Estruturas · 3 Chefes Abissais & 3 Predadores',
          description:
            'O Abismo estende o Overworld até Y = -256 sem precisar de outra dimensão. Abriga o Castelo Abissal com restauração mágica de estruturas, um reino em ruínas com 7 estilos arquitetônicos, Cavernas de Cristais Carmesim (com ColorLight), as Crônicas de Vhal’Kareth, três chefes subterrâneos e três predadores abissais (Crimson Mimic, The Watcher e The Burrower).',
          highlights: [
            'Rei Caído Abissal: encontro em 3 fases no salão do trono com levitação, anéis arcanos e VFX adaptativos ao FPS',
            'Samurai Abissal: desperta da carapaça petrificada revelando armadura dourada emissiva e a Katana do Último Juramento',
            'Colosso Carmesim: chefe quadrúpede articulado com 5 ataques exclusivos e drop garantido da Crimson Rune',
            'Predadores do Abismo: Arco Abissal com Crimson Blight, Crystal Ender Pearl de teleporte direto e Carne de Burrower para Culinária',
          ],
          featuredMediaId: 'abyssal-castle',
          secondaryMediaIds: ['abyssal-castle-in', 'abyssal-samurai', 'crimson-colossus', 'abyssal-king', 'book-page'],
        },
        {
          id: 'combat-magic',
          index: 'IV',
          tab: 'Magia 3D, Parry & Katana',
          title: 'Combate Ativo, 40 Magias Procedurais e Katana com Rig de 11 Clips',
          subtitle: '4 Disciplinas Arcanas · Rig Compartilhado 1ª/3ª Pessoa · Parry de 22 Ticks',
          description:
            'Cada habilidade foi projetada para oferecer resposta tátil real. As 40 magias de Prayer e Summoner são renderizadas proceduralmente em 3D sem spritesheets, com iluminação dinâmica temporária no terreno. No combate corpo a corpo, Perfect Parry atordoa e reflete projéteis enquanto a Katana do Último Juramento executa combos encadeados e finalizador de 6 cortes.',
          highlights: [
            '40 magias 3D procedurais (Divine, Unholy, Elementalist e Summoner) sincronizadas entre servidor e cliente com camera shake e luz dinâmica',
            'Katana do Último Juramento: rig de 11 clips com saque, combo encadeado de 3 golpes e Corte do Último Juramento (6 cortes)',
            'Perfect Parry: ativação instantânea de escudo (120°), stun em inimigos e reflexão de flechas, tridentes e bolas de fogo',
            'Agilidade até Lv. 99 com Double Jump (2×) e Dash direcional (2,86× com janela de invulnerabilidade)',
          ],
          featuredMediaId: 'big-scale-magic',
          secondaryMediaIds: ['parry-arrow', 'katana-draw', 'dash'],
        },
        {
          id: 'crafting-minigames',
          index: 'V',
          tab: 'Infusão, Pesca, Culinária & Altar',
          title: 'Minigames Interativos, Culinária, 7 Raridades & 40 Conquistas',
          subtitle: 'Infusão Rúnica · Frigideira & Espátula · Altar Celestial · Aba de Conquistas',
          description:
            'Sistemas passivos foram trocados por mecânicas interativas: minigame de Infusão Rúnica com 6 Glint Styles, pesca com peixes reais de peso/tamanho individuais e tensão de linha, culinária completa com Frigideira e Espátula (pontos de cocção e Food Pouch), forja em 7 raridades até Transcendent no Altar Celestial e uma aba própria de 40 conquistas em 6 idiomas.',
          highlights: [
            'Infusão Rúnica & 6 Glint Styles (Arcane, Inferno, Frost, Storm, Divine com asas douradas e Shadow)',
            'Pesca em 5 estágios com 16+ espécies (até Tubarão-Branco e Tubarão-Baleia) + baleias e orcas + Culinária em Frigideira com Perfect Flip',
            '7 raridades até Transcendent, Altar Celestial (Ascensão, Reforja e Aprimoramento) e Ore Grinder automatizável',
            'Aba dedicada de 40 Conquistas Rune Legacy (9 ramos de progressão) e HUD K em obsidiana e dourado em 6 idiomas',
          ],
          featuredMediaId: 'enchant-minigame',
          secondaryMediaIds: ['fish-minigame', 'crafting-hud', 'infusion-altar', 'transcendent-sword'],
        },
      ],
      media: buildRuneLegacyMedia('pt'),
    },
    projects: {
      index: '03',
      eyebrow: 'Portfólio Selecionado · GitHub',
      title: 'Engenharia aplicada em',
      accent: 'múltiplos domínios.',
      subtitle:
        'De ferramentas 3D desktop em Java e plataformas Full Stack com IA a sites reais em produção para clientes. Cada projeto reflete foco em arquitetura limpa, performance e resultado tangível.',
      liveCta: 'Abrir Deploy',
      codeCta: 'GitHub',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'ai', label: 'IA & Automação' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'games', label: 'Games & 3D' },
        { id: 'web', label: 'Clientes & Web' },
      ],
      featured: [
        {
          id: 'easygym',
          title: 'EasyGym — Plataforma Full Stack + IA',
          category: 'fullstack',
          categoryLabel: 'Full Stack · IA',
          year: '2026',
          badge: 'Nota 10/10 · PUC-Rio',
          summary:
            'Aplicação completa para gestão e análise de treinos desenvolvida na pós-graduação da PUC-Rio. Integra front-end em React + TypeScript + Vite a uma API FastAPI com JWT, SQLAlchemy e geração de dicas personalizadas via Groq LLM.',
          highlights: [
            'Autenticação JWT, rotas protegidas, dashboard com calendário e cronômetro de presença',
            'Estatísticas avançadas com gráficos de linha, barras e heatmap anual em SVG nativo',
            'Integração com Groq API (LLM externo) para recomendações inteligentes de treino',
          ],
          stack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLAlchemy', 'JWT', 'Groq LLM'],
          image: easyGymGoldImg,
          githubUrl: 'https://github.com/Whandger/EasyGym-front-End-Vite',
          secondaryRepoUrl: 'https://github.com/Whandger/EasyGym-back-End-FastApi',
          secondaryRepoLabel: 'API FastAPI',
          liveUrl: 'https://whandger.github.io/PUC-Rio-MVP-front-End-Vite/#/',
        },
        {
          id: 'fx-studio',
          title: 'Minecraft FX Studio — Engine 3D de VFX',
          category: 'games',
          categoryLabel: 'Desktop 3D · Java',
          year: '2026',
          badge: 'Compilador em Memória',
          summary:
            'Aplicação desktop independente em Java 21, JavaFX e JOML criada para editar, compilar em memória, executar e pré-visualizar efeitos visuais 3D (partículas, magias, explosões e geometrias) em tempo real — sem precisar abrir o Minecraft.',
          highlights: [
            'Compilação multi-arquivo em memória com carregamento automático de JARs e timeout de segurança',
            'Captura de vértices compatível com pipeline Minecraft (posição, RGBA, UV, normais, quads → triângulos)',
            'Viewport 3D interativo com órbita, pan, zoom, wireframe, câmera ortográfica e timeline frame-a-frame',
          ],
          stack: ['Java 21', 'JavaFX 3D', 'JOML', 'In-Memory Compiler', 'Real-Time Timeline'],
          image: fxStudioGoldImg,
          githubUrl: 'https://github.com/Whandger/fx-studio',
        },
        {
          id: 'arcana',
          title: 'Arcana — Jogo Autoral em Rust & Bevy',
          category: 'games',
          categoryLabel: 'Game Dev · Rust & Bevy',
          year: 'Em andamento',
          badge: 'Em Desenvolvimento Inicial',
          summary:
            'Projeto autoral de longo prazo de um jogo próprio construído do zero em Rust com a engine Bevy. Ainda em estágio inicial de fundação arquitetural e prototipação — um investimento pessoal de médio/longo prazo voltado à performance nativa e sistemas profundos.',
          highlights: [
            'Arquitetura orientada a dados em ECS (Entity Component System) com Bevy para máxima escalabilidade de sistemas',
            'Segurança de memória e performance nativa em Rust, pensando em simulação, combate e mundo desde a base',
            'Projeto autoral em evolução contínua — previsão de maturação longa antes de uma primeira publicação pública',
          ],
          stack: ['Rust', 'Bevy Engine', 'ECS Architecture', 'Game Systems', 'Native Performance'],
          image: arcanaGoldImg,
          statusNote: 'Desenvolvimento inicial · Lançamento futuro',
        },
        {
          id: 'email-analyzer',
          title: 'Perplexity Email Analyzer',
          category: 'ai',
          categoryLabel: 'Agente de IA · Segurança',
          year: '2026',
          badge: 'IA em Tempo Real',
          summary:
            'Sistema inteligente movido a Perplexity AI e spaCy NLP que analisa e-mails e anexos PDF/TXT em tempo real, classifica em 7 categorias corporativas, identifica tentativas de phishing e redige respostas automáticas por departamento.',
          highlights: [
            'Classificação contextual em 7 categorias + score de utilidade prática (0–100%) e tags automáticas',
            'Detecção inteligente de phishing e fraudes com validação segura de arquivos PDF e TXT',
            'Geração instantânea de resposta corporativa pronta para envio com um clique',
          ],
          stack: ['Python', 'Flask', 'Perplexity AI API', 'spaCy NLP', 'PDF Extraction'],
          image: emailAiGoldImg,
          githubUrl: 'https://github.com/Whandger/Email-analyzer',
          liveUrl: 'https://email-analyzer-dx4v.onrender.com/',
        },
        {
          id: 'psicologia',
          title: 'Eduarda Priebe — Psicologia Clínica',
          category: 'web',
          categoryLabel: 'Projeto de Cliente · Produção',
          year: '2026',
          badge: 'Cliente Real',
          summary:
            'Landing page editorial desenvolvida sob medida para psicóloga clínica (CRP 07/43941), unindo design system modular em HSL, tipografia autoral, acessibilidade rigorosa e otimização WebP para conversão em mobile e desktop.',
          highlights: [
            'Arquitetura limpa em Vite + React 19 + TypeScript com tokens CSS e favicon dinâmico por aba',
            'Design editorial acolhedor com FAQ interativo, animações suaves e WhatsApp contextual',
            'Em produção na Vercel com foco total em clareza, confiança clínica e velocidade',
          ],
          stack: ['Vite', 'React 19', 'TypeScript', 'CSS Design Tokens', 'WebP', 'Vercel'],
          image: psicologiaGoldImg,
          githubUrl: 'https://github.com/Whandger/Pagina-de-Psicologia',
          liveUrl: 'https://eduarda-priebe.vercel.app/',
        },
        {
          id: 'match-movies',
          title: 'Match Movies — Cinema Social',
          category: 'fullstack',
          categoryLabel: 'App Social · Full Stack',
          year: '2026',
          badge: 'Sincronização Social',
          summary:
            'Aplicação web estilo “Tinder social para filmes” onde amigos se conectam por ID único, avaliam títulos consumidos da API TMDB em cartões interativos 3D e descobrem instantaneamente os filmes em comum.',
          highlights: [
            'Fila assíncrona pré-carregando pôsteres e metadados da API TMDB sem quebra de imersão',
            'Algoritmo de interseção de curtidas com controle de estado por usuário em PostgreSQL',
            'Cartões interativos com flip para sinopse, gêneros, avaliações e acesso direto ao trailer',
          ],
          stack: ['Python', 'Flask', 'PostgreSQL', 'TMDB API', 'JavaScript', 'Render'],
          image: matchMoviesGoldImg,
          githubUrl: 'https://github.com/Whandger/Match-Movies',
          liveUrl: 'https://match-movies.onrender.com',
        },
      ],
      archiveTitle: 'Arquivo de Engenharia & Fundamentos',
      archiveSubtitle:
        'Projetos que consolidam minha base em finanças, Machine Learning, lógica de jogos em JavaScript puro e ciência da computação.',
      archive: [
        {
          id: 'personal-finances',
          title: 'PersonalFinances',
          domain: 'Full Stack · Finanças',
          year: '2025',
          summary:
            'Controle financeiro pessoal com Flask e MySQL, autenticação com hash seguro, sessões protegidas, CRUD paginado, importação de planilhas Excel e dashboards em Chart.js.',
          stack: ['Python', 'Flask', 'MySQL', 'Chart.js', 'Excel Import'],
          githubUrl: 'https://github.com/Whandger/PersonalFinances',
        },
        {
          id: 'price-my-home',
          title: 'PriceMyHome',
          domain: 'Machine Learning · API',
          year: '2025',
          summary:
            'Estimador de preços de imóveis com regressão linear em scikit-learn, normalização via StandardScaler, NumPy e backend Flask modular em Blueprints.',
          stack: ['Python', 'Flask', 'scikit-learn', 'NumPy', 'REST API'],
          githubUrl: 'https://github.com/Whandger/PriceMyHome',
        },
        {
          id: 'flappy-bird',
          title: 'FlappyBird 2D Engine',
          domain: 'Game Logic · Pure JS',
          year: '2025',
          summary:
            'Jogo 2D construído do zero em JavaScript puro — sem canvas e sem engine — com física de gravidade, rotação dinâmica, obstáculos infinitos e suporte touch mobile.',
          stack: ['JavaScript', 'HTML5', 'CSS3', 'Touch Physics'],
          githubUrl: 'https://github.com/Whandger/FlappyBird-Genre-2d-game',
          liveUrl: 'https://whandger.github.io/FlappyBird-Genre-2d-game/',
        },
        {
          id: 'bank-manager',
          title: 'Simple Bank Account Manager',
          domain: 'Harvard CS50P · Python',
          year: '2025',
          summary:
            'Projeto final do curso CS50P de Harvard: gerenciador de contas bancárias em linha de comando com persistência estruturada em CSV e testes automatizados.',
          stack: ['Python', 'CSV Persistence', 'CS50P'],
          githubUrl: 'https://github.com/Whandger/Simple-Bank-Account-Manager',
        },
      ],
    },
    trajectory: {
      index: '04',
      eyebrow: 'Experiência, Formação & Domínio',
      title: 'Base acadêmica, visão de negócio e',
      accent: 'entrega global.',
      subtitle:
        'A combinação entre Administração e Engenharia Full Stack me permite conversar na língua do negócio enquanto projeto software limpo, escalável e sustentável.',
      experienceTitle: 'Experiência Profissional',
      educationTitle: 'Formação & Certificações',
      stackTitle: 'Ecossistema Técnico',
      experience: {
        company: 'AutoU',
        role: 'Desenvolvedor Full Stack',
        period: 'Mar 2026 — Atual',
        location: 'Remoto · Escala Global (NA, SA, IAP & MEA)',
        summary:
          'Atuação na evolução contínua de plataforma corporativa internacional, conectando interfaces modernas em React/TypeScript a APIs Python/FastAPI e operações críticas de banco de dados em produção.',
        bullets: [
          'Construção de interfaces responsivas e acessíveis em React, TypeScript e Tailwind CSS com animações e internacionalização (i18n) para múltiplos mercados',
          'Desenvolvimento e manutenção de APIs em FastAPI, Python e SQLAlchemy com foco em estabilidade e contratos claros',
          'Manipulação de dados em PostgreSQL (homologação e produção), correções críticas e scripts automatizados de inserção em massa',
          'Reuniões em inglês com equipes internacionais alinhando regras de negócio, cultura regional e performance (lazy loading, memoização, code splitting)',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL', 'AWS S3', 'Jest', 'i18n', 'Git Flow'],
      },
      education: [
        {
          period: '2025 — 2026',
          institution: 'PUC-Rio',
          role: 'Pós-graduação Lato Sensu em Desenvolvimento Full Stack',
          detail:
            'Arquitetura web moderna, APIs REST, bancos relacionais, cloud e engenharia de software aplicada.',
          highlight: 'Nota 10/10 em Front-End e Back-End Avançados',
        },
        {
          period: '2021 — 2024',
          institution: 'UNOPAR',
          role: 'Bacharelado em Administração',
          detail:
            'Gestão estratégica, finanças, processos e visão de produto — diferencial direto na tradução de dores comerciais em software.',
        },
        {
          period: 'Certificação Internacional',
          institution: 'Harvard University',
          role: 'CS50’s Introduction to Programming with Python',
          detail:
            'Fundamentos rigorosos de programação, estruturas de dados, testes unitários e engenharia em Python.',
        },
        {
          period: 'Certificação Técnica',
          institution: 'Cisco Networking Academy',
          role: 'Introdução à Cybersecurity',
          detail:
            'Boas práticas de segurança digital, proteção de dados, análise de ameaças e prevenção de vulnerabilidades.',
        },
      ],
      stackGroups: [
        {
          label: 'Frontend & Experiência',
          items: ['React', 'TypeScript', 'Vite', 'Next.js', 'JavaScript ES+', 'HTML5 / CSS3', 'Tailwind CSS', 'Design Systems', 'i18n'],
        },
        {
          label: 'Backend & Dados',
          items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'JWT Auth', 'REST APIs'],
        },
        {
          label: 'IA, Automação & Cloud',
          items: ['Fluxos de Agentes IA', 'Perplexity & Groq LLMs', 'spaCy NLP', 'scikit-learn', 'Amazon S3 / AWS', 'Azure', 'GitHub Actions'],
        },
        {
          label: 'Sistemas, Games & 3D',
          items: ['Java 21', 'Rust', 'Bevy (ECS)', 'Minecraft Fabric API', 'JavaFX 3D', 'JOML', 'VFX Procedurais', 'Git Flow', 'Jest', 'Scrum'],
        },
      ],
      quote: {
        text: '“Do not disturb yourself by imagining your whole life at once.”',
        author: 'Marcus Aurelius',
      },
    },
    contact: {
      index: '05',
      eyebrow: 'Convite Direto · Novos Projetos',
      title: 'Vamos tirar sua próxima ideia',
      accent: 'do papel.',
      subtitle:
        'Seja uma automação com agentes de IA, uma aplicação Full Stack sob medida, uma página de alto padrão para sua marca ou um desafio técnico específico — selecione abaixo o que você precisa e fale comigo em segundos.',
      scopeLabel: '1. O que você deseja construir?',
      noteLabel: '2. Conte brevemente seu objetivo (opcional)',
      notePlaceholder:
        'Ex.: Preciso automatizar o atendimento e triagem de clientes com agentes de IA integrados ao meu sistema...',
      sendEmailCta: 'Enviar por E-mail',
      copyBriefCta: 'Copiar Mensagem',
      copiedToast: 'Mensagem copiada — pronta para enviar!',
      discordCopiedToast: 'Discord "whandger" copiado!',
      directChannelsLabel: 'Canais Diretos',
      responseGuarantee: 'Atendimento direto comigo · Português & Inglês · Remoto para todo o Brasil e exterior',
      emailGreeting: 'Olá Whandger!',
      emailClosing: 'Podemos conversar sobre prazos e próximos passos?',
      briefOptions: [
        {
          id: 'ai-flow',
          label: 'Fluxo de Agentes de IA',
          subjectLine: 'Projeto: Fluxo de Agentes de IA & Automação',
          promptSnippet:
            'Tenho interesse em desenvolver um fluxo de agentes de IA / automação inteligente para o meu negócio.',
        },
        {
          id: 'webapp',
          label: 'Sistema Web / SaaS',
          subjectLine: 'Projeto: Aplicação Web Full Stack / SaaS',
          promptSnippet:
            'Quero construir uma aplicação web Full Stack sob medida (front-end, API e banco de dados).',
        },
        {
          id: 'landing',
          label: 'Site / Landing Page Premium',
          subjectLine: 'Projeto: Site Profissional / Landing Page',
          promptSnippet:
            'Busco um site profissional de alto padrão responsivo para apresentar minha marca e atrair clientes.',
        },
        {
          id: 'java-game',
          label: 'Sistema Java / Mod / 3D',
          subjectLine: 'Projeto: Engenharia Java / Mod / Ferramenta 3D',
          promptSnippet:
            'Preciso de desenvolvimento especializado em Java, sistemas interativos, 3D ou modding.',
        },
        {
          id: 'custom',
          label: 'Outro Desafio Sob Medida',
          subjectLine: 'Contato: Projeto Sob Medida / Consultoria',
          promptSnippet:
            'Tenho um desafio técnico específico e gostaria de conversar sobre como você pode ajudar.',
        },
      ],
    },
    footer: {
      tagline: 'Engenharia Full Stack, Agentes de IA & Sistemas Autorais — Santa Cruz do Sul, Brasil.',
      rights: 'Whandger Wolffenbüttel',
      backToTop: 'Voltar ao topo',
    },
    lightbox: {
      close: 'Fechar visualização',
      previous: 'Mídia anterior',
      next: 'Próxima mídia',
      animatedBadge: 'Animação',
      screenshotBadge: 'Screenshot',
      conceptBadge: 'Arte Conceitual',
    },
  },
  en: {
    nav: {
      adaptability: 'Solutions & AI',
      runeLegacy: 'Rune Legacy',
      projects: 'Projects',
      trajectory: 'Background',
      contact: 'Contact',
      cta: 'Start a Project',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Full Stack Engineering · AI Agent Workflows · Bespoke Software',
      headlineStart: 'Adaptive engineering, crafted with',
      headlineGold: 'rare precision',
      headlineEnd: 'from architecture to impact.',
      lead: 'I’m Whandger Wolffenbüttel — Full Stack Developer at AutoU, Full Stack Postgraduate student at PUC-Rio, and creator of the Rune Legacy RPG mod. I adapt rapidly to any technical challenge: from autonomous AI agent workflows and global web platforms to custom 3D tools and bespoke client websites.',
      primaryCta: 'Discuss Your Project',
      secondaryCta: 'Explore Rune Legacy',
      availability: 'Available for bespoke client projects, AI workflows & partnerships',
      location: 'Santa Cruz do Sul, Brazil · Working Globally',
      portraitRole: 'Whandger Wolffenbüttel',
      portraitMeta: 'Full Stack · AI Workflows · Java & React',
      metrics: [
        { value: '10/10', label: 'Top Score · PUC-Rio Advanced Front-End & Back-End' },
        { value: '688+', label: 'Downloads · Rune Legacy on CurseForge' },
        { value: '4 Regions', label: 'Global platform at AutoU (NA · SA · IAP · MEA)' },
      ],
      marqueeItems: [
        'AI Agent Workflows & Orchestration',
        'React · TypeScript · Vite',
        'Python · FastAPI · Flask',
        'PostgreSQL · MySQL · AWS S3',
        'Java 21 · Fabric Modding · JavaFX 3D',
        'Rust · Bevy ECS (Arcana)',
        'LLM Integration & Automation',
        'Bespoke Client Websites & Products',
        'Internationalization (i18n) & Clean Code',
      ],
    },
    adaptability: {
      index: '01',
      eyebrow: 'Client Invitation & Adaptability',
      title: 'Adaptive by craft. From concept to production',
      accent: 'without limits.',
      subtitle:
        'I don’t confine myself to a single narrow lane. Combining Full Stack Software Engineering, a Business Administration degree, and deep self-taught curiosity lets me dive into any domain — whether architecting autonomous AI agent pipelines, shipping scalable SaaS platforms, or building intricate 3D and Java engines.',
      visualCaption: 'Bespoke engineering',
      visualSubcaption: 'Autonomous Agents · Full Stack · 3D Systems · Editorial Craft',
      processSteps: [
        {
          num: '01',
          title: 'Discovery & Architecture',
          detail: 'Business clarity and clean technical design before the first line of code.',
        },
        {
          num: '02',
          title: 'Transparent Execution',
          detail: 'Iterative milestones with clean code, clear scope, and direct communication.',
        },
        {
          num: '03',
          title: 'Production & Scale',
          detail: 'Automated deployment, mobile/desktop speed, and maintainable handover.',
        },
      ],
      deliverablesTitle: 'What I can build for you',
      inviteLine: 'Have an ambitious product idea or a complex workflow bottleneck?',
      inviteCta: 'Compose a brief now',
      pillars: [
        {
          id: 'ai-agents',
          index: '01',
          tabLabel: 'AI Agents & Automation',
          title: 'AI Agent Workflows & Applied Intelligence',
          summary:
            'I design and build LLM-powered pipelines and autonomous agent workflows that triage data, execute structured reasoning, invoke tools/APIs, and eliminate repetitive operational load.',
          deliverables: [
            'Multi-agent workflow orchestration, intelligent routing, and business process automation',
            'Production LLM integrations (Perplexity, Groq, OpenAI, Gemini) with strict validation',
            'Automated email, PDF, and document classification with contextual draft generation',
            'Operational dashboards and webhooks bridging AI directly into your database or CRM',
          ],
          stack: ['Python', 'FastAPI', 'LLMs & Tool Calling', 'NLP (spaCy)', 'Workflow Automation'],
          proofLabel: 'Proven in: Perplexity Email Analyzer · EasyGym AI Coach (Groq LLM)',
        },
        {
          id: 'fullstack',
          index: '02',
          tabLabel: 'Full Stack & SaaS',
          title: 'Web Platforms, APIs & Global Enterprise Apps',
          summary:
            'End-to-end applications engineered with clean architecture, secure authentication, resilient relational data models, and fast interfaces built for international audiences.',
          deliverables: [
            'Responsive front-ends with React, TypeScript, Vite, lazy loading, and i18n localization',
            'Secure RESTful APIs in FastAPI or Flask with JWT, SQLAlchemy, and OpenAPI docs',
            'PostgreSQL and MySQL modeling, production data integrity, and bulk automation scripts',
            'Automated CI/CD pipelines, Amazon S3 integration, and measurable UI performance',
          ],
          stack: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'AWS S3', 'i18n'],
          proofLabel: 'Proven in: AutoU (Global) · EasyGym (10/10 PUC-Rio) · PersonalFinances',
        },
        {
          id: 'systems',
          index: '03',
          tabLabel: 'Complex Systems & 3D',
          title: 'Deep Engineering, Games, Mods & Desktop 3D Tools',
          summary:
            'When a project demands stepping far beyond CRUD — 3D rendering, physics engines, in-memory compilers, or large-scale RPG mods — I engineer reliable systems from first principles.',
          deliverables: [
            'Complex Java 21 systems: event-driven architectures, combat state machines, procedural VFX',
            'Procedural world generation, balancing engines, and client-server synchronization',
            'Specialized desktop tools with JavaFX, live compilation, and interactive 3D viewports',
            'Interactive gameplay prototypes, real-time minigames, and custom skeletal animations',
          ],
          stack: ['Java 21', 'Rust', 'Bevy (ECS)', 'Fabric API', 'JavaFX 3D', 'JOML'],
          proofLabel: 'Proven in: Rune Legacy (688+ downloads) · Minecraft FX Studio · Arcana (in development)',
        },
        {
          id: 'client-web',
          index: '04',
          tabLabel: 'Bespoke Client Web',
          title: 'High-Craft Brand Websites & Landing Pages',
          summary:
            'I translate your brand identity into an unforgettable digital presence — tailored for mobile and desktop with refined typography, smooth motion, and clear client conversion.',
          deliverables: [
            'Original editorial visual direction — never cookie-cutter templates',
            'Flawless smartphone and desktop responsiveness with fast WebP/Vite delivery',
            'Tasteful micro-interactions, technical SEO, accessibility, and frictionless contact flows',
            'Complete launch setup with hosting, custom domain, and automated deployment',
          ],
          stack: ['Vite', 'React', 'CSS Design Systems', 'SEO', 'Mobile-First UX'],
          proofLabel: 'Proven in: Eduarda Priebe Clinical Website (Live on Vercel)',
        },
      ],
    },
    runeLegacy: {
      index: '02',
      eyebrow: 'Flagship Work · CurseForge & GitHub',
      title: 'Rune Legacy —',
      accent: 'A Complete Java RPG Engine.',
      lead: 'My largest independent engineering showcase: a full-featured Minecraft Fabric RPG mod (v1.3.2 · Minecraft 26.3) published on CurseForge. Spanning from The Abyss deep underground (Y = -255) up to the 13 floating sky islands of Aetherial Sanctuary, it features 4 legendary 3D bosses — including the colossal 32-block Celestial Seraphim in its own procedural 150×150 sky arena — a full Summoning profession with Shadow Extraction, an animated 3D Spell Grimoire, 40 procedural spells across 4 schools, active Parry & Katana combat, World Danger, Loot Bags, Frying Pan Cooking, and 40 custom advancements.',
      versionTag: 'v1.3.2 · Fabric 26.3 · Client & Server · Apache 2.0',
      curseforgeCta: 'View on CurseForge',
      githubCta: 'Source on GitHub',
      galleryHeading: 'Visual Showcase — Screenshots, Animations & Latest Systems Art',
      gallerySub:
        'Authentic screenshots and animated clips from CurseForge and GitHub, paired with concept art for the latest expansions (Aetherial Sanctuary, Celestial Seraphim, and Grimoire/Summoning). Tap any item to inspect fullscreen.',
      filterAll: 'All Media',
      filterAnimated: 'Animations (GIF/WebP)',
      filterScreens: 'Screenshots & Art',
      showAllGallery: 'View full gallery',
      showLessGallery: 'Show fewer items',
      openFullscreen: 'Inspect fullscreen',
      animatedBadge: 'Animated',
      screenshotBadge: 'Screenshot',
      conceptBadge: 'Concept Art',
      stats: [
        { id: 'downloads', value: 688, suffix: '+', label: 'CurseForge Downloads' },
        { id: 'bosses', value: 4, label: 'Legendary 3D Bosses' },
        { id: 'spells', value: 40, label: '3D Spells · 4 Schools' },
        { id: 'skills', value: 15, label: 'RPG Skills (to Lv. 99)' },
        { id: 'islands', value: 13, label: 'Sky Islands + Abyss' },
        { id: 'advancements', value: 40, label: 'Advancements · 6 Languages' },
      ],
      chapters: [
        {
          id: 'aetherial-seraphim',
          index: 'I',
          tab: 'Sky Islands & Seraphim',
          title: 'Aetherial Sanctuary & Celestial Seraphim — Colossal Sky Boss & Arena',
          subtitle: '13 Floating Islands · 7 Bridges · 150×150×60 Sky Arena at Y = 250 · 32×24-Block Boss',
          description:
            'High above the clouds sits a deterministic celestial archipelago featuring a monumental Colosseum, golden cherry forests, a Prismatic Lagoon, Aetherial Harpies, and 4 Elemental Wisps. Activating the Seraphim Altar constructs a protected 150×150×60 Refractor sky arena in real time to face the Celestial Seraphim — a towering Ophanim boss with 6 wings, 3 concentric rotating rings, 8 multi-hitbox weakpoint eyes, and 15 combat states.',
          highlights: [
            'Celestial Seraphim (32-block wingspan × 24 tall): 3 HP-gated phases, Final Light desperation (12% HP) with sanctuary sigils, and a 4-stage heavenly death cinematic',
            'Dynamic Sky Arena (SeraphimArenaManager): teleports challengers to Y = 250, blocks building/breaking mid-fight, and cleanly tears down the arena with Slow Falling on victory',
            'Seraphic Blade (3D golden Light Slashes + ColorLight) and Seraphic Angel Wings (custom white-and-gold Elytra with rocketless 2.35× super-boost & vertical takeoff)',
            'Angelic Runestone (Harpy drop): permanently unlocks Holy Convergence & Spears of Light and boosts Divine Prayer damage by +25%',
          ],
          featuredMediaId: 'seraphim-sanctuary',
          secondaryMediaIds: ['big-scale-magic', 'skill-hud', 'infusion-altar'],
        },
        {
          id: 'grimoire-summoning',
          index: 'II',
          tab: 'Grimoire & Summoning',
          title: 'Shadow Extraction, 3D Spell Grimoire & Summoner School',
          subtitle: 'Summoning Skill (Lv. 1–99) · Animated Main-Hand Grimoire · World Danger 0–100%',
          description:
            'Summoning replaces Alchemy as a full level 1–99 profession: defeated mobs leave Shadow Auras for a 3-attempt server-side extraction ritual, filling your Shadow Grimoire (G) with rotatable 3D magic-circle previews. Meanwhile, the animated 3D Spell Grimoire is wielded in the main hand with mouse-wheel page turning and dual rune sockets for the Crimson and Angelic Runes.',
          highlights: [
            'Shadow Extraction & Shadow Grimoire (G): ranks 1–10 via duplicates, 5 shadow styles (Void, Spectral, Crimson, Galactic, Astral), Shadow Staff & aquatic moisture HUD',
            '3D Spell Grimoire + 4th Summoner School: flip through 8 loadout pages in-hand, socket Crimson & Angelic runes, and cast Shadow Legion & Shadow Mend',
            'World Danger (0–100%): evolving skull-to-crown HUD spawning levelled, ranked, and empowered wild mob variants with line-of-sight health bars',
            'Rarity Loot Bags with animated crosshair burst reveals, plus a new Magic Defense armor attribute across progression',
          ],
          featuredMediaId: 'grimoire-summons',
          secondaryMediaIds: ['enchant-effects', 'crafting-hud', 'big-scale-magic'],
        },
        {
          id: 'abyss',
          index: 'III',
          tab: 'The Abyss & 3 Bosses',
          title: 'Monumental Subterranean Endgame Beneath the Overworld',
          subtitle: 'Y = -80 to Y = -255 · 119+ Structures · 3 Abyssal Bosses & 3 Predators',
          description:
            'The Abyss extends Overworld generation down to Y = -256 seamlessly without a separate dimension. It features the multi-level Abyssal Castle with magical restoration, a procedurally ruined kingdom across 7 architectural styles, Crimson Crystal Caverns (ColorLight), the illustrated Vhal’Kareth Chronicle, three underground bosses, and three Abyss predators (Crimson Mimic, The Watcher & The Burrower).',
          highlights: [
            'Abyssal Fallen King: 3-phase throne fight with levitation, orbiting arcane rings & FPS-aware VFX',
            'Abyssal Samurai: awakens from a petrified stone shell revealing emissive golden armor & the Katana of the Last Oath',
            'Crimson Colossus: articulated quadrupedal crystal boss with 5 custom attacks & guaranteed Crimson Rune',
            'Abyss Predators: Abyssal Bow inflicting Crimson Blight, Crystal Ender Pearl instant blink & Burrower Meat for Cooking',
          ],
          featuredMediaId: 'abyssal-castle',
          secondaryMediaIds: ['abyssal-castle-in', 'abyssal-samurai', 'crimson-colossus', 'abyssal-king', 'book-page'],
        },
        {
          id: 'combat-magic',
          index: 'IV',
          tab: '3D Magic, Parry & Katana',
          title: 'Active Combat, 40 Procedural Spells & 11-Clip Katana Rig',
          subtitle: '4 Magic Disciplines · Shared 1st/3rd-Person Rig · 22-Tick Parry Window',
          description:
            'Every combat system is built for tactile impact. All 40 Prayer & Summoner spells render purely through procedural 3D geometry with dynamic temporary world lighting. Defense introduces zero-delay shields with projectile reflection, while the Katana of the Last Oath runs an 11-clip rig with chained combos and a 6-slash dash finisher.',
          highlights: [
            '40 procedural 3D spells (Divine, Unholy, Elementalist & Summoner) synchronized across client and server with camera shake & dynamic light blocks',
            'Katana of the Last Oath: 11-clip animation rig with 3-hit buffered combo & Corte do Último Juramento (6 rapid slashes)',
            'Perfect Parry: zero-delay 120° shield block that stuns attackers and deflects arrows, tridents & boss fireballs',
            'Scaling Agility up to level 99 with Double Jump (2×) and directional Dash (2.86× burst with brief immunity)',
          ],
          featuredMediaId: 'big-scale-magic',
          secondaryMediaIds: ['parry-arrow', 'katana-draw', 'dash'],
        },
        {
          id: 'crafting-minigames',
          index: 'V',
          tab: 'Infusion, Cooking & Altar',
          title: 'Interactive Minigames, Frying Pan Cooking, 7 Rarities & 40 Advancements',
          subtitle: 'Rune Infusion · Interactive Cooking · Celestial Altar · Custom Advancements Tab',
          description:
            'Passive vanilla loops become interactive skill gameplay: real-time Rune Infusion with 6 Glint Styles, 16+ species Fishing with live line tension, complete Frying Pan & Spatula Cooking with doneness grades and Food Pouch, 7 rarity tiers up to Transcendent at the Celestial Altar, and a dedicated 40-advancement Rune Legacy tab localized in 6 languages.',
          highlights: [
            'Rune Infusion & 6 Cosmetic Glint Styles (Arcane, Inferno, Frost, Storm, Divine golden wings & Shadow)',
            '5-stage Fishing with 16+ species (up to Great White & Whale Sharks) + whales & orcas + Frying Pan Cooking with Perfect Flip',
            '7 rarities up to Transcendent, Celestial Altar (Ascension, Reforge & Enhance) and hopper-automatable Ore Grinder',
            'Dedicated 40-advancement Rune Legacy tab (9 progression branches) & dark-and-gold K HUD in 6 languages',
          ],
          featuredMediaId: 'enchant-minigame',
          secondaryMediaIds: ['fish-minigame', 'crafting-hud', 'infusion-altar', 'transcendent-sword'],
        },
      ],
      media: buildRuneLegacyMedia('en'),
    },
    projects: {
      index: '03',
      eyebrow: 'Selected Works · GitHub',
      title: 'Engineering across',
      accent: 'every discipline.',
      subtitle:
        'From standalone Java 3D VFX engines and AI-powered Full Stack platforms to live production client websites — each work prioritizes clean architecture, craft, and measurable utility.',
      liveCta: 'Live Demo',
      codeCta: 'GitHub',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'ai', label: 'AI & Automation' },
        { id: 'fullstack', label: 'Full Stack' },
        { id: 'games', label: 'Games & 3D' },
        { id: 'web', label: 'Client & Web' },
      ],
      featured: [
        {
          id: 'easygym',
          title: 'EasyGym — Full Stack + AI Platform',
          category: 'fullstack',
          categoryLabel: 'Full Stack · AI',
          year: '2026',
          badge: '10/10 · PUC-Rio',
          summary:
            'Full-stack workout tracking and analytics platform built for the PUC-Rio Postgraduate program. Connects a React + TypeScript + Vite interface to a FastAPI backend with JWT auth, SQLAlchemy, and personalized AI workout guidance via Groq LLM.',
          highlights: [
            'JWT authentication, protected routes, weekly attendance calendar & session stopwatch',
            'Interactive bar & line analytics plus a custom annual SVG activity heatmap',
            'Groq LLM integration generating tailored training advice directly from user history',
          ],
          stack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'SQLAlchemy', 'JWT', 'Groq LLM'],
          image: easyGymGoldImg,
          githubUrl: 'https://github.com/Whandger/EasyGym-front-End-Vite',
          secondaryRepoUrl: 'https://github.com/Whandger/EasyGym-back-End-FastApi',
          secondaryRepoLabel: 'FastAPI Backend',
          liveUrl: 'https://whandger.github.io/PUC-Rio-MVP-front-End-Vite/#/',
        },
        {
          id: 'fx-studio',
          title: 'Minecraft FX Studio — 3D VFX Engine',
          category: 'games',
          categoryLabel: '3D Desktop · Java',
          year: '2026',
          badge: 'In-Memory Compiler',
          summary:
            'Standalone Java 21, JavaFX, and JOML desktop workspace for editing, compiling in memory, executing, and previewing 3D Minecraft visual effects (particles, spells, explosions, custom meshes) in real time without launching the game.',
          highlights: [
            'Multi-file in-memory Java compilation with automatic JAR loading and 8s worker safeguard',
            'Minecraft-compatible vertex consumer capturing RGBA, UVs, normals & quad-to-triangle meshes',
            'Interactive 3D viewport with orbit/pan/zoom, orthographic mode, wireframe & animation scrubber',
          ],
          stack: ['Java 21', 'JavaFX 3D', 'JOML', 'In-Memory Compiler', 'Real-Time Timeline'],
          image: fxStudioGoldImg,
          githubUrl: 'https://github.com/Whandger/fx-studio',
        },
        {
          id: 'arcana',
          title: 'Arcana — Original Rust & Bevy Game',
          category: 'games',
          categoryLabel: 'Game Dev · Rust & Bevy',
          year: 'In Progress',
          badge: 'Early Development',
          summary:
            'An ambitious long-term original game built from scratch in Rust with the Bevy engine. Currently in early architectural and prototyping stages — a personal multi-year endeavor focused on native performance and deep gameplay systems.',
          highlights: [
            'Data-oriented ECS (Entity Component System) architecture in Bevy engineered for scalable game systems',
            'Memory safety and native performance in Rust, building world simulation and mechanics from first principles',
            'Long-term independent game project in active early development ahead of a future public release',
          ],
          stack: ['Rust', 'Bevy Engine', 'ECS Architecture', 'Game Systems', 'Native Performance'],
          image: arcanaGoldImg,
          statusNote: 'Early development · Future release',
        },
        {
          id: 'email-analyzer',
          title: 'Perplexity Email Analyzer',
          category: 'ai',
          categoryLabel: 'AI Agent · Security',
          year: '2026',
          badge: 'Real-Time AI',
          summary:
            'AI-driven email intelligence web app powered by Perplexity AI and spaCy NLP that classifies incoming messages and PDF/TXT attachments into 7 corporate categories, flags phishing attempts, and drafts department-specific replies.',
          highlights: [
            'Contextual classification across 7 categories with 0–100% utility scoring & automatic tagging',
            'Real-time phishing and fraud detection with validated PDF/TXT text extraction',
            'One-click copyable automated replies tailored to each corporate department',
          ],
          stack: ['Python', 'Flask', 'Perplexity AI API', 'spaCy NLP', 'PDF Extraction'],
          image: emailAiGoldImg,
          githubUrl: 'https://github.com/Whandger/Email-analyzer',
          liveUrl: 'https://email-analyzer-dx4v.onrender.com/',
        },
        {
          id: 'psicologia',
          title: 'Eduarda Priebe — Clinical Psychology',
          category: 'web',
          categoryLabel: 'Client Work · Live',
          year: '2026',
          badge: 'Production Client',
          summary:
            'Bespoke editorial landing page built for a clinical psychologist (CRP 07/43941), pairing a modular HSL design system, expressive typography, strict accessibility, and WebP asset optimization across mobile and desktop.',
          highlights: [
            'Clean Vite + React 19 + TypeScript architecture with design tokens and dynamic tab favicon',
            'Warm editorial experience featuring interactive FAQ, subtle scroll motion & quick booking',
            'Deployed live on Vercel with crisp performance and patient-first clarity',
          ],
          stack: ['Vite', 'React 19', 'TypeScript', 'CSS Design Tokens', 'WebP', 'Vercel'],
          image: psicologiaGoldImg,
          githubUrl: 'https://github.com/Whandger/Pagina-de-Psicologia',
          liveUrl: 'https://eduarda-priebe.vercel.app/',
        },
        {
          id: 'match-movies',
          title: 'Match Movies — Social Cinema App',
          category: 'fullstack',
          categoryLabel: 'Social App · Full Stack',
          year: '2026',
          badge: 'Real-Time Matching',
          summary:
            'Social “Tinder for Movies” web app where friends pair by unique ID, swipe through TMDB-powered films on interactive flip cards, and instantly reveal shared movie matches.',
          highlights: [
            'Asynchronous preload queue fetching upcoming TMDB posters and metadata seamlessly',
            'Set-intersection match logic with per-user viewed state persisted in PostgreSQL',
            'Interactive 3D flip cards revealing genres, full synopsis, ratings, and direct trailers',
          ],
          stack: ['Python', 'Flask', 'PostgreSQL', 'TMDB API', 'JavaScript', 'Render'],
          image: matchMoviesGoldImg,
          githubUrl: 'https://github.com/Whandger/Match-Movies',
          liveUrl: 'https://match-movies.onrender.com',
        },
      ],
      archiveTitle: 'Engineering Archive & Foundations',
      archiveSubtitle:
        'Foundational projects spanning personal finance, Machine Learning, pure JavaScript game physics, and computer science.',
      archive: [
        {
          id: 'personal-finances',
          title: 'PersonalFinances',
          domain: 'Full Stack · Finance',
          year: '2025',
          summary:
            'Full-stack personal finance web app with Flask & MySQL featuring hashed authentication, protected sessions, paginated CRUD, Excel import, and Chart.js visualizations.',
          stack: ['Python', 'Flask', 'MySQL', 'Chart.js', 'Excel Import'],
          githubUrl: 'https://github.com/Whandger/PersonalFinances',
        },
        {
          id: 'price-my-home',
          title: 'PriceMyHome',
          domain: 'Machine Learning · API',
          year: '2025',
          summary:
            'Real-estate valuation estimator using scikit-learn linear regression, StandardScaler normalization, NumPy, and a modular Flask Blueprints REST API.',
          stack: ['Python', 'Flask', 'scikit-learn', 'NumPy', 'REST API'],
          githubUrl: 'https://github.com/Whandger/PriceMyHome',
        },
        {
          id: 'flappy-bird',
          title: 'FlappyBird 2D Engine',
          domain: 'Game Logic · Pure JS',
          year: '2025',
          summary:
            'Zero-canvas, zero-engine 2D arcade game built from scratch in vanilla JavaScript with gravity physics, dynamic rotation, infinite obstacles, and mobile touch controls.',
          stack: ['JavaScript', 'HTML5', 'CSS3', 'Touch Physics'],
          githubUrl: 'https://github.com/Whandger/FlappyBird-Genre-2d-game',
          liveUrl: 'https://whandger.github.io/FlappyBird-Genre-2d-game/',
        },
        {
          id: 'bank-manager',
          title: 'Simple Bank Account Manager',
          domain: 'Harvard CS50P · Python',
          year: '2025',
          summary:
            'Harvard CS50P project: terminal-based personal bank account manager with structured CSV persistence and automated validation.',
          stack: ['Python', 'CSV Persistence', 'CS50P'],
          githubUrl: 'https://github.com/Whandger/Simple-Bank-Account-Manager',
        },
      ],
    },
    trajectory: {
      index: '04',
      eyebrow: 'Experience, Education & Craft',
      title: 'Business clarity, academic rigor and',
      accent: 'global delivery.',
      subtitle:
        'Combining a Business Administration degree with Full Stack Software Engineering allows me to speak the language of clients while delivering clean, resilient systems.',
      experienceTitle: 'Professional Experience',
      educationTitle: 'Education & Certifications',
      stackTitle: 'Technical Ecosystem',
      experience: {
        company: 'AutoU',
        role: 'Full Stack Developer',
        period: 'Mar 2026 — Present',
        location: 'Remote · Global Markets (NA, SA, IAP & MEA)',
        summary:
          'Building and evolving an international enterprise platform across React/TypeScript front-ends, Python/FastAPI APIs, and production PostgreSQL workflows.',
        bullets: [
          'Crafted responsive, accessible React + TypeScript + Tailwind interfaces with animations and multi-region i18n cultural adaptation',
          'Contributed to Python, FastAPI, and SQLAlchemy APIs prioritizing stability and seamless front-end integration',
          'Managed staging and production PostgreSQL data integrity, critical fixes, and automated bulk ingestion scripts',
          'Collaborated in English with international teams on business rules, lazy loading, memoization, code splitting, and Clean Code',
        ],
        stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL', 'AWS S3', 'Jest', 'i18n', 'Git Flow'],
      },
      education: [
        {
          period: '2025 — 2026',
          institution: 'PUC-Rio',
          role: 'Postgraduate Degree in Full Stack Development',
          detail:
            'Modern web architecture, REST APIs, relational databases, cloud infrastructure, and applied software engineering.',
          highlight: '10/10 in Advanced Front-End & Back-End',
        },
        {
          period: '2021 — 2024',
          institution: 'UNOPAR',
          role: 'Bachelor of Business Administration',
          detail:
            'Strategic management, finance, operations, and product thinking — bridging commercial goals directly into software.',
        },
        {
          period: 'International Certificate',
          institution: 'Harvard University',
          role: 'CS50’s Introduction to Programming with Python',
          detail:
            'Rigorous foundations in Python programming, data structures, unit testing, and problem solving.',
        },
        {
          period: 'Technical Certificate',
          institution: 'Cisco Networking Academy',
          role: 'Introduction to Cybersecurity',
          detail:
            'Security fundamentals, data protection, threat analysis, and resilient application practices.',
        },
      ],
      stackGroups: [
        {
          label: 'Frontend & Experience',
          items: ['React', 'TypeScript', 'Vite', 'Next.js', 'JavaScript ES+', 'HTML5 / CSS3', 'Tailwind CSS', 'Design Systems', 'i18n'],
        },
        {
          label: 'Backend & Data',
          items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'JWT Auth', 'REST APIs'],
        },
        {
          label: 'AI, Automation & Cloud',
          items: ['AI Agent Workflows', 'Perplexity & Groq LLMs', 'spaCy NLP', 'scikit-learn', 'Amazon S3 / AWS', 'Azure', 'GitHub Actions'],
        },
        {
          label: 'Systems, Games & 3D',
          items: ['Java 21', 'Rust', 'Bevy (ECS)', 'Minecraft Fabric API', 'JavaFX 3D', 'JOML', 'Procedural VFX', 'Git Flow', 'Jest', 'Scrum'],
        },
      ],
      quote: {
        text: '“Do not disturb yourself by imagining your whole life at once.”',
        author: 'Marcus Aurelius',
      },
    },
    contact: {
      index: '05',
      eyebrow: 'Client Concierge · Start a Conversation',
      title: 'Let’s bring your next idea',
      accent: 'to life.',
      subtitle:
        'Whether you need an autonomous AI agent workflow, a custom Full Stack platform, a luxury brand website, or a specialized Java/3D system — pick a scope below and reach out in seconds.',
      scopeLabel: '1. What would you like to build?',
      noteLabel: '2. Briefly describe your goal (optional)',
      notePlaceholder:
        'e.g., I want to automate lead qualification and customer workflows with AI agents integrated into our database...',
      sendEmailCta: 'Send via Email',
      copyBriefCta: 'Copy Message',
      copiedToast: 'Message copied — ready to paste anywhere!',
      discordCopiedToast: 'Discord handle "whandger" copied!',
      directChannelsLabel: 'Direct Channels',
      responseGuarantee: 'Direct communication with me · English & Portuguese · Remote worldwide',
      emailGreeting: 'Hi Whandger!',
      emailClosing: 'Could we discuss scope, timeline, and next steps?',
      briefOptions: [
        {
          id: 'ai-flow',
          label: 'AI Agent Workflow',
          subjectLine: 'Project Inquiry: AI Agent Workflow & Automation',
          promptSnippet:
            'I’m interested in building an autonomous AI agent workflow / intelligent automation for my business.',
        },
        {
          id: 'webapp',
          label: 'Full Stack Web / SaaS',
          subjectLine: 'Project Inquiry: Full Stack Web Application / SaaS',
          promptSnippet:
            'I’d like to build a custom Full Stack web platform (front-end, API, and database).',
        },
        {
          id: 'landing',
          label: 'High-Craft Brand Site',
          subjectLine: 'Project Inquiry: Bespoke Website / Landing Page',
          promptSnippet:
            'I’m looking for a refined, responsive website to elevate my brand and convert clients.',
        },
        {
          id: 'java-game',
          label: 'Java / Mod / 3D System',
          subjectLine: 'Project Inquiry: Java Engineering / Mod / 3D Tool',
          promptSnippet:
            'I need specialized development in Java, interactive systems, 3D tooling, or modding.',
        },
        {
          id: 'custom',
          label: 'Bespoke Technical Challenge',
          subjectLine: 'Inquiry: Custom Project / Technical Consulting',
          promptSnippet:
            'I have a unique technical challenge and would love to explore how we can build it together.',
        },
      ],
    },
    footer: {
      tagline: 'Full Stack Engineering, AI Agent Workflows & Bespoke Systems — Brazil, Worldwide.',
      rights: 'Whandger Wolffenbüttel',
      backToTop: 'Back to top',
    },
    lightbox: {
      close: 'Close viewer',
      previous: 'Previous media',
      next: 'Next media',
      animatedBadge: 'Animated',
      screenshotBadge: 'Screenshot',
      conceptBadge: 'Concept Art',
    },
  },
}
