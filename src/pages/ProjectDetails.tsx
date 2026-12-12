import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ExternalLink, Smartphone } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { clsx } from 'clsx'
import BackButton from '#/components/ui/BackButton'
import { Card } from '#/components/ui/Card'
import Carousel from '#/components/ui/Carousel/Carousel'
import DetailsFooter from '#/components/ui/DetailsFooter'
import type { DetailsFooterAction } from '#/components/ui/DetailsFooter'
import Lightbox from '#/components/ui/modals/Lightbox'
import TechBadge from '#/components/ui/TechBadge'
import { useLanguage } from '#/contexts/LanguageContext'
import { useTheme } from '#/contexts/ThemeContext'
import { getProjectById } from '#/data/projectsData'
import { ExpandableText } from '#/components/ui/ExpandableText/ExpandableText'
import { RevealBlock } from '#/components/ui/RevealBlock/RevealBlock'
import { DELAY } from '#/components/ui/RevealBlock/delay'

export interface ProjectDetailsProps {
  projectId: string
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
            <BackButton
              onClick={handleBackToProjects}
              ariaLabel={t('projects.details.backToProjects')}
            />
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

  const actionLinks: DetailsFooterAction[] = []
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
        variant="section"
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
              <BackButton
                onClick={handleBackToProjects}
                ariaLabel={t('projects.details.backToProjects')}
              />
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
                'text-muted-foreground text-justify',
              )}
            >
              <ExpandableText
                lines={5}
                lessLabel={t('aria.seeLess')}
                moreLabel={t('aria.seeMore')}
              >
                {t(project.descriptionKey)}''
              </ExpandableText>
            </p>

            {project.technologies.length > 0 && (
              <RevealBlock delay={DELAY}>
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
              </RevealBlock>
            )}
          </div>

          {/* Right Column: Image Gallery */}
          {project.images.length > 0 && (
            <RevealBlock delay={DELAY}>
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
                  imageFit={project.imageFit}
                  onActiveSlideClick={(_, index) => setExpandedIndex(index)}
                />
              </div>
            </RevealBlock>
          )}
        </div>

        <DetailsFooter actions={actionLinks} />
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
