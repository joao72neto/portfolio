import { useEffect, useState } from 'react'
import { clsx } from 'clsx'
import { LuBuilding2 } from 'react-icons/lu'
import { Card } from '#/components/ui/cards/Card'
import { TechBadge } from '#/components/ui/TechBadge'
import { useDragScroll } from '#/hooks/useDragScroll'

export interface ExperienceCardProps {
  role: string
  company: string
  period: string
  description: string
  logoUrl?: string
  technologies?: string[]
  className?: string
}

export function ExperienceCard({
  role,
  company,
  period,
  description,
  logoUrl,
  technologies,
  className,
}: ExperienceCardProps) {
  const [hasLogoError, setHasLogoError] = useState(false)

  useEffect(() => {
    setHasLogoError(false)
  }, [logoUrl])

  const showLogoImage = Boolean(logoUrl) && !hasLogoError
  const { handlers, ref } = useDragScroll<HTMLDivElement>()

  return (
    <Card interactive variant="item" className={className}>
      <div className="flex items-start gap-3.5 sm:gap-4">
        <div
          className={clsx(
            'flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center',
            'overflow-hidden rounded-xl',
            'border border-border/50 bg-primary/10 text-primary',
          )}
        >
          {showLogoImage ? (
            <img
              src={logoUrl}
              alt={`${company} logo`}
              onError={() => setHasLogoError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <LuBuilding2 className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div
            className={clsx(
              'mb-1 flex flex-col gap-1',
              'sm:flex-row sm:items-center sm:justify-between',
            )}
          >
            <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
              {role}
            </h3>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
              {period}
            </span>
          </div>

          <p className="mb-2.5 text-sm font-medium text-primary">{company}</p>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {description}
          </p>

          {technologies && technologies.length > 0 && (
            <div
              ref={ref}
              {...handlers}
              className={clsx(
                'mt-3 flex flex-nonwrap gap-1.5 p-1',
                'overflow-x-auto overscroll-x-contain cursor-default',
                'scrollbar-none [&::-webkit-scrollbar]:hidden',
              )}
            >
              {technologies.map((tech) => (
                <TechBadge key={tech} className="text-xs px-2.5 py-1">
                  {tech}
                </TechBadge>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export default ExperienceCard
