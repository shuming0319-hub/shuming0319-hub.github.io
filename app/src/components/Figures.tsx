// The small ink figures. Each is drawn around its feet at 0,0.
import type { ReactNode } from 'react'

const limb = { fill: 'none', strokeWidth: 5.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const figures = {
  shoot: (
    <>
      <circle cx="0" cy="-91" r="7" />
      <path d="M-9-80Q0-87 8-80L11-40Q0-35-12-40Z" />
      <path d="M-6-42-9-2h-5M5-42 8-2h7M5-77 17-72 14-84" {...limb} />
      <path className="cam" d="M8-95h13v9H8z" />
    </>
  ),
  stand: (
    <>
      <circle cx="0" cy="-91" r="7" />
      <path d="M-9-80Q0-87 9-80L15-30Q0-25-14-30Z" />
      <path d="M-4-32-5-2h-5M5-32 6-2h6M-8-76-13-52" {...limb} />
    </>
  ),
  give: (
    <>
      <circle cx="2" cy="-90" r="7" />
      <path d="M-7-79Q1-86 9-79L12-40Q1-35-11-40Z" />
      <path d="M-4-42-8-2h-5M5-42 9-2h7M6-75 20-62 32-66" {...limb} />
    </>
  ),
  leap: (
    <>
      <circle cx="16" cy="-94" r="7" />
      <path d="M4-84Q14-90 20-80L14-48Q2-44-6-52Z" />
      <path d="M0-52-22-44-38-54M9-50 30-46 44-30l7-3M16-78 32-84M6-78-10-86" {...limb} />
    </>
  ),
  sit: (
    <>
      <circle cx="2" cy="-76" r="7" />
      <path d="M-9-65Q0-72 8-65L8-28H-10Z" />
      <path d="M-4-30H20V-2h7M5-62 16-44 24-40" {...limb} />
      <path d="M-7-76a9 9 0 0 1 18 0" fill="none" strokeWidth="2.5" />
    </>
  ),
}

type FigureProps = { pose: keyof typeof figures; x: number; y: number; scale?: string; shadow?: boolean }

function Figure({ pose, x, y, scale = '1 1', shadow = true }: FigureProps) {
  return (
    <g className="fig" transform={`translate(${x} ${y}) scale(${scale})`}>
      {shadow && (
        <g className="sh" transform="matrix(1 0 1.25 -.42 0 0)">
          {figures[pose]}
        </g>
      )}
      {figures[pose]}
    </g>
  )
}

const Scene = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 250 150" aria-hidden="true">
    {children}
  </svg>
)

/** One person hands something to another. */
export const Trade = () => (
  <Scene>
    <Figure pose="give" x={120} y={112} />
    <Figure pose="stand" x={172} y={112} scale="-1 1" />
    <circle cx="150" cy="44" r="5.5" fill="currentColor" />
  </Scene>
)

/** Jumping over a rock in the river. */
export const Leap = () => (
  <Scene>
    <path d="M112 124c-4-16 8-31 26-33 20-2 35 13 34 33-18 4-44 4-60 0z" fill="var(--deep)" />
    <path
      d="M60 128c30 3 96 3 128-1"
      stroke="currentColor"
      strokeWidth="7"
      opacity=".16"
      strokeLinecap="round"
      fill="none"
    />
    <Figure pose="leap" x={132} y={96} scale="0.86 0.86" shadow={false} />
  </Scene>
)

/** Taking a photo of a bus stop sign. */
export const BusStop = () => (
  <Scene>
    <Figure pose="shoot" x={110} y={112} />
    <g className="fig">
      <path d="M182 112V30" strokeWidth="3" />
      <circle cx="182" cy="24" r="13" fill="var(--deep)" />
      <path d="M182 112 2 139" strokeWidth="3" opacity=".2" />
    </g>
  </Scene>
)

/** Sitting on a bench with headphones on. */
export const Listening = () => (
  <svg
    viewBox="0 0 250 150"
    role="img"
    aria-label="A small ink figure with headphones sitting on a bench"
    style={{ width: 'min(230px,70%)', marginInline: 'auto', height: 'auto', overflow: 'visible' }}
  >
    <g className="fig">
      <path d="M96 84h104M110 84v33M186 84v33" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
    <Figure pose="sit" x={138} y={117} />
  </svg>
)
