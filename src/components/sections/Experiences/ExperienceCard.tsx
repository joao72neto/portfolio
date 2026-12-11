import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { clsx } from 'clsx'
import { LuBuilding2 } from 'react-icons/lu'
import { Card } from '#/components/ui/Card'
import { TechBadge } from '#/components/ui/TechBadge'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'

export interface ExperienceCardProps {
  role: string
  company: string
  period: string
  description: string
  logoUrl?: string
  technologies?: string[]
  onClick?: () => void
  className?: string
}

export function ExperienceCard({
  role,
  company,
  period,
  description,
  logoUrl,
  technologies,
  onClick,
  className,
}: ExperienceCardProps) {
  const [hasLogoError, setHasLogoError] = useState(false)
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    setHasLogoError(false)
  }, [logoUrl])

  const showLogoImage = Boolean(logoUrl) && !hasLogoError
  const { handlers, ref } = useDragScroll<HTMLDivElement>()
  const isDesktop = useIsDesktop()

  const handleTechPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY }
    handlers.onPointerDown(e)
  }

  const handleTechClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!pointerDownPos.current) return
    const dx = Math.abs(e.clientX - pointerDownPos.current.x)
    const dy = Math.abs(e.clientY - pointerDownPos.current.y)
    pointerDownPos.current = null
    if (dx > 5 || dy > 5) {
      e.stopPropagation()
    }
  }

  return (
    <Card interactive variant="item" onClick={onClick} className={className}>
      <div
        className={clsx(
          isDesktop ? 'flex items-start gap-3.5 sm:gap-4' : 'flow-root',
        )}
      >
        <div
          className={clsx(
            'flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center',
            'overflow-hidden rounded-xl',
            'border border-border/50 bg-primary/10 text-primary',
            !isDesktop && 'float-left mr-3.5 mb-2',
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

        <div className={clsx(isDesktop && 'min-w-0 flex-1')}>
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

          <p className="mb-2 pt-1 text-sm font-medium text-foreground">
            {company}
          </p>

          <p
            className={clsx(
              'text-sm text-muted-foreground leading-relaxed line-clamp-2',
              !isDesktop && 'clear-left text-justify',
            )}
          >
            {description}
          </p>

          {technologies && technologies.length > 0 && (
            <div
              ref={ref}
              {...handlers}
              onPointerDown={handleTechPointerDown}
              onClick={handleTechClick}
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
