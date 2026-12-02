import { clsx } from 'clsx'
import TechBadge from '#/components/ui/TechBadge'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'

export interface EducationModalTechItem {
  name: string
  icon?: React.ReactNode
}

export interface EducationModalContentProps {
  institution: string
  degree: string
  period: string
  status?: string
  paragraphs: string[]
  technologiesTitle: string
  technologies: EducationModalTechItem[]
}

export function EducationModalContent({
  institution,
  degree,
  period,
  status,
  paragraphs,
  technologiesTitle,
  technologies,
}: EducationModalContentProps) {
  const { ref, handlers } = useDragScroll<HTMLDivElement>()
  const isDesktop = useIsDesktop()

  return (
    <div className="flex flex-col text-left">
      {/* Header */}
      <div className="flex flex-col gap-1.5 pr-8">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          {institution}
        </h3>
        <p className="text-sm sm:text-base font-medium text-primary">
          {degree}
        </p>
        <span className="text-xs sm:text-sm font-mono text-muted-foreground">
          {period}
        </span>
        {status && (
          <div className="mt-1">
            <span
              className={clsx(
                'inline-block px-2.5 py-0.5 rounded-md',
                'text-xs font-medium text-muted-foreground',
                'bg-muted/50 border border-border/40',
              )}
            >
              {status}
            </span>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="my-5 border-b border-border/40" />

      {/* Description */}
      <div className="flex flex-col gap-3">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Technologies */}
      {technologies.length > 0 && (
        <div className="mt-6 flex flex-col gap-3">
          <h4 className="text-xs sm:text-sm font-semibold tracking-wide text-foreground uppercase">
            {technologiesTitle}
          </h4>
          <div
            ref={ref}
            {...handlers}
            className={clsx(
              'flex gap-2.5 items-center p-1',
              isDesktop ? 'flex-wrap justify-center' : 'flex-nonwrap',
              'overflow-x-auto overscroll-x-contain',
              'scrollbar-none [&::-webkit-scrollbar]:hidden',
            )}
            role="list"
            aria-label={technologiesTitle}
          >
            {technologies.map((tech) => (
              <TechBadge key={tech.name} icon={tech.icon}>
                {tech.name}
              </TechBadge>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default EducationModalContent
