'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { en } from './en'
import { ar } from './ar'

type Lang = 'en' | 'ar'
type Translations = typeof en

interface I18nContextType {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
  isRTL: boolean
}

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  t: en,
  setLang: () => {},
  isRTL: false,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('arrkan_lang') as Lang
    if (saved === 'ar' || saved === 'en') {
      setLangState(saved)
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = saved
    }
  }, [])

  const setLang = (newLang: Lang) => {
    setLangState(newLang)
    localStorage.setItem('arrkan_lang', newLang)
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = newLang
  }

  const t = lang === 'ar' ? ar : en

  return (
    <I18nContext.Provider value={{ lang, t, setLang, isRTL: lang === 'ar' }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
