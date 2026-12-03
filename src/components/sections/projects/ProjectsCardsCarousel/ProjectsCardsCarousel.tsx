import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import ProjectCard from '../ProjectCard'
import type { ProjectConfig } from '#/data/projectsData'
import { useLanguage } from '#/contexts/LanguageContext'
import { useDragScroll } from '#/hooks/useDragScroll'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { EMBLA_OPTIONS } from './embla-options'

export interface ProjectsCardsCarouselProps {
  projects: ProjectConfig[]
  className?: string
}

interface CarouselControlsProps {
  canPrev: boolean
  canNext: boolean
  onPrev: () => void
  onNext: () => void
}

function CarouselControls({
  canPrev,
  canNext,
  onPrev,
  onNext,
}: CarouselControlsProps) {
  const { t } = useLanguage()

  const buttonClasses = (side: 'left' | 'right') =>
    clsx(
      'absolute top-1/2 -translate-y-1/2 z-10',
      side === 'left'
        ? 'left-1 sm:-left-3 lg:-left-4'
        : 'right-1 sm:-right-3 lg:-right-4',
      'flex h-10 w-10 items-center justify-center rounded-full',
      'border border-border/80 bg-background',
      'text-foreground shadow-md transition-all duration-200',
      'hover:bg-accent hover:text-accent-foreground hover:border-primary/50 hover:scale-105',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:opacity-0 disabled:pointer-events-none sm:disabled:opacity-20 sm:disabled:pointer-events-none',
    )

  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={t('aria.previousSlide')}
        className={buttonClasses('left')}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label={t('aria.nextSlide')}
        className={buttonClasses('right')}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </>
  )
}

function renderSlides(projects: ProjectConfig[]) {
  return projects.map((project) => (
    <div
      key={project.id}
      className={clsx(
        'min-w-0 shrink-0 grow-0',
        'basis-[88%] sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]',
      )}
    >
      <ProjectCard project={project} />
    </div>
  ))
}

function DesktopProjectsCarousel({
  projects,
  className,
}: ProjectsCardsCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(EMBLA_OPTIONS)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const updateButtons = useCallback(() => {
    if (!emblaApi) return
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    updateButtons()
    emblaApi.on('select', updateButtons)
    emblaApi.on('reInit', updateButtons)
    return () => {
      emblaApi.off('select', updateButtons)
      emblaApi.off('reInit', updateButtons)
    }
  }, [emblaApi, updateButtons])

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
  }, [emblaApi])

  return (
    <div className={clsx('relative w-full', className)}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex gap-4 sm:gap-6 pt-2 pb-4">
          {renderSlides(projects)}
        </div>
      </div>

      <CarouselControls
        canPrev={canPrev}
        canNext={canNext}
        onPrev={scrollPrev}
        onNext={scrollNext}
      />
    </div>
  )
}

function MobileProjectsCarousel({
  projects,
  className,
}: ProjectsCardsCarouselProps) {
  const { ref, canPrev, canNext, scrollPrev, scrollNext, handlers } =
    useDragScroll<HTMLDivElement>()

  return (
    <div className={clsx('relative w-full', className)}>
      <div
        ref={ref}
        {...handlers}
        className={clsx(
          'flex gap-4 sm:gap-6 pt-2 pb-4',
          'overflow-x-auto overscroll-x-contain select-none',
          'scrollbar-none [&::-webkit-scrollbar]:hidden',
        )}
      >
        {renderSlides(projects)}
      </div>

      <CarouselControls
        canPrev={canPrev}
        canNext={canNext}
        onPrev={scrollPrev}
        onNext={scrollNext}
      />
    </div>
  )
}

export function ProjectsCardsCarousel({
  projects,
  className,
}: ProjectsCardsCarouselProps) {
  const isDesktop = useIsDesktop()

  if (isDesktop) {
    return <DesktopProjectsCarousel projects={projects} className={className} />
  }

  return <MobileProjectsCarousel projects={projects} className={className} />
}

export default ProjectsCardsCarousel
