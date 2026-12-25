'use client'

import Link from 'next/link'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn'
import { BorderBeam } from '@/components/ui/border-beam'
import { useLanguage } from '@/lib/language-context'

export default function Formation() {
  const { content } = useLanguage()
  const c = content.formation
  const formations = c.items
  return (
    <section id="parcours" className="section-border py-[clamp(96px,10vw,160px)] px-7">
      <div className="max-w-[1500px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] mb-3">
            {c.label}
          </p>
        </FadeIn>
        <FadeIn delay={0.07}>
          <h2 className="font-display uppercase leading-[.95] tracking-[-0.025em] text-[clamp(40px,5.5vw,84px)] mb-10">
            {c.headingLine1}<br />
            <span className="text-accent">{c.headingLine2}</span>
          </h2>
        </FadeIn>

        {/* CTA → page Parcours détaillée */}
        <FadeIn delay={0.12}>
          <Link
            href="/parcours"
            className="relative group inline-flex items-center gap-2.5 px-7 py-3.5 mb-16 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent
                       hover:-translate-y-0.5 hover:bg-accent hover:border-fg/30 active:scale-95 transition-all duration-200"
          >
            <BorderBeam size={60} duration={6} borderWidth={1.5} colorFrom="#d96b2c" colorTo="#ffaa40" />
            <BorderBeam size={60} duration={6} borderWidth={1.5} delay={3} colorFrom="#d96b2c" colorTo="#ffaa40" />
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
            {c.cta}
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
          </Link>
        </FadeIn>

        <StaggerContainer className="flex flex-col" staggerDelay={0.09}>
          {formations.map((f, i) => (
            <StaggerItem key={f.name}>
              <Link
                href={f.href}
                aria-label={`Voir le détail · ${f.name}`}
                className={`flex flex-wrap md:flex-nowrap items-center gap-x-4 gap-y-2 md:gap-10 py-7 transition-colors duration-200 hover:bg-bg2/50 rounded-xl px-2 -mx-2 cursor-pointer group
                  ${i < formations.length - 1 ? 'border-b border-[rgba(25,20,13,.08)]' : ''}`}
              >
                <span className="font-mono text-[11px] tracking-[.1em] uppercase text-[var(--fg3)] basis-full md:basis-auto min-w-0 md:min-w-[100px] shrink-0">
                  {f.years}
                </span>
                <div className="w-12 md:w-16 shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.logo}
                    alt={f.name}
                    className="h-9 md:h-10 w-auto max-w-[48px] md:max-w-[64px] object-contain mix-blend-multiply"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[clamp(15px,1.3vw,18px)] leading-tight mb-1">{f.name}</p>
                  <p className="text-[13px] text-[var(--fg2)]">{f.detail}</p>
                </div>
                <span
                  aria-hidden
                  className="font-mono text-[11px] text-[var(--fg3)] opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all duration-200 -translate-x-1 group-hover:translate-x-0 shrink-0"
                >
                  →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
