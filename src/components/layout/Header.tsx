import { useState } from 'react'
import { clsx } from 'clsx'
import { GoHomeFill } from 'react-icons/go'
import { Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '#/contexts/ThemeContext'
import { useLanguage } from '#/contexts/LanguageContext'
import type { TranslationKey } from '#/contexts/LanguageContext'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'
import { useLocation } from '@tanstack/react-router'

interface NavLinkItem {
  id: SectionId
  labelKey: TranslationKey
}

const navLinks: NavLinkItem[] = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'experience', labelKey: 'nav.experience' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const { activeSection, scrollToSection } = useActiveSection()

  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const handleScrollToTop = () => {
    scrollToSection('hero')
    setMobileMenuOpen(false)
  }

  const handleScrollToSection = (sectionId: string) => {
    scrollToSection(sectionId as SectionId)
    setMobileMenuOpen(false)
  }

  const handleToggleLanguage = () => {
    setLanguage(language === 'en' ? 'pt' : 'en')
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      <div
        className={clsx(
          'relative z-20',
          'w-full border-b border-border/40 bg-background/80 backdrop-blur-md',
          'transition-colors',
        )}
      >
        <div
          className={clsx(
            'flex h-16 max-w-6xl items-center mx-auto px-4 sm:px-6',
            isHome ? 'justify-between' : 'justify-end',
          )}
        >
          {/* Left: Home Button */}
          {isHome && (
            <div className="flex items-center">
              <button
                type="button"
                onClick={handleScrollToTop}
                aria-label={t('aria.backToTop')}
                aria-current={activeSection === 'hero' ? 'page' : undefined}
                className={clsx(
                  'flex h-9 w-9 items-center justify-center',
                  'rounded-lg border transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  activeSection === 'hero'
                    ? 'border-primary/50 bg-primary/10 text-primary shadow-xs'
                    : 'border-border/60 bg-background/60 text-muted-foreground hover:bg-accent hover:text-foreground',
                )}
              >
                <GoHomeFill className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Center: Desktop Navigation */}
          {isHome && (
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label={t('aria.mainNav')}
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleScrollToSection(link.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={clsx(
                      'relative px-3 py-1.5',
                      'text-sm font-medium transition-colors rounded-md',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isActive
                        ? 'bg-accent/70 text-foreground font-semibold shadow-xs'
                        : 'text-muted-foreground hover:bg-accent/40 hover:text-foreground',
                    )}
                  >
                    {t(link.labelKey)}
                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />
                    )}
                  </button>
                )
              })}
            </nav>
          )}

          {/* Right: Controls & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? t('aria.switchToLight')
                  : t('aria.switchToDark')
              }
              className={clsx(
                'flex h-9 w-9 items-center justify-center',
                'rounded-lg border border-border/60 bg-background/60 text-foreground',
                'transition-colors hover:bg-accent hover:text-accent-foreground',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={handleToggleLanguage}
              aria-label={
                language === 'en'
                  ? t('aria.switchToPortuguese')
                  : t('aria.switchToEnglish')
              }
              className={clsx(
                'flex h-9 items-center gap-1.5',
                'px-2.5',
                'text-xs font-medium text-foreground',
                'rounded-lg border border-border/60 bg-background/60',
                'transition-colors hover:bg-accent hover:text-accent-foreground',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              )}
            >
              <Globe className="h-4 w-4" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Mobile Hamburger Button */}
            {isHome && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={
                  mobileMenuOpen ? t('aria.closeMenu') : t('aria.openMenu')
                }
                aria-expanded={mobileMenuOpen}
                className={clsx(
                  'flex h-9 w-9 items-center justify-center md:hidden',
                  'rounded-lg border border-border/60 bg-background/60 text-foreground',
                  'transition-colors hover:bg-accent hover:text-accent-foreground',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                )}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className={clsx(
            'absolute top-full left-0 z-10 w-full md:hidden',
            'border-b border-border/40 bg-background/80 backdrop-blur-md',
            'px-4 py-4 shadow-lg transition-colors',
            'animate-in slide-in-from-top-2 duration-200',
          )}
        >
          <nav className="flex flex-col gap-2" aria-label={t('aria.mobileNav')}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleScrollToSection(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={clsx(
                    'flex w-full items-center justify-between',
                    'px-3 py-2',
                    'text-left text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground',
                  )}
                >
                  <span>{t(link.labelKey)}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </button>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
