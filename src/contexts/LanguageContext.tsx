import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react'
import type { ReactNode } from 'react'
import type { Dictionary } from '#/locales/types'
import { pt } from '#/locales/pt'
import { en } from '#/locales/en'

export type Language = 'en' | 'pt'

const dictionaries: Record<Language, Dictionary> = { pt, en }

type Paths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}`
}[keyof T & string]
export type TranslationKey = Paths<Dictionary>

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  const t = useCallback(
    (key: TranslationKey) => {
      // 'hero.title' -> ['hero', 'title'] -> dictionary.hero.title
      const value = key
        .split('.')
        .reduce<unknown>(
          (obj, part) => (obj as Record<string, unknown>)[part],
          dictionaries[language],
        )

      return typeof value === 'string' ? value : key
    },
    [language],
  )

  const value = useMemo(() => ({ language, setLanguage, t }), [language, t])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
