import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionaries, type Dictionary } from '../i18n/translations'

export type Language = 'es' | 'en'
export type Theme = 'blue' | 'green' | 'purple'
export type FontSize = 'small' | 'medium' | 'normal' | 'large' | 'xlarge'

const LANGUAGES: Language[] = ['es', 'en']
const THEMES: Theme[] = ['blue', 'green', 'purple']
const FONT_SIZES: FontSize[] = ['small', 'medium', 'normal', 'large', 'xlarge']

interface Settings {
  language: Language
  theme: Theme
  fontSize: FontSize
  t: Dictionary
  setLanguage: (value: Language) => void
  setTheme: (value: Theme) => void
  setFontSize: (value: FontSize) => void
}

const SettingsContext = createContext<Settings | undefined>(undefined)

function load<T extends string>(key: string, allowed: T[], fallback: T): T {
  try {
    const value = localStorage.getItem(key) as T | null
    return value && allowed.includes(value) ? value : fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => load('cw-language', LANGUAGES, 'es'))
  const [theme, setTheme] = useState<Theme>(() => load('cw-theme', THEMES, 'blue'))
  const [fontSize, setFontSize] = useState<FontSize>(() => load('cw-font', FONT_SIZES, 'normal'))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.font = fontSize
    document.documentElement.lang = language
    save('cw-language', language)
    save('cw-theme', theme)
    save('cw-font', fontSize)
  }, [theme, fontSize, language])

  const value = useMemo(
    () => ({ language, theme, fontSize, t: dictionaries[language], setLanguage, setTheme, setFontSize }),
    [language, theme, fontSize],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings debe utilizarse dentro de SettingsProvider')
  return context
}
