import { useCallback, useEffect, useRef, useState } from 'react'

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const state = useRef({ down: false, startX: 0, startScroll: 0, moved: false })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const updateScrollState = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanPrev(el.scrollLeft > 1)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })

    const resizeObserver = new ResizeObserver(updateScrollState)
    resizeObserver.observe(el)

    const mutationObserver = new MutationObserver(updateScrollState)
    mutationObserver.observe(el, { childList: true })

    return () => {
      el.removeEventListener('scroll', updateScrollState)
      resizeObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [updateScrollState])

  const getScrollStep = useCallback((el: T) => {
    if (el.children.length > 1) {
      const first = el.children[0] as HTMLElement
      const second = el.children[1] as HTMLElement
      const step = second.offsetLeft - first.offsetLeft
      if (step > 0) return step
    }
    return el.clientWidth * 0.8
  }, [])

  const scrollByDirection = useCallback(
    (direction: -1 | 1) => {
      const el = ref.current
      if (!el) return
      el.scrollBy({
        left: direction * getScrollStep(el),
        behavior: 'smooth',
      })
    },
    [getScrollStep],
  )

  const scrollPrev = useCallback(() => {
    scrollByDirection(-1)
  }, [scrollByDirection])

  const scrollNext = useCallback(() => {
    scrollByDirection(1)
  }, [scrollByDirection])

  const onPointerDown = (e: React.PointerEvent<T>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !ref.current) return
    const target = e.target as HTMLElement | null
    const nested = target?.closest('[data-nested-carousel]')
    if (nested && nested !== ref.current) return

    state.current = {
      down: true,
      startX: e.clientX,
      startScroll: ref.current.scrollLeft,
      moved: false,
    }
    ref.current.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<T>) => {
    const s = state.current
    if (!s.down || !ref.current) return
    const dx = e.clientX - s.startX
    if (Math.abs(dx) > 3) s.moved = true
    ref.current.scrollLeft = s.startScroll - dx
  }

  const end = (e: React.PointerEvent<T>) => {
    if (!state.current.down) return
    state.current.down = false
    if (ref.current?.hasPointerCapture(e.pointerId)) {
      ref.current.releasePointerCapture(e.pointerId)
    }
  }

  return {
    ref,
    canPrev,
    canNext,
    scrollPrev,
    scrollNext,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
    },
  }
}
