import { useRef } from 'react'

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const state = useRef({ down: false, startX: 0, startScroll: 0, moved: false })

  const onPointerDown = (e: React.PointerEvent<T>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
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
  ;('')
  const end = (e: React.PointerEvent<T>) => {
    state.current.down = false
    ref.current?.releasePointerCapture(e.pointerId)
  }

  return {
    ref,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: end,
      onPointerCancel: end,
    },
  }
}
