'use client'

import { FadeIn } from '@/components/ui/FadeIn'
import { BorderBeam } from '@/components/ui/border-beam'
import { useLanguage } from '@/lib/language-context'

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export default function Contact() {
  const { content } = useLanguage()
  const c = content.contact
  return (
    <section id="contact" className="section-border py-[clamp(56px,7vw,96px)] px-7">
      <div className="max-w-[960px] mx-auto">

        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] mb-3">
            {c.label}
          </p>
        </FadeIn>

        <FadeIn delay={0.07}>
          <div className="relative overflow-hidden rounded-card bg-bg2/40 backdrop-blur-sm p-8 md:p-12 shadow-brand">
            <BorderBeam
              size={140}
              duration={9}
              borderWidth={1.5}
              colorFrom="#d96b2c"
              colorTo="#ffaa40"
            />
            <BorderBeam
              size={140}
              duration={9}
              borderWidth={1.5}
              delay={4.5}
              colorFrom="#d96b2c"
              colorTo="#ffaa40"
            />

            <h2 className="font-display uppercase leading-[.95] tracking-[-0.025em] text-[clamp(40px,5.5vw,84px)] mb-10">
              {c.headingLine1} <span className="text-accent">{c.headingLine2}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 mb-10">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[.12em] uppercase text-[var(--fg3)]">
                  {c.emailLabel}
                </span>
                <a
                  href={`mailto:${c.email}`}
                  className="text-[clamp(15px,1.4vw,18px)] font-medium text-fg hover:text-accent transition-colors duration-200"
                >
                  {c.email}
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] tracking-[.12em] uppercase text-[var(--fg3)]">
                  {c.phoneLabel}
                </span>
                <a
                  href={c.phoneHref}
                  className="text-[clamp(15px,1.4vw,18px)] font-medium text-fg hover:text-accent transition-colors duration-200"
                >
                  {c.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={c.cvPath}
                download
                className="relative group inline-flex items-center justify-center gap-2 px-5 py-3 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase font-medium rounded-full border border-transparent
                           hover:bg-accent hover:border-fg/30 hover:-translate-y-px active:scale-95 transition-all duration-200"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                {c.ctaCv} <span>↓</span>
                <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
              </a>
              <a
                href={c.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0A66C2] text-white font-mono text-[11px] tracking-[.1em] uppercase font-medium rounded-full border border-transparent
                           hover:bg-[#004182] hover:border-white/30 hover:-translate-y-px active:scale-95 transition-all duration-200"
              >
                <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
                <LinkedInIcon className="w-4 h-4" />
                {c.ctaLinkedin} <span>↗</span>
                <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-10 pt-6 border-t border-[rgba(25,20,13,.08)]">
            <span className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)]">
              {c.footerLeft}
            </span>
            <span className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)]">
              {c.footerRight}
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
