'use client'

import { FadeIn } from '@/components/ui/FadeIn'
import { TextRevealByWord } from '@/components/ui/text-reveal'
import { useLanguage } from '@/lib/language-context'

export default function Manifesto() {
  const { content } = useLanguage()
  const c = content.manifesto
  return (
    <section id="manifeste" className="py-[clamp(96px,10vw,160px)] px-7">
      <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_4fr_1fr] gap-5 items-start">

        <FadeIn>
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] pt-4">
            {c.label}
          </p>
        </FadeIn>

        <TextRevealByWord text={c.text} />

        <FadeIn delay={0.18} className="hidden md:block">
          <p className="font-mono text-[11px] tracking-[.08em] uppercase text-[var(--fg3)] pt-4 text-right">
            {c.signatureLine1}<br />
          </p>
        </FadeIn>

      </div>
    </section>
  )
}
