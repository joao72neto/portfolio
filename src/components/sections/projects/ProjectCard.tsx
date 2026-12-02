import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import TechBadge from '#/components/ui/TechBadge'
import Carousel from '#/components/ui/Carousel/Carousel'
import { useLanguage } from '#/contexts/LanguageContext'
import { useTheme } from '#/contexts/ThemeContext'
import type { ProjectConfig } from '#/data/projectsData'
import { useDragScroll } from '#/hooks/useDragScroll'

export interface ProjectCardProps {
  project?: ProjectConfig
  previewText?: string
  title?: string
  description?: string
  className?: string
}

export function ProjectCard({
  project,
  previewText,
  title,
  description,
  className,
}: ProjectCardProps) {
  const { t } = useLanguage()
  const { resolvedTheme } = useTheme()

  const cardTitle = project ? t(project.titleKey) : (title ?? '')
  const cardDescription = project
    ? t(project.descriptionKey)
    : (description ?? '')
  const images = project?.images ?? []

  const { ref, handlers } = useDragScroll<HTMLDivElement>()

  return (
    <Card
      variant="item"
      className={clsx(
        'flex flex-col h-full w-full',
        'p-4 sm:p-5',
        'border border-border/60 bg-card/60 backdrop-blur-sm',
        'transition-all duration-200 hover:border-border',
        className,
      )}
    >
      {/* Thumbnail: Interactive Image Carousel */}
      <div
        data-nested-carousel
        className={clsx(
          'relative w-full mb-4',
          'overflow-hidden rounded-lg',
          'bg-muted/40',
        )}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 0 ? (
          <Carousel
            items={images}
            baseWidth="100%"
            aspectRatio={16 / 10}
            effect="tilt"
            indicator="dots"
            arrows={true}
            loop={false}
            autoplay={false}
            draggable={true}
            theme={resolvedTheme}
          />
        ) : (
          <div
            className={clsx(
              'flex h-40 w-full items-center justify-center',
              'text-xs font-mono text-muted-foreground',
            )}
          >
            {previewText}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={clsx('flex flex-col flex-1')}>
        <h3
          className={clsx(
            'text-lg font-semibold tracking-tight',
            'text-foreground mb-2',
          )}
        >
          {cardTitle}
        </h3>

        <p
          className={clsx(
            'text-sm leading-relaxed text-muted-foreground',
            'line-clamp-3 mb-4',
          )}
        >
          {cardDescription}
        </p>

        {/* Technology Tags */}
        {project?.technologies && (
          <div
            ref={ref}
            {...handlers}
            data-nested-carousel
            className={clsx(
              'mt-auto flex flex-nowrap gap-1.5 px-1 pb-1 pt-2',
              'overflow-x-auto overscroll-x-contain',
              'scrollbar-none [&::-webkit-scrollbar]:hidden',
            )}
          >
            {project.technologies.map((tech) => (
              <TechBadge
                key={tech}
                className="shrink-0 whitespace-nowrap text-[11px] px-2 py-0.5"
              >
                {tech}
              </TechBadge>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

export default ProjectCard
