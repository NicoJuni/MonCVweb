import { makeCamera } from '@/lib/world-map'
import { A } from '@/lib/content'
import type {
  NavLink,
  HomeExperience,
  FormationItem,
  SkillItem,
  PassionBlock,
  BrandKey,
  PageExperience,
  Status,
  School,
  Destination,
  Speed,
  SportItem,
  JournalismeCard,
} from '@/lib/content'

/* ════════════════════════════════════════════════════════════════════
 * English content — mirrors the structure of content.ts exactly.
 * ════════════════════════════════════════════════════════════════════ */

export const content = {

  /* ── Navigation ── */
  nav: {
    links: [
      { hash: 'top',         num: '00', label: 'Home'      },
      { hash: 'experiences', num: '01', label: 'Experience' },
      { hash: 'parcours',    num: '02', label: 'Education'  },
      { hash: 'passions',    num: '03', label: 'Passions'   },
      { hash: 'contact',     num: '04', label: 'Contact'    },
    ] satisfies NavLink[],
  },

  /* ── Intro ── */
  intro: {
    title: 'Nicolas Jan-Correia',
    scrollToExpand: 'Discover my web CV',
  },

  /* ── Hero ── */
  hero: {
    label: '① Portfolio · 2026 — Paris',
    firstName: 'Nicolas',
    lastName: 'Jan-Correia',
    tagline: `A journey shaped by sport, media and data analysis.`,
    subTagline: `ESSEC Alumni · Now studying at Dauphine PSL — Master's in SIREN`,
    ctas: {
      experiences: 'My experience',
      contact: 'Get in touch',
      cv: 'Download my CV ↓',
    },
  },

  /* ── Marquee ── */
  marquee: {
    items: ['Sport Business', 'Brand Strategy', 'Digital Medias', 'Data Management'],
  },

  /* ── Manifesto ── */
  manifesto: {
    label: '② Manifesto',
    text: `Hello, my name is Nicolas Jan Correia and I'm currently a student at Dauphine, on the Media Management master's programme. \nThis web CV is designed to showcase my skills and professional background, as well as my passions and hobbies, to go a bit further than a traditional CV!\n`,
    signatureLine1: 'NJC',
  },

  /* ── Clients ── */
  clients: {
    taglinePre: 'The ',
    taglineAccent: 'institutions',
    taglinePost: " I've learnt from.",
  },

  /* ── Experiences — home section (Experiences.tsx) ── */
  experiences: {
    label: '③ Professional experience',
    headingLine1: 'An overview',
    headingLine2: 'of my experience.',
    description: `Above all, my experience has taught me to work well as part of a team and adapt to changing situations.\n What has always interested me is putting ideas to the test in the real world: finding simple solutions to specific problems and building projects that make sense to the people who use them.`,
    cta: 'Discover my experience in more detail',
    cardCta: 'See details',
    items: [
      {
        id: 'adidas-kam',
        company: 'adidas',
        role: 'Key Account Manager',
        type: 'Work-study programme',
        years: '2026 — 2027',
        logo: '/assets/logos/adidas.png',
        summary: 'Key account management: Intersport, Sport 2000, Courir, Buying Groups.',
        points: [
          `Weekly 360° sell-out analysis for Key Accounts (market share, trends, competition, launches)`,
          `Ad-hoc sell-in / sell-out business analysis, data-driven action plans`,
          'Managing key commercial milestones: Preview, Preline, Sell-in',
          'Buy plans & volume planning SS27',
        ],
        future: true,
      },
      {
        id: 'sportfive',
        company: 'Sportfive France',
        role: 'BI & CRM Strategy · Business Performance',
        type: 'Work-study programme',
        years: '2025 — 2026',
        logo: '/assets/logos/sportfive.jpg',
        summary: `Member of the Business Performance team at the agency's head office.`,
        points: [
          `Designing and presenting commercial reports for the agency's rights-holder partners`,
          ' Tracking commercial performance through weekly CRM monitoring',
          `Day-to-day support for the sales department: coordinating internal teams (Finance, Marketing)`,
        ],
      },
      {
        id: 'adidas-chair',
        company: 'Adidas France',
        role: 'Brand Strategy Consulting',
        type: 'External consulting project · 6 months',
        years: '2025',
        logo: '/assets/logos/adidas.png',
        summary: `A business development project completed as part of the ESSEC Sport Chair programme`,
        points: [
          `Strategic repositioning: market research and trend analysis of the "Training" segment to redefine the brand's value proposition`,
          `Consumer insights: in-depth analysis of buying behaviour and competitive monitoring`,
          'Data collection, market research, report writing and strategic recommendations',
        ],
      },
      {
        id: 'm6',
        company: 'M6 Publicité',
        role: 'Marketing Analyst · Advertiser Solutions',
        type: 'Internship · 6 months',
        years: '2024',
        logo: '/assets/logos/Logo M6 sans fond.png',
        summary: `Member of the Groupe M6 media planning team (Advertiser Solutions department), responsible for designing cross-media plans (TV/Radio) for advertisers`,
        points: [
          `Media consulting: developing 300+ cross-media advertising plans (TV/Radio) to boost advertisers' visibility and ROI`,
          'Audience analysis: using audience measurement tools to refine targeting',
          'Sales support: working closely with the sales teams',
        ],
      },
      {
        id: 'roland-garros',
        company: 'Roland-Garros',
        role: 'Lacoste Ambassador · Field Sales',
        type: 'Seasonal · 2 editions',
        years: '2023 — 2024',
        logo: '/assets/logos/Logo Roland garros sans fond.png',
        summary: `Two editions on the ground, where sport, brand and public come together.`,
        points: [
          'Representing the brand at the tournament',
          'Field sales, premium customer experience',
          'Two consecutive editions: 2023 and 2024',
        ],
      },
    ] satisfies HomeExperience[],
  },

  /* ── Formation — home section (Formation.tsx) ── */
  formation: {
    label: '④ Academic background',
    headingLine1: 'An overview,',
    headingLine2: 'of my academic background.',
    cta: 'Discover my academic background in detail',
    items: [
      {
        years: '2025 — 2027',
        logo: '/assets/logos/dauphine-psl.png',
        name: "Master's in Telecom and Media Management - Paris Dauphine PSL",
        detail: 'Data Management · Digital Strategy · Media Economics',
        href: '/parcours#dauphine-paris',
      },
      {
        years: '2024',
        logo: '/assets/logos/Logo CBS sans fond.png',
        name: 'Copenhagen Business School - Exchange',
        detail: 'Cross-Cultural Communication · Nordic Strategy',
        href: '/parcours#cbs-copenhague',
      },
      {
        years: '2023',
        logo: '/assets/logos/essec.png',
        name: 'ESSEC Rabat - Intercampus Mobility',
        detail: 'First immersion outside Europe',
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
    label: 'Key skills',
    headingLine1: 'Tools and methods,',
    headingLine2: 'applied to my projects.',
    subtitle: 'Staying curious about everything, never just scratching the surface.',
    items: [
      {
        icon: '/assets/icones/brand-strategy.png',
        title: 'Brand & Culture',
        desc: `Understanding a brand's identity, its positioning and the way it tells its story.`,
        tags: ['Brand Strategy', 'Consumer Insights', 'Cultural Monitoring'],
      },
      {
        icon: '/assets/icones/data.png',
        title: 'Data & BI',
        desc: `Analysing figures to find insights and support decision-making.`,
        tags: ['Salesforce CRM', 'Data Analysis', 'KPI Tracking'],
      },
      {
        icon: '/assets/icones/computer.png',
        title: `Capturing attention`,
        desc: `Understanding why we stop on one image rather than another.
        Studying the mechanics of attention, narrative formats and audience behaviour.`,
        tags: ['Consumer Behaviour', 'Audience Analysis', 'Storytelling'],
      },
      {
        icon: '/assets/icones/project-management.png',
        title: 'Project Management',
        desc: `Connecting different teams and making sure a project moves forward at the right pace.`,
        tags: ['Cross-functional', 'Team Coordination', 'Project Management'],
      },
      {
        icon: '/assets/icones/outils.png',
        title: 'Tools',
        tools: `Salesforce · Kolsquare · Qualtrics · Popcorn Media · Notion · Excel · PowerPoint`,
      },
      {
        icon: '/assets/icones/language.png',
        title: 'Languages',
        langs: [
          { name: 'French',  level: 'Native language' },
          { name: 'English', level: 'Fluent — C1' },
          { name: 'German',  level: 'Basic notions' },
        ],
      },
    ] satisfies SkillItem[],
  },

  /* ── Passions — home section (Passions.tsx) ── */
  passions: {
    label: '⑤ Beyond the CV — Passions',
    headingLine1: `What never appears`,
    headingLine2: 'on a CV.',
    description: `What feeds my everyday life and helps me stay curious about the world around me`,
    cta: 'Explore all my passions in detail',
    cardCta: 'Explore',
    items: [
      {
        id: 'voyage',
        num: '01',
        title: 'Travel',
        desc: ` Japan, Morocco, Denmark: every destination is a chance to shake up my habits, slow down and learn to see what's around me with fresh eyes.`,
        visual: 'photo' as const,
        src: '/assets/photos/japan/sakura-tokyo.jpg',
      },
      {
        id: 'sport',
        num: '02',
        title: 'Sport',
        desc: `An OL supporter since childhood, and passionate about tennis and the atmosphere of big events like Roland-Garros. I love the raw energy, the values and the human stories that sport tells.`,
        visual: 'photo' as const,
        src: '/assets/photos/sport/stade-parc-ol.jpg',
      },
      {
        id: 'journalisme',
        num: '03',
        title: 'Journalism',
        desc: `The "Au Micro" competition, the ESSEC student newspaper (JDE): reporting on sport and culture, holding an angle, defending an idea. I've always loved writing and telling stories.`,
        visual: 'icon' as const,
      },
    ] satisfies PassionBlock[],
  },

  /* ── Contact — home section (Contact.tsx) ── */
  contact: {
    label: '⑥ Contact',
    headingLine1: `Let's`,
    headingLine2: 'talk?',
    emailLabel: 'Email',
    email: 'nicolas.jan-correia@essec.edu',
    phoneLabel: 'Phone',
    phone: '+33 7 62 72 16 79',
    phoneHref: 'tel:+33762721679',
    ctaCv: 'Download CV',
    ctaLinkedin: 'LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/nicolasjancorreia/',
    cvPath: '/assets/Resume_Nicolas_Jan_Correia_2026.pdf',
    footerLeft: '© 2026 · Nicolas Jan-Correia · Portfolio',
    footerRight: 'Paris — 23 years old — built with care',
  },

  /* ════════════════════════════════════════════════════════════════════
   * Pages
   * ════════════════════════════════════════════════════════════════════ */
  pages: {

    /* ── Experiences page (experiences/page.tsx) ── */
    experiences: {
      back: `Back to home`,
      meta: 'Portfolio · 2026 · Paris',
      personName: 'Nicolas Jan-Correia',
      personPhoto: '/assets/photos/profile/nicolas.png',
      sectionLabelPrefix: '① Professional experience ·',
      sectionLabelSuffix: 'stages',
      headingLine1: 'Five roles,',
      headingLine2: 'for one journey.',
      intro: `This section is all about my professional experience. For each role, I've tried to show what it actually gave me. \n
      These experiences all come from the same place: whether it's building a project, exploring a new field or moving to the other side of the world, it always comes down to the same thing — pure curiosity and a wish to understand.`,
      takeawayLabel: `What I take from it`,
      brandCueInactive: `Hover to activate the brand`,
      futureBadge: 'Upcoming',
      footer: {
        label: `What's next`,
        headingLine1: 'The rest happens',
        headingLine2: 'elsewhere.',
        description: `My academic background, what defines me beyond the CV, or just a way to get in touch — it's all on the home page.`,
        ctaParcours: 'See my background',
        ctaContact: 'Get in touch',
      },
      items: [
        {
          id: 'adidas-kam',
          brandKey: 'adidas' as BrandKey,
          company: 'adidas',
          role: 'Assistant Key Account Manager',
          type: 'Work-study programme',
          period: '2026 — 2027',
          location: 'Paris, France',
          logo: '/assets/logos/adidas.png',
          tagline: 'The strategic front line, brand side.',
          stats: [
            { value: '+5',    label: 'key accounts' },
            { value: 'SS27', label: 'season to build' },
            { value: '360°', label: 'sell-out and sell-in analysis' },
          ],
          story: [
            `After a formative year at an agency, I wanted to get more hands-on with brand strategy. I had the chance to join a group I really admire, one driven by a huge global ambition: shaking up the rankings and making Adidas the world's number one sports brand, ahead of Nike.`,
            `Working in Key Account at adidas, I help manage the relationship with the group's major accounts: Intersport, Sport 2000, Courir and the Buying Groups.`,
          ],
          highlights: [
            {
              title: 'Partnership Strategy',
              body: `Day-to-day management of relationships with Adidas's major accounts — a well-rounded role that combines commercial negotiation, aligning marketing strategies and rolling out activation plans in the field.`,
            },
            {
              title: 'Sell-out & Trends',
              body: `Detailed analysis of commercial performance and market trends: tracking market share, monitoring competitor moves and measuring the real performance of our launches every week.`,
            },
            {
              title: 'Operational Rigour',
              body: `Building sales volumes for future seasons and managing key commercial milestones.`,
            },
          ],
          takeaway: `What I want to learn here: what it feels like to be at the heart of a marketing and sales strategy.`,
          future: true,
        },
        {
          id: 'sportfive',
          brandKey: 'sportfive' as BrandKey,
          company: 'Sportfive France',
          role: 'Project Officer · Business Performance',
          type: 'Work-study programme · 1 year',
          period: '2025 — 2026',
          location: 'Boulogne-Billancourt, France',
          logo: '/assets/logos/sportfive.jpg',
          tagline: `Sportfive: learning the ropes at an agency`,
          stats: [
            { value: '€20M', label: 'sales pipeline' },
            { value: '60+',   label: 'sales staff equipped' },
            { value: '6',     label: 'rights holders: OL · LOSC · RC Lens · TFC · FFHB · FFSki' },
          ],
          story: [
            `This was my first long-term role in a company, and exactly where I wanted to be: right at the heart of a sports marketing agency. It's the perfect place to understand how rights holders think strategically. In an agency, you quickly learn that you're the company's shop window for its partners, which demands real rigour, quick reactions and a sharp instinct for data.`,
            `My main focus is Salesforce: 80 sales staff each entering data their own way, a multi-million-euro pipeline that needed to become reliable, and management decisions resting on top of it all. I spent weeks getting to grips with the data before I dared suggest anything.`,
            `Alongside that, I put together strategic decks and activity and sales performance reports for our partner clubs and federations.`,
          ],
          highlights: [
            {
              title: 'Data Insights & Steering',
              body: `Designing strategic reports for major clubs such as OL, LOSC and RC Lens, to help guide their partnership decisions.`,
            },
            {
              title: 'Salesforce',
              body: `Managing and improving the Salesforce CRM for more than 60 staff. A central role, coordinating daily with internal teams (Finance, Marketing) and international teams to keep sponsorship and hospitality sales running smoothly.`,
            },
            {
              title: 'Sales Dynamics',
              body: `Designing and running sales challenges and performance reviews. The aim was to boost team engagement and keep constant alignment between all the agency's stakeholders.`,
            },
          ],
          takeaway: `What it taught me: as I've already said, it's the data culture and the rigour of agency life that stand out most for me. I'm glad I experienced that level of demand so early in my career — I'm sure it will stay with me.`,
        },
        {
          id: 'adidas-chair',
          brandKey: 'adidas' as BrandKey,
          company: 'adidas',
          role: 'External Consultant · Training Repositioning Strategy',
          type: 'ESSEC Sport Chair · 6 months',
          period: '2025',
          location: 'Paris, France',
          logo: '/assets/logos/adidas.png',
          tagline: `The project that got me hooked on brand strategy and sport business.`,
          stats: [
            { value: '3',            label: 'deliverables presented to Adidas Marketing France' },
            { value: 'Oliver Wyman', label: 'supervising consultancy' },
            { value: '6 months',       label: `of consumer immersion` },
          ],
          story: [
            `As part of my studies at ESSEC, we got the chance to work with several partner companies on a 6-month consulting project.
            For Adidas, the brief was simple: how could adidas become the number two training brand again, in terms of sales and influence, behind Nike?`,
            `Our team split into two groups: retail and consumer. We made a bold call: stop looking at the big global trends (which Adidas already knows inside out) and focus on local communities instead — less noise, more concrete analysis.`,
            `We built our analysis around this local and national angle, with one clear goal: to understand how the brand was positioned in consumers' minds, and on the shelves of the main French sports shops. This led to a set of recommendations and activation ideas to make the brand connect more effectively with consumers.`,
          ],
          highlights: [
            {
              title: 'The challenge',
              body: `Working in a highly competitive market where training is clearly a trend among young people, but where training-specific products don't attract much interest: many just wear ordinary joggers or a football shirt to go to the gym.`,
            },
            {
              title: 'The method',
              body: `Running qualitative and quantitative surveys, along with social media and competitor monitoring.`,
            },
            {
              title: 'The results',
              body: `3 strategic deliverables presented every 2 months to the Marketing France team, supervised by Oliver Wyman. Each one covered a different part of our analysis: the consumer, retail and the final recommendations.`,
            },
          ],
          takeaway: `What I take from it: a fascinating experience inside a company that genuinely listened to us and took the time to support us. It was the first time I'd worked, in a hands-on way, on a strategic direction for a brand to take.`,
        },
        {
          id: 'm6',
          brandKey: 'm6' as BrandKey,
          company: 'M6 Publicité',
          role: 'Radio-TV Marketing Research Officer · Advertiser Solutions',
          type: 'Internship · 6 months',
          period: '2024',
          location: 'Neuilly-sur-Seine, France',
          logo: '/assets/logos/Logo M6 sans fond.png',
          tagline: 'My first real contact with the media industry.',
          stats: [
            { value: '300+',      label: 'media plans designed' },
            { value: '€7M',      label: 'in revenue generated' },
            { value: 'TV · Radio · Digital', label: 'cross-media' },
          ],
          story: [
            `My first long internship, and the first time I really felt the different pressures a company can face. The media industry is, of course, under a lot of strain: the rise of digital, falling interest in TV and radio, a loss of trust...`,
            `At M6 Publicité, turnaround times are short: an advertiser calls in the morning and wants a TV and radio plan by the afternoon. Our goal was clear — move faster and offer something better than the competing sales houses.`,
            `What struck me most was the audience culture: learning to read a viewing panel like a language — who's watching, at what time, with whom. That's what gave me a taste for data that actually speaks about the real world.`,
          ],
          highlights: [
            {
              title: 'Cross-media plans',
              body: `300+ TV and Radio plans designed for B2C and B2B advertisers. From brief to media planning, working closely with the sales team.`,
            },
            {
              title: '€7M in revenue',
              body: `Direct contribution to the Advertiser Solutions team's sales performance over the period.`,
            },
            {
              title: 'Digital transformation',
              body: `My 6 months at M6 lined up perfectly with the launch of their new streaming platform, M6+. Every meeting, every decision carried the weight of the channel's digital transformation.`,
            },
          ],
          takeaway: `What it taught me: a first proper immersion in the media industry, its challenges and its trends.`,
        },
        {
          id: 'roland-garros',
          brandKey: 'lacoste' as BrandKey,
          company: 'Roland-Garros',
          role: 'Lacoste Ambassador · Field Sales',
          type: 'Seasonal · 2 editions',
          period: '2023 — 2024',
          location: 'Paris, France',
          logo: '/assets/logos/Logo Roland garros sans fond.png',
          tagline: `Where sport, brand and public really come together.`,
          stats: [
            { value: '2',       label: 'consecutive editions' },
            { value: 'Lacoste', label: 'brand represented' },
            { value: '20 days', label: 'of tournament · intense atmosphere' },
          ],
          story: [
            `Before my internships, there was Roland-Garros: two editions, Lacoste cap firmly on my head, working in the central Megastore. I loved every bit of it — the direct contact with the public, the fans, the tournament atmosphere, swapping predictions and chatting with colleagues...`,
            `It was the first time I helped bring a brand to life in the real world, not as a consumer, but as one of its flag-bearers.`,
            `A small job on paper, a big lesson in practice: we had daily sales targets. The goal for each edition was to beat the revenue of the previous one.`,
          ],
          highlights: [
            {
              title: 'Representing the brand',
              body: `Embodying Lacoste at the most high-profile tournament of the year — it's the tournament's symbolic brand, so our managers expected a flawless attitude and service.`,
            },
            {
              title: 'Premium sales',
              body: `Customer experience, product storytelling, reading different visitor types, technical advice and selling special Roland-Garros merchandise.`,
            },
            {
              title: 'Two seasons',
              body: `Brought back for 2024 after a first edition in 2023. Along with several colleagues from that first year, the idea was to come back and share this few-week adventure all over again!`,
            },
          ],
          takeaway: `What I take from it: a formative experience — the first time I really felt sales pressure. It was a healthy kind of pressure though, especially in an environment I genuinely love and connect with.`,
        },
      ] satisfies PageExperience[],
    },

    /* ── Parcours page (parcours/page.tsx) ── */
    parcours: {
      back: `Back to home`,
      introLabel: 'Academic background · 2021 — 2027',
      personName: 'Nicolas Jan-Correia',
      headingLine1: 'Learning here,',
      headingLine2: 'and elsewhere.',
      description: `This section of my web CV shines a light on the programmes I've had the chance to study during my academic journey. \n Beyond simply listing my degrees, the aim is to show the international side of my profile — I've always tried to match my study choices with a strong, varied international outlook.`,
      leftReadoutIntro: 'Journey · 2021 — 2027',
      leftReadoutOutro: 'Next stop',
      leftHeadingIntroLine1: 'The',
      leftHeadingIntroLine2: 'world',
      leftHeadingOutroLine1: `What's`,
      leftHeadingOutroLine2: 'next',
      cityInfoPopLabel: 'POP ·',
      cityInfoCpLabel: 'Postcode ·',
      tabParcours: 'Journey',
      tabCours: 'Courses',
      tabReperes: 'Ranking',
      coursesLabel: 'Courses taken',
      rankingLabel: 'Ranking',
      metricLabel: 'Highlight',
      statusLabels: {
        GRADUATED:   'GRADUATED',
        EXCHANGE:    'EXCHANGE',
        'IN PROGRESS': 'IN PROGRESS',
      } as Record<Status, string>,
      outro: {
        label: '03 → Passions',
        headingLine1: 'What feeds',
        headingLine2: 'the rest.',
        description: `Come and discover the last part of my web CV: what doesn't (usually) show up on a CV — my passions and hobbies.`,
        cta: 'Explore my passions',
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
          quote: `A first general degree to open up to the world and find my path.`,
          body: `After finishing my Baccalauréat with high honours at Notre Dame les Oiseaux in Verneuil, I set off for four years of BBA at ESSEC. \n
          From the start, I knew exactly what I wanted: to work in sport and/or media. I was also convinced that a school like this would give me everything I needed to grow — an academic framework, but also the freedom to shape my own path. \n The ESSEC Sport Chair, taken in the final year, was the first place where sport, brand and strategy properly came together.`,
          tags: ['Marketing', 'Brand Strategy', 'Project Management', 'Sport Chair'],
          metric: 'Top 3 France & Europe · Business Administration',
          cam: makeCamera(2.063056, 49.036111, 4.6),
          cityInfo: { population: '≈ 66,000 inhabitants', postal: '95000', region: `Val-d'Oise · Île-de-France` },
          ranking: `#1 in France: L'Étudiant, Challenges, Le Point, Le Figaro & Le Parisien · Top 10 worldwide — Financial Times 2023`,
          courses: [
            'Marketing & Strategy',
            'Management Control',
            `Corporate Finance`,
            'Entrepreneurship',
            'Business & Media',
            'CRM Marketing',
          ],
          extra: {
            title: 'ESSEC Sport Chair 2025',
            courses: [
              'Digital data in sports',
              'Leadership in sports',
              `Sports Economics`,
              'Understanding sport business',
            ],
          },
        },
        {
          id: 'essec-rabat',
          num: '02',
          institution: 'ESSEC — Rabat Campus',
          city: 'Rabat',
          country: 'Morocco',
          lat: 34.021111,
          lon: -6.841389,
          logo: '/assets/logos/essec.png',
          status: 'EXCHANGE' as Status,
          degree: 'Intercampus mobility · Semester 4',
          yearLabel: '2023',
          quote: `Same school, different setting. This was my first time living abroad.`,
          body: `Semester 4 of my time at ESSEC took place abroad, on the Rabat campus — an intercampus mobility programme ESSEC offers to students whose ranking allows it. The idea is to follow the same courses, with a few extra options to get a better understanding of the country's culture. `,
          tags: ['International Mobility', 'Arab-Muslim Culture', 'Cross-cultural environment'],
          metric: 'Rabat · 1 semester',
          cam: makeCamera(-6.841389, 34.021111, 4.6),
          cityInfo: { population: '≈ 580,000 inhabitants', postal: '10000 — 10100', region: 'Capital of Morocco' },
          courses: [
            'Project Management',
            'Introduction to the Arab-Muslim World',
            'Sustainable Marketing',
            'Individual & Organisation',
          ],
        },
        {
          id: 'cbs-copenhague',
          num: '03',
          institution: 'Copenhagen Business School',
          city: 'Copenhagen',
          country: 'Denmark',
          lat: 55.69,
          lon: 12.586,
          logo: '/assets/logos/cbs.png',
          status: 'EXCHANGE' as Status,
          degree: 'Exchange Program',
          yearLabel: '2024',
          quote: `Immersed in Danish and Nordic culture.`,
          body: `My semester 7 was at CBS in Copenhagen. I chose it for one clear reason: to discover a completely different way of life from the one I'd found in Morocco. Over there, everything runs on a different rhythm — the day starts earlier to make the most of short daylight hours, everyone gets around by bike whenever the weather allows, and design sits behind every decision, so that each room or object stays simple and useful. The Scandinavian mindset changed the way I live and think: taking your time while still chasing what's essential and efficient. It's also where I first started taking a real interest in new technology and how it shapes our everyday lives.`,
          tags: ['Business Strategy', 'Data-driven thinking', 'International', 'Sustainability'],
          metric: '32 nationalities · 1 cohort',
          cam: makeCamera(12.586, 55.69, 5.2),
          cityInfo: { population: '≈ 660,000 inhabitants', postal: '1050 — 2450', region: 'Capital of Denmark' },
          ranking: '#1 business school in Denmark · #50 worldwide — Financial Times',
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
          degree: "Master's MTM — Telecom and Media Management",
          yearLabel: '2025 — 2027',
          quote: `Back in Paris to specialise.`,
          body: `I never lost sight of my professional goal: bringing the worlds of media and sport together in my future career. When it came to choosing a master's, I wanted a programme that covered these themes. Since I was convinced the sport side would come more from hands-on experience than from a degree, I looked for something focused on the media world and how it's changing. That's how I landed on Dauphine's MTM master's, which covers the study of media alongside the digital transformation and new technologies that have become essential today. My choice was also driven by a wish for a change of scene: after several years at a business school, I wanted to try the different atmosphere of a university.`,
          tags: ['Data Management', 'Digital Strategy', 'Media', 'Digital Transformation'],
          metric: 'In progress · 2027',
          cam: makeCamera(2.351944, 48.856667, 6.6),
          cityInfo: { population: '≈ 2.1M inhabitants', postal: '75001 — 75116', region: 'Île-de-France · Dauphine 75116' },
          ranking: 'PSL — 7th European university & 1st in France — QS ranking 2025',
          courses: [
            'Media Economics',
            'Generative AI',
            'Digital China',
            'Digital Technologies',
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
      heroLabel: '⑤ Beyond the CV — Passions',
      heroHeadingLine1: `What never appears`,
      heroHeadingLine2: 'on',
      heroHeadingLine2Accent: 'a CV',
      heroScroll: 'Scroll',

      /* Globe */
      globeLabel: '↻ My personal world map',
      globeHeadingLine1: `Where I've already`,
      globeHeadingLine2: 'dropped my bags',
      globeDescPre: `Drag to spin the globe. I've already been lucky enough`,
      globeDescPost: ` to visit the countries shown in colour!`,

      /* Voyages section */
      voyagesSectionLabel: `① The Horizontal Edition`,
      voyagesSectionSub: 'Photography',
      voyagesPhotoCopyright: '© Nicolas Jan-Correia · personal photography',
      voyagesPhotoTaglineAccent: 'Photography ',
      voyagesPhotoTaglinePost: `A few personal photos taken throughout my travels`,
      voyagesPhotosCountSuffix: 'personal shots →',
      voyagesClosingCta: `Let's continue ↓`,

      /* Sport section */
      sportSectionLabel: '② The Chronophotography',
      sportHeading: 'Sport',
      sportDescription: `My great passion is sport. I play it, follow it closely, and I'm still amazed by its power to bring people together. I've played football and tennis since I was little, but I've also tried plenty of other sports: cycling, judo, badminton, training...`,
      sportPhotoCredit: 'Personal photography © Nicolas Jan-Correia',

      /* Journalisme section */
      journalismeSectionLabel: '③ The Typographic Manifesto',
      journalismeOnAir: 'On air',
      journalismeHeadingLine1: 'My childhood dream:',
      journalismeHeadingLine2: 'sports journalist.',
      journalismeQuote: `When I was little, I wanted to be a sports journalist. It was my childhood dream, and even though life has taken me down other paths, I've never let go of that urge to follow the news and bring emotions to life. Today, it's turned into a little hobby.`,
      journalismeDescPost: `As a child, I used to fall asleep listening to the radio. Without pay-TV channels, it was my only way of following matches. The commentator's voice becomes your compass — I learned early on how to feel a moment without needing a screen. I think those moments had a real part to play in my passion for sports commentary.`,
      journalismeMarquee: `Sports journalist · « Au micro - Canal +» · Le Journal Des Étudiants · `,
      journalismeSignalLabel: 'Signal',
      journalismeFreq: '103.10 FM',
      journalismeCards: [
        {
          tag: '① Newsroom',
          chip: 'Sport & Culture Desk',
          headingLine1: 'Le Journal',
          headingLine2: 'des Étudiants',
          body: `Member of the Sport and Culture desks: writing articles, sitting in on editorial meetings, reaching out to brands. It was a real pleasure to keep a bit of journalism going alongside my studies.`,
          footer: `Even today, I'm a keen reader of diplomatic, sports, political and historical publications. I try to stay well-informed by regularly switching my subscriptions, to pick up new points of view (and make the most of all the student offers!).`,
        },
        {
          tag: '② The mic',
          chip: 'Canal+ · Competition',
          headingLine1: 'Au micro',
          headingLine2: 'Canal+',
          body: `I used to spend my time commentating on my own FIFA matches on my PlayStation. People always told me I had a voice for it.`,
          footer: `It makes sense, really: I've always loved telling stories and bringing events to life for my friends — in my room, in front of my console, anywhere there was something worth commentating on.`,
        },
      ] satisfies JournalismeCard[],

      /* Merci section */
      merciLabel: '↳ End of the journey',
      merciHeadingLine1: `Thank you for`,
      merciHeadingLine2: 'reading it all.',
      merciDescription: `A big thank you for taking the time to look through this web CV — I hope it's done its job.
      The rest happens out loud: if something here struck a chord, let's talk!!`,
      merciCtaContact: 'See my contact details',
      merciCtaEmail: 'Send an email ↗',
      merciFooter: 'Nicolas Jan-Correia · Paris · See you soon',

      /* Voyages data */
      voyages: [
        {
          idx: '01',
          year: '2026',
          name: 'Japan',
          cities: 'Tokyo · Osaka · Kyoto',
          lede: 'My first big trip.',
          body: `The first time I'd ever travelled so far. I went out to see friends who live over there. After months of preparation, I found myself dropped into a culture and a part of the world I knew absolutely nothing about. What struck me most was how completely my usual points of reference disappeared. You go back to being a bit like a child — every outing, every sign, every everyday gesture becomes a discovery. That constant feeling of newness, learning to look at things with fresh eyes again, is a wonderful feeling! The trip was even more special because I got to share it with friends who already knew the places, the best spots, the customs and the culture — the perfect immersion!`,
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
          ].map(A),
        },
        {
          idx: '02',
          year: '2024',
          name: 'Copenhagen',
          cities: 'København · Nordic light',
          lede: `Learning independence.`,
          body: `My first trip completely on my own, with no one there to fall back on. It was a different kind of departure too — I'd already lived abroad without my family before, but I'd always had friends by my side. This time, I went alone. The first few weeks are strange: finding your feet, discovering everything, meeting new people. It isn't easy at the start, and doubt can creep in, but I'd say the satisfaction is just the same as it was in Morocco. Learning to live somewhere new, adjusting to a different setting, is exactly where you gain the most in maturity and open-mindedness.`,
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
          name: 'Morocco',
          cities: 'Rabat · Chefchaouen · Marrakech · Essaouira · Agadir · Tangier',
          lede: `Leaving Europe.`,
          body: `My first experience outside Europe. It wasn't just a trip — it was learning to live somewhere completely different. Over several months, I had to pick up new customs and get a feel for people's rhythm, for the way the city breathes. It's a change of scene that's a world away from an ordinary holiday. There, you don't just visit or move to a new city — you learn to live there and build your own routines. Without making too much of it, you often come out of these experiences changed, because they let you see yourself in a different light, in a new context.`,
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
        { src: A('sport/roland-garros.jpg'),               title: 'Roland-Garros',      tag: 'Tennis',    year: '2024', note: `Roland-Garros 2023 — my first taste of this event.`,                  span: 'md:col-span-7', h: 'h-[66vh]', pos: 'center 38%', speed: 'fast'   as Speed },
        { src: A('sport/Roland Garros 4.jpg'),             title: 'Philippe Chatrier Court',       tag: 'Tennis',    year: '2024', note: `The atmosphere of major events.`,                   span: 'md:col-span-5', h: 'h-[66vh]', pos: 'center 42%', speed: 'slower' as Speed },
        { src: A('sport/Loge Parc OL.jpg'),                title: 'In the box',            tag: 'Football',  year: '2025', note: `Parc OL seen from the inside, with Sportfive.`,           span: 'md:col-span-5', h: 'h-[60vh]', pos: 'center 35%', speed: 'slow'   as Speed },
        { src: A('sport/stade-parc-ol.jpg'),               title: 'Olympique Lyonnais' ,            tag: 'Football',  year: '2025', note: `My favourite club — the one that taught me to love sport.`,                span: 'md:col-span-7', h: 'h-[60vh]', pos: 'center 30%', speed: 'fast'   as Speed },
        { src: A('sport/stade-lyon.jpg'),                  title: 'Groupama Stadium',   tag: 'Football',  year: '2025', note: '59,000 voices, one single breath.',                                  span: 'md:col-span-6', h: 'h-[64vh]', pos: 'center 30%', speed: 'slower' as Speed },
        { src: A('sport/Armoire trophée bureau UEFA.jpg'), title: 'Seminar in Switzerland',    tag: 'Behind the scenes', year: '2025', note: 'Visiting major federations with the Sport Chair.',                  span: 'md:col-span-6', h: 'h-[64vh]', pos: 'center 40%', speed: 'fast'   as Speed },
      ] satisfies SportItem[],
    },
  },
}
