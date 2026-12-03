import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import Carousel from '#/components/ui/Carousel/Carousel'
import TechBadge from '#/components/ui/TechBadge'
import { useLanguage } from '#/contexts/LanguageContext'
import { useTheme } from '#/contexts/ThemeContext'
import { getProjectById } from '#/data/projectsData'
import { useRouter } from '@tanstack/react-router'

export interface ProjectDetailsProps {
  projectId: string
}

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const { t } = useLanguage()
  const { resolvedTheme } = useTheme()

  const router = useRouter()
  const project = getProjectById(projectId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [projectId])

  const backLink = (
    <button
      onClick={() => router.history.back()}
      className={clsx(
        'inline-flex items-center gap-2 self-start',
        'text-sm font-medium text-muted-foreground',
        'transition-colors hover:text-foreground',
      )}
    >
      <ArrowLeft className="h-4 w-4" />
      <span>{t('projects.details.backToProjects')}</span>
    </button>
  )

  if (!project) {
    return (
      <div className="flex flex-col gap-6 py-8 sm:py-12">
        {backLink}
        <Card
          variant="item"
          className={clsx(
            'flex flex-col items-start gap-3',
            'p-6 sm:p-8',
            'border border-border/70 bg-card',
          )}
        >
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t('projects.details.notFoundTitle')}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t('projects.details.notFoundDescription')}
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 py-8 sm:py-12">
      {backLink}

      <Card
        variant="item"
        className={clsx(
          'flex flex-col gap-6 sm:gap-8',
          'p-5 sm:p-8',
          'border border-border/70 bg-card',
        )}
      >
        {/* Header */}
        <div className="flex flex-col gap-3">
          <div>
            <span
              className={clsx(
                'inline-block px-3 py-1 rounded-full',
                'bg-primary/10 text-primary',
                'text-xs font-semibold tracking-wide',
              )}
            >
              {t(project.tagKey)}
            </span>
          </div>

          <h1
            className={clsx(
              'text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight',
              'text-foreground',
            )}
          >
            {t(project.titleKey)}
          </h1>

          <p
            className={clsx(
              'text-sm sm:text-base leading-relaxed',
              'text-muted-foreground',
            )}
          >
            {t(project.descriptionKey)}
          </p>
        </div>

        {/* Image Gallery */}
        {project.images.length > 0 && (
          <div className="w-full overflow-hidden rounded-xl">
            <Carousel
              items={project.images}
              baseWidth="100%"
              aspectRatio={16 / 10}
              effect="slide"
              indicator="dots"
              arrows={true}
              loop={false}
              autoplay={false}
              draggable={true}
              theme={resolvedTheme}
            />
          </div>
        )}

        {/* Technologies */}
        {project.technologies.length > 0 && (
          <div className="flex flex-col gap-3">
            <h2
              className={clsx(
                'text-xs sm:text-sm font-semibold tracking-wide uppercase',
                'text-foreground',
              )}
            >
              {t('projects.details.technologiesTitle')}
            </h2>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} className="text-xs px-2.5 py-1">
                  {tech}
                </TechBadge>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default ProjectDetails
