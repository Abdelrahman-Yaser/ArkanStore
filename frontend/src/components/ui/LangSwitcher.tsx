'use client'

import { useI18n } from '@/lib/i18n'

export function LangSwitcher() {
  const { lang, setLang } = useI18n()
  return (
    <div className="flex items-center border border-border overflow-hidden text-xs font-bold">
      <button
        onClick={() => setLang('en')}
        className={`px-2.5 py-1.5 transition-colors ${lang === 'en' ? 'bg-primary-500 text-white' : 'text-muted hover:text-dark'}`}
        aria-label="Switch to English"
      >EN</button>
      <div className="w-px h-4 bg-border" />
      <button
        onClick={() => setLang('ar')}
        className={`px-2.5 py-1.5 transition-colors ${lang === 'ar' ? 'bg-primary-500 text-white' : 'text-muted hover:text-dark'}`}
        aria-label="التبديل للعربية"
      >ع</button>
    </div>
  )
}
