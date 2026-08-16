import { makeCamera } from '@/lib/world-map'

/* ── Helper photo paths (mirrors passions/page.tsx) ── */
export const A = (p: string) => encodeURI(`/assets/photos/${p}`)

/* ════════════════════════════════════════════════════════════════════
 * Types
 * ════════════════════════════════════════════════════════════════════ */

export type NavLink = { hash: string; num: string; label: string }

export type HomeExperience = {
  id: string
  company: string
  role: string
  type: string
  years: string
  logo: string
  summary: string
  points: string[]
  future?: boolean
}

export type FormationItem = {
  years: string
  logo: string
  name: string
  detail: string
  href: string
}

export type SkillItem = {
  icon: string
  title: string
  desc?: string
  tags?: string[]
  tools?: string
  langs?: { name: string; level: string }[]
}

export type PassionBlock = {
  id: string
  num: string
  title: string
  desc: string
  visual: 'photo' | 'icon'
  src?: string
}

export type BrandKey = 'adidas' | 'lacoste' | 'sportfive' | 'm6'

type Stat = { value: string; label: string }

export type PageExperience = {
  id: string
  brandKey: BrandKey
  company: string
  role: string
  type: string
  period: string
  location: string
  logo: string
  tagline: string
  stats: Stat[]
  story: string[]
  highlights: { title: string; body: string }[]
  takeaway: string
  future?: boolean
}

export type Status = 'GRADUATED' | 'EXCHANGE' | 'IN PROGRESS'

export type School = {
  id: string
  num: string
  institution: string
  city: string
  country: string
  lat: number
  lon: number
  logo: string
  status: Status
  degree: string
  yearLabel: string
  quote: string
  body: string
  tags: string[]
  metric: string
  cam: { x: number; y: number; scale: number }
  cityInfo: { population: string; postal: string; region: string }
  ranking?: string
  courses: string[]
  extra?: { title: string; courses: string[] }
  ongoing?: boolean
}

export type Destination = {
  idx: string
  year: string
  name: string
  cities: string
  lede: string
  body: string
  photos: string[]
}

export type Speed = 'fast' | 'slow' | 'slower'

export type SportItem = {
  src: string
  title: string
  tag: string
  year: string
  note: string
  /** layout props — not text */
  span: string
  h: string
  pos: string
  speed: Speed
}

export type JournalismeCard = {
  tag: string
  chip: string
  headingLine1: string
  headingLine2: string
  body: string
  footer: string
}

/* ════════════════════════════════════════════════════════════════════
 * Content
 * ════════════════════════════════════════════════════════════════════ */

