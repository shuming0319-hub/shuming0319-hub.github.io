import type { ReactNode } from 'react'
import { handwriting } from '../data/handwriting'
import { T } from '../language'

function Drawn({ text }: { text: string }) {
  return (
    <>
      <span className="sr">{text}</span>
      {handwriting[text].map(({ width, top, height, path }) => (
        <svg
          key={path}
          className="hw"
          aria-hidden="true"
          viewBox={`0 ${top} ${width} ${height}`}
          style={{ width: `${width / 1000}em`, height: `${height / 1000}em` }}
        >
          <path d={path} />
        </svg>
      ))}
    </>
  )
}

/** A line in Ming's hand. A new Chinese line has to be drawn first: see scripts/handwriting.py. */
export const Handwriting = ({ en, zh }: { en: ReactNode; zh: string }) => (
  <T en={en} zh={<Drawn text={zh} />} />
)
