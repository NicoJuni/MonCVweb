'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useScroll, useTransform } from 'framer-motion'
import Nav from '@/components/Nav'
import { FadeIn } from '@/components/ui/FadeIn'
import { BrandThemeProvider, useBrandTheme } from '@/components/BrandThemeProvider'
import type { BrandKey } from '@/lib/brand-themes'
import { useLanguage } from '@/lib/language-context'
import { responsivePhoto } from '@/lib/photo-srcset'
import type { PageExperience } from '@/lib/content'

function useExperiencesContent() {
  return useLanguage().content.pages.experiences
}

// ────────────────────────────────────────────────────────────────────────────
// useCoarsePointer · vrai sur un appareil sans survol (doigt).
// Sert uniquement à choisir le déclencheur du Brand Takeover : survol sur
// desktop (inchangé), position de lecture sur mobile.
// ────────────────────────────────────────────────────────────────────────────

function useCoarsePointer() {
  const [coarse, setCoarse] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: none)')
    const sync = () => setCoarse(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return coarse
}

// ────────────────────────────────────────────────────────────────────────────
// AnimatedStat · compteur 0 → valeur quand le bloc entre dans le viewport
// ────────────────────────────────────────────────────────────────────────────

function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      // Marge verticale uniquement : un rootMargin à valeur unique s'applique
      // aussi à gauche/droite, ce qui excluait à tort les statistiques de la
      // première colonne dont le texte initial ("0", sans suffixe) est trop
      // étroit pour dépasser cette marge horizontalement — elles restaient
      // alors bloquées à "0" indéfiniment.
      { rootMargin: '-80px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [inView])

  // Détecte un nombre en début de string et son suffixe (" M€", "+", "°", etc.)
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : null
  const suffix = match ? match[2] : ''

  const [display, setDisplay] = useState(target === null ? value : '0')

  useEffect(() => {
    if (target === null || !inView) return
    const controls = animate(0, target, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    })
    return () => controls.stop()
  }, [inView, target])

  if (target === null) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Composants
// ────────────────────────────────────────────────────────────────────────────

function PageHeader() {
  const c = useExperiencesContent()
  const experiences = c.items
  return (
    <header className="relative px-7 pt-28 md:pt-32 pb-16 md:pb-24">
      <div className="max-w-[1500px] mx-auto">
        <FadeIn>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)] hover:text-accent transition-colors duration-200"
          >
            <span aria-hidden>←</span> {c.back}
          </Link>
        </FadeIn>

        <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="flex items-center gap-5">
            <FadeIn delay={0.04}>
              <div className="relative h-[68px] w-[68px] md:h-[84px] md:w-[84px] rounded-full overflow-hidden border border-[color:var(--line)] shadow-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...responsivePhoto(c.personPhoto)}
                  alt={c.personName}
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div>
                <p className="font-mono text-[10px] tracking-[.14em] uppercase text-[var(--fg3)] mb-1">
                  {c.meta}
                </p>
                <p className="font-display uppercase leading-none text-[clamp(18px,1.6vw,22px)]">
                  {c.personName}
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.12}>
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)]">
              {c.sectionLabelPrefix} {experiences.length} {c.sectionLabelSuffix}
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.16}>
          <h1 className="mt-12 md:mt-16 font-display uppercase leading-[.92] tracking-[-0.028em] text-[clamp(34px,7vw,108px)]">
            {c.headingLine1}<br />
            <span className="text-accent">{c.headingLine2}</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.22}>
          <p className="mt-10 max-w-[640px] text-[clamp(16px,1.45vw,19px)] text-fg/80 leading-snug tracking-[-0.018em] whitespace-pre-line text-justify [hyphens:auto]">
            {c.intro}
          </p>
        </FadeIn>
      </div>
    </header>
  )
}

