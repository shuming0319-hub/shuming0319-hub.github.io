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
  /** Scrolls up and forgets the saved place, so the page opens at its top next time. */
  toTop: () => void
}
const NavigationContext = createContext<Navigation>({ page: 'home', follow: () => {}, toTop: () => {} })
export const NavigationProvider = NavigationContext
export const usePage = () => useContext(NavigationContext).page
export const useToTop = () => useContext(NavigationContext).toTop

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

/** Whether the middle of the screen is on one of the two work stops of the homepage. */
const amongWork = () =>
  ['insta360', 'cozey'].some((name) => {
    const leg = document.querySelector(`.stop[href="#${name}"]`)?.closest('.leg')?.getBoundingClientRect()
    return leg && leg.top < innerHeight / 2 && leg.bottom > innerHeight / 2
  })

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
 * However the visitor gets to a page, it opens where they left it, or at the top the first time. A link to a
 * section opens at that section, and a link to the current page goes to its top. Switching language keeps the
 * place too.
 * `onChange` runs once the new page is on screen and in position.
 */
export function useNavigation(language: Language, onChange: () => void): Navigation {
  const [page, setPage] = useState(pageInAddress)
  const shown = useRef({ page, language })
  const places = useRef<Partial<Record<Page, Place>>>({})
  const next = useRef<LinkOptions>({})
  const rising = useRef(false) // on the way to the top, so the places passed do not count

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const change = () => setPage(pageInAddress())
    const remember = () => {
      if (scrollY <= 0) rising.current = false
      if (!rising.current) places.current[shown.current.page] = currentPlace()
    }
    const takeOver = () => {
      if (!rising.current) return
      rising.current = false
      remember()
    }
    const takeOverEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
    takeOverEvents.forEach((name) => addEventListener(name, takeOver, { passive: true }))
    addEventListener('hashchange', change)
    addEventListener('scroll', remember, { passive: true })
    return () => {
      removeEventListener('hashchange', change)
      removeEventListener('scroll', remember)
      takeOverEvents.forEach((name) => removeEventListener(name, takeOver))
    }
  }, [])

  useLayoutEffect(() => {
    const before = shown.current
    if (before.page === page && before.language === language) return
    shown.current = { page, language }
    rising.current = false

    if (before.page !== page) {
      const { section, back } = next.current
      next.current = {}
      places.current[before.page] ??= 'top' // left without scrolling
      document.querySelector<HTMLElement>('.view')?.focus({ preventScroll: true })

      // "All stops" goes back to the spot where the visitor left the homepage. Someone who opened this page
      // straight from a link has no such spot, and lands on the page's own stop.
      const stop =
        back &&
        !places.current.home &&
        document.querySelector(`.stop[href="#${before.page}"]`)?.closest('.leg')

      goTo(places.current[page] ?? 'top')
      if (stop) stop.scrollIntoView({ behavior: 'instant' })
      if (section === 'exp') {
        // "My experience" keeps the saved spot if it was already among the work stops.
        if (!places.current.home || !amongWork()) byId('exp')?.scrollIntoView({ behavior: 'instant' })
      } else if (section) {
        byId(section)?.scrollIntoView({ block: 'center', behavior: 'instant' })
      }
      places.current[page] = currentPlace()
      ignoreLeftoverScroll()
    } else {
      goTo(places.current[page] ?? 'top')
    }
    onChange()
  }, [page, language, onChange])

  const toTop = () => {
    rising.current = scrollY > 0
    places.current[page] = 'top'
    scrollTo({ top: 0 })
  }

  const follow: Navigation['follow'] = (e, to, { section, back } = {}) => {
    if (e.metaKey || e.ctrlKey) return
    if (to === 'hi') {
      e.preventDefault()
      byId('hi')?.scrollIntoView()
    } else if (to === page) {
      e.preventDefault()
      if (section) byId(section)?.scrollIntoView()
      else toTop()
    } else {
      next.current = { section, back }
    }
  }

  return { page, follow, toTop }
}

type PageLinkProps = Omit<ComponentProps<'a'>, 'href'> & { to: Page | 'hi' } & LinkOptions

/**
 * A link inside the site. With `back`, a visitor who has not seen the homepage yet lands on the stop of the page
 * they came from. An element inside the link marked data-section="ai" opens the page at that section.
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
