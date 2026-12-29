import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react'
import { paint } from './paint'
import { findRoute, isPhone, type Point } from './route'

export type RiverHandle = {
  /** The page changed: find the way again and paint it. */
  redraw: () => void
  /** Paint a different river. */
  newWater: () => void
}

type Banks = { main: HTMLElement; canvas: HTMLCanvasElement; svg: SVGSVGElement }

// Things on the bank that wait for the boat to pass.
const waiting = new Map<Element, () => void>()

/** True once the boat has rowed past the element. */
export function useBoatPassed() {
  const ref = useRef<HTMLDivElement>(null)
  const [passed, setPassed] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current!
    if (!passed) waiting.set(el, () => setPassed(true))
    return () => void waiting.delete(el)
  }, [passed])
  return { ref, passed }
}

/** The painted river, and the small rowing boat that follows the scroll along it. */
function createRiver({ main, canvas, svg }: Banks) {
  const boat = svg.querySelector('#boat')!
  const hull = svg.querySelector('#hull')!
  const rower = svg.querySelector('#rower')!
  const oar = svg.querySelector('#oar')!
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches

  let points: Point[] = []
  let lake = 0
  let width = 0
  let tide = 0
  let size = ''
  let at = 0 // where the boat is, as a step along the river
  let goal = 0 // where the scroll wants it to be
  let way = 1 // rowing downstream or back up
  let bow = 1 // pointing right or left
  let frame = 0

  const aim = () => {
    const y = Math.min(lake - 60, innerHeight * 0.55 - main.getBoundingClientRect().top)
    const i = points.findIndex((p) => p.lowest >= y)
    goal = Math.max(30, Math.min(i < 0 ? Infinity : i, points.length - 1 - (isPhone() ? 15 : 30)))
  }

  const place = () => {
    const step = Math.round(at)
    const here = points[step]
    if (!here) return
    const boatY = here.lowest + main.getBoundingClientRect().top
    waiting.forEach((pass, el) => {
      if (el.getBoundingClientRect().top < boatY + 30) pass()
    })
    // The bow points where the river heads next. Each stroke pulls the blade back through the water
    // and lifts it forward again.
    const a = points[Math.max(0, step - 35)]
    const b = points[Math.min(points.length - 1, step + 35)]
    const dx = (b.x - a.x) * way
    if (Math.abs(dx) > 40) bow = Math.sign(dx)
    // On a phone the river runs along the edge. The whole boat stays on the screen.
    const room = isPhone() ? 25 : 0
    const x = Math.max(room, Math.min(here.x, width - room))
    const stroke = still ? 1.2 : at / 13
    boat.setAttribute(
      'transform',
      `translate(${x} ${here.y}) scale(${bow} 1) rotate(${still ? 0 : Math.sin(stroke) * -2.5})`,
    )
    rower.setAttribute('transform', `translate(-10 -10) rotate(${4 + 11 * Math.cos(stroke)})`)
    oar.setAttribute(
      'transform',
      `translate(24 ${-22 - 9 * Math.max(0, -Math.sin(stroke))}) rotate(${-34 * Math.cos(stroke)})`,
    )
  }

  const row = () => {
    frame = 0
    const left = goal - at
    if (Math.abs(left) < 0.6) {
      at = goal
      place()
      return
    }
    way = Math.sign(left)
    at += way * Math.max(0.5, Math.min(Math.abs(left) * 0.09, 40))
    place()
    frame = requestAnimationFrame(row)
  }

  const onScroll = () => {
    aim()
    if (!frame) frame = requestAnimationFrame(row)
  }

  const draw = () => {
    const box = main.getBoundingClientRect()
    size = `${box.width}x${Math.round(box.height)}`
    const route = findRoute(main, tide)
    points = route.points
    lake = route.lake
    width = route.width
    // The mountain on Hobbies stands on the lake.
    const mountain = main.querySelector<HTMLElement>('.far:not(.hd)')
    if (mountain) mountain.style.top = `${lake - mountain.offsetHeight}px`
    // Smaller in a narrow window, where the gap between the text and the pictures is tighter.
    hull.setAttribute('transform', `scale(${isPhone() ? 0.31 : Math.min(0.66, innerWidth * 0.00052)})`)
    paint(canvas, route, tide, getComputedStyle(main.querySelector('#hi')!).backgroundColor)
    aim()
    at = goal
    place()
  }

  let queued = 0
  const resized = new ResizeObserver(() => {
    queued ||= requestAnimationFrame(() => {
      queued = 0
      const box = main.getBoundingClientRect()
      if (`${box.width}x${Math.round(box.height)}` !== size) draw()
    })
  })
  const dark = matchMedia('(prefers-color-scheme:dark)')

  resized.observe(main)
  dark.addEventListener('change', draw)
  document.fonts.addEventListener('loadingdone', draw)
  addEventListener('scroll', onScroll, { passive: true })
  draw()

  return {
    handle: {
      redraw: draw,
      newWater: () => {
        tide += 101
        draw()
      },
    },
    stop: () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(queued)
      resized.disconnect()
      dark.removeEventListener('change', draw)
      document.fonts.removeEventListener('loadingdone', draw)
      removeEventListener('scroll', onScroll)
    },
  }
}

const joint = { fill: 'none', strokeWidth: 5.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function River({ ref }: { ref: Ref<RiverHandle> }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const river = useRef<RiverHandle>(null)

  useEffect(() => {
    const { handle, stop } = createRiver({
      main: canvas.current!.closest('main')!,
      canvas: canvas.current!,
      svg: svg.current!,
    })
    river.current = handle
    return stop
  }, [])

  useImperativeHandle(
    ref,
    () => ({
      redraw: () => river.current?.redraw(),
      newWater: () => river.current?.newWater(),
    }),
    [],
  )

  return (
    <>
      <canvas id="paint" aria-hidden="true" ref={canvas} />
      <svg id="river" aria-hidden="true" ref={svg}>
        <g id="boat" className="fig">
          <g id="hull">
            <path className="hull" d="M-62-15Q-52 9-32 10L34 10Q54 8 68-21 42-9 4-9-36-9-62-15Z" />
            <g id="rower">
              <path d="M-9-40Q0-48 9-40L13 4H-13Z" />
              <circle cx="3" cy="-53" r="7.5" />
              <circle className="cam" cx="-7" cy="-17" r="4.5" />
              <g id="oar">
                <path d="M-8-20 14 36" fill="none" strokeWidth="4" strokeLinecap="round" />
                <path d="M8 31 17 27 28 51Q21 60 15 54Z" />
              </g>
              <path d="M4-35 13-22 24-22" {...joint} />
            </g>
          </g>
        </g>
      </svg>
    </>
  )
}
