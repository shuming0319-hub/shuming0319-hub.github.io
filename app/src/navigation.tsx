import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from 'react'

export const pages = ['home', 'insta360', 'cozey', 'hobbies', 'about'] as const
export type Page = (typeof pages)[number]

const byId = (id: string) => document.getElementById(id)

const pageInAddress = (): Page => {
  const name = location.hash.slice(1) as Page
  return pages.includes(name) ? name : 'home'
}

type Navigation = {
  page: Page
  follow: (e: MouseEvent<HTMLAnchorElement>, to: Page | 'hi', section?: string) => void
}
const NavigationContext = createContext<Navigation>({ page: 'home', follow: () => {} })
export const NavigationProvider = NavigationContext

/**
 * Each page has its own address: #insta360, #cozey, #hobbies, #about. Anything else is the homepage.
 * A followed link opens at the top (or at a section); Back and Forward return to where the visitor was.
 * `onChange` runs after the new page is on screen and before it scrolls.
 */
export function useNavigation(onChange: () => void): Navigation {
  const [page, setPage] = useState(pageInAddress)
  const shown = useRef(page)
  const positions = useRef<Partial<Record<Page, number>>>({})
  const next = useRef<{ fresh: boolean; section?: string }>({ fresh: false })
  const settling = useRef(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const change = () => setPage(pageInAddress())
    const remember = () => {
      if (!settling.current) positions.current[shown.current] = scrollY
    }
    addEventListener('hashchange', change)
    addEventListener('scroll', remember, { passive: true })
    return () => {
      removeEventListener('hashchange', change)
      removeEventListener('scroll', remember)
    }
  }, [])

  useLayoutEffect(() => {
    if (shown.current === page) return
    shown.current = page
    settling.current = true
    const { fresh, section } = next.current
    next.current = { fresh: false }

    document.querySelector<HTMLElement>('.view')?.focus({ preventScroll: true })
    onChange()
    scrollTo({ top: fresh ? 0 : (positions.current[page] ?? 0), behavior: 'instant' })
    if (section)
      byId(section)?.scrollIntoView({ block: section === 'exp' ? 'start' : 'center', behavior: 'instant' })
    requestAnimationFrame(() => (settling.current = false))
  }, [page, onChange])

  const follow: Navigation['follow'] = (e, to, section) => {
    if (e.metaKey || e.ctrlKey) return
    if (to === 'hi') {
      e.preventDefault()
      byId('hi')?.scrollIntoView()
    } else if (to === page) {
      e.preventDefault()
      if (section) byId(section)?.scrollIntoView()
      else scrollTo({ top: 0 })
    } else {
      next.current = { fresh: true, section }
    }
  }

  return { page, follow }
}

type PageLinkProps = Omit<ComponentProps<'a'>, 'href'> & { to: Page | 'hi'; section?: string }

/** A link inside the site. An element inside it marked data-section="ai" opens the page at that section instead. */
export function PageLink({ to, section, onClick, ...rest }: PageLinkProps) {
  const { follow } = useContext(NavigationContext)
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e)
        const inner = (e.target as Element).closest<HTMLElement>('[data-section]')
        follow(e, to, inner?.dataset.section ?? section)
      }}
    />
  )
}
