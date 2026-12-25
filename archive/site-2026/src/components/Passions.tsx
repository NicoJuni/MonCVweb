'use client'

import Link from 'next/link'
import { Mic } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn'
import { BorderBeam } from '@/components/ui/border-beam'
import { useLanguage } from '@/lib/language-context'
import { responsivePhoto } from '@/lib/photo-srcset'

export default function Passions() {
  const { content } = useLanguage()
  const c = content.passions
  const blocks = c.items
  return (
    <section
      id="passions"
      className="section-border px-7 py-[clamp(96px,10vw,160px)]"
    >
      <div className="max-w-[1500px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] mb-3">
            {c.label}
          </p>
        </FadeIn>

        <FadeIn delay={0.07}>
          <h2 className="font-display uppercase leading-[.95] text-[clamp(40px,5.5vw,84px)] tracking-[-0.025em] mb-3">
            {c.headingLine1}
            <br />
            <span className="font-serif not-italic normal-case text-accent text-[inherit] leading-[1]">
              {c.headingLine2}
            </span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.13}>
          <p className="max-w-[520px] text-fg/80 text-[clamp(15px,1.4vw,18px)] leading-snug tracking-[-0.018em] mb-8">
            {c.description}
          </p>
        </FadeIn>

        {/* CTA → page Passions détaillée (miroir de la section Expériences) */}
        <FadeIn delay={0.16}>
          <Link
            href="/passions"
            className="relative group inline-flex items-center gap-2.5 px-7 py-3.5 mb-14 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent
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

        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          staggerDelay={0.08}
        >
          {blocks.map((b) => (
            <StaggerItem key={b.id}>
              <Link
                href={`/passions#${b.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-bg border border-[rgba(25,20,13,.08)]
                           hover:-translate-y-1 hover:shadow-brand-md hover:border-[rgba(217,107,44,.30)] transition-all duration-300"
              >
                {/* Visuel */}
                <div className="aspect-[4/3] overflow-hidden bg-bg2 flex items-center justify-center shrink-0">
                  {b.visual === 'photo' && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      {...responsivePhoto(b.src)}
                      alt={b.title}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  {b.visual === 'icon' && (
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(217,107,44,.08)] text-accent transition-transform duration-500 group-hover:scale-[1.06]">
                      <Mic size={32} />
                    </span>
                  )}
                </div>

                {/* Corps */}
                <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
                  <span className="font-mono text-[11px] tracking-[.2em] uppercase text-accent">
                    {b.num}
                  </span>
                  <h3 className="font-display uppercase leading-none tracking-[-0.018em] text-[clamp(22px,2vw,30px)]">
                    {b.title}
                  </h3>
                  <p className="text-[14px] text-[var(--fg2)] leading-relaxed">
                    {b.desc}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[.16em] uppercase text-[var(--fg3)] group-hover:text-accent transition-colors duration-200">
                    {c.cardCta}
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
