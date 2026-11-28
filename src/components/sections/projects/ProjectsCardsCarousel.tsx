import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'
import ProjectCard from './ProjectCard'
import type { ProjectConfig } from '#/data/projectsData'
import { useLanguage } from '#/contexts/LanguageContext'

export interface ProjectsCardsCarouselProps {
  projects: ProjectConfig[]
  className?: string
}

export function ProjectsCardsCarousel({
  projects,
  className,
}: ProjectsCardsCarouselProps) {
  const { t } = useLanguage()
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    loop: false,
    watchDrag: (_, evt) => {
      const target =
        evt.target instanceof Element
          ? evt.target
          : evt.target instanceof Node
            ? evt.target.parentElement
            : null
      return !target?.closest('[data-nested-carousel], .carousel-container')
    },
  })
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
          {projects.map((project) => (
            <div
              key={project.id}
              className={clsx(
                'min-w-0 shrink-0 grow-0',
                'basis-[88%] sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]',
              )}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canPrev}
        aria-label={t('aria.previousSlide')}
        className={clsx(
          'absolute left-1 sm:-left-3 lg:-left-4 top-1/2 -translate-y-1/2 z-10',
          'flex h-10 w-10 items-center justify-center rounded-full',
          'border border-border/80 bg-background/80 backdrop-blur-md',
          'text-foreground shadow-md transition-all duration-200',
          'hover:bg-accent hover:text-accent-foreground hover:border-primary/50 hover:scale-105',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          'disabled:opacity-0 disabled:pointer-events-none sm:disabled:opacity-20 sm:disabled:pointer-events-none',
        )}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={scrollNext}
        disabled={!canNext}
        aria-label={t('aria.nextSlide')}
        className={clsx(
          'absolute right-1 sm:-right-3 lg:-right-4 top-1/2 -translate-y-1/2 z-10',
          'flex h-10 w-10 items-center justify-center rounded-full',
          'border border-border/80 bg-background/80 backdrop-blur-md',
          'text-foreground shadow-md transition-all duration-200',
          'hover:bg-accent hover:text-accent-foreground hover:border-primary/50 hover:scale-105',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          'disabled:opacity-0 disabled:pointer-events-none sm:disabled:opacity-20 sm:disabled:pointer-events-none',
        )}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

export default ProjectsCardsCarousel
