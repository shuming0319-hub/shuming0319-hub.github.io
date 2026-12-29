import { useEffect, useState } from 'react'
import { useLanguage } from '../language'
import { usePage, useToTop } from '../navigation'
import { isPhone } from '../river/route'

/**
 * The round button in the corner. It waits for a screen of scrolling, and steps aside for the homepage's last line.
 * A phone has no free margin, so there it stays off the text while the visitor reads on: it comes with a scroll
 * back up, or at the end of the page.
 */
export function BackToTop() {
  const { language } = useLanguage()
  const page = usePage()
  const toTop = useToTop()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let last = scrollY
    let up = false
    const check = () => {
      if (Math.abs(scrollY - last) > 6) {
        up = scrollY < last
        last = scrollY
      }
      const inView = (id: string) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        return top !== undefined && top < innerHeight
      }
      const free = !isPhone() || up || inView('hi')
      setShown(scrollY > innerHeight && free && !inView('again'))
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
