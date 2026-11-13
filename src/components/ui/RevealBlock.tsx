import type { ReactNode } from 'react'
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

  const initialTransform = direction === 'up' ? 'translate-y-8' : ''

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : `opacity-0 ${initialTransform}`
      } ${className}`}
    >
      {children}
    </div>
  )
}
