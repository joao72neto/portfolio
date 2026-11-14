import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'

export interface ExperienceCardProps {
  role: string
  company: string
  period: string
  description: string
  className?: string
}

export function ExperienceCard({
  role,
  company,
  period,
  description,
  className,
}: ExperienceCardProps) {
  return (
    <Card variant="item" className={className}>
      <div
        className={clsx(
          'mb-2 flex flex-col sm:flex-row',
          'sm:items-center sm:justify-between gap-1',
        )}
      >
        <h3 className="text-lg font-semibold text-foreground">{role}</h3>
        <span className="text-xs font-mono text-muted-foreground">
          {period}
        </span>
      </div>
      <p className="mb-3 text-sm font-medium text-primary">{company}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </Card>
  )
}

export default ExperienceCard
