import type { ReactNode } from 'react'
import { T } from '../language'

type Props = { title?: ReactNode; facts: { label: ReactNode; text: ReactNode }[] }

/** Fold-out list of facts. */
export function HowItWorked({ title, facts }: Props) {
  return (
    <details>
      <summary>{title ?? <T en="How it worked" zh="具体怎么做的" />}</summary>
      <dl>
        {facts.map(({ label, text }, i) => (
          <div key={i}>
            <dt>{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
