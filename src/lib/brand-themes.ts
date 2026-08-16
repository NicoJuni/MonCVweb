// ──────────────────────────────────────────────────────────────────────────
// Brand Takeover · Identités de marque
// Chaque thème mappe sur les CSS custom properties consommées par l'UI.
// Les transitions sont gérées via @property (cf. globals.css).
// ──────────────────────────────────────────────────────────────────────────

export type BrandKey = 'adidas' | 'lacoste' | 'sportfive' | 'm6'

export interface BrandTheme {
  key: BrandKey
  label: string
  /** Background image absolue (sans http) */
  background: string
  isDark: boolean

  // Palette
  bg: string
  bg2: string
  fg: string
  fg2: string
  fg3: string
  line: string
  card: string
  chip: string
  accent: string
  accent2: string
  accentTint: string

  // Typographie
  fontDisplay: string
  fontSans: string
  trackingDisplay: string
  trackingBody: string
  displayTransform: 'uppercase' | 'none'
  displayWeight: number

  // Forme
  radius: string

  // Sélection texte
  selectionBg: string
  selectionFg: string
}

// ── Thème par défaut (Nicolas) ─────────────────────────────────────────────
export const DEFAULT_THEME: BrandTheme = {
  key: 'adidas', // not used when default
  label: 'Nicolas',
  background: '',
  isDark: false,

  bg: '#f3ede0',
  bg2: '#ece4d2',
  fg: '#19140d',
  fg2: 'rgba(25, 20, 13, 0.60)',
  fg3: 'rgba(25, 20, 13, 0.40)',
  line: 'rgba(25, 20, 13, 0.08)',
  card: 'rgba(255, 255, 255, 0.62)',
  chip: 'rgba(25, 20, 13, 0.06)',
  accent: '#d96b2c',
  accent2: '#b85528',
  accentTint: 'rgba(217, 107, 44, 0.10)',

  fontDisplay: 'var(--font-archivo), system-ui, sans-serif',
  fontSans: 'var(--font-archivo), system-ui, sans-serif',
  trackingDisplay: '-0.025em',
  trackingBody: '-0.018em',
  displayTransform: 'uppercase',
  displayWeight: 900,

  radius: '18px',

  selectionBg: '#d96b2c',
  selectionFg: '#ffffff',
}

// ── Thèmes par marque ──────────────────────────────────────────────────────

const ADIDAS: BrandTheme = {
  key: 'adidas',
  label: 'adidas',
  background: '/assets/background/Adidas%20Background.jpg',
  isDark: true,

  bg:   '#000000', // ADIBLACK
  bg2:  '#0a0a0a',
  fg:   '#ffffff', // ADIWHITE
  fg2:  'rgba(255, 255, 255, 0.78)',
  fg3:  'rgba(255, 255, 255, 0.54)',
  line: 'rgba(255, 255, 255, 0.18)',
  card: 'rgba(12, 12, 12, 0.55)', // panneau noir semi-opaque pour lisibilité
  chip: 'rgba(255, 255, 255, 0.12)',
  accent:      '#0051BA', // ADIDAS BLUE Shoebox
  accent2:     '#003E8F',
  accentTint:  'rgba(0, 81, 186, 0.22)',

  // ADINEUE PRO BLACK → Anton (condensée, lourde, all-caps)
  fontDisplay: 'var(--font-anton), "Bebas Neue", Impact, "Helvetica Neue", sans-serif',
  // ADIHAUS DIN → Inter (sans humaniste type DIN)
  fontSans:    'var(--font-inter), var(--font-archivo), system-ui, sans-serif',
  trackingDisplay: '0',
  trackingBody:    '-0.005em',
  displayTransform: 'uppercase',
  displayWeight: 900,

  radius: '0px', // adidas → rectangles francs

  selectionBg: '#0051ba',
  selectionFg: '#ffffff',
}

