import type { ReactNode } from 'react'
import { T } from '../language'
import { PageLink, usePage, type Page } from '../navigation'

/** The stops in the order of the river. */
const stops: { to: Page; label: ReactNode }[] = [
  { to: 'about', label: <T en="About me" zh="关于我" /> },
  { to: 'insta360', label: 'Insta360' },
  { to: 'cozey', label: 'Cozey' },
  { to: 'hobbies', label: <T en="Hobbies" zh="爱好" /> },
]

const useNeighbours = () => {
  const here = stops.findIndex((stop) => stop.to === usePage())
  return { previous: stops[here - 1], next: stops[here + 1] }
}

/** The row under the menu that stays in view with it. A phone shows only the names of the stops. */
export function StopLinks() {
  const { previous, next } = useNeighbours()
  return (
    <div className="in along">
      <PageLink to="home" back>
        ← {previous ? <T en="All stops" zh="返回首页" /> : <T en="Home" zh="返回首页" />}
      </PageLink>
      {previous && (
        <PageLink to={previous.to}>
          ←{' '}
          <span>
            <span className="long">
              <T en="Previous stop: " zh="上一站：" />
            </span>
            {previous.label}
          </span>
        </PageLink>
      )}
      {next && (
        <PageLink className="on" to={next.to}>
          <span>
            <span className="long">
              <T en="Next stop: " zh="下一站：" />
            </span>
            {next.label}
          </span>{' '}
          →
        </PageLink>
      )}
    </div>
  )
}

/** Links at the bottom of a page, to the stops before and after it. */
export function NextLinks() {
  const { previous, next } = useNeighbours()
  return (
    <div className={next ? 'in next' : 'in next lft'}>
      <PageLink className="prev" to={previous?.to ?? 'home'} back={!previous}>
        ← {previous?.label ?? <T en="Home" zh="首页" />}
      </PageLink>
      {next && (
        <PageLink to={next.to}>
          <T en={<>Next stop: {next.label}</>} zh={<>下一站：{next.label}</>} /> →
        </PageLink>
      )}
    </div>
  )
}
