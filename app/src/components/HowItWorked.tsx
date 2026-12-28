import type { ReactNode } from 'react'
import { T } from '../language'

/** Fold-out list of facts. */
export function HowItWorked({ facts }: { facts: { label: ReactNode; text: ReactNode }[] }) {
  return (
    <details>
      <summary>
        <T en="How it worked" zh="具体怎么做的" />
      </summary>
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