const LACOSTE: BrandTheme = {
  key: 'lacoste',
  label: 'Lacoste',
  background: '/assets/background/Lacoste%20Background.jpg',
  isDark: false,

  bg:   '#F8F8F8', // gris crème
  bg2:  '#EFEFEF',
  fg:   '#0A0A0A',
  fg2:  'rgba(10, 10, 10, 0.65)',
  fg3:  'rgba(10, 10, 10, 0.40)',
  line: 'rgba(10, 10, 10, 0.10)',
  card: 'rgba(255, 255, 255, 0.72)',
  chip: 'rgba(10, 10, 10, 0.06)',
  accent:     '#004C2C',  // vert Lacoste
  accent2:    '#00351E',
  accentTint: 'rgba(0, 76, 44, 0.10)',

  fontDisplay: '"Gill Sans", "Gill Sans MT", "Trebuchet MS", "Optima", "Helvetica Neue", sans-serif',
  fontSans:    '"Gill Sans", "Gill Sans MT", "Trebuchet MS", "Helvetica Neue", system-ui, sans-serif',
  trackingDisplay: '0.10em', // ~1.5px sur du 15px
  trackingBody:    '0.01em',
  displayTransform: 'uppercase',
  displayWeight: 600,

  radius: '2px',

  selectionBg: '#004C2C',
  selectionFg: '#ffffff',
}

const SPORTFIVE: BrandTheme = {
  key: 'sportfive',
  label: 'Sportfive',
  background: '/assets/background/Sportfive%20background.jpg',
  isDark: false,

  bg:   '#FEFEFD', // blanc cassé technique
  bg2:  '#F4F4F2',
  fg:   '#0A0A0A',
  fg2:  'rgba(10, 10, 10, 0.65)',
  fg3:  'rgba(10, 10, 10, 0.40)',
  line: 'rgba(10, 10, 10, 0.10)',
  card: 'rgba(255, 255, 255, 0.78)',
  chip: 'rgba(10, 10, 10, 0.05)',
  accent:     '#F80009',  // rouge Sportfive
  accent2:    '#C40007',
  accentTint: 'rgba(248, 0, 9, 0.10)',

  fontDisplay: 'var(--font-montserrat), "Helvetica Neue", system-ui, sans-serif',
  fontSans:    'var(--font-montserrat), system-ui, sans-serif',
  trackingDisplay: '-0.02em',
  trackingBody:    '-0.01em',
  displayTransform: 'uppercase',
  displayWeight: 800, // extra-bold

  radius: '4px',

  selectionBg: '#F80009',
  selectionFg: '#ffffff',
}

const M6: BrandTheme = {
  key: 'm6',
  label: 'M6',
  background: '/assets/background/M6%20background.jpg',
  isDark: false,

  bg:   '#EEEEEE', // gris platine
  bg2:  '#E5E5E5',
  fg:   '#0A0A0A',
  fg2:  'rgba(10, 10, 10, 0.65)',
  fg3:  'rgba(10, 10, 10, 0.40)',
  line: 'rgba(10, 10, 10, 0.10)',
  card: 'rgba(255, 255, 255, 0.82)',
  chip: 'rgba(10, 10, 10, 0.05)',
  accent:     '#E0001F',  // rouge M6
  accent2:    '#B00018',
  accentTint: 'rgba(224, 0, 31, 0.10)',

  fontDisplay: 'var(--font-inter), "Helvetica Neue", system-ui, sans-serif',
  fontSans:    'var(--font-inter), system-ui, sans-serif',
  trackingDisplay: '-0.022em',
  trackingBody:    '-0.012em',
  displayTransform: 'uppercase',
  displayWeight: 800,

  radius: '8px',

  selectionBg: '#E0001F',
  selectionFg: '#ffffff',
}

export const BRANDS: Record<BrandKey, BrandTheme> = {
  adidas:    ADIDAS,
  lacoste:   LACOSTE,
  sportfive: SPORTFIVE,
  m6:        M6,
}

export const BRAND_KEYS: BrandKey[] = ['adidas', 'lacoste', 'sportfive', 'm6']
