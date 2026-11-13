import { createContext, useContext, useEffect, useState } from 'react'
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

  const scrollToSection = (sectionId: SectionId) => {
    if (typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior })
      setActiveSection('hero')
      return
    }

    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior })
      setActiveSection(sectionId)
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting)
      if (visibleEntries.length > 0) {
        visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visibleEntries[0].target.id as SectionId
        if (SECTION_IDS.includes(id)) {
          setActiveSection(id)
        }
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      threshold: [0.2, 0.4, 0.7],
      rootMargin: '-10% 0px -20% 0px',
    })

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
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
