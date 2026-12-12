import { useEffect, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ExternalLink } from 'lucide-react'
import { LuBuilding2 } from 'react-icons/lu'
import { clsx } from 'clsx'
import BackButton from '#/components/ui/BackButton'
import { Card } from '#/components/ui/Card'
import DetailsFooter from '#/components/ui/DetailsFooter'
import type { DetailsFooterAction } from '#/components/ui/DetailsFooter'
import TechBadge from '#/components/ui/TechBadge'
import ExperienceModalContent from '#/components/sections/Experiences/modals/ExperienceModalContent'
import { useLanguage } from '#/contexts/LanguageContext'
import { useModal } from '#/contexts/ModalContext'
import { getExperienceById } from '#/data/experiencesData'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { ExpandableText } from '#/components/ui/ExpandableText/ExpandableText'
import { ExpandableGrid } from '#/components/ui/ExpandableText/ExpandableGrid'
import { RevealBlock } from '#/components/ui/RevealBlock/RevealBlock'
import { DELAY } from '#/components/ui/RevealBlock/delay'

export interface ExperienceDetailsProps {
  experienceId: string
}

export function ExperienceDetails({ experienceId }: ExperienceDetailsProps) {
  const { t } = useLanguage()
  const { openModal } = useModal()
  const navigate = useNavigate()
  const experience = getExperienceById(experienceId)
  const [hasLogoError, setHasLogoError] = useState(false)

  const { ref, handlers } = useDragScroll<HTMLDivElement>()
  const isDesktop = useIsDesktop()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setHasLogoError(false)
  }, [experienceId])

  const handleBackToExperiences = () => {
    void navigate({ to: '/', hash: 'experience' })
  }

  const handleOpenProjectDetails = (title: string, description: string) => {
    openModal(
      <ExperienceModalContent title={title} description={description} />,
    )
  }

  if (!experience) {
    return (
      <div className="flex flex-col gap-6 py-8 sm:py-12">
        <Card
          variant="section"
          className={clsx(
            'flex flex-col items-start gap-3',
            'p-6 sm:p-8',
            'border border-border/70 bg-card',
          )}
        >
          <div className="flex items-center gap-3">
            <BackButton
              onClick={handleBackToExperiences}
              ariaLabel={t('experience.details.backToExperiences')}
            />
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {t('experience.details.notFoundTitle')}
            </h1>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground">
            {t('experience.details.notFoundDescription')}
          </p>
        </Card>
      </div>
    )
  }

  const showLogoImage = Boolean(experience.logoUrl) && !hasLogoError

  const actionLinks: DetailsFooterAction[] = experience.websiteUrl
    ? [
        {
          key: 'website',
          href: experience.websiteUrl,
          label: t('experience.details.visitCompany'),
          icon: <ExternalLink className="h-4 w-4" />,
          primary: true,
        },
      ]
    : []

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
            'grid grid-cols-1 lg:grid-cols-6',
            'items-start gap-6 sm:gap-8 lg:gap-10',
          )}
        >
          {/* Left Column: Role, Company & Period, Full Description */}
          <div className="flex flex-col gap-5 sm:gap-6 col-span-4">
            <div className="flex items-center gap-3">
              <BackButton
                onClick={handleBackToExperiences}
                ariaLabel={t('experience.details.backToExperiences')}
              />
              <h1
                className={clsx(
                  'text-lg sm:text-xl md:text-2xl font-bold tracking-tight',
                  'text-foreground',
                )}
              >
                {t(`experience.items.${experience.id}.role`)}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={clsx(
                  'flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center',
                  'overflow-hidden rounded-xl',
                  'border border-border/50 bg-primary/10 text-primary',
                )}
              >
                {showLogoImage ? (
                  <img
                    src={experience.logoUrl}
                    alt={`${experience.company} logo`}
                    onError={() => setHasLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <LuBuilding2 className="h-5 w-5" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col gap-0.5">
                <p className="text-sm sm:text-base font-medium text-foreground">
                  {experience.company}
                </p>
                <span className="text-xs sm:text-sm font-mono text-muted-foreground">
                  {t(`experience.items.${experience.id}.period`)}
                </span>
              </div>
            </div>

            <p
              className={clsx(
                'text-sm sm:text-base text-justify leading-relaxed whitespace-pre-line',
                'text-muted-foreground',
              )}
            >
              <ExpandableText
                lines={7}
                lessLabel={t('aria.seeLess')}
                moreLabel={t('aria.seeMore')}
              >
                {t(`experience.items.${experience.id}.description`)}
              </ExpandableText>
            </p>
          </div>

          {/* Right Column: Technologies */}
          {experience.technologies.length > 0 && (
            <div className="flex flex-col gap-3 col-span-4 lg:col-span-2">
              <h2
                className={clsx(
                  'text-xs sm:text-sm font-semibold tracking-wide uppercase',
                  'text-foreground',
                )}
              >
                {t('experience.details.technologiesTitle')}
              </h2>

              <RevealBlock delay={DELAY}>
                <div
                  ref={ref}
                  {...handlers}
                  className={clsx(
                    'flex gap-2 p-1',
                    isDesktop ? 'flex-wrap' : 'flex-nonwrap',
                    'overflow-x-auto overscroll-x-contain cursor-default',
                    'scrollbar-none [&::-webkit-scrollbar]:hidden',
                  )}
                >
                  {experience.technologies.map((tech) => (
                    <TechBadge key={tech} className="text-xs px-2.5 py-1">
                      {tech}
                    </TechBadge>
                  ))}
                </div>
              </RevealBlock>
            </div>
          )}
        </div>

        {/* Full-Width Company Projects Section */}
        {experience.projects.length > 0 && (
          <section className="flex flex-col gap-4 border-t border-border/50 pt-5 sm:pt-6">
            <h2
              className={clsx(
                'text-xs sm:text-sm font-semibold tracking-wide uppercase',
                'text-foreground',
              )}
            >
              {t('experience.details.projectsTitle')}
            </h2>

            <RevealBlock delay={DELAY}>
              <ExpandableGrid
                key={experience.id}
                rows={2}
                moreLabel={t('aria.seeMore')}
                lessLabel={t('aria.seeLess')}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {experience.projects.map((project) => {
                  const title = t(project.titleKey)
                  const description = t(project.descriptionKey)

                  return (
                    <Card
                      key={project.id}
                      variant="item"
                      interactive
                      onClick={() =>
                        handleOpenProjectDetails(title, description)
                      }
                      className="flex flex-col gap-2 p-5"
                    >
                      <h3 className="text-base font-semibold text-foreground leading-snug">
                        {title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {description}
                      </p>
                    </Card>
                  )
                })}
              </ExpandableGrid>
            </RevealBlock>
          </section>
        )}

        <DetailsFooter actions={actionLinks} />
      </Card>
    </div>
  )
}

export default ExperienceDetails
