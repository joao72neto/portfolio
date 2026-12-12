import { clsx } from 'clsx'
import { RevealBlock } from '#/components/ui/RevealBlock/RevealBlock'
import ExperienceCard from '#/components/sections/Experiences/ExperienceCard'
import { DELAY } from '#/components/ui/RevealBlock/delay'

export interface ExperienceTimelineItem {
  id: string
  role: string
  company: string
  period: string
  description: string
  logoUrl?: string
  technologies?: string[]
}

export interface ExperienceTimelineProps {
  items: ExperienceTimelineItem[]
  onItemClick?: (id: string) => void
  className?: string
}

export function ExperienceTimeline({
  items,
  onItemClick,
  className,
}: ExperienceTimelineProps) {
  if (items.length === 0) return null

  return (
    <ol className={clsx('relative space-y-6', className)}>
      {items.map((item, index) => {
        const isLatest = index === 0
        const isLast = index === items.length - 1

        return (
          <li key={item.id} className="relative pl-8 sm:pl-10">
            {/* Vertical timeline rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-6"
            >
              {!isLast && (
                <span
                  className={clsx(
                    'absolute left-1/2 top-10 -bottom-6 w-px -translate-x-1/2',
                    isLatest
                      ? 'bg-linear-to-b from-primary/60 via-border to-border/70 dark:via-white/15 dark:to-white/10'
                      : 'bg-border/80 dark:bg-white/15',
                  )}
                />
              )}

              <span
                className={clsx(
                  'absolute left-1/2 top-10 -translate-x-1/2 -translate-y-1/2 rounded-full',
                  'transition-transform duration-300 motion-reduce:transition-none',
                  isLatest
                    ? 'h-3.5 w-3.5 bg-primary ring-4 ring-primary/20 shadow-sm'
                    : 'h-2.5 w-2.5 border-2 border-primary/60 bg-card',
                )}
              />
            </div>

            <RevealBlock delay={DELAY + index * 75}>
              <ExperienceCard
                role={item.role}
                company={item.company}
                period={item.period}
                description={item.description}
                logoUrl={item.logoUrl}
                technologies={item.technologies}
                onClick={onItemClick ? () => onItemClick(item.id) : undefined}
              />
            </RevealBlock>
          </li>
        )
      })}
    </ol>
  )
}

export default ExperienceTimeline
