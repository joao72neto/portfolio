import { LuChevronDown } from 'react-icons/lu'
import { useLanguage } from '#/contexts/LanguageContext'
import { useActiveSection } from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'

interface ScrollDownButtonProps {
  targetSection: SectionId
  className?: string
}

export function ScrollDownButton({
  targetSection,
  className = '',
}: ScrollDownButtonProps) {
  const { language } = useLanguage()
  const { scrollToSection } = useActiveSection()

  const label =
    language === 'pt'
      ? 'Avançar para a próxima seção'
      : 'Scroll to next section'

  return (
    <button
      type="button"
      onClick={() => scrollToSection(targetSection)}
      aria-label={label}
      className={`group flex flex-col items-center justify-center gap-1 rounded-full p-2 text-muted-foreground transition-all hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <span className="sr-only">{label}</span>
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/50 backdrop-blur-sm shadow-sm transition-colors group-hover:border-primary/50 group-hover:bg-primary/5">
        <LuChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5 text-primary" />
      </div>
    </button>
  )
}
