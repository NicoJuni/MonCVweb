'use client'

import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn'
import { useLanguage } from '@/lib/language-context'

export default function Skills() {
  const { content } = useLanguage()
  const c = content.skills
  const skills = c.items
  return (
    <section id="skills" className="section-border py-[clamp(96px,10vw,160px)] px-7">
      <div className="max-w-[1500px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] mb-3">
            {c.label}
          </p>
        </FadeIn>
        <FadeIn delay={0.07}>
          <h2 className="font-display uppercase leading-[.95] text-[clamp(40px,5.5vw,84px)] tracking-[-0.025em] mb-3">
            {c.headingLine1}<br />
            <span className="font-serif not-italic normal-case text-accent text-[inherit] leading-[1]">
              {c.headingLine2}
            </span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.13}>
          <p className="font-serif italic text-[clamp(16px,1.4vw,20px)] text-[var(--fg2)] mb-14 max-w-xl">
            {c.subtitle}
          </p>
        </FadeIn>

        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 gap-[18px]"
          staggerDelay={0.07}
        >
          {skills.map((sk) => (
            <StaggerItem key={sk.title}>
              <div
                className="h-full flex flex-col gap-3.5 p-6 md:p-8 rounded-[18px] min-h-[200px] md:min-h-[220px]
                           bg-[var(--card)] backdrop-blur-sm border border-[rgba(25,20,13,.08)]
                           hover:bg-bg2/70 hover:border-[rgba(25,20,13,.16)] transition-all duration-300"
              >
                <div className="w-11 h-11 flex items-center justify-center mb-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={sk.icon}
                    alt={sk.title}
                    className="w-9 h-9 object-contain mix-blend-multiply grayscale-[10%]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="text-[clamp(18px,1.6vw,24px)] font-bold tracking-[-0.018em] leading-tight">
                  {sk.title}
                </h3>

                {sk.desc && (
                  <p className="text-[14px] text-[var(--fg2)] leading-relaxed max-w-[520px]">
                    {sk.desc}
                  </p>
                )}

                {sk.tags && (
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {sk.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] text-[var(--fg2)] bg-[rgba(25,20,13,.04)] border border-[rgba(25,20,13,.08)] px-3.5 py-1.5 rounded-full tracking-[-0.01em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {sk.tools && (
                  <p className="text-[14px] text-[var(--fg2)] mt-auto leading-relaxed">{sk.tools}</p>
                )}

                {sk.langs && (
                  <div className="flex flex-col gap-2.5 mt-auto">
                    {sk.langs.map((l, i) => (
                      <div
                        key={l.name}
                        className={`flex justify-between items-baseline text-[14px] pb-2.5
                          ${i < sk.langs!.length - 1 ? 'border-b border-[var(--line)]' : ''}`}
                      >
                        <span className="font-medium text-fg">{l.name}</span>
                        <span className="font-serif italic text-[13px] text-[var(--fg3)]">{l.level}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
