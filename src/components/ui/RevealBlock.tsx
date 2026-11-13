import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import { useScrollReveal } from '#/hooks/useScrollReveal'

interface RevealBlockProps {
  children: ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'none'
}

export function RevealBlock({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: RevealBlockProps) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 })

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={clsx(
        'transition-all duration-700 ease-out',
        isVisible
          ? 'opacity-100 translate-y-0'
          : ['opacity-0', direction === 'up' && 'translate-y-8'],
        className,
      )}
    >
      {children}
    </div>
  )
}
