import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'

export interface ProjectCardProps {
  previewText: string
  title: string
  description: string
  className?: string
}

export function ProjectCard({
  previewText,
  title,
  description,
  className,
}: ProjectCardProps) {
  return (
    <Card variant="item" interactive className={className}>
      <div
        className={clsx(
          'mb-4 flex h-40 w-full items-center justify-center',
          'rounded-lg bg-muted/60',
          'text-xs font-mono text-muted-foreground',
        )}
      >
        {previewText}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </Card>
  )
}

export default ProjectCard
