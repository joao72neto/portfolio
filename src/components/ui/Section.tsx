import { ScrollDownButton } from '#/components/layout/ScrollDownButton'
import type { SectionId } from '#/contexts/ActiveSectionContext'
import { useIsDesktop } from '#/hooks/useIsDesktop'
import { RevealBlock } from './RevealBlock'
import { clsx } from 'clsx'

interface SectionProps {
  id: string
  children: React.ReactNode
  centralized?: boolean
  className?: string
  nextSection?: SectionId
}

const Section = ({
  id,
  children,
  centralized = false,
  className,
  nextSection,
}: SectionProps) => {
  const isDesktop = useIsDesktop()

  return (
    <section
      id={id}
      className={clsx(
        'relative flex flex-col justify-between',
        'py-8 sm:py-12 md:py-16 lg:min-h-[calc(100dvh-4rem)]',
        isDesktop && 'snap-start',
        className,
      )}
    >
      <div className={clsx('flex flex-1 flex-col justify-center')}>
        <RevealBlock
          delay={100}
          className={clsx(
            centralized ? 'mx-auto max-w-3xl px-4 py-8 text-center' : '',
          )}
        >
          {children}
        </RevealBlock>
      </div>
      {nextSection && isDesktop && (
        <div className="flex justify-center pb-4 pt-2">
          <ScrollDownButton targetSection={nextSection} />
        </div>
      )}
    </section>
  )
}

export default Section