function ExperienceBlock({ exp, index, total }: { exp: PageExperience; index: number; total: number }) {
  const { content, lang } = useLanguage()
  const c = content.pages.experiences
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const progress = useTransform(scrollYProgress, [0.1, 0.85], [0, 1])
  const { setBrand, hoveredBrand } = useBrandTheme()
  const isActive = hoveredBrand === exp.brandKey
  const coarsePointer = useCoarsePointer()
  const ownsBrand = useRef(false)

  // Mobile · au doigt, `pointerenter` / `pointerleave` se déclenchent à chaque
  // geste de défilement : l'univers de marque clignotait. On le pilote donc à
  // la position de lecture — la marque s'installe quand le bloc occupe le
  // centre de l'écran, et rend la main quand on remonte au-dessus de lui.
  // Sur desktop cet effet est inactif : le survol reste seul maître.
  useEffect(() => {
    const el = sectionRef.current
    if (!coarsePointer || !el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ownsBrand.current = true
          setBrand(exp.brandKey)
        } else if (ownsBrand.current) {
          ownsBrand.current = false
          // En descendant, c'est le bloc suivant qui reprend la main : on ne
          // repasse au thème par défaut que si l'on est remonté au-dessus.
          if (entry.boundingClientRect.top > 0) setBrand(null)
        }
      },
      // Bande de lecture = les 10 % centraux du viewport.
      { rootMargin: '-45% 0px -45% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [coarsePointer, exp.brandKey, setBrand])

  return (
    <section
      ref={sectionRef}
      id={exp.id}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setBrand(exp.brandKey)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') setBrand(null)
      }}
      onFocus={() => setBrand(exp.brandKey)}
      onBlur={() => setBrand(null)}
      data-active={isActive ? 'true' : 'false'}
      className="relative px-7 py-[clamp(112px,12vw,200px)] scroll-mt-24 border-t border-[color:var(--line)]"
    >
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
        {/* ── Colonne gauche — sticky ── */}
        <aside className="md:col-span-5 md:sticky md:top-28 md:self-start">
          {/* Index + future tag */}
          <div className="flex items-center justify-between mb-7">
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)]">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            {exp.future && (
              <span className="font-mono text-[9px] tracking-[.16em] uppercase px-2.5 py-1 rounded-full bg-accent text-white">
                {c.futureBadge}
              </span>
            )}
          </div>

          {/* Logo + meta */}
          <div
            data-brand-logo
            className="flex items-center gap-5 mb-7 pb-7 border-b border-[color:var(--line)]"
          >
            <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-white/95 border border-[color:var(--line)] flex items-center justify-center shrink-0 shadow-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={exp.logo}
                alt={exp.company}
                className="h-10 w-10 md:h-11 md:w-11 object-contain mix-blend-multiply"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-[.12em] uppercase text-accent mb-1">
                {exp.type}
              </p>
              <p className="font-display uppercase leading-none text-[clamp(20px,1.8vw,26px)] tracking-[-0.018em] truncate">
                {exp.company}
              </p>
            </div>
          </div>

          {/* Role */}
          <h2 className="font-display uppercase leading-[.95] tracking-[-0.025em] text-[clamp(28px,3.4vw,46px)] mb-5">
            {exp.role}
          </h2>

          {/* Period + location */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-7 font-mono text-[11px] tracking-[.1em] uppercase text-[var(--fg3)]">
            <span>{exp.period}</span>
            <span>·</span>
            <span>{exp.location}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 md:gap-3 mb-7">
            {exp.stats.map((s) => (
              <div
                key={s.label}
                data-stat-card
                className="p-3 md:p-4 rounded-2xl bg-[var(--card)] border border-[color:var(--line)] backdrop-blur-md"
              >
                <p
                  className="font-display leading-none mb-2 text-accent"
                  style={{
                    fontSize: 'clamp(21px, 2.2vw, 34px)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                  }}
                >
                  <AnimatedStat value={s.value} />
                </p>
                <p className="font-mono text-[9px] tracking-[.1em] uppercase text-[var(--fg2)] leading-snug">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="relative h-px bg-[color:var(--line)] overflow-hidden hidden md:block">
            <motion.div
              style={{ scaleX: progress, transformOrigin: '0% 50%' }}
              className="absolute inset-0 bg-accent"
            />
          </div>

          {/* Brand cue */}
          <p className="mt-6 font-mono text-[10px] tracking-[.14em] uppercase text-[var(--fg3)] hidden md:flex items-center gap-2">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-accent"
              style={{ opacity: isActive ? 1 : 0.4 }}
            />
            {isActive
              ? (lang === 'fr' ? `Univers ${exp.brandKey} actif` : `${exp.brandKey} universe active`)
              : c.brandCueInactive}
          </p>
        </aside>

        {/* ── Colonne droite — scroll ── */}
        <div className="md:col-span-7 flex flex-col gap-12 md:gap-16 md:pt-2">
          {/* Tagline */}
          <FadeIn>
            <p className="font-display italic text-[clamp(22px,2.4vw,32px)] leading-snug tracking-[-0.018em] text-[color:var(--color-fg)]/90" style={{ fontWeight: 500 }}>
              «&nbsp;{exp.tagline}&nbsp;»
            </p>
          </FadeIn>

          {/* Récit */}
          <div className="flex flex-col gap-6">
            {exp.story.map((para, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <p className="text-[clamp(16px,1.3vw,18px)] leading-relaxed text-[color:var(--color-fg)]/85 tracking-[-0.015em] text-justify [hyphens:auto]">
                  {para}
                </p>
              </FadeIn>
            ))}
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-3">
            {exp.highlights.map((h, i) => (
              <FadeIn key={h.title} delay={i * 0.05}>
                <div className="group p-5 md:p-7 rounded-[18px] bg-[var(--card)] border border-[color:var(--line)] backdrop-blur-sm hover:border-[color:var(--color-fg)]/30 hover:-translate-y-0.5 hover:shadow-brand-md transition-all duration-300">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-mono text-[10px] tracking-[.14em] uppercase text-accent shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display uppercase leading-tight tracking-[-0.018em] text-[clamp(17px,1.5vw,21px)]">
                      {h.title}
                    </h3>
                  </div>
                  <p className="pl-[calc(2ch+1rem)] text-[14px] md:text-[15px] text-[var(--fg2)] leading-relaxed text-justify [hyphens:auto]">
                    {h.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Takeaway */}
          <FadeIn>
            <div className="border-l-2 border-accent pl-5 md:pl-7 py-1">
              <p className="font-mono text-[10px] tracking-[.14em] uppercase text-accent mb-3">
                {c.takeawayLabel}
              </p>
              <p className="text-[clamp(16px,1.4vw,19px)] leading-snug text-[color:var(--color-fg)] tracking-[-0.018em] text-justify [hyphens:auto]">
                {exp.takeaway}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function PageFooter() {
  const c = useExperiencesContent()
  const f = c.footer
  const { setBrand } = useBrandTheme()
  const coarsePointer = useCoarsePointer()
  const ref = useRef<HTMLElement>(null)

  // Mobile · symétrique du déclencheur des blocs : arrivé au pied de page,
  // on retrouve l'identité du portfolio plutôt que la dernière marque vue.
  useEffect(() => {
    const el = ref.current
    if (!coarsePointer || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBrand(null)
      },
      { rootMargin: '-30% 0px 0px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [coarsePointer, setBrand])

  return (
    <section ref={ref} className="section-border px-7 py-[clamp(80px,9vw,140px)]">
      <div className="max-w-[1100px] mx-auto text-center">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)] mb-5">
            {f.label}
          </p>
        </FadeIn>
        <FadeIn delay={0.06}>
          <h2 className="font-display uppercase leading-[.95] tracking-[-0.025em] text-[clamp(34px,5vw,64px)] mb-10">
            {f.headingLine1}<br />
            <span className="text-accent">{f.headingLine2}</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.12}>
          <p className="max-w-[560px] mx-auto text-[clamp(15px,1.4vw,18px)] text-fg/80 leading-snug mb-10 text-justify [hyphens:auto]">
            {f.description}
          </p>
        </FadeIn>
        <FadeIn delay={0.18}>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/#parcours"
              className="relative group inline-flex items-center gap-2 px-7 py-3.5 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent hover:-translate-y-0.5 hover:bg-accent hover:border-fg/30 active:scale-95 transition-all duration-200"
            >
              {f.ctaParcours}
            </Link>
            <Link
              href="/#contact"
              className="relative group inline-flex items-center gap-2 px-7 py-3.5 bg-accent/[.04] text-fg font-mono text-[11px] tracking-[.1em] uppercase border border-accent/20 rounded-full hover:bg-accent/[.0] hover:border-accent/40 active:scale-95 transition-all duration-300"
            >
              {f.ctaContact}
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Page
// ────────────────────────────────────────────────────────────────────────────

export default function ExperiencesPage() {
  const experiences = useExperiencesContent().items
  return (
    <BrandThemeProvider>
      <Nav />
      <main>
        <PageHeader />
        {experiences.map((exp, i) => (
          <ExperienceBlock
            key={exp.id}
            exp={exp}
            index={i}
            total={experiences.length}
          />
        ))}
        <PageFooter />
      </main>
    </BrandThemeProvider>
  )
}
