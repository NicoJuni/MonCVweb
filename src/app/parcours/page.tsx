'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import Nav from '@/components/Nav'
import { FadeIn } from '@/components/ui/FadeIn'
import {
  MAP_W,
  MAP_H,
  countryPaths,
  graticulePath,
  projectPoint,
  makeCamera,
  WORLD_CAMERA,
} from '@/lib/world-map'
import { useLanguage } from '@/lib/language-context'
import type { School, Status } from '@/lib/content'

function useParcoursContent() {
  return useLanguage().content.pages.parcours
}

const INTRO_CAM = WORLD_CAMERA
const OUTRO_CAM = makeCamera(3, 44, 1.9)

// ────────────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────────────

const MONO = 'var(--font-jetbrains-mono), ui-monospace, monospace'

function dms(value: number, axis: 'lat' | 'lon') {
  const hemi = axis === 'lat' ? (value >= 0 ? 'N' : 'S') : value >= 0 ? 'E' : 'W'
  const abs = Math.abs(value)
  const deg = Math.floor(abs)
  const minF = (abs - deg) * 60
  const min = Math.floor(minF)
  const sec = Math.round((minF - min) * 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(deg)}°${pad(min)}'${pad(sec)}"${hemi}`
}

function legPath(a: School, b: School) {
  const p1 = projectPoint(a.lon, a.lat)
  const p2 = projectPoint(b.lon, b.lat)
  const mx = (p1.x + p2.x) / 2
  const my = (p1.y + p2.y) / 2
  const dx = p2.x - p1.x
  const dy = p2.y - p1.y
  const len = Math.hypot(dx, dy) || 1
  const curve = Math.min(len * 0.18, 40)
  const cx = mx + (-dy / len) * curve
  const cy = my + (dx / len) * curve
  return `M${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
}

// ────────────────────────────────────────────────────────────────────────────
// Carte du monde — fond plein écran, caméra (attribut SVG transform = unités
// viewBox, donc le zoom tombe TOUJOURS au bon endroit)
// ────────────────────────────────────────────────────────────────────────────

function WorldMap({ active }: { active: number }) {
  const schools = useParcoursContent().items
  const gRef = useRef<SVGGElement>(null)
  const camRef = useRef({ ...INTRO_CAM })

  const target =
    active < 0 ? INTRO_CAM : active >= schools.length ? OUTRO_CAM : schools[active].cam

  useEffect(() => {
    const from = { ...camRef.current }
    const apply = (x: number, y: number, s: number) => {
      camRef.current = { x, y, scale: s }
      gRef.current?.setAttribute(
        'transform',
        `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`,
      )
    }
    apply(from.x, from.y, from.scale)
    const controls = animate(0, 1, {
      duration: 1.4,
      ease: [0.42, 0, 0.2, 1],
      onUpdate: (t) =>
        apply(
          from.x + (target.x - from.x) * t,
          from.y + (target.y - from.y) * t,
          from.scale + (target.scale - from.scale) * t,
        ),
    })
    return () => controls.stop()
  }, [target.x, target.y, target.scale])

  const legs = [
    [schools[0], schools[1]],
    [schools[1], schools[2]],
    [schools[2], schools[3]],
  ] as const

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      <svg
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden
      >
        <g
          ref={gRef}
          transform={`translate(${INTRO_CAM.x} ${INTRO_CAM.y}) scale(${INTRO_CAM.scale})`}
        >
          <path
            d={graticulePath}
            fill="none"
            stroke="#b3a07a"
            strokeWidth={0.5}
            opacity={0.28}
            vectorEffect="non-scaling-stroke"
          />

          {countryPaths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="#e7dabc"
              fillOpacity={0.55}
              stroke="#94815b"
              strokeWidth={0.6}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {legs.map(([a, b], i) => {
            const reached = active > i
            const isCurrentLeg = active === i + 1
            return (
              <motion.path
                key={`leg${i}`}
                d={legPath(a, b)}
                fill="none"
                stroke={isCurrentLeg ? '#d33a1f' : '#d96b2c'}
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeDasharray="0.5 7"
                vectorEffect="non-scaling-stroke"
                initial={false}
                animate={{ opacity: reached ? 0.95 : 0, strokeDashoffset: [0, -30] }}
                transition={{
                  opacity: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                  strokeDashoffset: { duration: 2.4, repeat: Infinity, ease: 'linear' },
                }}
              />
            )
          })}

          {schools.map((s, i) => {
            const p = projectPoint(s.lon, s.lat)
            const on = i === active
            const seen = active >= i
            return (
              <circle
                key={s.id}
                cx={p.x}
                cy={p.y}
                r={on ? 3 : 2}
                fill={on ? '#d33a1f' : seen ? '#d96b2c' : '#9b8a64'}
                stroke="#f3ede0"
                strokeWidth={on ? 1.4 : 1}
                vectorEffect="non-scaling-stroke"
                opacity={seen ? 1 : 0.5}
              />
            )
          })}
        </g>
      </svg>

      <div
        className="parcours-scrim pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 78% 50%, rgba(243,237,224,.86) 0%, rgba(243,237,224,.5) 38%, rgba(243,237,224,.12) 70%)',
        }}
      />
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Marqueur central — croix nette sur l'escale active (toujours au centre)
// ────────────────────────────────────────────────────────────────────────────

function CenterCross({ visible }: { visible: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg width="132" height="132" viewBox="0 0 132 132" fill="none">
        <circle cx="66" cy="66" r="30" stroke="#d33a1f" strokeWidth="1.2" opacity="0.5" />
        <circle cx="66" cy="66" r="3.5" fill="#d33a1f" />
        <line x1="40" y1="40" x2="92" y2="92" stroke="#d33a1f" strokeWidth="1.4" />
        <line x1="92" y1="40" x2="40" y2="92" stroke="#d33a1f" strokeWidth="1.4" />
        <line x1="66" y1="8" x2="66" y2="26" stroke="#19140d" strokeWidth="1" opacity="0.55" />
        <line x1="66" y1="106" x2="66" y2="124" stroke="#19140d" strokeWidth="1" opacity="0.55" />
        <line x1="8" y1="66" x2="26" y2="66" stroke="#19140d" strokeWidth="1" opacity="0.55" />
        <line x1="106" y1="66" x2="124" y2="66" stroke="#19140d" strokeWidth="1" opacity="0.55" />
      </svg>
    </motion.div>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Rose des vents — fixe dans un coin
// ────────────────────────────────────────────────────────────────────────────

function CompassRose() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-7 right-7 z-10 hidden md:block opacity-60"
    >
      <svg width="92" height="92" viewBox="0 0 92 92" fill="none">
        <circle cx="46" cy="46" r="44" stroke="#94815b" strokeWidth="0.8" />
        <circle cx="46" cy="46" r="33" stroke="#94815b" strokeWidth="0.5" opacity="0.6" />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * Math.PI) / 8
          const long = i % 4 === 0
          return (
            <line
              key={i}
              x1={(46 + Math.sin(a) * (long ? 30 : 38)).toFixed(3)}
              y1={(46 - Math.cos(a) * (long ? 30 : 38)).toFixed(3)}
              x2={(46 + Math.sin(a) * 44).toFixed(3)}
              y2={(46 - Math.cos(a) * 44).toFixed(3)}
              stroke="#94815b"
              strokeWidth={long ? 0.9 : 0.4}
            />
          )
        })}
        <path d="M46 6 L52 46 L46 86 L40 46 Z" fill="#94815b" opacity="0.25" />
        <path d="M46 6 L52 46 L46 46 Z" fill="#d96b2c" />
        <text
          x="46"
          y="20"
          textAnchor="middle"
          style={{ fontFamily: MONO }}
          fontSize="9"
          fill="#6f5f3f"
        >
          N
        </text>
      </svg>
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Panneau gauche — ville courante, coordonnées GPS, repères
// ────────────────────────────────────────────────────────────────────────────

function LeftReadout({ active }: { active: number }) {
  const { content, lang } = useLanguage()
  const c = content.pages.parcours
  const schools = c.items
  const intro = active < 0
  const outro = active >= schools.length
  const s = !intro && !outro ? schools[active] : null

  return (
    <div className="pointer-events-none fixed left-7 lg:left-14 top-1/2 z-10 hidden md:block -translate-y-1/2 max-w-[38vw]">
      <div
        className="text-[11px] tracking-[.22em] uppercase mb-4"
        style={{ fontFamily: MONO, color: 'var(--fg3)' }}
      >
        {intro
          ? c.leftReadoutIntro
          : outro
            ? c.leftReadoutOutro
            : lang === 'fr'
              ? `Escale ${s!.num} / ${String(schools.length).padStart(2, '0')}`
              : `Stop ${s!.num} / ${String(schools.length).padStart(2, '0')}`}
      </div>

      <motion.h2
        key={s ? s.id : intro ? 'intro' : 'outro'}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-display uppercase leading-[.86] tracking-[-0.035em] text-[clamp(44px,6vw,104px)] text-fg"
      >
        {intro ? (
          <>
            {c.leftHeadingIntroLine1}<br />{c.leftHeadingIntroLine2}
          </>
        ) : outro ? (
          <>
            {c.leftHeadingOutroLine1}<br />{c.leftHeadingOutroLine2}
          </>
        ) : (
          s!.city
        )}
      </motion.h2>

      {s && (
        <motion.div
          key={`${s.id}-coords`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5"
        >
          <p
            className="text-[13px] tracking-[.16em] uppercase"
            style={{ fontFamily: MONO, color: 'var(--color-accent)' }}
          >
            {s.country}
          </p>
          <p
            className="mt-2 text-[13px] tracking-[.06em]"
            style={{ fontFamily: MONO, color: 'var(--fg2)' }}
          >
            {dms(s.lat, 'lat')}
            <br />
            {dms(s.lon, 'lon')}
          </p>
          <div
            className="mt-4 pt-4 border-t text-[11px] leading-[1.7]"
            style={{ fontFamily: MONO, color: 'var(--fg3)', borderColor: 'var(--line)' }}
          >
            <p>{c.cityInfoPopLabel} {s.cityInfo.population}</p>
            <p>{c.cityInfoCpLabel} {s.cityInfo.postal}</p>
            <p>{s.cityInfo.region}</p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Bloc texte (droite) — transparent, onglets Parcours / Cours / Repères
// ────────────────────────────────────────────────────────────────────────────

function ObserveBlock({
  index,
  id,
  onActive,
  children,
  className,
}: {
  index: number
  id?: string
  onActive: (i: number) => void
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])
  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  )
}

type Tab = 'parcours' | 'cours' | 'reperes'

function SchoolBlock({
  school,
  index,
  onActive,
}: {
  school: School
  index: number
  onActive: (i: number) => void
}) {
  const c = useParcoursContent()
  const live = school.status === 'IN PROGRESS'
  const [tab, setTab] = useState<Tab>('parcours')

  const tabs: { id: Tab; label: string }[] = [
    { id: 'parcours', label: c.tabParcours },
    { id: 'cours', label: c.tabCours },
    ...(school.ranking ? [{ id: 'reperes' as Tab, label: c.tabReperes }] : []),
  ]

  return (
    <ObserveBlock
      index={index}
      id={school.id}
      onActive={onActive}
      className="lg:snap-center flex min-h-[100dvh] items-center justify-end px-5 md:px-6 lg:px-16 py-24 scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.4, once: false }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[560px] rounded-[20px] p-6 md:p-10"
        style={{
          background: 'rgba(243,237,224,.62)',
          border: '1px solid rgba(25,20,13,.1)',
          backdropFilter: 'blur(9px)',
          WebkitBackdropFilter: 'blur(9px)',
          boxShadow: '0 24px 60px -28px rgba(25,20,13,.35)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <p
            className="flex items-center gap-3 text-[11px] tracking-[.16em] uppercase"
            style={{ fontFamily: MONO, color: 'var(--fg3)' }}
          >
            <span className="text-accent">{school.num}</span>
            <span className="h-px w-6 bg-[color:var(--line)]" />
            {school.city}, {school.country}
          </p>
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] tracking-[.16em] uppercase"
            style={{
              fontFamily: MONO,
              background: live ? 'rgba(217,107,44,.12)' : 'rgba(25,20,13,.05)',
              border: `1px solid ${live ? 'rgba(217,107,44,.4)' : 'rgba(25,20,13,.12)'}`,
              color: live ? 'var(--color-accent2)' : 'var(--fg2)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: live ? '#d96b2c' : 'rgba(25,20,13,.45)',
                animation: live ? 'parcours-pulse 1.6s ease-in-out infinite' : 'none',
              }}
            />
            {c.statusLabels[school.status]}
          </span>
        </div>

        <div className="mt-7 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/90 border border-[color:var(--line)] shadow-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={school.logo}
              alt={school.institution}
              className="h-9 w-9 object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p
              className="text-[12px] tracking-[.1em] uppercase"
              style={{ fontFamily: MONO, color: 'var(--fg2)' }}
            >
              {school.institution}
            </p>
            <p
              className="mt-1 text-[13px] tracking-[.08em]"
              style={{ fontFamily: MONO, color: 'var(--color-accent)' }}
            >
              {school.yearLabel}
            </p>
          </div>
        </div>

        <h2 className="mt-7 font-display uppercase leading-[.98] tracking-[-0.03em] text-[clamp(24px,3vw,40px)] text-fg">
          {school.degree}
        </h2>

        {/* Mobile · le relevé latéral gauche (pays, coordonnées GPS, repères de
            la ville) est masqué sous 768px faute de place à l'écran. On le
            réintègre ici pour que le mobile ne perde aucune information : mêmes
            données, même vocabulaire, simplement rapatriés dans la carte.
            `md:hidden` ⇒ strictement invisible sur desktop. */}
        <div
          className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1 rounded-2xl px-4 py-4 md:hidden"
          style={{ background: 'rgba(25,20,13,.04)', border: '1px solid rgba(25,20,13,.07)' }}
        >
          <div>
            <p
              className="text-[10px] tracking-[.16em] uppercase"
              style={{ fontFamily: MONO, color: 'var(--color-accent)' }}
            >
              {school.country}
            </p>
            <p
              className="mt-2 text-[11px] leading-[1.6] tracking-[.04em]"
              style={{ fontFamily: MONO, color: 'var(--fg2)' }}
            >
              {dms(school.lat, 'lat')}
              <br />
              {dms(school.lon, 'lon')}
            </p>
          </div>
          <div
            className="text-[10px] leading-[1.7]"
            style={{ fontFamily: MONO, color: 'var(--fg3)' }}
          >
            <p>{c.cityInfoPopLabel} {school.cityInfo.population}</p>
            <p>{c.cityInfoCpLabel} {school.cityInfo.postal}</p>
            <p>{school.cityInfo.region}</p>
          </div>
        </div>

        {/* Onglets */}
        <div
          className="mt-7 flex gap-1 rounded-full p-1"
          style={{ background: 'rgba(25,20,13,.05)', border: '1px solid rgba(25,20,13,.07)' }}
        >
          {tabs.map((t) => {
            const on = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className="relative flex-1 rounded-full px-2 py-2.5 text-[10px] tracking-[.04em] uppercase transition-colors duration-200 md:px-3 md:py-2 md:text-[11px] md:tracking-[.12em]"
                style={{ fontFamily: MONO, color: on ? '#fff' : 'var(--fg2)' }}
              >
                {on && (
                  <motion.span
                    layoutId={`tab-${school.id}`}
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            )
          })}
        </div>

        {/* Panneaux */}
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 min-h-[190px]"
        >
          {tab === 'parcours' && (
            <>
              <p className="text-[clamp(16px,1.5vw,19px)] leading-snug italic" style={{ color: '#9B8E7A' }}>
                «&nbsp;{school.quote}&nbsp;»
              </p>
              <p className="mt-5 text-[15px] leading-[1.7] text-fg/80 whitespace-pre-line text-justify [hyphens:auto]">{school.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {school.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full px-3 py-1.5 text-[11px] tracking-[.03em] text-fg/70"
                    style={{ background: 'rgba(25,20,13,.05)', border: '1px solid rgba(25,20,13,.08)' }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === 'cours' && (
            <>
              <p
                className="mb-3 text-[10px] tracking-[.2em] uppercase"
                style={{ fontFamily: MONO, color: 'var(--fg3)' }}
              >
                {c.coursesLabel}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {school.courses.map((c) => (
                  <li
                    key={c}
                    className="relative rounded-xl px-3.5 py-2.5 text-[13px] leading-snug text-fg/85"
                    style={{ background: 'rgba(25,20,13,.045)', border: '1px solid rgba(25,20,13,.07)' }}
                  >
                    {c}
                  </li>
                ))}
              </ul>
              {school.extra && (
                <div className="mt-5">
                  <p className="mb-3 text-[10px] tracking-[.2em] uppercase text-accent" style={{ fontFamily: MONO }}>
                    {school.extra.title}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {school.extra.courses.map((c) => (
                      <li
                        key={c}
                        className="rounded-xl px-3.5 py-2.5 text-[13px] leading-snug text-fg/85"
                        style={{ background: 'rgba(217,107,44,.08)', border: '1px solid rgba(217,107,44,.22)' }}
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {tab === 'reperes' && school.ranking && (
            <div>
              <p
                className="mb-3 text-[10px] tracking-[.2em] uppercase"
                style={{ fontFamily: MONO, color: 'var(--fg3)' }}
              >
                {c.rankingLabel}
              </p>
              <p className="text-[15px] leading-[1.75] text-fg/85">{school.ranking}</p>
            </div>
          )}
        </motion.div>

        {/* Fait marquant — pied de carte permanent */}
        <div className="mt-8 border-t border-[color:var(--line)] pt-5">
          <p
            className="mb-2 text-[10px] tracking-[.2em] uppercase"
            style={{ fontFamily: MONO, color: 'var(--fg3)' }}
          >
            {c.metricLabel}
          </p>
          <p className="font-display uppercase leading-none tracking-[-0.02em] text-[clamp(22px,2.6vw,34px)] text-accent">
            {school.metric}
          </p>
        </div>
      </motion.div>
    </ObserveBlock>
  )
}

// ────────────────────────────────────────────────────────────────────────────
// Page
// ────────────────────────────────────────────────────────────────────────────

export default function ParcoursPage() {
  const c = useParcoursContent()
  const schools = c.items
  const [active, setActive] = useState(-1)

  // Deep-link depuis la landing (/parcours#essec-rabat …)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return
    const el = document.getElementById(hash)
    if (el) {
      requestAnimationFrame(() =>
        el.scrollIntoView({ behavior: 'auto', block: 'center' }),
      )
    }
  }, [])

  return (
    <>
      <Nav />
      <WorldMap active={active} />
      <CompassRose />
      <LeftReadout active={active} />
      <CenterCross visible={active >= 0 && active < schools.length} />

      <div className="lg:h-[100dvh] lg:overflow-y-auto">
        <ObserveBlock
          index={-1}
          onActive={setActive}
          className="lg:snap-start flex min-h-[100dvh] items-center justify-end px-5 md:px-6 lg:px-16 py-24"
        >
          <div className="w-full max-w-[600px]">
            <FadeIn>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)] hover:text-accent transition-colors duration-200"
              >
                <span aria-hidden>←</span> {c.back}
              </Link>
            </FadeIn>
            <FadeIn delay={0.06}>
              <p
                className="mt-10 text-[11px] tracking-[.18em] uppercase text-[var(--fg3)]"
                style={{ fontFamily: MONO }}
              >
                {c.introLabel}
              </p>
              <p className="mt-2 font-display uppercase leading-none text-[clamp(14px,1.3vw,17px)] text-fg/80">
                {c.personName}
              </p>
            </FadeIn>
            <FadeIn delay={0.12}>
              <h1 className="mt-10 font-display uppercase leading-[.9] tracking-[-0.035em] text-[clamp(42px,6.5vw,96px)] text-fg">
                {c.headingLine1}
                <br />
                <span className="text-accent">{c.headingLine2}</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.18}>
              <p className="mt-8 max-w-[460px] text-[clamp(15px,1.4vw,18px)] leading-snug text-fg/75 whitespace-pre-line text-justify [hyphens:auto]">
                {c.description}
              </p>
            </FadeIn>
          </div>
        </ObserveBlock>

        {schools.map((s, i) => (
          <SchoolBlock key={s.id} school={s} index={i} onActive={setActive} />
        ))}

        <ObserveBlock
          index={schools.length}
          onActive={setActive}
          className="lg:snap-start flex min-h-[100dvh] items-center justify-center px-6 py-24 text-center"
        >
          <div
            className="w-full max-w-[560px] rounded-[20px] p-7 md:p-10"
            style={{
              background: 'rgba(243,237,224,.62)',
              border: '1px solid rgba(25,20,13,.1)',
              backdropFilter: 'blur(9px)',
              WebkitBackdropFilter: 'blur(9px)',
            }}
          >
            <FadeIn>
              <p
                className="mb-6 text-[11px] tracking-[.22em] uppercase text-[var(--fg3)]"
                style={{ fontFamily: MONO }}
              >
                {c.outro.label}
              </p>
            </FadeIn>
            <FadeIn delay={0.06}>
              <h2 className="mb-5 font-display uppercase leading-[.95] tracking-[-0.025em] text-[clamp(34px,5vw,60px)] text-fg">
                {c.outro.headingLine1}
                <br />
                <span className="text-accent">{c.outro.headingLine2}</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.12}>
              <p className="mx-auto mb-9 max-w-[440px] text-[clamp(15px,1.4vw,18px)] leading-snug text-fg/70 text-justify [hyphens:auto]">
                {c.outro.description}
              </p>
            </FadeIn>
            <FadeIn delay={0.18}>
              <Link
                href="/#passions"
                className="relative group inline-flex items-center gap-2.5 px-7 py-3.5 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent hover:-translate-y-0.5 hover:bg-accent hover:border-fg/30 active:scale-95 transition-all duration-200"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                {c.outro.cta}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
              </Link>
            </FadeIn>
          </div>
        </ObserveBlock>
      </div>
    </>
  )
}
