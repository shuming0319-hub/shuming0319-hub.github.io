import type { ReactNode } from 'react'

export function Stats({ rows }: { rows: { label: ReactNode; value: string }[] }) {
  return (
    <dl>
      {rows.map(({ label, value }) => (
        <div key={value}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
