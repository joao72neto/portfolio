import { LuLinkedin, LuPhone, LuMail } from 'react-icons/lu'
import { useLocation } from '@tanstack/react-router'
import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import { useIsDesktop } from '#/hooks/useIsDesktop'

export function Footer() {
  const { t } = useLanguage()
  const { pathname } = useLocation()

  const { activeSection } = useActiveSection()
  const isHome = pathname === '/'
  const isExperience = activeSection === 'experience'
  const isDesktop = useIsDesktop()

  const contactLinkClasses = clsx(
    'flex items-center gap-1.5',
    'transition-colors hover:text-foreground',
  )

  return (
    <footer
      className={clsx(
        'w-full py-10',
        isHome && isDesktop && isExperience && 'snap-end',
        'border-t border-border/40 bg-background',
        'transition-colors',
      )}
    >
      <div
        className={clsx(
          'mx-auto flex max-w-6xl flex-col items-center justify-between gap-6',
          'px-4 sm:flex-row sm:px-6',
        )}
      >
        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © 2026 João Salvador Neto. {t('footer.allRightsReserved')}
        </p>

        {/* Contact info placeholders */}
        <div
          className={clsx(
            'flex flex-wrap items-center justify-center gap-6',
            'text-xs text-muted-foreground',
          )}
        >
          <a
            href="https://www.linkedin.com/in/jo%C3%A3o-salvador-neto-927086229/"
            target="_blank"
            rel="noopener noreferrer"
            className={contactLinkClasses}
          >
            <LuLinkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a href="mailto:joao72neto@gmail.com" className={contactLinkClasses}>
            <LuMail className="h-4 w-4" />
            <span>joao72neto@gmail.com</span>
          </a>

          <a href="tel:+5511930935571" className={contactLinkClasses}>
            <LuPhone className="h-4 w-4" />
            <span>+55 (11) 93093-5571</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
