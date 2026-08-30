'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Briefcase, Compass, GraduationCap, House, Mail } from 'lucide-react'

import { useLanguage } from '@/lib/language-context'

type Pos = { left: number; width: number; opacity: number }

/* Mobile · sous 768px les libellés sont masqués faute de place : la pilule
 * n'affichait plus que « 00 01 02 03 04 », illisible pour un visiteur.
 * Une icône par destination rétablit le sens sans élargir la pilule.
 * Au-delà de 768px, rien ne change : l'icône est masquée (`md:hidden`) et
 * le couple numéro + libellé reprend exactement sa place d'origine. */
const NAV_ICONS: Record<string, typeof House> = {
  top: House,
  experiences: Briefcase,
  parcours: GraduationCap,
  passions: Compass,
  contact: Mail,
}

export default function Nav() {
  const pathname = usePathname()
  const onSubpage = pathname !== '/'
  const { lang, toggleLang, content } = useLanguage()
  const baseLinks = content.nav.links

  const links = baseLinks.map((l) => {
    if (l.hash === 'experiences') return { ...l, href: '/experiences' }
    if (l.hash === 'parcours') return { ...l, href: '/parcours' }
    if (l.hash === 'passions') return { ...l, href: '/passions' }
    if (l.hash === 'top') return { ...l, href: onSubpage ? '/' : '#top' }
    return { ...l, href: onSubpage ? `/#${l.hash}` : `#${l.hash}` }
  })

  const [visible, setVisible] = useState(false)
  const [position, setPosition] = useState<Pos>({ left: 0, width: 0, opacity: 0 })

  const tabsRef = useRef<Record<string, HTMLLIElement | null>>({})

  useEffect(() => {
    // Sur sous-page : nav toujours visible. Sur home : reveal après l'intro.
    if (onSubpage) {
      setVisible(true)
      return
    }
    const onScroll = () => {
      const intro = document.getElementById('intro')
      const hero = document.getElementById('top')
      const introH = intro?.offsetHeight ?? 0
      const heroH = hero?.offsetHeight ?? window.innerHeight
      const threshold = introH + heroH * 0.8
      setVisible(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onSubpage])

  const moveTo = (href: string) => {
    const el = tabsRef.current[href]
    if (!el) return
    setPosition({
      left: el.offsetLeft,
      width: el.getBoundingClientRect().width,
      opacity: 1,
    })
  }

  return (
    <nav
      className={`fixed top-3.5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 transition-all duration-500
                 ${visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'}`}
    >
      <ul
        className="relative flex w-fit rounded-full p-0.5 isolate backdrop-blur-xl"
        onMouseLeave={() => setPosition((p) => ({ ...p, opacity: 0 }))}
        style={{
          backgroundColor: 'color-mix(in srgb, var(--color-fg) 78%, transparent)',
          boxShadow:
            '0 8px 28px rgba(0,0,0,.28), 0 2px 8px rgba(0,0,0,.18), inset 0 0 0 1px color-mix(in srgb, var(--color-accent) 50%, transparent)',
        }}
      >
        {links.map(({ href, hash, num, label }) => {
          const Icon = NAV_ICONS[hash]
          return (
            <li
              key={label}
              ref={(el) => {
                tabsRef.current[href] = el
              }}
              onMouseEnter={() => moveTo(href)}
              className="relative z-10"
            >
              <Link
                href={href}
                aria-label={label}
                className="flex cursor-pointer items-center gap-1.5 px-3.5 py-2.5 text-[10.5px] uppercase text-white mix-blend-difference md:px-4 md:py-2 md:text-[12px] tracking-[.08em]"
              >
                {/* Mobile : icône seule — desktop : numéro + libellé (inchangé) */}
                {Icon && (
                  <Icon
                    aria-hidden
                    className="h-4 w-4 md:hidden"
                    strokeWidth={1.75}
                  />
                )}
                <em className="not-italic text-[9px] tracking-[.12em] opacity-75 hidden md:inline">
                  {num}
                </em>
                <span className="hidden md:inline">{label}</span>
              </Link>
            </li>
          )
        })}

        <motion.li
          animate={position}
          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
          className="absolute z-0 h-9 rounded-full"
          style={{ backgroundColor: 'var(--color-accent)' }}
        />
      </ul>

      <button
        type="button"
        onClick={toggleLang}
        aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
        className="cursor-pointer rounded-full px-3.5 py-2.5 md:px-4 md:py-2 text-[10.5px] md:text-[12px] font-mono uppercase tracking-[.08em] text-white/70 hover:text-white backdrop-blur-xl transition-colors duration-200"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--color-fg) 78%, transparent)',
          boxShadow:
            '0 8px 28px rgba(0,0,0,.28), 0 2px 8px rgba(0,0,0,.18), inset 0 0 0 1px color-mix(in srgb, var(--color-accent) 50%, transparent)',
        }}
      >
        {lang === 'fr' ? 'EN' : 'FR'}
      </button>
    </nav>
  )
}
