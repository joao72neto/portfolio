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
  t: (key: TranslationKey, params?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt')

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      const value = key
        .split('.')
        .reduce<unknown>(
          (obj, part) =>
            obj && typeof obj === 'object'
              ? (obj as Record<string, unknown>)[part]
              : undefined,
          dictionaries[language],
        )

      let text = typeof value === 'string' ? value : key
      if (params) {
        Object.entries(params).forEach(([paramKey, paramVal]) => {
          text = text.replaceAll(`{{${paramKey}}}`, String(paramVal))
        })
      }

      return text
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
