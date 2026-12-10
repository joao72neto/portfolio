import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import { ChevronDown } from 'lucide-react'

type ExpandableTextProps = {
  children: ReactNode
  lines?: number
  moreLabel?: string
  lessLabel?: string
  className?: string
}

export function ExpandableText({
  children,
  lines = 3,
  moreLabel = 'See more',
  lessLabel = 'See less',
  className,
}: ExpandableTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [isClamped, setIsClamped] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const check = () => {
      if (!expanded) setIsClamped(el.scrollHeight > el.clientHeight)
    }

    check()

    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded, children, lines])

  return (
    <div className={clsx('flex flex-col items-start', className)}>
      <div
        ref={ref}
        className="w-full space-y-3"
        style={
          expanded
            ? undefined
            : {
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: lines,
                overflow: 'hidden',
              }
        }
      >
        {children}
      </div>

      {(isClamped || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className={clsx(
            'mt-3 inline-flex items-center gap-1.5',
            'px-2.5 py-1',
            'text-xs font-medium text-foreground',
            'rounded-md border border-border/60 bg-muted/40',
            'transition-colors hover:bg-accent hover:text-accent-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          )}
        >
          <span>{expanded ? lessLabel : moreLabel}</span>
          <ChevronDown
            className={clsx(
              'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
              expanded && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  )
}
