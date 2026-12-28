import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'

export type Language = 'en' | 'zh'

const LanguageContext = createContext<{ language: Language; setLanguage: (l: Language) => void }>({
  language: 'en',
  setLanguage: () => {},
})

export const useLanguage = () => useContext(LanguageContext)

// English first. A link ending in #zh opens in Chinese; otherwise the visitor's last choice is kept.
const startingLanguage = (): Language => {
  if (location.hash === '#zh') return 'zh'
  try {
    return localStorage.getItem('lang') === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, set] = useState(startingLanguage)

  useLayoutEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  const setLanguage = (l: Language) => {
    set(l)
    try {
      localStorage.setItem('lang', l)
    } catch {
      // Private browsing: the choice just isn't remembered.
    }
  }

  return <LanguageContext value={{ language, setLanguage }}>{children}</LanguageContext>
}

/** One piece of copy in both languages: <T en="Say hi" zh="打个招呼" /> */
export function T({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  const { language } = useLanguage()
  return language === 'en' ? (
    <span>{en}</span>
  ) : (
    <span className="z" lang="zh-CN">
      {zh}
    </span>
  )
}
