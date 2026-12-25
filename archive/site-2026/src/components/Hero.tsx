'use client'

import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export default function Hero() {
  const { content } = useLanguage()
  const c = content.hero
  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20 pb-20"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="max-w-7xl mx-auto w-full"
      >
        {/* Mono label */}
        <motion.p
          variants={item}
          className="font-mono text-[11px] tracking-[.14em] uppercase text-[var(--fg3)] mb-8"
        >
          {c.label}
        </motion.p>

        {/* Display name */}
        <motion.div
          variants={item}
          className="font-display uppercase leading-[.95] text-[clamp(40px,7.5vw,112px)] select-none tracking-[-0.028em]"
        >
          <div>{c.firstName}</div>
          <div className="text-accent">{c.lastName}</div>
        </motion.div>

        {/* Divider */}
        <motion.div
          variants={item}
          className="w-full h-px bg-[var(--line)] my-12"
        />

        {/* Bottom row: tagline left, CTAs right */}
        <motion.div
          variants={item}
          className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
        >
          <div>
            <p className="text-[clamp(16px,1.5vw,20px)] text-fg/80 max-w-[480px] leading-snug tracking-[-0.018em]">
              {c.tagline}
            </p>
            <p className="font-mono text-[11px] tracking-[.1em] uppercase text-[var(--fg3)] mt-3">
              {c.subTagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 flex-shrink-0 w-full sm:w-auto">
            <Link
              href="#experiences"
              className="relative group inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3.5 bg-fg text-bg font-mono text-[11px] tracking-[.1em] uppercase rounded-full border border-transparent
                         hover:-translate-y-0.5 hover:bg-accent hover:border-fg/30 active:scale-95 transition-all duration-200"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
              {c.ctas.experiences}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
            </Link>
            <Link
              href="#contact"
              className="relative group inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3.5 bg-accent/[.04] text-fg font-mono text-[11px] tracking-[.1em] uppercase
                         border border-accent/20 rounded-full
                         hover:bg-accent/[.0] hover:border-accent/40 active:scale-95 transition-all duration-300"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
              {c.ctas.contact}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
            </Link>
            <a
              href="/assets/Resume_Nicolas_Jan_Correia_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex w-full sm:w-auto justify-center items-center gap-2 px-7 py-3.5 bg-accent/[.04] text-fg font-mono text-[11px] tracking-[.1em] uppercase
                         border border-accent/20 rounded-full
                         hover:bg-accent/[.0] hover:border-accent/40 active:scale-95 transition-all duration-300"
            >
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
              {c.ctas.cv}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 ease-in-out" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
