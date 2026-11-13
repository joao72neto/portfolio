import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type SectionId = 'hero' | 'about' | 'projects' | 'experience'

export const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'projects',
  'experience',
]

interface ActiveSectionContextValue {
  activeSection: SectionId
  setActiveSection: (section: SectionId) => void
  scrollToSection: (sectionId: SectionId) => void
}

const ActiveSectionContext = createContext<
  ActiveSectionContextValue | undefined
>(undefined)

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>('hero')

  const isProgrammaticScrollRef = useRef(false)
  const unlockTimeoutRef = useRef<number | null>(null)
  const cleanupScrollListenersRef = useRef<(() => void) | null>(null)
  const entriesMapRef = useRef<Map<SectionId, IntersectionObserverEntry>>(
    new Map(),
  )

  const clearScrollLock = () => {
    isProgrammaticScrollRef.current = false
    if (unlockTimeoutRef.current !== null) {
      window.clearTimeout(unlockTimeoutRef.current)
      unlockTimeoutRef.current = null
    }
    if (cleanupScrollListenersRef.current) {
      cleanupScrollListenersRef.current()
      cleanupScrollListenersRef.current = null
    }
  }

  const scrollToSection = (sectionId: SectionId) => {
    if (typeof window === 'undefined') return

    clearScrollLock()

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

    setActiveSection(sectionId)

    if (prefersReducedMotion) {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior })
      } else {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior })
        }
      }
      return
    }

    isProgrammaticScrollRef.current = true

    const handleScrollEnd = () => {
      clearScrollLock()
    }

    const handleUserInteraction = () => {
      clearScrollLock()
    }

    window.addEventListener('scrollend', handleScrollEnd, { once: true })
    window.addEventListener('wheel', handleUserInteraction, {
      once: true,
      passive: true,
    })
    window.addEventListener('touchstart', handleUserInteraction, {
      once: true,
      passive: true,
    })

    cleanupScrollListenersRef.current = () => {
      window.removeEventListener('scrollend', handleScrollEnd)
      window.removeEventListener('wheel', handleUserInteraction)
      window.removeEventListener('touchstart', handleUserInteraction)
    }

    unlockTimeoutRef.current = window.setTimeout(() => {
      clearScrollLock()
    }, 1000)

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior })
      } else {
        clearScrollLock()
      }
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id as SectionId
        if (SECTION_IDS.includes(id)) {
          entriesMapRef.current.set(id, entry)
        }
      })

      if (isProgrammaticScrollRef.current) {
        return
      }

      if (window.scrollY < 50) {
        setActiveSection('hero')
        return
      }

      const scrollBottom = window.innerHeight + window.scrollY
      const documentHeight = document.documentElement.scrollHeight
      if (scrollBottom >= documentHeight - 50) {
        setActiveSection('experience')
        return
      }

      const visibleEntries = Array.from(entriesMapRef.current.values()).filter(
        (entry) => entry.isIntersecting,
      )

      if (visibleEntries.length > 0) {
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visibleEntries[0].target.id as SectionId
        if (SECTION_IDS.includes(id)) {
          setActiveSection(id)
        }
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      threshold: [0.1, 0.25, 0.4, 0.6, 0.75, 0.9],
      rootMargin: '-10% 0px -20% 0px',
    })

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      observer.disconnect()
      clearScrollLock()
    }
  }, [])

  return (
    <ActiveSectionContext.Provider
      value={{ activeSection, setActiveSection, scrollToSection }}
    >
      {children}
    </ActiveSectionContext.Provider>
  )
}

export function useActiveSection() {
  const context = useContext(ActiveSectionContext)
  if (!context) {
    throw new Error(
      'useActiveSection must be used within an ActiveSectionProvider',
    )
  }
  return context
}
