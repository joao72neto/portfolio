import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ExpandToggleButton } from '#/components/ui/ExpandableText/ExpandToggleButton'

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
  moreLabel,
  lessLabel,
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
    <div className={className}>
      <div
        ref={ref}
        className="space-y-3"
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
        <ExpandToggleButton
          expanded={expanded}
          onToggle={() => setExpanded((prev) => !prev)}
          moreLabel={moreLabel}
          lessLabel={lessLabel}
        />
      )}
    </div>
  )
}
