import { Children, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ExpandToggleButton } from '#/components/ui/ExpandableText/ExpandToggleButton'

interface ExpandableGridProps {
  children: ReactNode
  rows?: number
  moreLabel?: string
  lessLabel?: string
  className?: string
}

export function ExpandableGrid({
  children,
  rows = 2,
  moreLabel,
  lessLabel,
  className,
}: ExpandableGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const [columns, setColumns] = useState(1)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return

    const updateColumns = () => {
      const template = getComputedStyle(el).gridTemplateColumns.trim()
      if (!template || template === 'none') return
      const count = template.split(/\s+/).length
      setColumns(Math.max(1, count))
    }

    updateColumns()

    const observer = new ResizeObserver(updateColumns)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const items = Children.toArray(children)
  const maxVisible = columns * rows
  const hasOverflow = items.length > maxVisible
  const visibleItems =
    expanded || !hasOverflow ? items : items.slice(0, maxVisible)

  return (
    <div>
      <div ref={gridRef} className={className}>
        {visibleItems}
      </div>

      {(hasOverflow || expanded) && (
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
