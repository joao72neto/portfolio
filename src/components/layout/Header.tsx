import { useState } from 'react'
import { clsx } from 'clsx'
import { GoHomeFill } from 'react-icons/go'
import { Globe, Menu, Moon, Monitor, Sun, X } from 'lucide-react'
import { useTheme } from '#/contexts/ThemeContext'
import type { Theme } from '#/contexts/ThemeContext'
import { useLanguage } from '#/contexts/LanguageContext'
import type { Language } from '#/contexts/LanguageContext'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'
import { Dropdown } from '#/components/ui/Dropdown'
import type { DropdownOption } from '#/components/ui/Dropdown'

const navLinks = [
  { id: 'about', labelEn: 'About', labelPt: 'Sobre' },
  { id: 'projects', labelEn: 'Projects', labelPt: 'Projetos' },
  { id: 'experience', labelEn: 'Experience', labelPt: 'Experiência' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { language, setLanguage } = useLanguage()
  const { activeSection, scrollToSection } = useActiveSection()

  const handleScrollToTop = () => {
    scrollToSection('hero')
    setMobileMenuOpen(false)
  }

  const handleScrollToSection = (sectionId: string) => {
    scrollToSection(sectionId as SectionId)
    setMobileMenuOpen(false)
  }

  const themeOptions: DropdownOption<Theme>[] = [
    {
      label: language === 'pt' ? 'Claro' : 'Light',
      value: 'light',
      icon: <Sun className="h-3.5 w-3.5" />,
    },
    {
      label: language === 'pt' ? 'Escuro' : 'Dark',
      value: 'dark',
      icon: <Moon className="h-3.5 w-3.5" />,
    },
    {
      label: language === 'pt' ? 'Sistema' : 'System',
      value: 'system',
      icon: <Monitor className="h-3.5 w-3.5" />,
    },
  ]

  const languageOptions: DropdownOption<Language>[] = [
    {
      label: 'English',
      value: 'en',
    },
    {
      label: 'Português',
      value: 'pt',
    },
  ]

  const currentThemeIcon =
    theme === 'light' ? (
      <Sun className="h-3.5 w-3.5" />
    ) : theme === 'dark' ? (
      <Moon className="h-3.5 w-3.5" />
    ) : (
      <Monitor className="h-3.5 w-3.5" />
    )

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 w-full',
        'border-b border-border/40 bg-background/80 backdrop-blur-md transition-colors',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Home Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label={language === 'pt' ? 'Voltar ao topo' : 'Back to top'}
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

        {/* Center: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label={
            language === 'pt' ? 'Navegação principal' : 'Main navigation'
          }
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
                {language === 'pt' ? link.labelPt : link.labelEn}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right: Controls & Mobile Hamburger */}
        <div className="flex items-center gap-2">
          {/* Theme Dropdown */}
          <Dropdown
            value={theme}
            options={themeOptions}
            onChange={setTheme}
            triggerIcon={currentThemeIcon}
            ariaLabel={language === 'pt' ? 'Selecionar tema' : 'Select theme'}
          />

          {/* Language Dropdown */}
          <Dropdown
            value={language}
            options={languageOptions}
            onChange={setLanguage}
            triggerIcon={<Globe className="h-3.5 w-3.5" />}
            ariaLabel={
              language === 'pt' ? 'Selecionar idioma' : 'Select language'
            }
          />

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen
                ? language === 'pt'
                  ? 'Fechar menu'
                  : 'Close menu'
                : language === 'pt'
                  ? 'Abrir menu'
                  : 'Open menu'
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
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className={clsx(
            'absolute top-full left-0 w-full md:hidden',
            'border-b border-border/40 bg-background/80 backdrop-blur-md shadow-lg transition-colors',
            'px-4 py-4',
            'animate-in slide-in-from-top-2 duration-200',
          )}
        >
          <nav
            className="flex flex-col gap-2"
            aria-label={
              language === 'pt' ? 'Navegação mobile' : 'Mobile navigation'
            }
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
                    'flex w-full items-center justify-between',
                    'px-3 py-2',
                    'text-left text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-foreground hover:bg-accent hover:text-accent-foreground',
                  )}
                >
                  <span>{language === 'pt' ? link.labelPt : link.labelEn}</span>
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
