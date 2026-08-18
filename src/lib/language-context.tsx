'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { content as fr } from '@/lib/content'
import { content as en } from '@/lib/content.en'

export type Lang = 'fr' | 'en'

type LanguageCtx = {
  lang: Lang
  toggleLang: () => void
  content: typeof fr
}

const CONTENT_BY_LANG = { fr, en }

const LanguageContext = createContext<LanguageCtx>({
  lang: 'fr',
  toggleLang: () => {},
  content: fr,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  useEffect(() => {
    const stored = window.localStorage.getItem('lang')
    if (stored === 'en' || stored === 'fr') setLang(stored)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('lang', lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'))

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, content: CONTENT_BY_LANG[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
