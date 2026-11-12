import { useState } from 'react'
import { GoHomeFill } from 'react-icons/go'
import { Globe, Menu, Moon, Monitor, Sun, X } from 'lucide-react'
import { useTheme } from '#/contexts/ThemeContext'
import type { Theme } from '#/contexts/ThemeContext'
import { useLanguage } from '#/contexts/LanguageContext'
import type { Language } from '#/contexts/LanguageContext'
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

  const getScrollBehavior = (): ScrollBehavior => {
    if (typeof window === 'undefined') return 'smooth'
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    return prefersReducedMotion ? 'auto' : 'smooth'
  }

  const handleScrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: getScrollBehavior(),
      })
    }
    setMobileMenuOpen(false)
  }

  const handleScrollToSection = (sectionId: string) => {
    if (typeof window !== 'undefined') {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({
          behavior: getScrollBehavior(),
        })
      }
    }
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
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Home Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label={language === 'pt' ? 'Voltar ao topo' : 'Back to top'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <GoHomeFill className="h-5 w-5" />
          </button>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label={
            language === 'pt' ? 'Navegação principal' : 'Main navigation'
          }
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleScrollToSection(link.id)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-2 py-1"
            >
              {language === 'pt' ? link.labelPt : link.labelEn}
            </button>
          ))}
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-foreground md:hidden transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
        <div className="border-b border-border/40 bg-background/95 px-4 py-4 backdrop-blur-md md:hidden animate-in slide-in-from-top duration-200">
          <nav
            className="flex flex-col gap-2"
            aria-label={
              language === 'pt' ? 'Navegação mobile' : 'Mobile navigation'
            }
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleScrollToSection(link.id)}
                className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {language === 'pt' ? link.labelPt : link.labelEn}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
