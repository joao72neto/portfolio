import { useSyncExternalStore } from 'react'

const QUERY = '(hover: hover) and (pointer: fine) and (min-width: 1024px)'

const subscribe = (callback: () => void) => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

export const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
