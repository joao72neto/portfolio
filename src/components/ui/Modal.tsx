import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { LuX } from 'react-icons/lu'
import clsx from 'clsx'

const ANIMATION_DURATION_MS = 200

const Modal = ({
  children,
  isOpen,
  onClose,
  className,
}: {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
  className?: string
}) => {
  const [isMounted, setIsMounted] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)

  // Handle open/close animation lifecycle
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined

    if (isOpen) {
      setIsMounted(true)
      setIsClosing(false)
    } else if (isMounted) {
      setIsClosing(true)
      timeoutId = setTimeout(() => {
        setIsMounted(false)
        setIsClosing(false)
      }, ANIMATION_DURATION_MS)
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [isOpen, isMounted])

  // Closing modal when pressing ESC
  useEffect(() => {
    if (!isOpen || isClosing) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, isClosing, onClose])

  // Lock body scroll while modal is mounted
  useEffect(() => {
    if (!isMounted) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isMounted])

  if (!isMounted || typeof document === 'undefined') return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={clsx(
          'fixed inset-0 bg-background/80 backdrop-blur-sm',
          'motion-reduce:animate-none',
          !isClosing && 'animate-in fade-in duration-200',
          isClosing && 'animate-out fade-out duration-200 fill-mode-forwards',
        )}
      />

      {/* Conteúdo do Modal */}
      <div
        className={clsx(
          'relative z-10 w-full max-w-lg',
          'rounded-2xl border border-border/80 bg-card p-6 shadow-xl',
          'text-card-foreground',
          'max-h-[85vh] overflow-y-auto',
          'motion-reduce:animate-none',
          !isClosing && 'animate-in fade-in zoom-in-95 duration-200 ease-out',
          isClosing &&
            'animate-out fade-out zoom-out-95 duration-200 ease-in fill-mode-forwards',
          className,
        )}
      >
        <button
          onClick={onClose}
          type="button"
          aria-label="Close modal"
          className={clsx(
            'absolute top-4 right-4 p-1.5 rounded-lg',
            'text-muted-foreground hover:text-foreground',
            'hover:bg-muted/80 transition-colors',
          )}
        >
          <LuX className="h-5 w-5" />
        </button>

        {children}
      </div>
    </div>,
    document.body,
  )
}

export default Modal
