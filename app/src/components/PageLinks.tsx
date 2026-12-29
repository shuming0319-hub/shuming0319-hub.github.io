import type { ReactNode } from 'react'
import { T } from '../language'
import { PageLink, type Page } from '../navigation'

type Stop = { to: Page; label: ReactNode }

/** Links at the top of a page, back towards the homepage. */
export function BackLinks({ previous }: { previous?: Stop }) {
  return (
    <div className="in">
      <PageLink className="back" to="home" back>
        ← {previous ? <T en="All stops" zh="返回首页" /> : <T en="Home" zh="返回首页" />}
      </PageLink>
      {previous && (
        <>
          <br />
          <PageLink className="back up" to={previous.to}>
            ← <T en={<>Previous stop: {previous.label}</>} zh={<>上一站：{previous.label}</>} />
          </PageLink>
        </>
      )}
    </div>
  )
}

/** Links at the bottom of a page, to the stops before and after it. */
export function NextLinks({ previous, next }: { previous: Stop; next?: Stop }) {
  return (
    <div className={next ? 'in next' : 'in next lft'}>
      <PageLink className="prev" to={previous.to} back={previous.to === 'home'}>
        ← {previous.label}
      </PageLink>
      {next && (
        <PageLink to={next.to}>
          <T en={<>Next stop: {next.label}</>} zh={<>下一站：{next.label}</>} /> →
        </PageLink>
      )}
    </div>
  )
}
