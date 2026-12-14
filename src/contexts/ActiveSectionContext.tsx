import { createContext, useContext, useEffect, useState, useRef } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from '@tanstack/react-router'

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

const syncUrlHash = (sectionId: SectionId) => {
  if (typeof window === 'undefined' || window.location.pathname !== '/') {
    return
  }

  const targetHash = `#${sectionId}`
  if (window.location.hash === targetHash) return

  const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`
  window.history.replaceState(window.history.state, '', nextUrl)
}

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const { pathname } = useLocation()

  const isAutoScrolling = useRef(false)
  const unlockTimer = useRef<number | undefined>(undefined)

  const unlockSoon = (delay = 150) => {
    window.clearTimeout(unlockTimer.current)
    unlockTimer.current = window.setTimeout(() => {
      isAutoScrolling.current = false
    }, delay)
  }

  const scrollToSection = (sectionId: SectionId) => {
    if (typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

    const element =
      sectionId === 'hero' ? null : document.getElementById(sectionId)
    if (sectionId !== 'hero' && !element) return

    isAutoScrolling.current = true
    setActiveSection(sectionId)
    syncUrlHash(sectionId)
    unlockSoon(200)

    if (element) element.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }

  useEffect(() => {
    const onScroll = () => {
      if (isAutoScrolling.current) unlockSoon()
    }

    const onUserInput = () => {
      window.clearTimeout(unlockTimer.current)
      isAutoScrolling.current = false
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onUserInput, { passive: true })
    window.addEventListener('touchstart', onUserInput, { passive: true })
    window.addEventListener('keydown', onUserInput)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onUserInput)
      window.removeEventListener('touchstart', onUserInput)
      window.removeEventListener('keydown', onUserInput)
      window.clearTimeout(unlockTimer.current)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || pathname !== '/') return

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      if (isAutoScrolling.current) return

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

    const observed = new Set<SectionId>()

    const observeSections = () => {
      for (const id of SECTION_IDS) {
        if (observed.has(id)) continue
        const el = document.getElementById(id)
        if (el) {
          observer.observe(el)
          observed.add(id)
        }
      }
      return observed.size === SECTION_IDS.length
    }

    // Re-check DOM mutations in case the home route mounts after pathname updates
    let mutationObserver: MutationObserver | undefined
    if (!observeSections()) {
      mutationObserver = new MutationObserver(() => {
        if (observeSections()) {
          mutationObserver?.disconnect()
          mutationObserver = undefined
        }
      })
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      })
    }

    return () => {
      mutationObserver?.disconnect()
      observer.disconnect()
    }
  }, [pathname])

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
