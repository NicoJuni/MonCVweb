'use client'

import Link from 'next/link'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn'
import { BorderBeam } from '@/components/ui/border-beam'
import { useLanguage } from '@/lib/language-context'

export default function Experiences() {
  const { content } = useLanguage()
  const c = content.experiences
  const experiences = c.items
  return (
    <section id="experiences" className="section-border pt-[clamp(96px,10vw,160px)] pb-[clamp(60px,6vw,96px)]">
      {/* Header */}
      <div className="px-7 mb-14 max-w-[1500px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] mb-3">
            {c.label}
          </p>
        </FadeIn>
        <div className="flex justify-between items-end gap-10 flex-wrap">
          <FadeIn delay={0.06}>
            <h2 className="font-display uppercase leading-[.95] text-[clamp(40px,5.5vw,84px)] tracking-[-0.025em]">
              {c.headingLine1}<br />
              <span className="text-accent">{c.headingLine2}</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="max-w-[420px] text-fg/80 text-[clamp(15px,1.4vw,18px)] pb-4 md:pb-14 leading-snug tracking-[-0.018em] whitespace-pre-line text-justify [hyphens:auto]">
              {c.description}
            </p>
          </FadeIn>
        </div>

        {/* CTA → page Expériences détaillée */}
        <FadeIn delay={0.16}>
          <Link
            href="/experiences"
            className="relative group inline-flex items-center gap-2.5 px-7 py-3.5 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent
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
      </div>

      {/* Cards grid */}
      <StaggerContainer
        className="grid grid-cols-1 md:grid-cols-2 gap-5 px-7 max-w-[1500px] mx-auto"
        staggerDelay={0.07}
      >
        {experiences.map((exp) => (
          <StaggerItem
            key={exp.company + exp.role}
            className={exp.future ? 'md:col-span-2' : ''}
          >
            <Link
              href={`/experiences#${exp.id}`}
              aria-label={`Voir le détail · ${exp.company} — ${exp.role}`}
              className={`h-full flex flex-col gap-[18px] p-6 md:p-9 rounded-[18px]
                bg-[var(--card)] backdrop-blur-sm border transition-all duration-300
                hover:-translate-y-1 hover:shadow-brand-lg group cursor-pointer
                ${exp.future
                  ? 'border-dashed border-[rgba(25,20,13,.15)]'
                  : 'border-[rgba(25,20,13,.08)] hover:border-[rgba(25,20,13,.18)]'
                }`}
            >
              {/* Head */}
              <div className="flex items-center justify-between gap-4 pb-[18px] border-b border-[rgba(25,20,13,.08)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="h-9 w-auto max-w-[120px] object-contain mix-blend-multiply grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className={`font-mono text-[10px] tracking-[.08em] uppercase px-3 py-1 rounded-full
                    ${exp.future ? 'bg-accent text-white' : 'bg-[rgba(25,20,13,.06)] text-fg border border-[rgba(25,20,13,.08)]'}`}
                >
                  {exp.type}
                </span>
              </div>

              {/* Meta */}
              <p className="font-mono text-[11px] tracking-[.1em] uppercase text-[var(--fg3)]">
                {exp.years}
              </p>

              {/* Title */}
              <div>
                <p className="font-mono text-[11px] tracking-[.12em] uppercase text-accent mb-1">
                  {exp.company}
                </p>
                <h3 className="font-display uppercase leading-none text-[clamp(20px,2.2vw,30px)]">
                  {exp.role}
                </h3>
              </div>

              {/* Summary */}
              <p className="text-[14px] text-[var(--fg2)] leading-relaxed">{exp.summary}</p>

              {/* Points */}
              <ul className="flex flex-col gap-2 mt-1">
                {exp.points.map((pt, i) => (
                  <li key={i} className="text-[13px] text-[var(--fg2)] leading-snug pl-4 relative">
                    <span className="absolute left-0 text-accent text-[11px] top-0">—</span>
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Affordance "voir le détail" */}
              <span className="mt-auto pt-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[.12em] uppercase text-[var(--fg3)] group-hover:text-accent transition-colors duration-200">
                {c.cardCta}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
