'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRANDS, DEFAULT_THEME, type BrandKey, type BrandTheme } from '@/lib/brand-themes'

// ──────────────────────────────────────────────────────────────────────────
// Context
// ──────────────────────────────────────────────────────────────────────────

interface BrandThemeCtx {
  hoveredBrand: BrandKey | null
  theme: BrandTheme
  setBrand: (b: BrandKey | null) => void
}

const BrandThemeContext = createContext<BrandThemeCtx>({
  hoveredBrand: null,
  theme: DEFAULT_THEME,
  setBrand: () => {},
})

export const useBrandTheme = () => useContext(BrandThemeContext)

// ──────────────────────────────────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────────────────────────────────

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const TAKEOVER_DURATION = 0.25 // s — percutant

export function BrandThemeProvider({ children }: { children: ReactNode }) {
  const [hoveredBrand, setHovered] = useState<BrandKey | null>(null)

  const setBrand = useCallback((b: BrandKey | null) => setHovered(b), [])

  const theme = hoveredBrand ? BRANDS[hoveredBrand] : DEFAULT_THEME

  // CSS custom properties — appliquées à la racine du wrapper et héritées.
  // Les couleurs s'interpolent grâce aux @property registrées dans globals.css.
  const cssVars = useMemo<CSSProperties>(
    () =>
      ({
        '--color-bg':     theme.bg,
        '--color-bg2':    theme.bg2,
        '--color-fg':     theme.fg,
        '--color-accent': theme.accent,
        '--color-accent2': theme.accent2,
        '--fg2':          theme.fg2,
        '--fg3':          theme.fg3,
        '--line':         theme.line,
        '--card':         theme.card,
        '--chip':         theme.chip,
        '--accent-tint':  theme.accentTint,
        '--font-display': theme.fontDisplay,
        '--font-sans':    theme.fontSans,
        '--tracking-display': theme.trackingDisplay,
        '--tracking-tight':   theme.trackingBody,
        '--brand-radius':     theme.radius,
        '--display-weight':   String(theme.displayWeight),
        '--selection-bg':     theme.selectionBg,
        '--selection-fg':     theme.selectionFg,
        // Couleurs natives (body inherit)
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-fg)',
        fontFamily: 'var(--font-sans)',
      }) as CSSProperties,
    [theme],
  )

  const ctxValue = useMemo<BrandThemeCtx>(
    () => ({ hoveredBrand, theme, setBrand }),
    [hoveredBrand, theme, setBrand],
  )

  return (
    <BrandThemeContext.Provider value={ctxValue}>
      <div
        className="brand-theme-root relative min-h-screen"
        data-brand={hoveredBrand ?? 'default'}
        data-brand-dark={theme.isDark ? 'true' : 'false'}
        style={cssVars}
      >
        <BrandBackdrop hoveredBrand={hoveredBrand} theme={theme} />
        <div className="relative z-10">{children}</div>
      </div>
    </BrandThemeContext.Provider>
  )
}

// ──────────────────────────────────────────────────────────────────────────
// Backdrop — image + smart-fit + grain + tint
// ──────────────────────────────────────────────────────────────────────────

function BrandBackdrop({
  hoveredBrand,
  theme,
}: {
  hoveredBrand: BrandKey | null
  theme: BrandTheme
}) {
  return (
    <>
      {/* ── Couleur de fond unie · toujours présente derrière ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundColor: 'var(--color-bg)',
          zIndex: 0,
          transition: 'background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        aria-hidden
      />

      {/* ── Image · motion.img en fixed, crossfade · style cinématique net ── */}
      <AnimatePresence>
        {hoveredBrand && (
          <motion.div
            key={hoveredBrand}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: TAKEOVER_DURATION, ease: EASE_OUT }}
            className="fixed inset-0 pointer-events-none overflow-hidden"
            style={{
              zIndex: 1,
              willChange: 'opacity',
              transform: 'translateZ(0)',
            }}
            aria-hidden
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              src={theme.background}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                transform: 'scale(1.04)',
                filter: theme.isDark
                  ? 'blur(2px) contrast(1.08) saturate(1.05) brightness(0.96)'
                  : 'blur(2px) contrast(1.04) saturate(1.04)',
                opacity: 1,
              }}
              draggable={false}
            />

            {/* Scrim cinématique · gradient gauche-sombre → droite-lumineux */}
            <div
              className="absolute inset-0"
              style={{
                background: theme.isDark
                  ? 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.28) 100%)'
                  : `linear-gradient(to right, ${hexToRgba(theme.bg, 0.78)} 0%, ${hexToRgba(theme.bg, 0.55)} 40%, ${hexToRgba(theme.bg, 0.28)} 100%)`,
              }}
            />

            {/* Vignette douce verticale · ancre le contenu */}
            <div
              className="absolute inset-0"
              style={{
                background: theme.isDark
                  ? 'linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.38) 100%)'
                  : `linear-gradient(to bottom, ${hexToRgba(theme.bg, 0.25)} 0%, ${hexToRgba(theme.bg, 0)} 30%, ${hexToRgba(theme.bg, 0)} 70%, ${hexToRgba(theme.bg, 0.32)} 100%)`,
              }}
            />

            {/* Grain léger · uniformise la qualité des photos */}
            <div
              className="absolute inset-0 mix-blend-overlay"
              style={{
                opacity: theme.isDark ? 0.16 : 0.10,
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .85 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ──────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────

function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace('#', '')
  const full = c.length === 3 ? c.split('').map((ch) => ch + ch).join('') : c
  const r = parseInt(full.slice(0, 2), 16)
  const g = parseInt(full.slice(2, 4), 16)
  const b = parseInt(full.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
