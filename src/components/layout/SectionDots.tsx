import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'

interface SectionInfo {
  id: SectionId
  labelPt: string
  labelEn: string
}

const SECTIONS: SectionInfo[] = [
  { id: 'hero', labelPt: 'Início', labelEn: 'Home' },
  { id: 'about', labelPt: 'Sobre', labelEn: 'About' },
  { id: 'projects', labelPt: 'Projetos', labelEn: 'Projects' },
  { id: 'experience', labelPt: 'Experiência', labelEn: 'Experience' },
]

export function SectionDots() {
  const { language } = useLanguage()
  const { activeSection, scrollToSection } = useActiveSection()

  const isPt = language === 'pt'

  return (
    <nav
      aria-label={isPt ? 'Indicador de seções' : 'Section indicator'}
      className={clsx(
        'fixed right-6 top-1/2 -translate-y-1/2 z-40',
        'hidden md:flex flex-col items-center gap-3',
        'p-2 rounded-full',
        'border border-border/50 bg-background/60 backdrop-blur-md shadow-sm',
        'transition-colors',
      )}
    >
      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id
        const sectionLabel = isPt ? section.labelPt : section.labelEn
        const ariaLabel = isPt
          ? `Ir para seção ${sectionLabel}`
          : `Scroll to ${sectionLabel} section`

        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            aria-label={ariaLabel}
            aria-current={isActive ? 'true' : undefined}
            className={clsx(
              'group relative flex items-center justify-center',
              'p-1.5 rounded-full',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            )}
          >
            {/* Tooltip on hover */}
            <span
              className={clsx(
                'pointer-events-none absolute right-full mr-3',
                'px-2 py-1',
                'whitespace-nowrap text-xs font-medium text-popover-foreground',
                'rounded-md border border-border/50 bg-popover shadow-md',
                'opacity-0 transition-opacity group-hover:opacity-100',
              )}
            >
              {sectionLabel}
            </span>

            {/* Dot indicator */}
            <span
              className={clsx(
                'block rounded-full transition-all duration-300',
                isActive
                  ? 'h-6 w-2.5 bg-primary shadow-sm shadow-primary/30'
                  : 'h-2.5 w-2.5 bg-muted-foreground/40 hover:bg-muted-foreground/80',
              )}
            />
          </button>
        )
      })}
    </nav>
  )
}
