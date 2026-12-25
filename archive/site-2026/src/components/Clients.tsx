'use client'

import { FadeIn } from '@/components/ui/FadeIn'
import { useLanguage } from '@/lib/language-context'

type Logo = { src: string; alt: string; height: string }

// Hauteurs calibrées individuellement pour un poids visuel équivalent
// (les wordmarks larges paraissent plus petits, les blocs carrés plus grands).
const LOGOS: Logo[] = [
  { src: '/assets/logos/adidas.png',        alt: 'adidas',                                 height: 'h-10 md:h-12' },
  { src: '/assets/logos/Logo Decathlon.png',alt: 'Decathlon',                              height: 'h-12 md:h-14' },
  { src: '/assets/logos/lacoste logo.png',  alt: 'Lacoste',                                height: 'h-11 md:h-13' },
  { src: '/assets/logos/Logo Roland garros sans fond.png', alt: 'Roland-Garros',           height: 'h-11 md:h-14' },
  { src: '/assets/logos/Logo M6 sans fond.png',  alt: 'M6 Publicité',                      height: 'h-10 md:h-12' },
  { src: '/assets/logos/sportfive.jpg',     alt: 'Sportfive',                              height: 'h-10 md:h-12' },
  { src: '/assets/logos/essec.png',         alt: 'ESSEC Business School',                  height: 'h-11 md:h-13' },
  { src: '/assets/logos/dauphine-psl.png',  alt: 'Université Paris-Dauphine — PSL',        height: 'h-10 md:h-12' },
  { src: '/assets/logos/Logo CBS sans fond.png', alt: 'Copenhagen Business School',        height: 'h-9  md:h-11' },
]

export default function Clients() {
  const { content } = useLanguage()
  const c = content.clients
  // Duplication × 2 pour un défilement parfaitement bouclé avec translateX(-50%)
  const loop = [...LOGOS, ...LOGOS]

  return (
    <section
      id="rencontres"
      aria-label="Les marques, terrains et écoles avec lesquels j'ai appris"
      className="section-border py-[clamp(64px,7vw,104px)]"
    >
      <FadeIn>
        <p className="px-7 max-w-[900px] mx-auto text-center text-fg leading-snug mb-12 md:mb-16 text-[clamp(20px,2.2vw,30px)] font-serif italic tracking-[-0.012em]">
          {c.taglinePre}<span className="text-accent">{c.taglineAccent}</span>{c.taglinePost}
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        {/* bg explicite = substrat pour mix-blend-multiply (sinon les PNG/JPG à fond blanc le restent) */}
        <div className="relative bg-[var(--color-bg)]" style={{ isolation: 'isolate' }}>
          <div className="overflow-hidden">
            <div className="logos-animate flex items-center gap-16 md:gap-24 w-max">
              {loop.map((logo, i) => (
                <div
                  key={`${logo.alt}-${i}`}
                  className="shrink-0 flex items-center justify-center h-16 md:h-20"
                  aria-hidden={i >= LOGOS.length ? true : undefined}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`${logo.height} w-auto object-contain mix-blend-multiply`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[var(--color-bg)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[var(--color-bg)] to-transparent" />
        </div>
      </FadeIn>
    </section>
  )
}
