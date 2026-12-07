import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ChevronLeft, ExternalLink, Smartphone } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { clsx } from 'clsx'
import { Card } from '#/components/ui/cards/Card'
import Carousel from '#/components/ui/Carousel/Carousel'
import Lightbox from '#/components/ui/modals/Lightbox'
import TechBadge from '#/components/ui/TechBadge'
import { useLanguage } from '#/contexts/LanguageContext'
import { useTheme } from '#/contexts/ThemeContext'
import { getProjectById } from '#/data/projectsData'

export interface ProjectDetailsProps {
  projectId: string
}

interface ActionLinkItem {
  key: string
  href: string
  label: string
  icon: ReactNode
  primary?: boolean
}

export function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const { t } = useLanguage()
  const { resolvedTheme } = useTheme()

  const navigate = useNavigate()
  const project = getProjectById(projectId)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setExpandedIndex(null)
  }, [projectId])

  const handleBackToProjects = () => {
    void navigate({ to: '/', hash: 'projects' })
  }

  const backButton = (
    <button
      type="button"
      onClick={handleBackToProjects}
      aria-label={t('projects.details.backToProjects')}
      className={clsx(
        'flex h-9 w-9 shrink-0 items-center justify-center',
        'rounded-lg border border-border/60 bg-background/60',
        'text-muted-foreground transition-colors',
        'hover:bg-accent hover:text-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      <ChevronLeft className="h-5 w-5" />
    </button>
  )

  if (!project) {
    return (
      <div className="flex flex-col gap-6 py-8 sm:py-12">
        <Card
          variant="item"
          className={clsx(
            'flex flex-col items-start gap-3',
            'p-6 sm:p-8',
            'border border-border/70 bg-card',
          )}
        >
          <div className="flex items-center gap-3">
            {backButton}
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {t('projects.details.notFoundTitle')}
            </h1>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t('projects.details.notFoundDescription')}
          </p>
        </Card>
      </div>
    )
  }

  const actionLinks: ActionLinkItem[] = []
  if (project.links?.deploy) {
    actionLinks.push({
      key: 'deploy',
      href: project.links.deploy,
      label: t('projects.details.visitDeploy'),
      icon: <ExternalLink className="h-4 w-4" />,
      primary: true,
    })
  }
  if (project.links?.source) {
    actionLinks.push({
      key: 'source',
      href: project.links.source,
      label: t('projects.details.viewSource'),
      icon: <FaGithub className="h-4 w-4" />,
    })
  }
  if (project.links?.android) {
    actionLinks.push({
      key: 'android',
      href: project.links.android,
      label: t('projects.details.downloadAndroid'),
      icon: <Smartphone className="h-4 w-4" />,
    })
  }

  return (
    <div className="flex flex-col gap-6 py-8 sm:py-12">
      <Card
        variant="item"
        className={clsx(
          'flex flex-col gap-6 sm:gap-8',
          'p-5 sm:p-8',
          'border border-border/70 bg-card',
        )}
      >
        {/* Main Two-Column Content */}
        <div
          className={clsx(
            'grid grid-cols-1 lg:grid-cols-2',
            'items-center gap-6 sm:gap-8 lg:gap-10',
          )}
        >
          {/* Left Column: Title, Description, Technologies */}
          <div className="flex flex-col gap-5 sm:gap-6">
            <div className="flex items-center gap-3">
              {backButton}
              <h1
                className={clsx(
                  'text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight',
                  'text-foreground',
                )}
              >
                {t(project.titleKey)}
              </h1>
            </div>

            <p
              className={clsx(
                'text-sm sm:text-base leading-relaxed',
                'text-muted-foreground',
              )}
            >
              {t(project.descriptionKey)}
            </p>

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
          </div>

          {/* Right Column: Image Gallery */}
          {project.images.length > 0 && (
            <div className="w-full overflow-hidden rounded-xl">
              <Carousel
                items={project.images}
                baseWidth="100%"
                aspectRatio={16 / 10}
                effect="cube"
                indicator="thumbnail"
                arrows={false}
                loop={false}
                autoplay={false}
                draggable={true}
                theme={resolvedTheme}
                onActiveSlideClick={(_, index) => setExpandedIndex(index)}
              />
            </div>
          )}
        </div>

        {/* Internal Card Footer */}
        {actionLinks.length > 0 && (
          <footer
            className={clsx(
              'flex flex-wrap items-center gap-3',
              'border-t border-border/50 pt-5 sm:pt-6',
            )}
          >
            {actionLinks.map((action) => (
              <a
                key={action.key}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx(
                  'inline-flex items-center gap-2',
                  'px-4 py-2 rounded-lg',
                  'text-sm font-medium transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  action.primary
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border border-border/60 bg-background/60 text-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                {action.icon}
                <span>{action.label}</span>
              </a>
            ))}
          </footer>
        )}
      </Card>

      {project.images.length > 0 && (
        <Lightbox
          images={project.images.flatMap((item) =>
            item.image ? [{ src: item.image, alt: item.alt }] : [],
          )}
          activeIndex={expandedIndex}
          onClose={() => setExpandedIndex(null)}
          onChangeIndex={setExpandedIndex}
        />
      )}
    </div>
  )
}

export default ProjectDetails
