import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { clsx } from 'clsx'

const ANIMATION_DURATION_MS = 200

export interface ModalContainerProps {
  isOpen: boolean
  onClose: () => void
  onBackdropClick?: () => void
  ariaLabel?: string
  className?: string
  backdropClassName?: string
  children: ReactNode | ((state: { isClosing: boolean }) => ReactNode)
}

export function ModalContainer({
  isOpen,
  onClose,
  onBackdropClick,
  ariaLabel,
  className,
  backdropClassName = 'bg-background/90',
  children,
}: ModalContainerProps) {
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
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [isOpen, isMounted])

  // Close when pressing ESC
  useEffect(() => {
    if (!isOpen || isClosing) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isClosing, onClose])

  // Lock body scroll while mounted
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
      aria-label={ariaLabel}
      className={clsx(
        'fixed inset-0 z-50 flex items-center justify-center',
        className,
      )}
    >
      {/* Backdrop */}
      <div
        onClick={onBackdropClick ?? onClose}
        aria-hidden="true"
        className={clsx(
          'fixed inset-0',
          backdropClassName,
          'motion-reduce:animate-none',
          !isClosing && 'animate-in fade-in duration-200',
          isClosing && 'animate-out fade-out duration-200 fill-mode-forwards',
        )}
      />

      {typeof children === 'function' ? children({ isClosing }) : children}
    </div>,
    document.body,
  )
}

export default ModalContainer
