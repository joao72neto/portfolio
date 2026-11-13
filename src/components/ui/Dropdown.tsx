import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { clsx } from 'clsx'

export interface DropdownOption<T extends string> {
  label: string
  value: T
  icon?: ReactNode
}

interface DropdownProps<T extends string> {
  value: T
  options: DropdownOption<T>[]
  onChange: (value: T) => void
  triggerIcon?: ReactNode
  ariaLabel: string
}

export function Dropdown<T extends string>({
  value,
  options,
  onChange,
  triggerIcon,
  ariaLabel,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={clsx(
          'flex items-center gap-1.5',
          'px-2.5 py-1.5',
          'text-xs font-medium text-foreground',
          'rounded-md border border-border/80 bg-background/50',
          'transition-colors hover:bg-accent hover:text-accent-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        )}
      >
        {triggerIcon}
        <span>{selectedOption?.label ?? value}</span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          tabIndex={-1}
          className={clsx(
            'absolute right-0 z-50 mt-1.5 w-36 origin-top-right',
            'p-1',
            'rounded-lg border border-border bg-card shadow-lg ring-1 ring-black/5',
            'focus:outline-none animate-in fade-in-50 zoom-in-95 duration-150',
          )}
        >
          {options.map((option) => {
            const isSelected = option.value === value
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={clsx(
                  'flex w-full items-center justify-between',
                  'px-2.5 py-1.5',
                  'text-xs font-medium rounded-md transition-colors',
                  isSelected
                    ? 'bg-accent text-accent-foreground font-semibold'
                    : 'text-foreground/80 hover:bg-accent/60 hover:text-accent-foreground',
                )}
              >
                <span className="flex items-center gap-2">
                  {option.icon}
                  {option.label}
                </span>
                {isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
