'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import en from '@/i18n/en'
import ar from '@/i18n/ar'
import type { Translations } from '@/i18n/en'

type Lang = 'en' | 'ar'

interface LangContextType {
  lang: Lang
  t: Translations
  setLang: (l: Lang) => void
  isRTL: boolean
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  t: en,
  setLang: () => {},
  isRTL: false,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('lang') as Lang
    if (saved === 'ar' || saved === 'en') {
      setLangState(saved)
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = saved
    }
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = l
  }

  const t = lang === 'ar' ? ar : en
  const isRTL = lang === 'ar'

  return (
    <LangContext.Provider value={{ lang, t, setLang, isRTL }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
