import { Link } from '@tanstack/react-router'
import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import TechBadge from '#/components/ui/TechBadge'
import Carousel from '#/components/ui/Carousel/Carousel'
import { useLanguage } from '#/contexts/LanguageContext'
import { useTheme } from '#/contexts/ThemeContext'
import type { ProjectConfig } from '#/data/projectsData'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { useProjectCardNavigation } from './useProjectCardNavigation'

export interface FeaturedProjectCardProps {
  project: ProjectConfig
  className?: string
}

export function FeaturedProjectCard({
  project,
  className,
}: FeaturedProjectCardProps) {
  const { t } = useLanguage()
  const { resolvedTheme } = useTheme()

  const { ref, handlers } = useDragScroll<HTMLDivElement>()
  const isDesktop = useIsDesktop()
  const { handleCardPointerDown, handleCardClick } = useProjectCardNavigation(
    project.id,
  )

  return (
    <Card
      variant="item"
      className={clsx(
        'w-full overflow-hidden',
        'border border-border/70 bg-card',
        'transition-all duration-200 hover:border-border',
        'p-5 sm:p-7 md:p-8',
        className,
      )}
    >
      <div
        onPointerDown={handleCardPointerDown}
        onClick={handleCardClick}
        className={clsx(
          'grid grid-cols-1 lg:grid-cols-2',
          'items-center gap-6 sm:gap-8 lg:gap-10',
          project.id && 'cursor-pointer',
        )}
      >
        {/* Left Column: Details */}
        <div className={clsx('flex flex-col', 'gap-3 sm:gap-4')}>
          <div>
            <span
              className={clsx(
                'inline-block px-3 py-1',
                'rounded-full bg-primary/10',
                'text-xs font-semibold tracking-wide text-primary',
              )}
            >
              {t('projects.featuredBadge')}
            </span>
          </div>

          <h3
            className={clsx(
              'text-2xl sm:text-3xl font-bold tracking-tight',
              'text-foreground',
            )}
          >
            {project.id ? (
              <Link
                to="/projects/$id"
                params={{ id: project.id }}
                onClick={(e) => e.stopPropagation()}
                className="hover:text-primary transition-colors"
              >
                {t(project.titleKey)}
              </Link>
            ) : (
              t(project.titleKey)
            )}
          </h3>

          <p
            className={clsx(
              'text-sm sm:text-base leading-relaxed',
              'text-muted-foreground',
            )}
          >
            {t(project.descriptionKey)}
          </p>

          {/* Technology Badges */}
          <div
            ref={ref}
            {...handlers}
            data-nested-carousel
            onPointerDown={(e) => {
              e.stopPropagation()
              handlers.onPointerDown(e)
            }}
            onClick={(e) => e.stopPropagation()}
            className={clsx(
              'flex gap-2 pt-2 px-1 pb-1',
              isDesktop ? 'flex-wrap' : 'flex-nonwrap',
              'overflow-x-auto overscroll-x-contain cursor-default',
              'scrollbar-none [&::-webkit-scrollbar]:hidden',
            )}
          >
            {project.technologies.map((tech) => (
              <TechBadge key={tech} className="text-xs">
                {tech}
              </TechBadge>
            ))}
          </div>
        </div>

        {/* Right Column: Autoplay Carousel */}
        <div
          data-nested-carousel
          className={clsx(
            'relative w-full cursor-default',
            'overflow-hidden rounded-xl',
          )}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <Carousel
            items={project.images}
            baseWidth="100%"
            aspectRatio={16 / 10}
            effect="tilt"
            indicator="bars"
            arrows={false}
            loop={true}
            autoplay={true}
            autoplayDelay={3500}
            pauseOnHover={true}
            draggable={true}
            theme={resolvedTheme}
          />
        </div>
      </div>
    </Card>
  )
}

export default FeaturedProjectCard
