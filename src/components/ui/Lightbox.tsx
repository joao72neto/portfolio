import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { clsx } from 'clsx'

const ANIMATION_DURATION_MS = 200
const SWIPE_THRESHOLD_PX = 50

export interface LightboxImage {
  src: string
  alt?: string
}

export interface LightboxProps {
  images: LightboxImage[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && images.length > 0
  const [isMounted, setIsMounted] = useState(isOpen)
  const [isClosing, setIsClosing] = useState(false)
  const [renderedIndex, setRenderedIndex] = useState<number>(activeIndex ?? 0)
  const [dragOffsetX, setDragOffsetX] = useState(0)

  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    isDragging: boolean
  } | null>(null)
  const suppressCloseRef = useRef(false)

  useEffect(() => {
    if (activeIndex !== null) {
      setRenderedIndex(activeIndex)
      setDragOffsetX(0)
    }
  }, [activeIndex])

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

  useEffect(() => {
    if (!isOpen || isClosing) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex - 1 + images.length) % images.length)
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex + 1) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isClosing, activeIndex, images.length, onClose, onChangeIndex])

  useEffect(() => {
    if (!isMounted) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isMounted])

  if (!isMounted || images.length === 0 || typeof document === 'undefined') {
    return null
  }

  const safeIndex = Math.min(Math.max(0, renderedIndex), images.length - 1)
  const currentImage = images[safeIndex]

  const hasMultiple = images.length > 1

  const handlePrevious = () => {
    onChangeIndex((safeIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    onChangeIndex((safeIndex + 1) % images.length)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return
    if (event.pointerType === 'mouse' && event.button !== 0) return

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      isDragging: false,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || event.pointerId !== drag.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (!drag.isDragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      if (Math.abs(dy) > Math.abs(dx)) {
        dragRef.current = null
        return
      }
      drag.isDragging = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }

    setDragOffsetX(dx)
  }

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || event.pointerId !== drag.pointerId) return

    const dx = event.clientX - drag.startX
    const wasDragging = drag.isDragging
    dragRef.current = null
    setDragOffsetX(0)

    if (!wasDragging) return

    suppressCloseRef.current = true
    window.setTimeout(() => {
      suppressCloseRef.current = false
    }, 0)

    if (dx <= -SWIPE_THRESHOLD_PX) {
      handleNext()
    } else if (dx >= SWIPE_THRESHOLD_PX) {
      handlePrevious()
    }
  }

  const handleBackdropClick = () => {
    if (suppressCloseRef.current) {
      suppressCloseRef.current = false
      return
    }
    onClose()
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={handleBackdropClick}
      className={clsx(
        'fixed inset-0 z-50 flex flex-col items-center justify-center gap-4',
        'bg-black/90 backdrop-blur-sm px-4 pb-4 pt-16 sm:p-8',
        'motion-reduce:animate-none',
        !isClosing && 'animate-in fade-in duration-200',
        isClosing && 'animate-out fade-out duration-200 fill-mode-forwards',
      )}
    >
      {/* Top Bar */}
      <div
        className={clsx(
          'fixed top-0 inset-x-0 z-20',
          'flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4',
          'pointer-events-none',
        )}
      >
        {hasMultiple ? (
          <span
            className={clsx(
              'pointer-events-auto rounded-full px-3 py-1',
              'bg-black/50 border border-white/15 backdrop-blur-sm',
              'text-xs sm:text-sm font-medium tabular-nums text-white/90',
            )}
          >
            {safeIndex + 1} / {images.length}
          </span>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onClose()
          }}
          aria-label="Close lightbox"
          className={clsx(
            'pointer-events-auto flex h-10 w-10 items-center justify-center',
            'rounded-full border border-white/15 bg-black/50 backdrop-blur-sm',
            'text-white/90 transition-colors',
            'hover:bg-white/15 hover:text-white',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
          )}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image & Caption */}
      <div
        onClick={(event) => event.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{
          transform:
            dragOffsetX !== 0 ? `translateX(${dragOffsetX}px)` : undefined,
          transition: dragOffsetX === 0 ? 'transform 0.2s ease-out' : undefined,
        }}
        className={clsx(
          'relative z-10 flex flex-col items-center gap-3',
          'max-w-[92vw] sm:max-w-[85vw]',
          'touch-pan-y select-none',
          hasMultiple && 'cursor-grab active:cursor-grabbing',
          'motion-reduce:animate-none',
          !isClosing && 'animate-in fade-in zoom-in-95 duration-200 ease-out',
          isClosing &&
            'animate-out fade-out zoom-out-95 duration-200 ease-in fill-mode-forwards',
        )}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt ?? ''}
          className={clsx(
            'max-h-[82vh] w-auto max-w-full',
            'rounded-lg object-contain shadow-2xl select-none',
            'max-h-[70dvh] sm:max-h-[82vh] w-auto max-w-full',
          )}
          draggable={false}
        />
      </div>

      {/* Navigation */}
      {hasMultiple && (
        <div
          onClick={(event) => event.stopPropagation()}
          className="z-20 flex items-center justify-center gap-4 sm:contents"
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              handlePrevious()
            }}
            aria-label="Previous image"
            className={clsx(
              'flex h-11 w-11 items-center justify-center',
              'sm:fixed sm:left-6 sm:top-1/2 sm:z-20 sm:-translate-y-1/2',
              'rounded-full border border-white/15 bg-black/50 backdrop-blur-sm',
              'text-white/90 transition-colors',
              'hover:bg-white/15 hover:text-white',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
            )}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              handleNext()
            }}
            aria-label="Next image"
            className={clsx(
              'flex h-11 w-11 items-center justify-center',
              'sm:fixed sm:right-6 sm:top-1/2 sm:z-20 sm:-translate-y-1/2',
              'rounded-full border border-white/15 bg-black/50 backdrop-blur-sm',
              'text-white/90 transition-colors',
              'hover:bg-white/15 hover:text-white',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60',
            )}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>,
    document.body,
  )
}

export default Lightbox
