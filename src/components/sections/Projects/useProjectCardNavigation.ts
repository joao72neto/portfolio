import { useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'

export function useProjectCardNavigation(projectId?: string) {
  const navigate = useNavigate()
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null)

  const handleCardPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY }
  }

  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!projectId) return

    if (pointerDownPos.current) {
      const dx = Math.abs(e.clientX - pointerDownPos.current.x)
      const dy = Math.abs(e.clientY - pointerDownPos.current.y)
      pointerDownPos.current = null
      if (dx > 5 || dy > 5) return
    }

    const target = e.target as HTMLElement | null
    if (target?.closest('[data-nested-carousel]')) return

    void navigate({ to: '/projects/$id', params: { id: projectId } })
  }

  return {
    handleCardPointerDown,
    handleCardClick,
  }
}
