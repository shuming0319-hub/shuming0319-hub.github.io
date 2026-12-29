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
import type { Language } from './language'

export const pages = ['home', 'insta360', 'cozey', 'hobbies', 'about'] as const
export type Page = (typeof pages)[number]

const byId = (id: string) => document.getElementById(id)

const pageInAddress = (): Page => {
  const name = location.hash.slice(1) as Page
  return pages.includes(name) ? name : 'home'
}

type LinkOptions = { section?: string; back?: boolean }
type Navigation = {
  page: Page
  follow: (e: MouseEvent<HTMLAnchorElement>, to: Page | 'hi', options?: LinkOptions) => void
}
const NavigationContext = createContext<Navigation>({ page: 'home', follow: () => {} })
export const NavigationProvider = NavigationContext

/** A place on a page, tied to the block the visitor is reading, since the two languages differ in length. */
type Place = { block: number; offset: number } | 'top'

const blocks = () =>
  [...document.querySelectorAll('.view [data-s]')].map((b) => b.getBoundingClientRect().top)

const currentPlace = (): Place => {
  if (scrollY <= 0) return 'top'
  const tops = blocks()
  const block = Math.max(0, tops.filter((top) => top < innerHeight / 2).length - 1)
  return { block, offset: tops[block] }
}

const goTo = (place: Place) => {
  const top = place === 'top' ? 0 : scrollY + blocks()[place.block] - place.offset
  scrollTo({ top, behavior: 'instant' })
}

let lastWheel = 0
addEventListener('wheel', () => (lastWheel = performance.now()), { passive: true })

/**
 * A trackpad or mouse can keep coasting after a flick. Without this, clicking a link near the bottom of a
 * page while it still coasts carries the movement over, and the next page opens part of the way down.
 * The coasting has ended once there is a short pause.
 */
const ignoreLeftoverScroll = () => {
  if (performance.now() - lastWheel > 150) return
  const { scrollY: top } = window
  const latest = performance.now() + 1500
  const hold = (e: WheelEvent) => {
    if (e.cancelable) e.preventDefault()
  }
  const keep = () => {
    const now = performance.now()
    if (now - lastWheel > 300 || now > latest) {
      removeEventListener('wheel', hold)
      return
    }
    if (Math.abs(scrollY - top) > 1) scrollTo({ top, behavior: 'instant' })
    requestAnimationFrame(keep)
  }
  addEventListener('wheel', hold, { passive: false })
  requestAnimationFrame(keep)
}

/**
 * Each page has its own address: #insta360, #cozey, #hobbies, #about. Anything else is the homepage.
 * A followed link opens at the top, or at a section. The browser's Back button, and links marked `back`,
 * return to where the visitor was. Switching language keeps the place too.
 * `onChange` runs once the new page is on screen and in position.
 */
export function useNavigation(language: Language, onChange: () => void): Navigation {
  const [page, setPage] = useState(pageInAddress)
  const shown = useRef({ page, language })
  const places = useRef<Partial<Record<Page, Place>>>({})
  const next = useRef<LinkOptions & { fresh?: boolean }>({})

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const change = () => setPage(pageInAddress())
    const remember = () => {
      places.current[shown.current.page] = currentPlace()
    }
    addEventListener('hashchange', change)
    addEventListener('scroll', remember, { passive: true })
    return () => {
      removeEventListener('hashchange', change)
      removeEventListener('scroll', remember)
    }
  }, [])

  useLayoutEffect(() => {
    const before = shown.current
    if (before.page === page && before.language === language) return
    shown.current = { page, language }

    if (before.page !== page) {
      const { fresh, section, back } = next.current
      next.current = {}
      places.current[before.page] ??= 'top' // left without scrolling
      document.querySelector<HTMLElement>('.view')?.focus({ preventScroll: true })

      // "All stops" goes back to the spot where the visitor left the homepage. Someone who opened this page
      // straight from a link has no such spot, and lands on the page's own stop.
      const stop =
        back &&
        !places.current.home &&
        document.querySelector(`.stop[href="#${before.page}"]`)?.closest('.leg')

      goTo(fresh ? 'top' : (places.current[page] ?? 'top'))
      if (stop) stop.scrollIntoView({ behavior: 'instant' })
      if (section)
        byId(section)?.scrollIntoView({ block: section === 'exp' ? 'start' : 'center', behavior: 'instant' })
      places.current[page] = currentPlace()
      ignoreLeftoverScroll()
    } else {
      goTo(places.current[page] ?? 'top')
    }
    onChange()
  }, [page, language, onChange])

  const follow: Navigation['follow'] = (e, to, { section, back } = {}) => {
    if (e.metaKey || e.ctrlKey) return
    if (to === 'hi') {
      e.preventDefault()
      byId('hi')?.scrollIntoView()
    } else if (to === page) {
      e.preventDefault()
      if (section) byId(section)?.scrollIntoView()
      else scrollTo({ top: 0 })
    } else {
      next.current = { fresh: !back, section, back }
    }
  }

  return { page, follow }
}

type PageLinkProps = Omit<ComponentProps<'a'>, 'href'> & { to: Page | 'hi' } & LinkOptions

/**
 * A link inside the site. `back` returns to where the visitor was instead of the top. An element inside it marked data-section="ai" opens the page at that section instead.
 */
export function PageLink({ to, section, back, onClick, ...rest }: PageLinkProps) {
  const { follow } = useContext(NavigationContext)
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e)
        const inner = (e.target as Element).closest<HTMLElement>('[data-section]')
        follow(e, to, { section: inner?.dataset.section ?? section, back })
      }}
    />
  )
}
