import { RevealBlock } from './RevealBlock'
import { clsx } from 'clsx'

interface SectionProps {
  id: string
  children: React.ReactNode
  centralized?: boolean
  className?: string
}

const Section = ({
  id,
  children,
  centralized = false,
  className,
}: SectionProps) => {
  return (
    <section
      id={id}
      className={clsx(
        'relative flex flex-col justify-between',
        'py-8 sm:py-12 md:py-16 lg:min-h-[calc(100dvh-4rem)]',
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
    </section>
  )
}

export default Section
