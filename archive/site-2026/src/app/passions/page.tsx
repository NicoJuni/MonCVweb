'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Variants, MotionValue } from 'framer-motion'
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import worldData from 'world-atlas/countries-110m.json'
import { Mic, Camera } from 'lucide-react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import { ImageTrail } from '@/components/ui/image-trail'
import { BorderBeam } from '@/components/ui/border-beam'
import { A } from '@/lib/content'
import type { Destination, Speed, SportItem } from '@/lib/content'
import { useLanguage } from '@/lib/language-context'
import { responsivePhoto } from '@/lib/photo-srcset'

function usePassionsContent() {
  return useLanguage().content.pages.passions
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* Pool généreux pour la traînée d'images — toutes les photos locales,
   inter-classées (voyages + sport) pour une variété maximale au survol */
const TRAIL_IMAGES = [
  'japan/sakura-tokyo.jpg',
  'sport/roland-garros.jpg',
  'copenhagen/nyhavn.jpg',
  'morocco/chefchaouen.jpg',
  'sport/stade-lyon.jpg',
  'japan/Tokyo .jpg',
  'morocco/marrakech.jpg',
  'sport/Loge Parc OL.jpg',
  'copenhagen/Vue Ciel Copenhague.jpg',
  'japan/Fushimi Inari Kyoto .jpg',
  'sport/Roland Garros 2.jpg',
  'morocco/Essaouira.jpg',
  'japan/Sakura.jpg',
  'sport/stade-parc-ol.jpg',
  'copenhagen/Centre Copenhague.jpg',
  'japan/SkyTree Tokyo .jpg',
  'sport/Roland Garros 4.jpg',
  'morocco/Tanger.jpg',
  'copenhagen/Musée Design Danois.jpg',
  'japan/Temple Tokyo.JPG',
  'sport/Armoire trophée bureau UEFA.jpg',
  'morocco/Beau paysage.jpg',
  'japan/Tradition et modernité Japan.JPG',
  'copenhagen/Chateau copenhague.jpg',
  'sport/Roland Garros 5.jpg',
  'japan/Rue Osaka .jpg',
  'morocco/Paysage maroc .jpg',
  'copenhagen/Lego Store Copenhague.jpg',
  'japan/Chateau Osaka.jpg',
  'sport/Roland Garros 3 .jpg',
  'japan/Temple Namba Yasaka-jinja .JPG',
  'copenhagen/Chateau Danmark.JPG',
  'japan/Tokyo parc.JPG',
  'morocco/IMG_6876.jpg',
  'sport/roland-garros.jpg',
].map(A)

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/* ════════════════════════════════════════════════════════════════════
 * Transition d'entrée de section — fondu / glissement, viewport once
 * ════════════════════════════════════════════════════════════════════ */
function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.95, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * 1. VOYAGES — « L'Édition Horizontale »
 *    Défilé horizontal plein écran, chaque destination = double-page.
 * ════════════════════════════════════════════════════════════════════ */

/* Page-titre d'une destination (pleine largeur dans le rail épinglé) */
function VoyageIntro({ d }: { d: Destination }) {
  const c = usePassionsContent()
  return (
    <section
      aria-label={d.name}
      className="relative flex h-screen w-screen shrink-0 flex-col justify-center px-8 md:px-16 lg:px-24"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[5vw] left-1/2 -translate-x-1/2 select-none font-display uppercase leading-none text-[24vw] tracking-[-0.04em] text-fg/[0.035] whitespace-nowrap"
      >
        {d.name}
      </span>

      <div className="relative z-10 max-w-[640px]">
        <p className="font-mono text-[11px] tracking-[.26em] uppercase text-[var(--fg3)]">
          {d.idx} / 03 · {d.year} — {d.cities}
        </p>
        <h3 className="mt-5 font-display uppercase leading-[.8] tracking-[-0.04em] text-[clamp(38px,10vw,160px)]">
          {d.name}
        </h3>
        <div className="mt-7 h-px w-16 bg-accent" />
        <p className="mt-7 text-[clamp(19px,2vw,28px)] font-semibold leading-snug tracking-[-0.02em] text-fg">
          {d.lede}
        </p>
        <p className="mt-5 text-[clamp(14px,1.15vw,17px)] leading-relaxed tracking-[-0.016em] text-fg/65 text-justify [hyphens:auto]">
          {d.body}
        </p>
        <p className="mt-8 font-mono text-[10px] tracking-[.22em] uppercase text-[var(--fg3)]">
          <span className="text-accent">{c.voyagesPhotoTaglineAccent}</span>{c.voyagesPhotoTaglinePost}
          <span className="ml-3 text-[var(--fg3)]/70">
            · {d.photos.length} {c.voyagesPhotosCountSuffix}
          </span>
        </p>
      </div>
    </section>
  )
}

/* Une photo du carnet — ratio d'origine préservé, jamais rognée */
function VoyagePhoto({
  src,
  idx,
  total,
  name,
}: {
  src: string
  idx: number
  total: number
  name: string
}) {
  return (
    <figure className="group relative mr-6 flex h-[clamp(340px,66vh,720px)] shrink-0 items-center md:mr-10">
      <div className="relative h-full overflow-hidden rounded-[8px] bg-bg2 shadow-brand-lg ring-1 ring-fg/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...responsivePhoto(src)}
          alt=""
          decoding="async"
          draggable={false}
          className="block h-full w-auto max-w-none select-none object-contain transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>
      <figcaption className="absolute -bottom-7 left-1 font-mono text-[10px] tracking-[.2em] uppercase text-[var(--fg3)]">
        {name} · {String(idx).padStart(2, '0')}/{String(total).padStart(2, '0')}
      </figcaption>
    </figure>
  )
}

/* Section épinglée — au scroll vertical, tout le rail défile horizontalement.
   Aucun overflow interne : un seul geste, aucune photo rognée. */
function VoyagesSection() {
  const { content, lang } = useLanguage()
  const c = content.pages.passions
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef })
  const [distance, setDistance] = useState(0)
  const [secH, setSecH] = useState<number | null>(null)
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const d = Math.max(track.scrollWidth - window.innerWidth, 0)
      setDistance(d)
      setSecH(d + window.innerHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    window.addEventListener('resize', measure)
    const imgs = Array.from(track.querySelectorAll('img'))
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', measure)
    })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      imgs.forEach((img) => img.removeEventListener('load', measure))
    }
  }, [])

  return (
    <section
      id="voyage"
      ref={sectionRef}
      aria-label={lang === 'fr' ? 'Voyages' : 'Travel'}
      className={secH ? 'relative' : 'relative h-[420vh]'}
      style={secH ? { height: secH } : undefined}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-bg">
        {/* en-tête flottant */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
          className="pointer-events-none absolute left-5 top-20 z-30 md:left-16 md:top-10"
        >
          <p className="font-mono text-[11px] tracking-[.28em] uppercase text-[var(--fg3)]">
            {c.voyagesSectionLabel}
          </p>
          <p className="mt-1.5 font-mono text-[10px] tracking-[.2em] uppercase text-[var(--fg3)]/70">
            {c.voyagesSectionSub}
          </p>
          <p className="mt-1 font-mono text-[9px] tracking-[.16em] uppercase text-[var(--fg3)]/45">
            {c.voyagesPhotoCopyright}
          </p>
        </motion.div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-screen items-center will-change-transform"
        >
          {c.voyages.map((d) => (
            <Fragment key={d.name}>
              <VoyageIntro d={d} />
              <div className="flex h-screen shrink-0 items-center pl-2 pr-[6vw]">
                {d.photos.map((src, i) => (
                  <VoyagePhoto
                    key={src}
                    src={src}
                    idx={i + 1}
                    total={d.photos.length}
                    name={d.name}
                  />
                ))}
              </div>
            </Fragment>
          ))}

          {/* slide de clôture */}
          <div className="flex h-screen w-screen shrink-0 flex-col items-center justify-center px-8 text-center">
            <p className="font-mono text-[11px] tracking-[.26em] uppercase text-[var(--fg3)]">
              {c.voyagesSectionLabel}
            </p>
            <p className="mt-4 font-display uppercase leading-[.85] tracking-[-0.03em] text-[clamp(36px,6vw,90px)]">
              {c.voyagesClosingCta}
            </p>
          </div>
        </motion.div>

        {/* barre de progression éditoriale */}
        <div className="absolute bottom-9 left-8 right-8 z-30 md:left-16 md:right-16">
          <div className="relative h-px w-full bg-[var(--line)]">
            <motion.div
              style={{ width: progress }}
              className="absolute left-0 top-0 h-px bg-accent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * 2. SPORT — « La Chronophotographie »
 *    Scroll vertical, cartes en parallaxe asynchrone + hover nerveux.
 * ════════════════════════════════════════════════════════════════════ */

function SportCard({
  item,
  y,
}: {
  item: SportItem
  y: MotionValue<number>
}) {
  const { lang } = useLanguage()
  return (
    <motion.div
      style={{ y }}
      className={`col-span-12 ${item.span}`}
    >
      <motion.figure
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className={`group relative ${item.h} overflow-hidden rounded-[8px] ring-1 ring-fg/10 shadow-brand-md`}
      >
        {/* Image : cadrage intelligent (object-position) + reveal framer-motion
            au survol (léger zoom/décalage pour dévoiler les zones masquées) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img
          {...responsivePhoto(item.src)}
          alt={lang === 'fr' ? `${item.title} — photographie de Nicolas Jan-Correia` : `${item.title} — photograph by Nicolas Jan-Correia`}
          draggable={false}
          initial={false}
          whileHover={{ scale: 1.08, y: '-2.5%' }}
          transition={{ duration: 0.85, ease: EASE }}
          style={{ objectPosition: item.pos }}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-cover grayscale-[0.65] contrast-[1.05]
                     transition-[filter] duration-[500ms] ease-out
                     will-change-transform group-hover:grayscale-0"
        />
        {/* flash accent au survol — énergie sportive */}
        <span className="pointer-events-none absolute inset-0 bg-accent/0 mix-blend-multiply transition-colors duration-300 group-hover:bg-accent/[0.16]" />
        {/* Overlay lisibilité — indépendant de l'image (ne bouge pas à l'anim) */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-fg/80 via-fg/25 to-transparent" />

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8">
          <div className="min-w-0">
            <span className="block font-display uppercase leading-[.9] tracking-[-0.03em] text-[clamp(26px,3.4vw,52px)] text-bg [text-shadow:0_1px_12px_rgba(0,0,0,.35)]">
              {item.title}
            </span>
            <span className="mt-2 block max-w-[42ch] text-[clamp(12px,1vw,15px)] leading-snug tracking-[-0.01em] text-bg/80">
              {item.note}
            </span>
          </div>
          <span className="shrink-0 pb-1 text-right font-mono text-[10px] leading-relaxed tracking-[.24em] uppercase text-bg/75">
            {item.tag}
            <br />
            <span className="text-bg/55">{item.year}</span>
            <br />
            <span className="text-bg/45">© N. Jan-Correia</span>
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}

function SportSection() {
  const c = usePassionsContent()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const yFast = useTransform(scrollYProgress, [0, 1], [160, -160])
  const ySlow = useTransform(scrollYProgress, [0, 1], [80, -80])
  const ySlower = useTransform(scrollYProgress, [0, 1], [30, -30])
  const speedMap: Record<Speed, MotionValue<number>> = {
    fast: yFast,
    slow: ySlow,
    slower: ySlower,
  }

  return (
    <section
      id="sport"
      ref={ref}
      className="section-border relative overflow-hidden bg-bg px-7 py-[clamp(120px,14vw,220px)]"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[.28em] uppercase text-[var(--fg3)]">
            {c.sportSectionLabel}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 font-display uppercase leading-[.82] tracking-[-0.04em] text-[clamp(56px,11vw,170px)]">
            {c.sportHeading}
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 max-w-[560px] text-[clamp(15px,1.4vw,19px)] leading-relaxed tracking-[-0.018em] text-fg/70 text-justify [hyphens:auto]">
            {c.sportDescription}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-8 inline-flex items-center gap-2">
            <Camera className="h-3.5 w-3.5 text-[var(--fg3)]" strokeWidth={1.5} />
            <span className="font-mono text-[9px] tracking-[.18em] uppercase text-[var(--fg3)]/60">
              {c.sportPhotoCredit}
            </span>
          </div>
        </Reveal>

        <div className="mt-[clamp(56px,8vw,120px)] grid grid-cols-12 gap-5 md:gap-7">
          {c.sport.map((item) => (
            <SportCard key={item.title} item={item} y={speedMap[item.speed]} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * 3. JOURNALISME — « Le Manifeste Typographique »
 *    Aucune image. Marquee fantôme + texte pur + onde audio CSS.
 * ════════════════════════════════════════════════════════════════════ */

function AudioWave() {
  const bars = Array.from({ length: 36 })
  return (
    <div
      aria-hidden
      className="flex h-20 items-end justify-center gap-[5px]"
    >
      {bars.map((_, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-fg/35"
          style={{
            height: '100%',
            animation: `passions-eq ${1.1 + ((i % 7) * 0.18)}s ease-in-out ${
              (i % 11) * 0.09
            }s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function JournalismeSection() {
  const c = usePassionsContent()
  return (
    <section
      id="journalisme"
      className="section-border relative flex min-h-screen flex-col justify-center overflow-hidden bg-bg px-7 py-[clamp(120px,14vw,220px)]"
    >
      {/* Marquee filigrane — ultra-discret : petit, opacity-5, très lent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center overflow-hidden opacity-5"
      >
        <div className="passions-ticker flex w-max whitespace-nowrap">
          <span className="font-display uppercase tracking-[-0.02em] text-[clamp(22px,3.6vw,52px)] leading-none pr-10 text-fg">
            {c.journalismeMarquee.repeat(4)}
          </span>
          <span className="font-display uppercase tracking-[-0.02em] text-[clamp(22px,3.6vw,52px)] leading-none pr-10 text-fg">
            {c.journalismeMarquee.repeat(4)}
          </span>
        </div>
      </div>

      {/* Manifeste — texte pur au premier plan */}
      <div className="relative z-10 mx-auto w-full max-w-[1100px]">
        {/* Bandeau radio : badge ON AIR clignotant + label section */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.06] px-3.5 py-1.5 font-mono text-[10px] tracking-[.26em] uppercase text-accent">
              <span
                className="block h-1.5 w-1.5 rounded-full bg-accent"
                style={{ animation: 'passions-blink 1.4s ease-in-out infinite' }}
              />
              {c.journalismeOnAir}
            </span>
            <span className="font-mono text-[11px] tracking-[.28em] uppercase text-[var(--fg3)]">
              {c.journalismeSectionLabel}
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[auto_1fr] md:items-start md:gap-14">
          {/* Micro — icône lucide + lueur pulsée */}
          <Reveal className="flex justify-center md:block">
            <div className="relative grid h-28 w-28 place-items-center md:h-36 md:w-36">
              <span
                aria-hidden
                className="absolute inset-0 rounded-full bg-accent/25 blur-2xl"
                style={{ animation: 'passions-glow 2.6s ease-in-out infinite' }}
              />
              <span
                aria-hidden
                className="absolute inset-2 rounded-full border border-accent/25"
              />
              <Mic
                className="relative h-12 w-12 text-accent md:h-16 md:w-16"
                strokeWidth={1.5}
              />
            </div>
          </Reveal>

          {/* Hiérarchie typographique aérée */}
          <div>
            <Reveal delay={0.07}>
              <h2 className="font-display uppercase leading-[.82] tracking-[-0.04em] text-[clamp(40px,7vw,112px)]">
                {c.journalismeHeadingLine1}
                <br />
                <span className="text-accent">{c.journalismeHeadingLine2}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <blockquote className="mt-10 max-w-[940px] border-l-2 border-accent/40 pl-6 text-[clamp(20px,2.5vw,38px)] font-semibold leading-[1.24] tracking-[-0.022em] text-fg md:mt-12">
                {c.journalismeQuote}
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-10 max-w-[640px] text-[clamp(15px,1.4vw,18px)] leading-relaxed tracking-[-0.016em] text-fg/65 text-justify [hyphens:auto]">
                {c.journalismeDescPost}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Deux encadrés — les terrains concrets du récit */}
        <div className="mt-[clamp(48px,7vw,96px)] grid gap-6 md:grid-cols-2">
          <Reveal delay={0.06}>
            <article className="group h-full rounded-[16px] border border-[var(--line)] bg-[var(--card)] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-brand-lg md:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[.22em] uppercase text-accent">
                  {c.journalismeCards[0].tag}
                </span>
                <span className="rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1 font-mono text-[9px] tracking-[.16em] uppercase text-[var(--fg3)]">
                  {c.journalismeCards[0].chip}
                </span>
              </div>
              <h3 className="mt-6 font-display uppercase leading-[.9] tracking-[-0.03em] text-[clamp(26px,3vw,44px)]">
                {c.journalismeCards[0].headingLine1}
                <br />
                {c.journalismeCards[0].headingLine2}
              </h3>
              <p className="mt-5 text-[clamp(14px,1.15vw,16px)] leading-relaxed tracking-[-0.014em] text-fg/70 text-justify [hyphens:auto]">
                {c.journalismeCards[0].body}
              </p>
              <p className="mt-5 border-t border-[var(--line)] pt-5 text-[clamp(13px,1vw,15px)] leading-relaxed tracking-[-0.012em] text-fg/55 text-justify [hyphens:auto]">
                {c.journalismeCards[0].footer}
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.13}>
            <article className="group h-full rounded-[16px] border border-[var(--line)] bg-[var(--card)] p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-brand-lg md:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[.22em] uppercase text-accent">
                  {c.journalismeCards[1].tag}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.06] px-3 py-1 font-mono text-[9px] tracking-[.16em] uppercase text-accent">
                  <span
                    className="block h-1.5 w-1.5 rounded-full bg-accent"
                    style={{ animation: 'passions-blink 1.4s ease-in-out infinite' }}
                  />
                  {c.journalismeCards[1].chip}
                </span>
              </div>
              <h3 className="mt-6 font-display uppercase leading-[.9] tracking-[-0.03em] text-[clamp(26px,3vw,44px)]">
                {c.journalismeCards[1].headingLine1}
                <br />
                <span className="text-accent">{c.journalismeCards[1].headingLine2}</span>
              </h3>
              <p className="mt-5 text-[clamp(14px,1.15vw,16px)] leading-relaxed tracking-[-0.014em] text-fg/70 text-justify [hyphens:auto]">
                {c.journalismeCards[1].body}
              </p>
              <p className="mt-5 border-t border-[var(--line)] pt-5 text-[clamp(13px,1vw,15px)] leading-relaxed tracking-[-0.012em] text-fg/55 text-justify [hyphens:auto]">
                {c.journalismeCards[1].footer}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Onde audio — CSS pur, signature radio */}
        <Reveal delay={0.2} y={24}>
          <div className="mt-[clamp(56px,8vw,110px)]">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[.26em] uppercase text-[var(--fg3)]">
                <Mic className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                {c.journalismeSignalLabel}
              </span>
              <span className="h-px flex-1 bg-[var(--line)]" />
              <span className="font-mono text-[10px] tracking-[.26em] uppercase text-[var(--fg3)]">
                {c.journalismeFreq}
              </span>
            </div>
            <div className="mt-7">
              <AudioWave />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * Clôture — remerciement + renvoi vers les coordonnées (bas de la home)
 * ════════════════════════════════════════════════════════════════════ */
function MerciSection() {
  const { content, lang } = useLanguage()
  const c = content.pages.passions
  return (
    <section
      aria-label={lang === 'fr' ? 'Merci' : 'Thank you'}
      className="section-border relative overflow-hidden bg-bg px-7 py-[clamp(96px,12vw,180px)]"
    >
      <div className="mx-auto max-w-[960px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-card bg-bg2/40 p-8 backdrop-blur-sm shadow-brand md:p-14">
            <BorderBeam
              size={150}
              duration={9}
              borderWidth={1.5}
              colorFrom="#d96b2c"
              colorTo="#ffaa40"
            />
            <BorderBeam
              size={150}
              duration={9}
              borderWidth={1.5}
              delay={4.5}
              colorFrom="#d96b2c"
              colorTo="#ffaa40"
            />

            <p className="font-mono text-[11px] tracking-[.26em] uppercase text-[var(--fg3)]">
              {c.merciLabel}
            </p>

            <h2 className="mt-7 font-display uppercase leading-[.86] tracking-[-0.035em] text-[clamp(36px,6vw,92px)]">
              {c.merciHeadingLine1}
              <br />
              <span className="text-accent">{c.merciHeadingLine2}</span>
            </h2>

            <p className="mt-8 max-w-[560px] text-[clamp(15px,1.5vw,19px)] leading-relaxed tracking-[-0.018em] text-fg/70 text-justify [hyphens:auto]">
              {c.merciDescription}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#contact"
                className="relative group inline-flex items-center justify-center gap-2.5 rounded-full border border-transparent bg-fg px-7 py-3.5 font-mono text-[11px] uppercase tracking-[.1em] text-bg transition-all duration-200 hover:-translate-y-0.5 hover:border-fg/30 hover:bg-accent active:scale-95"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />
                {c.merciCtaContact}
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
                <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 transition-opacity duration-500 ease-in-out group-hover:opacity-30" />
              </Link>

              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/25 bg-accent/[0.05] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[.1em] text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/45 active:scale-95"
              >
                {c.merciCtaEmail}
              </a>
            </div>

            <p className="mt-10 border-t border-[var(--line)] pt-6 font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)]">
              {c.merciFooter}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * Keyframes CSS centralisées (montées une seule fois)
 * ════════════════════════════════════════════════════════════════════ */
function GlobalKeyframes() {
  return (
    <style>{`
      @keyframes passions-eq {
        0%, 100% { transform: scaleY(0.16); opacity: 0.55; }
        50%      { transform: scaleY(1);    opacity: 1; }
      }
      @keyframes passions-ticker {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      .passions-ticker {
        animation: passions-ticker 120s linear infinite;
        will-change: transform;
      }
      @keyframes passions-float {
        0%, 100% { transform: translateY(0); }
        50%      { transform: translateY(-9px); }
      }
      @keyframes passions-shadow {
        0%, 100% { transform: translateX(-50%) scaleX(1);   opacity: 0.9; }
        50%      { transform: translateX(-50%) scaleX(0.84); opacity: 0.55; }
      }
      @keyframes passions-blink {
        0%, 100% { opacity: 1;    transform: scale(1); }
        50%      { opacity: 0.25; transform: scale(0.7); }
      }
      @keyframes passions-glow {
        0%, 100% { opacity: 0.4;  transform: scale(0.92); }
        50%      { opacity: 0.85; transform: scale(1.06); }
      }
      @media (prefers-reduced-motion: reduce) {
        .passions-ticker { animation: none !important; }
      }
    `}</style>
  )
}

/* ════════════════════════════════════════════════════════════════════
 * Globe interactif (d3 geoOrthographic + canvas) — d'après le design
 * « Globe Loader » : tons chauds, auto-rotation, drag souris/tactile.
 * 9 pays « déjà arpentés » mis en évidence légèrement.
 * ════════════════════════════════════════════════════════════════════ */
const VISITED = new Set([250, 826, 276, 208, 504, 380, 724, 620, 392])

function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const SIZE = 520
    const R = 244
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = SIZE * dpr
    canvas.height = SIZE * dpr
    ctx.scale(dpr, dpr)

    const projection = geoOrthographic()
      .scale(R)
      .translate([SIZE / 2, SIZE / 2])
      .clipAngle(90)
    const pathGen = geoPath(projection, ctx)

    /* eslint-disable @typescript-eslint/no-explicit-any */
    const topo = worldData as any
    const countries = feature(topo, topo.objects.countries) as any
    const borders = mesh(
      topo,
      topo.objects.countries,
      (a: any, b: any) => a !== b
    ) as any
    /* eslint-enable @typescript-eslint/no-explicit-any */
    const graticule = geoGraticule10()

    let yaw = 0
    let pitch = -18
    let last: number | null = null
    let raf = 0
    let dragging = false
    let autoSpin = true
    let startX = 0
    let startY = 0
    let yawAtDrag = 0
    let pitchAtDrag = 0
    let idle: ReturnType<typeof setTimeout> | null = null

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE)
      projection.rotate([yaw, pitch, 0])

      ctx.beginPath()
      ctx.arc(SIZE / 2, SIZE / 2, R, 0, Math.PI * 2)
      ctx.fillStyle = 'oklch(90% 0.018 75)'
      ctx.fill()

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      countries.features.forEach((f: any) => {
        ctx.beginPath()
        pathGen(f)
        ctx.fillStyle = VISITED.has(+f.id)
          ? 'oklch(47% 0.10 50)'
          : 'oklch(72% 0.04 65)'
        ctx.fill()
      })

      ctx.beginPath()
      pathGen(borders)
      ctx.strokeStyle = 'oklch(90% 0.018 75)'
      ctx.lineWidth = 0.5
      ctx.stroke()

      ctx.beginPath()
      pathGen(graticule)
      ctx.strokeStyle = 'oklch(90% 0.018 75 / 0.4)'
      ctx.lineWidth = 0.4
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(SIZE / 2, SIZE / 2, R, 0, Math.PI * 2)
      ctx.strokeStyle = 'oklch(58% 0.05 55)'
      ctx.lineWidth = 1
      ctx.stroke()

      const grad = ctx.createRadialGradient(
        SIZE / 2 - 80,
        SIZE / 2 - 80,
        4,
        SIZE / 2,
        SIZE / 2,
        R
      )
      grad.addColorStop(0, 'rgba(255,248,235,0.30)')
      grad.addColorStop(0.4, 'rgba(255,245,225,0.06)')
      grad.addColorStop(1, 'rgba(80,50,20,0.12)')
      ctx.beginPath()
      ctx.arc(SIZE / 2, SIZE / 2, R, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    const frame = (ts: number) => {
      if (last !== null && autoSpin && !dragging) yaw += (ts - last) * 0.016
      last = ts
      draw()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onDown = (e: PointerEvent) => {
      dragging = true
      autoSpin = false
      if (idle) clearTimeout(idle)
      startX = e.clientX
      startY = e.clientY
      yawAtDrag = yaw
      pitchAtDrag = pitch
      canvas.style.cursor = 'grabbing'
      canvas.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      yaw = yawAtDrag + (e.clientX - startX) * 0.4
      pitch = Math.max(
        -80,
        Math.min(80, pitchAtDrag + (e.clientY - startY) * 0.3)
      )
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      canvas.style.cursor = 'grab'
      idle = setTimeout(() => {
        autoSpin = true
      }, 2200)
    }

    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    return () => {
      cancelAnimationFrame(raf)
      if (idle) clearTimeout(idle)
      canvas.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <div
      className="relative"
      style={{
        width: 'min(76vw, 480px)',
        height: 'min(76vw, 480px)',
      }}
    >
      <div
        aria-hidden
        className="absolute -bottom-5 left-1/2 h-5 w-[58%]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(90,55,25,0.22) 0%, transparent 70%)',
          animation: 'passions-shadow 3s ease-in-out infinite',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ animation: 'passions-float 3s ease-in-out infinite' }}
      >
        <canvas
          ref={canvasRef}
          className="h-full w-full cursor-grab touch-pan-y select-none rounded-full md:touch-none"
        />
      </div>
    </div>
  )
}

function GlobeSection() {
  const { lang } = useLanguage()
  const c = usePassionsContent()
  return (
    <section
      aria-label={lang === 'fr' ? 'Le globe des escales' : 'The travel globe'}
      className="section-border relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-7 py-24"
    >
      <Reveal>
        <p className="text-center font-mono text-[11px] tracking-[.28em] uppercase text-[var(--fg3)]">
          {c.globeLabel}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-6 text-center font-display uppercase leading-[.84] tracking-[-0.04em] text-[clamp(40px,8vw,128px)]">
          {c.globeHeadingLine1}
          <br />
          <span className="text-accent">{c.globeHeadingLine2}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="mt-10 md:mt-14">
          <InteractiveGlobe />
        </div>
      </Reveal>
      <Reveal delay={0.18}>
        <p className="mt-12 max-w-[460px] text-center text-[clamp(14px,1.3vw,17px)] leading-relaxed tracking-[-0.016em] text-fg/65">
          {c.globeDescPre}
          {c.globeDescPost}
        </p>
      </Reveal>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════ */

export default function PassionsPage() {
  const c = usePassionsContent()
  const heroRef = useRef<HTMLElement>(null)

  // Deep-link depuis la landing (/passions#sport …). La hauteur de la page
  // continue de grandir après le montage (sections épinglées + images), donc
  // le saut natif du navigateur rate sa cible : on repositionne tant que
  // l'ancre bouge, et on s'arrête dès que l'utilisateur reprend la main.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return

    let last = -1
    const start = Date.now()
    const stop = () => {
      window.clearInterval(timer)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      window.removeEventListener('keydown', stop)
    }
    const timer = window.setInterval(() => {
      const el = document.getElementById(hash)
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY
        if (Math.abs(top - last) > 1) {
          window.scrollTo({ top, behavior: 'auto' })
          last = top
        }
      }
      if (Date.now() - start > 2500) stop()
    }, 100)

    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('keydown', stop)
    return stop
  }, [])

  return (
    <>
      <Nav />
      <GlobalKeyframes />

      <main>
        {/* ── Écran d'accueil — ImageTrail confiné à ce hero uniquement ── */}
        <section
          ref={heroRef}
          className="relative h-screen w-full overflow-hidden bg-bg"
        >
          {/* Couche traînée d'images — derrière le texte, ne déborde pas du hero */}
          <div className="absolute inset-0 z-0">
            <ImageTrail containerRef={heroRef} rotationRange={18} interval={90}>
              {TRAIL_IMAGES.map((src, i) => (
                <div
                  key={i}
                  className="w-[112px] h-[140px] md:w-[150px] md:h-[188px] overflow-hidden rounded-[14px] shadow-brand-lg ring-1 ring-fg/10"
                >
                  {/* Photos locales uniquement — aucune image IA / web */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    {...responsivePhoto(src)}
                    alt=""
                    draggable={false}
                    decoding="async"
                    className="w-full h-full object-cover select-none"
                  />
                </div>
              ))}
            </ImageTrail>
          </div>

          {/* Texte minimal centré — laisse passer le curseur pour la traînée */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 h-full flex flex-col items-center justify-center px-7 text-center pointer-events-none"
          >
            <motion.p
              variants={heroItem}
              className="font-mono text-[11px] tracking-[.22em] uppercase text-[var(--fg3)] mb-7"
            >
              {c.heroLabel}
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="font-display uppercase leading-[.86] tracking-[-0.035em] text-[clamp(38px,8.4vw,132px)] select-none max-w-[14ch]"
            >
              {c.heroHeadingLine1}
              <br />
              {c.heroHeadingLine2} <span className="text-accent">{c.heroHeadingLine2Accent}</span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-8 max-w-[540px] text-[clamp(15px,1.5vw,19px)] text-fg/75 leading-snug tracking-[-0.018em]"
            >
            </motion.p>
          </motion.div>

          {/* Indicateur de scroll élégant */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.9, ease: EASE }}
            className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
          >
            <span className="font-mono text-[10px] tracking-[.26em] uppercase text-[var(--fg3)]">
              {c.heroScroll}
            </span>
            <span className="relative block h-12 w-px overflow-hidden bg-[var(--line)]">
              <motion.span
                className="absolute left-0 top-0 block h-4 w-px bg-accent"
                animate={{ y: ['-16px', '48px'] }}
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </span>
          </motion.div>
        </section>

        {/* ── Transition — globe interactif ── */}
        <GlobeSection />

        {/* ── La suite — direction artistique magazine ── */}
        <VoyagesSection />
        <SportSection />
        <JournalismeSection />
        <MerciSection />
      </main>
    </>
  )
}
