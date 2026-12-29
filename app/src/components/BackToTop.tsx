import { useEffect, useState } from 'react'
import { useLanguage } from '../language'
import { usePage, useToTop } from '../navigation'

/** The round button in the corner. It waits for a screen of scrolling, and steps aside for the homepage's last line. */
export function BackToTop() {
  const { language } = useLanguage()
  const page = usePage()
  const toTop = useToTop()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const check = () => {
      const again = document.getElementById('again')
      setShown(scrollY > innerHeight && !(again && again.getBoundingClientRect().top < innerHeight))
    }
    check()
    addEventListener('scroll', check, { passive: true })
    addEventListener('resize', check)
    return () => {
      removeEventListener('scroll', check)
      removeEventListener('resize', check)
    }
  }, [page])

  return (
    <button
      className={shown ? 'to-top shown' : 'to-top'}
      aria-label={language === 'zh' ? '回到顶部' : 'Back to top'}
      onClick={() => {
        // The button disappears, so the keyboard continues from the top of the page.
        document.querySelector<HTMLElement>('.view')?.focus({ preventScroll: true })
        toTop()
      }}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path d="M10 17V3.5M4 9.5l6-6 6 6" />
      </svg>
    </button>
  )
}