export const content = {

  /* ── Navigation ── */
  nav: {
    links: [
      { hash: 'top',         num: '00', label: 'Accueil'     },
      { hash: 'experiences', num: '01', label: 'Expériences' },
      { hash: 'parcours',    num: '02', label: 'Parcours'    },
      { hash: 'passions',    num: '03', label: 'Passions'    },
      { hash: 'contact',     num: '04', label: 'Contact'     },
    ] satisfies NavLink[],
  },

  /* ── Intro ── */
  intro: {
    title: 'Nicolas Jan-Correia',
    scrollToExpand: 'Découvrir mon CV web',
  },

  /* ── Hero ── */
  hero: {
    label: '① Portfolio · 2026 — Paris',
    firstName: 'Nicolas',
    lastName: 'Jan-Correia',
    tagline: `Un parcours guidé par le sport, les médias et l'analyse de données.`,
    subTagline: 'Alumni ESSEC · Étudiant à Dauphine PSL - Master SIREN',
    ctas: {
      experiences: 'Mes expériences',
      contact: 'Me contacter',
      cv: 'Télécharger mon CV ↓',
    },
  },

  /* ── Marquee ── */
  marquee: {
    items: ['Sport Business', 'Brand Strategy', 'Digital Medias', 'Data Management'],
  },

  /* ── Manifesto ── */
  manifesto: {
    label: '② Manifeste',
    text: `Bonjour, je m'appelle Nicolas Jan Correia et je suis actuellement étudiant à Dauphine au master Management des Médias. \nCe CV web a pour but de présenter mes compétences, mon parcours professionnel mais aussi mes passions et hobbies afin d'aller un peu plus loin que sur un CV classique !\n`,
    signatureLine1: 'NJC',
  },

  /* ── Clients ── */
  clients: {
    taglinePre: 'Les ',
    taglineAccent: 'institutions',
    taglinePost: " avec lesquelles j'ai appris.",
  },

  /* ── Experiences — home section (Experiences.tsx) ── */
  experiences: {
    label: '③ Expériences professionnelles',
    headingLine1: 'Un aperçu',
    headingLine2: 'de mes expériences.',
    description: `Mes expériences m'ont avant tout appris à travailler en équipe et à m'adapter à des contextes qui bougent.\n Ce qui m'a toujours intéressé, c'est de confronter les idées à la réalité du terrain : chercher des solutions simples à des problèmes précis et construire des projets qui font sens pour ceux qui les utilisent.`,
    cta: 'Découvre mes expériences plus en détail',
    cardCta: 'Voir le détail',
    items: [
      {
        id: 'adidas-kam',
        company: 'adidas',
        role: 'Key Account Manager',
        type: 'Alternance',
        years: '2026 — 2027',
        logo: '/assets/logos/adidas.png',
        summary: 'Gestion des comptes clés : Intersport, Sport 2000, Courir, Buying Groups.',
        points: [
          `Sell-out analysis 360° hebdomadaire pour les Grands Comptes (part de marché, tendances, concurrence, lancements)`,
          `Business analyses ad-hoc sell-in / sell-out, plans d'action data-driven`,
          'Pilotage des temps forts commerciaux : Preview, Preline, Sell-in',
          'Buy plans & volume planning SS27',
        ],
        future: true,
      },
      {
        id: 'sportfive',
        company: 'Sportfive France',
        role: 'BI & CRM Strategy · Business Performance',
        type: 'Alternance',
        years: '2025 — 2026',
        logo: '/assets/logos/sportfive.jpg',
        summary: 'Membre de l\'équipe Business Performance au siège de l\'agence.',
        points: [
          'Conception et présentation de reportings commerciaux destinés aux ayants droits partenaires de l\'agence',
          ' Pilotage de la performance commerciale via le tracking CRM hebdomadaire',
          `Support quotidien de la direction commerciale : Coordination des équipes internes (Finance, Marketing)`,
        ],
      },
      {
        id: 'adidas-chair',
        company: 'Adidas France',
        role: 'Brand Strategy Consulting',
        type: 'Mission externe · 6 mois',
        years: '2025',
        logo: '/assets/logos/adidas.png',
        summary: `Réalisation d\'une mission de développement commercial en tant qu Étudiant de la Sport Chair de l\'ESSEC`,
        points: [
          'Repositionnement stratégique : Étude de marché et analyse des tendances du segment "Training" pour redéfinir la proposition de valeur de la marque',
          'Consumer Insights : Analyse approfondie des comportements d\'achat et veille concurrentielle ',
          'Collecte de données, étude de marché, report writing et recommandations stratégiques',
        ],
      },
      {
        id: 'm6',
        company: 'M6 Publicité',
        role: 'Marketing Analyst · Advertiser Solutions',
        type: 'Stage · 6 mois',
        years: '2024',
        logo: '/assets/logos/Logo M6 sans fond.png',
        summary: `Membre de l'équipe média-Planning Groupe M6 (Advertiser Solutions department), en charge de la conception de plans média cross-média (TV/Radio) pour les annonceurs`,
        points: [
          'Conseil Média : Élaboration de 300+ dispositifs publicitaires cross-média (TV/Radio) pour optimiser l émergence et le ROI des annonceurs',
          'Analyse d audience : Utilisation des outils de mesure d audience pour affiner le ciblage',
          'Soutien Commercial : Collaboration avec les équipes de vente',
        ],
      },
      {
        id: 'roland-garros',
        company: 'Roland-Garros',
        role: 'Ambassadeur Lacoste · Vendeur terrain',
        type: 'Saison · 2 éditions',
        years: '2023 — 2024',
        logo: '/assets/logos/Logo Roland garros sans fond.png',
        summary: `Deux éditions sur le terrain, là où le sport, la marque et le public se rencontrent.`,
        points: [
          'Représentation de la marque sur le tournoi',
          'Vente terrain, expérience clientèle premium',
          'Deux éditions consécutives : 2023 et 2024',
        ],
      },
    ] satisfies HomeExperience[],
  },

  /* ── Formation — home section (Formation.tsx) ── */
  formation: {
    label: '④ Parcours académique',
    headingLine1: 'Un aperçu,',
    headingLine2: 'de mon parcours académique.',
    cta: 'Découvrir mon parcours académique en détail',
    items: [
      {
        years: '2025 — 2027',
        logo: '/assets/logos/dauphine-psl.png',
        name: 'Master Management Telecom et Médias — Paris Dauphine PSL',
        detail: 'Data Management · Digital Strategy · Media Economics',
        href: '/parcours#dauphine-paris',
      },
      {
        years: '2024',
        logo: '/assets/logos/Logo CBS sans fond.png',
        name: 'Copenhagen Business School — Échange',
        detail: 'Cross-Cultural Communication · Nordic Strategy',
        href: '/parcours#cbs-copenhague',
      },
      {
        years: '2023',
        logo: '/assets/logos/essec.png',
        name: 'ESSEC Rabat — Mobilité Intercampus',
        detail: 'Première immersion hors Europe',
        href: '/parcours#essec-rabat',
      },
      {
        years: '2021 — 2025',
        logo: '/assets/logos/essec.png',
        name: 'ESSEC Business School',
        detail: `ESSEC Sport Chair · Project Management · Strategic Marketing`,
        href: '/parcours#essec-cergy',
      },
    ] satisfies FormationItem[],
  },

  /* ── Skills — home section (Skills.tsx) ── */
  skills: {
    label: 'Compétences clés',
    headingLine1: 'Des outils et des méthodes,',
    headingLine2: 'appliqués à mes projets.',
    subtitle: 'Être curieux de tout pour ne jamais rester en surface.',
    items: [
      {
        icon: '/assets/icones/brand-strategy.png',
        title: 'Brand & Culture',
        desc: `Comprendre l'identité d'une marque, son positionnement et la manière dont elle raconte son histoire.`,
        tags: ['Brand Strategy', 'Insights Consommateurs', 'Veille culturelle'],
      },
      {
        icon: '/assets/icones/data.png',
        title: 'Data & BI',
        desc: `Analyser les chiffres pour y trouver des insights et faciliter la prise de décision.`,
        tags: ['Salesforce CRM', 'Analyse de données', 'KPI Tracking'],
      },
      {
        icon: '/assets/icones/computer.png',
        title: `Capter l'attention`,
        desc: `Comprendre pourquoi on s'arrête sur une image plutôt qu'une autre. 
        Étudier les mécaniques de l'attention, les formats narratifs et les comportements des publics.`,
        tags: ['Comportement consommateur', 'Analyse d\'audience', 'Storytelling'],
      },
      {
        icon: '/assets/icones/project-management.png',
        title: 'Project Management',
        desc: `Faire le lien entre différentes équipes et s'assurer qu'un projet avance au bon rythme.`,
        tags: ['Cross-functional', 'Coordination d\'équipe', 'Gestion de projet'],
      },
      {
        icon: '/assets/icones/outils.png',
        title: 'Outils',
        tools: `Salesforce · Kolsquare · Qualtrics · Popcorn Media · Notion · Excel · PowerPoint`,
      },
      {
        icon: '/assets/icones/language.png',
        title: 'Langues',
        langs: [
          { name: 'Français', level: 'Langue maternelle' },
          { name: 'Anglais',  level: 'Courant — C1' },
          { name: 'Allemand', level: 'Notions' },
        ],
      },
    ] satisfies SkillItem[],
  },

  /* ── Passions — home section (Passions.tsx) ── */
  passions: {
    label: '③ Hors CV — Passions',
    headingLine1: `Ce qui n'apparaît`,
    headingLine2: 'jamais sur un CV.',
    description: `Ce qui nourrit mon quotidien et m'aide à garder un regard curieux sur ce qui m'entoure`,
    cta: 'Explore toutes mes passions en détail',
    cardCta: 'Explorer',
    items: [
      {
        id: 'voyage',
        num: '01',
        title: 'Voyages',
        desc: ` Japon, Maroc, Danemark : chaque destination est l'occasion de bousculer mes habitudes, de ralentir et d'apprendre à observer ce qui m'entoure avec un regard neuf.`,
        visual: 'photo' as const,
        src: '/assets/photos/japan/sakura-tokyo.jpg',
      },
      {
        id: 'sport',
        num: '02',
        title: 'Sport',
        desc: `Supporter de l'OL depuis l'enfance et passionné de tennis et par l'atmosphère des grands événements comme Roland-Garros. J'aime l'énergie brute, les valeurs et les histoires humaines que le sport raconte.`,
        visual: 'photo' as const,
        src: '/assets/photos/sport/stade-parc-ol.jpg',
      },
      {
        id: 'journalisme',
        num: '03',
        title: 'Journalisme',
        desc: `Le concous Au Micro, le JDE de l'ESSEC : raconter le sport et la culture, tenir un angle, défendre une idée. J'ai toujours aimé écrire et raconter des histoires.`,
        visual: 'icon' as const,
      },
    ] satisfies PassionBlock[],
  },

  /* ── Contact — home section (Contact.tsx) ── */
  contact: {
    label: '⑥ Contact',
    headingLine1: 'On se',
    headingLine2: 'parle ?',
    emailLabel: 'Email',
    email: 'nicolas.jan-correia@essec.edu',
    phoneLabel: 'Téléphone',
    phone: '+33 7 62 72 16 79',
    phoneHref: 'tel:+33762721679',
    ctaCv: 'Télécharger le CV',
    ctaLinkedin: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/nicolasjancorreia/',
    cvPath: '/assets/Resume_Nicolas_Jan_Correia_2026.pdf',
    footerLeft: '© 2026 · Nicolas Jan-Correia · Portfolio',
    footerRight: 'Paris — 23 ans — built with care',
  },

  /* ════════════════════════════════════════════════════════════════════
   * Pages
   * ════════════════════════════════════════════════════════════════════ */
  pages: {

    /* ── Experiences page (experiences/page.tsx) ── */
    experiences: {
      back: `Retour à l'accueil`,
      meta: 'Portfolio · 2026 · Paris',
      personName: 'Nicolas Jan-Correia',
      personPhoto: '/assets/photos/profile/nicolas.png',
      sectionLabelPrefix: '① Expériences professionnelles ·',
      sectionLabelSuffix: 'étapes',
      headingLine1: 'Cinq missions,',
      headingLine2: 'pour une trajectoire.',
      intro: `Cette partie est dédiée à mes expériences professionnelles. J'ai essayé de raconter chacune d'elles en montrant ce qu'elles m'avaient apportée. \n 
      Ces expériences répondent toutes à un meme objectif car pour moi, concevoir un projet, explorer un nouveau domaine ou s'installer à l'autre bout du monde répondent au même élan : celui de la curiosité brute et de l'envie de comprendre.`,
      takeawayLabel: `Ce que j'en retiens`,
      brandCueInactive: `Survol pour activer l'univers`,
      futureBadge: 'À venir',
      footer: {
        label: 'La suite',
        headingLine1: 'Le reste se passe',
        headingLine2: 'ailleurs.',
        description: `Parcours académique, ce qui me définit hors CV, ou simplement échanger : tout est sur la page d'accueil.`,
        ctaParcours: 'Voir le parcours',
        ctaContact: 'Me contacter',
      },
      items: [
        {
          id: 'adidas-kam',
          brandKey: 'adidas' as BrandKey,
          company: 'adidas',
          role: 'Assistant Key Account Manager',
          type: 'Alternance',
          period: '2026 — 2027',
          location: 'Paris, France',
          logo: '/assets/logos/adidas.png',
          tagline: 'Le terrain stratégique, côté marque.',
          stats: [
            { value: '+5',    label: 'comptes clés' },
            { value: 'SS27', label: 'saison à construire' },
            { value: '360°', label: 'analyses sell-out et sell-in' },
          ],
          story: [
            `Après une année formatrice passée en agence, je voulais me rapprocher concrètement de la stratégie de marque. J'ai eu l'opportunité de rejoindre un groupe que j'affectionne particulièrement, animé par un défi mondial immense : bousculer la hiérarchie et installer Adidas comme la première marque de sport au monde, juste devant Nike.`,
            `Chez adidas en Key Account, je vais aider au pilotage de la relation avec les grands comptes du groupe : Intersport, Sport 2000, Courir et les Buying Groups.`,
          ],
          highlights: [
            {
              title: 'Stratégie Partenariale',
              body: `Gestion quotidienne des relations avec les grands comptes d'Adidas. Un rôle complet mêlant négociation commerciale, alignement des stratégies marketing et déploiement des plans d'activation sur le terrain.`,
            },
            {
              title: 'Sell-out & Tendances',
              body: `Analyse précise des performances commerciales et des tendances marchés : suivi des parts de marché, observation des mouvements de la concurrence et mesure de la performance réelle de nos lancements chaque semaine.`,
            },
            {
              title: 'Rigueur Opérationnelle',
              body: `Construction des volumes de vente pour les saisons futures et pilotage des temps forts commerciaux.`,
            },
          ],
          takeaway: `Ce que je veux y apprendre : me sentir au coeur d'une stratégie marketing et commerciale.`,
          future: true,
        },
        {
          id: 'sportfive',
          brandKey: 'sportfive' as BrandKey,
          company: 'Sportfive France',
          role: 'Chargé de Projet · Business Performance',
          type: 'Alternance · 1 an',
          period: '2025 — 2026',
          location: 'Boulogne-Billancourt, France',
          logo: '/assets/logos/sportfive.jpg',
          tagline: `Sportfive : L'école de l'agence`,
          stats: [
            { value: '20 M€', label: 'pipeline commercial' },
            { value: '80+',   label: 'commerciaux outillés' },
            { value: '6',     label: 'ayants droits : OL · LOSC · RC Lens · TFC · FFHB · FFSki' },
          ],
          story: [
            `Cette expérience a marqué ma première immersion de longue durée en entreprise, là où je le souhaitais le plus : au cœur d'une agence de marketing sportif. C’est le lieu idéal pour comprendre la stratégie des ayants droit. En agence, on apprend vite que l'on est la vitrine de l'entreprise devant les partenaites. Cela impose une rigueur absolue, une grande réactivité et une culture fine de l'analyse de données.`,
            `Mon vrai sujet, c'est Salesforce. 80 commerciaux qui tapent des données chacun à leur sauce, un pipeline de plusieurs millions à fiabiliser, et des décisions de direction qui s'appuient là-dessus. J'ai passé des semaines à comprendre la donnée avant d'oser proposer quoi que ce soit.`,
            `À côté, je construis des decks stratégiques, des reportings d'activités et de performances commerciales pour les clubs et fédérations partenaires.`,
          ],
          highlights: [
            {
              title: 'Pilotage & Insights Data',
              body: `Conception de reportings stratégiques pour des acteurs majeurs comme l'OL, le LOSC ou le RC Lens afin d'orienter au mieux leurs décisions partenariales.`,
            },
            {
              title: 'Salesforce, vraiment',
              body: `Gestion et optimisation du CRM Salesforce pour plus de 80 collaborateurs. Un rôle central de coordination quotidienne avec les équipes internes (Finance, Marketing) et internationales pour fluidifier les ventes de sponsoring et d'hospitalités.`,
            },
            {
              title: 'Dynamique Commerciale',
              body: `Conception et déploiement de challenges commerciaux et de revues de performance. L'objectif était de stimuler l'engagement des équipes et de maintenir un alignement constant entre toutes les parties prenantes de l'agence.`,
            },
          ],
          takeaway: `Ce que ça m'a appris : Meme si je l'ai déjà évoqué, c'est cette culture de la donnée et la rigueur qui peut exister en agence qui ressort le plus pour moi. Je suis très satisfait d'avoir touché à ce type d'exigence dès le début de ma carrière car je suis sur que ca ne me quittera plus.`,
        },
        {
          id: 'adidas-chair',
          brandKey: 'adidas' as BrandKey,
          company: 'adidas',
          role: 'Consultant externe · Training Repositioning Strategy',
          type: 'ESSEC Sport Chair · 6 mois',
          period: '2025',
          location: 'Paris, France',
          logo: '/assets/logos/adidas.png',
          tagline: `Le projet qui m'a fait basculer dans la stratégie de marque et le sport business.`,
          stats: [
            { value: '3',            label: 'livrables remis à Adidas Marketing France' },
            { value: 'Oliver Wyman', label: 'cabinet superviseur' },
            { value: '6 mois',       label: `d'immersion consumer` },
          ],
          story: [
            `Dans le cadre de ma formation à l'ESSEC, nous avons eu l'occasion de travailler en collaboration avec plusieurs entreprises partenaires dans le cadre d'une mission de consulting de 6mois. 
            Du coté d'Adidas, le brief était simple : comment adidas peut redevenir la 2ème marque de training en terme de vente et d'influence derrière Nike ?`,
            `Notre équipe s'est divisé en deux groupes : la partie retail et consommateur. Nous avons alors fait un choix radical : arrêter de regarder les grandes tendances mondiales (qu'Adidas connait déjà) pour se concentrer sur les communautés locales. On a opté pour moins de bruit mais plus d'analyses concrètes.`,
            `Notre analyse s'est donc reposée sur ce pillier local et national avec un but claire : comprendre le positionnement de la marque dans l'esprit du consommateur mais aussi dans les principaux magasins de sport français. Cette analyse a donc mené à une serie de recommandations et d'idées d'activation pour rendre la marque plus efficiente dans son rapport au consommateur.`,
          ],
          highlights: [
            {
              title: 'Le défi',
              body: `Agir dans un marché extremement concurrentiel où le marché du training est une tendance claire chez les jeunes mais ou les produits affiliés intérèssent peu : beaucoup portent de simples joggings ou maillot de foot au moment d'aller à la salle.`,
            },
            {
              title: 'La méthode',
              body: `Mise en place de questionnaires qualitatifs et quantitatifs, de veilles social media et concurentielles, de .`,
            },
            {
              title: 'Le rendu',
              body: `3 livrables stratégiques remis tous les 2 mois à l'équipe Marketing France, supervisés par Oliver Wyman. Chaque livrable s'intéressait à une partie de notre analyse : le consommateur, le retail et les recommandations finales`,
            },
          ],
          takeaway: `Ce que j'en retire : Une immersion passionnante au sein d'une entreprise qui nous a réellement ecouté et qui a pris le temps de nous accompagner. C'est la première fois que je travaille, de manière concrète, sur une direction stratégique à adopter.`,
        },
        {
          id: 'm6',
          brandKey: 'm6' as BrandKey,
          company: 'M6 Publicité',
          role: 'Chargé d\'Études Marketing Radio-TV · Advertiser Solutions',
          type: 'Stage · 6 mois',
          period: '2024',
          location: 'Neuilly-sur-Seine, France',
          logo: '/assets/logos/Logo M6 sans fond.png',
          tagline: 'Premier vrai contact avec le monde des médias.',
          stats: [
            { value: '300+',      label: 'plans média conçus' },
            { value: '7 M€',      label: 'de revenus générés' },
            { value: 'TV · Radio · Digital', label: 'cross-media' },
          ],
          story: [
            `Mon premier stage long, et le premier où j'ai senti les différents enjeux que pouvaient rencontrer une entreprise. Le secteur des médias est bien sur soumis à tout un tas de pression : apparition du digital, baisse d'interet pour la TV/Radio, perte de confiance...`,
            `Chez M6 Publicité, le temps de réponse est court : un annonceur appelle le matin, il veut un plan TV et Radio l'après-midi. Notre but était clair : devancer et proposer mieux que les régies concurrentes.`,
            `Ce qui m'a marqué, c'est la culture d'audience. Apprendre à lire un panel comme un langage — qui regarde, à quel moment, avec qui. C'est ce qui m'a donné le goût des données qui parlent du vrai monde.`,
          ],
          highlights: [
            {
              title: 'Plans cross-media',
              body: `300+ plans TV et Radio conçus pour des annonceurs B2C et B2B. Du brief au médiaplanning, en équipe avec les commerciaux.`,
            },
            {
              title: '7 M€ de revenus',
              body: `Contribution directe à la performance commerciale de l'équipe Advertiser Solutions sur la période.`,
            },
            {
              title: 'Transformation digitale',
              body: `Mes 6 mois à M6 coïncident parfaitement avec le lancement de leur nouvelle plateforme de streaming : M6+. Chaque réunion, chaque décision portait en elle l'enjeu de transformation numérique de la chaîne.`,
            },
          ],
          takeaway: `Ce que ça m'a appris : une première immersion dans l'industrie des médias, dans ses enjeux et ses tendances.`,
        },
        {
          id: 'roland-garros',
          brandKey: 'lacoste' as BrandKey,
          company: 'Roland-Garros',
          role: 'Ambassadeur Lacoste · Vente terrain',
          type: 'Saison · 2 éditions',
          period: '2023 — 2024',
          location: 'Paris, France',
          logo: '/assets/logos/Logo Roland garros sans fond.png',
          tagline: `Là où le sport, la marque et le public se croisent vraiment.`,
          stats: [
            { value: '2',       label: 'éditions consécutives' },
            { value: 'Lacoste', label: 'marque représentée' },
            { value: '20 jours', label: 'de tournoi · ambiance dense' },
          ],
          story: [
            `Avant les stages en entreprise, il y a eu Roland-Garros. Deux éditions, casquette Lacoste vissée sur la tête, dans le Mégastore central. J'ai adoré cette expérience : le contact direct avec le public, les supporters, l'ambiance du tournoi, les discussions et pronostics avec les collègues...`,
            `C'est la première fois que j'ai partcipé à faire vivire une marque dans la vraie vie, pas en tant que consomateur, mais bien en tant que porte drapeau.`,
            `Petite mission sur le papier, grosse leçon en pratique : nous avions chaque jour des objectifs de chiffre d'affaires. Le but de chaque édition était de battre le chiffre d'affaires de la précédente.`,
          ],
          highlights: [
            {
              title: 'Représenter la marque',
              body: `Incarner Lacoste sur le tournoi le plus exposé de l'année. C'est la marque symbole de Roland Garros. Nos responsables attendaient une attitude et un service irréprochable`,
            },
            {
              title: 'Vente premium',
              body: `Expérience clientèle, storytelling produit, lecture des typologies de visiteurs, conseils techniques et ventes du merch spécial Roland Garros.`,
            },
            {
              title: 'Deux saisons',
              body: `Renouvelé pour 2024 après une première édition en 2023. Le but était, avec plusieurs collègues de la première édition, de revenir afin de partager à nouveau cette aventure de quelques semaines !`,
            },
          ],
          takeaway: `Ce que j'en garde : Une expérience formatrice car c'est la première fois que je ressentais une pression commerciale. Elle était bien sur très saine d'autant plus qu'elle prend place dans un environnement qui me parle et me passionne.`,
        },
      ] satisfies PageExperience[],
    },

    /* ── Parcours page (parcours/page.tsx) ── */
    parcours: {
      back: `Retour à l'accueil`,
      introLabel: 'Parcours académique · 2021 — 2027',
      personName: 'Nicolas Jan-Correia',
      headingLine1: 'Quatre villes,',
      headingLine2: 'une formation.',
      description: `Cet onglet de mon CV web met à l'honneur les formations que j'ai eu la chance de suivre durant mon parcours académique. \n Le but, au delà de décrire les diplomes, est de vous montrer le coté international de mon profil. J'ai toujours essayé d'aligner mes choix d'études avec une ouverture internationale poussée et variée.`,
      leftReadoutIntro: 'Parcours · 2021 — 2027',
      leftReadoutOutro: 'Cap suivant',
      leftHeadingIntroLine1: 'Le',
      leftHeadingIntroLine2: 'monde',
      leftHeadingOutroLine1: 'La',
      leftHeadingOutroLine2: 'suite',
      cityInfoPopLabel: 'POP ·',
      cityInfoCpLabel: 'CP ·',
      tabParcours: 'Parcours',
      tabCours: 'Cours',
      tabReperes: 'Repères',
      coursesLabel: 'Cours suivis',
      rankingLabel: 'Classement',
      metricLabel: 'Fait marquant',
      statusLabels: {
        GRADUATED:   'GRADUATED',
        EXCHANGE:    'EXCHANGE',
        'IN PROGRESS': 'IN PROGRESS',
      } as Record<Status, string>,
      outro: {
        label: '03 → Passions',
        headingLine1: 'Ce qui nourrit',
        headingLine2: 'le reste.',
        description: 'Venez découvrir la dernière partie de mon CV web : ce qui n\'apparait pas (assez) dans un CV : les passion et hobbies.',
        cta: 'Explorer mes passions',
      },
      items: [
        {
          id: 'essec-cergy',
          num: '01',
          institution: 'ESSEC Business School',
          city: 'Cergy',
          country: 'France',
          lat: 49.036111,
          lon: 2.063056,
          logo: '/assets/logos/essec.png',
          status: 'GRADUATED' as Status,
          degree: 'Bachelor in Business Administration (BBA)',
          yearLabel: '2021 — 2025',
          quote: `Une première formation généraliste pour s'ouvrir au monde et trouver sa voie.`,
          body: `Après un BAC mention très bien réalisé à Notre Dame les Oiseaux de Verneuil, je m'envole pour quatre ans de BBA à l'ESSEC. \n 
          Dès le départ, ma conviction est claire : je veux travailler dans le monde du sport et/ou des médias. Je suis aussi persuadé qu'une école comme celle ci pourra me donner tout ce dont j'ai besoin pour me développer : un cadre académique mais aussi la liberté de personnaliser mon parcours comme je le souhaite. \n La Chair Sport de l'ESSEC, réalisée lors de la denrière année de ce cursus, a été le premier espace où sport, marque et stratégie coexistaient sérieusement.`,
          tags: ['Marketing', 'Stratégie de marque', 'Gestion de Projet', 'Chair Sport'],
          metric: 'Top 3 France & Europe · Business Administration',
          cam: makeCamera(2.063056, 49.036111, 4.6),
          cityInfo: { population: '≈ 66 000 hab.', postal: '95000', region: `Val-d'Oise · Île-de-France` },
          ranking: `Top 1 France : L'Étudiant, Challenges, Le Point, Le Figaro & Le Parisien · Top 10 mondial — Financial Times 2023`,
          courses: [
            'Marketing & Stratégie',
            'Contrôle de gestion',
            `Finance d'entreprise`,
            'Entrepreneuriat',
            'Entreprises & Médias',
            'Marketing CRM',
          ],
          extra: {
            title: 'ESSEC Sport Chair 2025',
            courses: [
              'Digital data in sports',
              'Leadership in sports',
              `Économie du sport`,
              'Comprendre le sport business',
            ],
          },
        },
        {
          id: 'essec-rabat',
          num: '02',
          institution: 'ESSEC — MBS Campus',
          city: 'Rabat',
          country: 'Maroc',
          lat: 34.021111,
          lon: -6.841389,
          logo: '/assets/logos/essec.png',
          status: 'EXCHANGE' as Status,
          degree: 'Mobilité intercampus · Semestre 4',
          yearLabel: '2023',
          quote: `Même école mais un autre contexte. C'est ma première immersion à l'étranger.`,
          body: `Le semestre 4 de mon parcours à l'ESSEC s'est donc réalisé à l'étranger, sur le campus de Rabat. C'est une mobilité intercampus offert par l'ESSEC aux étudiants dont le classmeent le permet. Le but est de suivre les mêmes cours, avec des options supplémentaires pour mieux comprendre la culture du pays. `,
          tags: ['Mobilité internationale', 'Culture arabo-musulmane', 'Cross-cultural environment'],
          metric: 'Rabat · 1 semestre',
          cam: makeCamera(-6.841389, 34.021111, 4.6),
          cityInfo: { population: '≈ 580 000 hab.', postal: '10000 — 10100', region: 'Capitale du Maroc' },
          courses: [
            'Gestion de projet',
            'Introduction au monde arabo-musulman',
            'Sustainable Marketing',
            'Individu & organisation',
          ],
        },
        {
          id: 'cbs-copenhague',
          num: '03',
          institution: 'Copenhagen Business School',
          city: 'Copenhague',
          country: 'Danemark',
          lat: 55.69,
          lon: 12.586,
          logo: '/assets/logos/cbs.png',
          status: 'EXCHANGE' as Status,
          degree: 'Exchange Program',
          yearLabel: '2024',
          quote: `Immersion dans la culture danoise et nordique .`,
          body: `Mon semestre 7 se réalise quant à lui CBS à Copenhague. Ce choix a été motivé en amont par une raison bien précise : celle de découvrir un tout autre mode de vie que celui découvert au Maroc. La bas, la vie est orchestrée différemment : tout se passe plus tot pour s'adapter aux jounées courtes, tout le monde sort et se déplace en vélo pour profiter du beau temps, le design est au centre de chaque décision pour rendre chaque pièce ou objet utile et simple. Le modèle scandinave m'a influencé sur ma façon de vivre et de penser : prendre le temps tout en cherchant l'essentiel et l'efficience. C'est également ici que j'ai commencé à m'intéresser plus profondemment aux nouvelles technologies et à la façon dont elles impactent notre quotidien`,
          tags: ['Business Strategy', 'Data-driven thinking', 'International', 'Sustainability'],
          metric: '32 nationalités · 1 promotion',
          cam: makeCamera(12.586, 55.69, 5.2),
          cityInfo: { population: '≈ 660 000 hab.', postal: '1050 — 2450', region: 'Capitale du Danemark' },
          ranking: '#1 business school du Danemark · #50 mondial — Financial Times',
          courses: ['Social Media Management', 'AI for Marketing', 'Business Platform', 'Nordic History'],
        },
        {
          id: 'dauphine-paris',
          num: '04',
          institution: 'Paris Dauphine — PSL',
          city: 'Paris',
          country: 'France',
          lat: 48.856667,
          lon: 2.351944,
          logo: '/assets/logos/dauphine-psl.png',
          status: 'IN PROGRESS' as Status,
          degree: 'Master MTM — Management des Télécoms et des Médias',
          yearLabel: '2025 — 2027',
          quote: `De retour à Paris pour me spécialiser.`,
          body: `Je n'ai pas perdu de vue mon objectif professionel : relier le monde des médias et du Sport dans ma future actvité. Au moment de cherchcer mon futur master, je recherchais donc une formation qui traite ces thématiques. Convaincu que la partie sport sera plus un choix d'expérience pro que de formation, j'ai cherché un master qui traitait du monde des médias et de ses mutations. C'est comme ca que mon choix s'est porté sur le master MTM de Dauphine qui couvre à la fois l'étude du monde médiatique mais aussi les volets transformation digitale et nouvelles technologies devenus indispensables aujourd'hui. Moin choix était aussi motivé par l'idée de changer d'environnement : après plusieurs années en école de commerce, je souhaitais me plonger dans l'ambiance différente des universités`,
          tags: ['Data Management', 'Digital Strategy', 'Médias', 'Transformation Digitale'],
          metric: 'En cours · 2027',
          cam: makeCamera(2.351944, 48.856667, 6.6),
          cityInfo: { population: '≈ 2,1 M hab.', postal: '75001 — 75116', region: 'Île-de-France · Dauphine 75116' },
          ranking: 'PSL — 7e université européenne & 1ère française — classement QS 2025',
          courses: [
            'Économie des Médias',
            'IA générative',
            'Digital China',
            'Technologies numériques',
            'New Business Models for New Media',
            'Data Management',
          ],
          ongoing: true,
        },
      ] satisfies School[],
    },

    /* ── Passions page (passions/page.tsx) ── */
    passions: {
      /* Hero */
      heroLabel: '③ Hors CV — Passions',
      heroHeadingLine1: `Ce qui n'apparaît`,
      heroHeadingLine2: 'jamais sur',
      heroHeadingLine2Accent: 'un CV',
      heroScroll: 'Scroll',

      /* Globe */
      globeLabel: '↻ Ma map monde personelle',
      globeHeadingLine1: `Là où j'ai déjà`,
      globeHeadingLine2: 'posé le sac',
      globeDescPre: 'Glissez pour faire tourner la Terre. J\'ai déjà ',
      globeDescAccent: 'eu la chance',
      globeDescPost: ` de visiter les pays colorés !`,

      /* Voyages section */
      voyagesSectionLabel: `① — L'Édition Horizontale`,
      voyagesSectionSub: 'Photographie — instants bruts · scroll-pinned',
      voyagesPhotoCopyright: '© Nicolas Jan-Correia · photographies personnelles',
      voyagesPhotoTaglineAccent: 'Photographie ',
      voyagesPhotoTaglinePost: `Quelques photos personelles prises tout au long de mes voyages`,
      voyagesPhotosCountSuffix: 'clichés personnels →',
      voyagesClosingLabel: 'Fin des carnets de photos',
      voyagesClosingCta: 'On continue ↓',

      /* Sport section */
      sportSectionLabel: '② — La Chronophotographie',
      sportHeading: 'Sport',
      sportDescription: `Ma grande passion : c'est le sport. Je le pratique, le suis avec assuidité et ne cesse de m'émerveiller devant son pouvoir fédérateur. Depuis tout petit, je joue au football et au tennis. Mais j'ai pratiqué tout un tas d'autres disciplines : Vélo, Judo, musculation et training...`,
      sportPhotoCredit: 'Photographies personnelles — © Nicolas Jan-Correia',

      /* Journalisme section */
      journalismeSectionLabel: '③ — Le Manifeste Typographique',
      journalismeOnAir: 'On air',
      journalismeHeadingLine1: 'Mon rêve de gosse :',
      journalismeHeadingLine2: 'journaliste sportif.',
      journalismeQuote: `Petit, je voulais être journaliste sportif. C'était mon rêve de gosse, et même si mon parcours a pris d'autres chemins, je n'ai jamais lâché cette envie de suivre l'actualité et faire vivre des émotions. Ajourd'hui, c'est devenu un petit passe temps.`,
      journalismeDescPre: `« Au micro - Concours Canal+ », au `,
      journalismeDescEm: 'Journal Des Étudiants',
      journalismeDescPost: ` : Petit, j'étais bercé par le son de la radio quand je m'endormais. Sans chaines de télé payantes, la radio était mon seul moyen de suivre les matchs. Le son et la voix du commentateur deviennent notre boussolle, j'ai appris tot à ressentir un moment autrement qu'a travers un écran. Je pense que ces moments ne sont pas sans conséquence quant à ma passion du commentateur sportif.`,
      journalismeMarquee: `Journaliste sportif · « Au micro - Canal +» · Le Journal Des Étudiants · Raconter le réel · `,
      journalismeSignalLabel: 'Signal',
      journalismeFreq: '103.10 FM',
      journalismeCards: [
        {
          tag: '① Rédaction',
          chip: 'Pôle Sport & Culture',
          headingLine1: 'Le Journal',
          headingLine2: 'des Étudiants',
          body: `Membre du pôle Sport et du pôle Culture : rédaction d'articles, conférences de rédaction, démarchage de marques. C'était un réel plaisir de conserver ce bout de jouranlisme en études supérieures.`,
          footer: `Aujourd'hui encore, je suis un lecteur assidu de la presse diplomatique, sportive, politique et historique, j'essaye de me tenir informé de l'actualité en changeant régulièrement d'abonnement presse pour découvrir de nouveaux points de vue (et profiter de toutes les offres étudiantes !).`,
        },
        {
          tag: '② Le micro',
          chip: 'Canal+ · Concours',
          headingLine1: 'Au micro',
          headingLine2: 'Canal+',
          body: `Je passais mon temps à commenter mes propres matchs de fifa devant ma play. On m'a toujours dit que j'avais une voix .`,
          footer: `Parce que la logique va plus loin : j'ai toujours aimé raconter les histoires, faire vivre les événements à mes amis — dans ma chambre, devant ma console, partout où il y avait quelque chose à commenter.`,
        },
      ] satisfies JournalismeCard[],

      /* Merci section */
      merciLabel: '↳ Fin du parcours',
      merciHeadingLine1: `Merci d'avoir`,
      merciHeadingLine2: 'tout lu.',
      merciDescription: `Un grand merci d'avoir pris le temps de découvrir ce CV web. J'espère qu'il aura rempli sa mission principale. 
      Le reste se passe à voix haute : si quelque chose vous a parlé, écrivons-nous !!`,
      merciCtaContact: 'Voir mes coordonnées',
      merciCtaEmail: 'Écrire un mail ↗',
      merciFooter: 'Nicolas Jan-Correia · Paris · À très vite',

      /* Voyages data */
      voyages: [
        {
          idx: '01',
          year: '2026',
          name: 'Japon',
          cities: 'Tokyo · Osaka · Kyoto',
          lede: 'Mon premier grand départ.',
          body: `La première fois que je partais aussi loin. Je suis partis rejoindre des amis qui vivent la bas. Après plusieurs mois de préparation, me voila plongé dans une culture et une région du monde que je connais à 0%. Ce qui m'a marqué, c'est le changement total de repères. On retombe un peu en enfance : chaque sortie, chaque panneau, chaque geste du quotidien devient une découverte. Ce sentiment de nouveauté permanente, réapprendre à regarder les choses avec des yeux neufs, c'est une sensation magnifique !. Ce séjour est d'autant plus exceptionnel que j'ai pu le faire avec des amis qui connaissent les lieux, les bonnes adresses, les coutumes et la culture pour une immersion parfaite !`,
          photos: [
            'japan/Tradition et modernité Japan.JPG',
            'japan/Tokyo .jpg',
            'japan/SkyTree Tokyo .jpg',
            'japan/Sakura.jpg',
            'japan/sakura-tokyo.jpg',
            'japan/Fushimi Inari Kyoto .jpg',
            'japan/Fushimi Iniri Kyoto.jpg',
            'japan/Temple Namba Yasaka-jinja .JPG',
            'japan/Temple Tokyo.JPG',
            'japan/Chateau Osaka.jpg',
            'japan/Rue Osaka .jpg',
            'japan/Tokyo parc.JPG',
            'japan/58737636-9537-4cef-ae29-4a8727b721d4.JPG',
          ].map(A),
        },
        {
          idx: '02',
          year: '2024',
          name: 'Copenhague',
          cities: 'København · Lumière du Nord',
          lede: `Apprendre l'indépendance.`,
          body: `Mon premier déplacement seul, sans aucun soutien sur place. C'est aussi un départ particulier car meme si j'avais déjà bougé à l'étranger sans ma famille, j'avais tout de meme amis avec moi. Cette fois ci, on part seul. Les premières semaines sont spéciales : prendre ses marques, tout découvrir, faire de nouvelles connaisances. Le début n'est pas simple, le doute peut parfois s'installer mais je dirais que la satisfaction est la meme qu'au Maroc. Quand on apprend à vivre ailleurs, à s'habituer à des contextes différents, c'est la qu'on gagne le plus en maturité et en ouverture d'esprit.`,
          photos: [
            'copenhagen/nyhavn.jpg',
            'copenhagen/Centre Copenhague.jpg',
            'copenhagen/Chateau copenhague.jpg',
            'copenhagen/Chateau Danmark.JPG',
            'copenhagen/Vue Ciel Copenhague.jpg',
            'copenhagen/Musée Design Danois.jpg',
            'copenhagen/Lego Store Copenhague.jpg',
            'copenhagen/IMG_0966.jpg',
          ].map(A),
        },
        {
          idx: '03',
          year: '2023',
          name: 'Maroc',
          cities: 'Rabat · Chefchaouen · Marrakech · Essaouira · Agadir · Tanger',
          lede: `Sortir de l'Europe.`,
          body: `Ma première expérience hors du continent. Ce n'était pas juste un voyage, c'était apprendre à vivre ailleurs. Sur plusieurs mois, j'ai du apprendre à adopter d'autres coutumes, comprendre le rythme des gens, la manière dont la ville respire. C'est un changement d'environnement bien différent des simples vacances. La, on ne fait pas que visiter, on ne fait pas que changer de ville, on apprend aussi à vivre sur place et à prendre ses habitudes. Sans être extrême, on sort souvent changé de ces expériences car elles nous permettent de nous découvrir sous un autre, dans un nouveau contexte.`,
          photos: [
            'morocco/chefchaouen.jpg',
            'morocco/marrakech.jpg',
            'morocco/Essaouira.jpg',
            'morocco/Tanger.jpg',
            'morocco/Beau paysage.jpg',
            'morocco/Paysage maroc .jpg',
            'morocco/IMG_6876.jpg',
          ].map(A),
        },
      ] satisfies Destination[],

      /* Sport data */
      sport: [
        { src: A('sport/roland-garros.jpg'),               title: 'Roland-Garros',      tag: 'Tennis',    year: '2024', note: `Roland Garros 2023 — Ma découverte de cet évènement .`,                  span: 'md:col-span-7', h: 'h-[66vh]', pos: 'center 38%', speed: 'fast'   as Speed },
        { src: A('sport/Roland Garros 4.jpg'),             title: 'Court Philipe Chatrier',       tag: 'Tennis',    year: '2024', note: `L'ambiance des grands évènements.`,                   span: 'md:col-span-5', h: 'h-[66vh]', pos: 'center 42%', speed: 'slower' as Speed },
        { src: A('sport/Loge Parc OL.jpg'),                title: 'En loge',            tag: 'Football',  year: '2025', note: `Le parc OL vu de l'intérieur avec Sportfive.`,           span: 'md:col-span-5', h: 'h-[60vh]', pos: 'center 35%', speed: 'slow'   as Speed },
        { src: A('sport/stade-parc-ol.jpg'),               title: 'L\'Olympique Lyonnais' ,            tag: 'Football',  year: '2025', note: `Mon club de coeur, c'est à travers lui que j'ai appris à aimer le sport.`,                span: 'md:col-span-7', h: 'h-[60vh]', pos: 'center 30%', speed: 'fast'   as Speed },
        { src: A('sport/stade-lyon.jpg'),                  title: 'Groupama Stadium',   tag: 'Football',  year: '2025', note: '59 000 voix, une seule respiration.',                                  span: 'md:col-span-6', h: 'h-[64vh]', pos: 'center 30%', speed: 'slower' as Speed },
        { src: A('sport/Armoire trophée bureau UEFA.jpg'), title: 'Séminaire en Suisse',    tag: 'Coulisses', year: '2025', note: 'En visite dans les grandes fédérations avec la Sport Chair.',                  span: 'md:col-span-6', h: 'h-[64vh]', pos: 'center 40%', speed: 'fast'   as Speed },
      ] satisfies SportItem[],
    },
  },
}
