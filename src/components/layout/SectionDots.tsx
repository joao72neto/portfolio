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
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3 rounded-full border border-border/50 bg-background/60 p-2 backdrop-blur-md shadow-sm transition-colors"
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
            className="group relative flex items-center justify-center p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
          >
            {/* Tooltip on hover */}
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-popover px-2 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100 border border-border/50">
              {sectionLabel}
            </span>

            {/* Dot indicator */}
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-6 w-2.5 bg-primary shadow-sm shadow-primary/30'
                  : 'h-2.5 w-2.5 bg-muted-foreground/40 hover:bg-muted-foreground/80'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
