'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { useI18n } from '@/lib/i18n'
import { Logo } from '@/components/ui/Logo'
import { LangSwitcher } from '@/components/ui/LangSwitcher'

export function Navbar() {
  const { user, logout } = useAuthStore()
  const { count, toggleCart } = useCartStore()
  const { t, lang } = useI18n()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const NAV_LINKS = [
    { label: t.nav.newIn, href: '/collections/new-in' },
    { label: t.nav.summer, href: '/collections/summer-25' },
    { label: t.nav.premiumLight, href: '/collections/premium-light' },
    { label: t.nav.bonanza, href: '/collections/bonanza-satrangi' },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQ.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQ.trim())}`
      setSearchOpen(false)
      setSearchQ('')
    }
  }

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary-500 text-white text-xs py-2">
        <div className="flex items-center justify-around px-4 gap-4">
          <span>{t.announcement.welcome}</span>
          <span className="hidden sm:block">{t.announcement.freeDelivery}</span>
          <span>{t.announcement.sale}</span>
        </div>
      </div>

      <header className={`sticky top-0 z-50 bg-white border-b border-border transition-shadow duration-200 ${scrolled ? 'shadow-md' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

          {/* Left: Search + Lang */}
          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:text-primary-500 transition-colors" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>
            <div className="hidden md:block">
              <LangSwitcher />
            </div>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Logo size="md" />
          </div>

          {/* Right: icons */}
          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden md:flex items-center gap-3">
                <Link href="/account" className="text-sm hover:text-primary-500 transition-colors font-bold">{user.name.split(' ')[0]}</Link>
                {user.role === 'ADMIN' && (
                  <Link href="/admin" className="text-xs bg-primary-500 text-white px-2 py-1">{t.nav.admin}</Link>
                )}
                <button onClick={logout} className="text-sm text-muted hover:text-dark transition-colors">{t.nav.logout}</button>
              </div>
            ) : (
              <Link href="/auth/login" className="hidden md:block text-sm font-bold hover:text-primary-500 transition-colors">{t.nav.login}</Link>
            )}

            {/* Wishlist */}
            <Link href="/wishlist" className="p-2 hover:text-primary-500 transition-colors" aria-label={t.nav.wishlist}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </Link>

            {/* Cart */}
            <button onClick={toggleCart} className="p-2 relative hover:text-primary-500 transition-colors" aria-label={t.nav.cart}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">{count}</span>
              )}
            </button>

            {/* Mobile menu */}
            <button className="md:hidden p-2 hover:text-primary-500 transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Nav links */}
        <nav className="hidden md:flex border-t border-border">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-8 h-10 w-full justify-center">
            {NAV_LINKS.map(link => (
              <Link key={link.href} href={link.href}
                className="text-xs font-bold tracking-widest hover:text-primary-500 transition-colors uppercase">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-border bg-surface">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto px-4 py-3 flex gap-2">
              <input autoFocus type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="flex-1 input-field text-sm" dir={lang === 'ar' ? 'rtl' : 'ltr'} />
              <button type="submit" className="btn-primary text-sm px-4 py-2">{t.common.search}</button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav className="md:hidden border-t border-border bg-white">
            <div className="px-4 py-3 flex flex-col gap-3">
              <div className="pb-2">
                <LangSwitcher />
              </div>
              {NAV_LINKS.map(link => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                  className="text-sm font-bold tracking-widest hover:text-primary-500 py-1 uppercase">
                  {link.label}
                </Link>
              ))}
              <hr className="border-border" />
              {user ? (
                <>
                  <Link href="/account" onClick={() => setMobileOpen(false)} className="text-sm py-1">{t.nav.account}</Link>
                  {user.role === 'ADMIN' && <Link href="/admin" className="text-sm py-1 text-primary-500">{t.nav.admin}</Link>}
                  <button onClick={() => { logout(); setMobileOpen(false) }} className="text-sm text-left py-1">{t.nav.logout}</button>
                </>
              ) : (
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="text-sm py-1">{t.nav.login}</Link>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
