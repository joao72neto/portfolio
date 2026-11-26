import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { clsx } from 'clsx'
import ProjectCard from './ProjectCard'
import type { ProjectConfig } from '#/data/projectsData'

export interface ProjectsCardsCarouselProps {
  projects: ProjectConfig[]
  className?: string
}

export function ProjectsCardsCarousel({
  projects,
  className,
}: ProjectsCardsCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<{
    startX: number
    scrollLeft: number
    hasMoved: boolean
  }>({
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  })

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    // Only drag with left mouse or touch
    if (e.pointerType === 'mouse' && e.button !== 0) return

    dragRef.current = {
      startX: e.clientX,
      scrollLeft: containerRef.current.scrollLeft,
      hasMoved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return

    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 5) {
      dragRef.current.hasMoved = true
      containerRef.current.scrollLeft = dragRef.current.scrollLeft - dx
    }
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={clsx(
        'relative w-full overflow-x-auto',
        'flex gap-4 sm:gap-6',
        'pt-2 pb-4',
        'snap-x snap-mandatory',
        'touch-pan-x select-none',
        '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden',
        isDragging ? 'cursor-grabbing' : 'cursor-grab',
        className,
      )}
      style={{ touchAction: 'pan-y' }}
    >
      {projects.map((project) => (
        <div
          key={project.id}
          className={clsx(
            'flex-none snap-start',
            // Responsive width: 1 card mobile, 2 cards tablet, 3 cards desktop
            'w-[88%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]',
          )}
        >
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  )
}

export default ProjectsCardsCarousel
