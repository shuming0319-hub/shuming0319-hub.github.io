import { wobble } from './noise'

/** A point on the river. `lowest` is the furthest down the river has reached so far, which only ever grows. */
export type Point = { x: number; y: number; lowest: number }
export type Route = { points: Point[]; lake: number; width: number; height: number; pen: number }
type XY = [x: number, y: number]

export const isPhone = () => innerWidth <= 760

/**
 * Finds the river's way down the page. It measures every block marked data-s and passes it on the free side:
 * "l" and "r" say which side the words are on, "m" means the river runs down the middle.
 * `tide` changes the wobble, so another number gives another river.
 */
export function findRoute(main: HTMLElement, tide: number): Route {
  const box = main.getBoundingClientRect()
  const { width: W, height } = box
  const phone = isPhone()
  const home = main.querySelector('.view')?.getAttribute('data-view') === 'home'
  const pen = phone ? 1.05 : Math.min(2.1, W * 0.00165)
  const lake = main.querySelector('#hi')!.getBoundingClientRect().top - box.top

  // 1. Where it starts: under the pointing hand at home, under the menu on the other pages.
  let path: string
  let prev: XY
  let firstBend = ''
  if (home) {
    const pic = main.querySelector('.pic')!.getBoundingClientRect()
    const X = (f: number) => pic.left - box.left + (pic.width * f) / 100
    const Y = (f: number) => pic.top - box.top + (pic.height * f) / 100
    const at = (...a: number[]) => a.map((v, i) => (i % 2 ? Y(v) : X(v))).join(' ')
    const hand = main.querySelector('.pt')!.getBoundingClientRect()
    const x = hand.left - box.left + hand.width / 2
    const y = hand.bottom - box.top + 14 * pen
    if (phone) {
      path = `M${x} ${y}C${x} ${y + 70} ${at(96, 0, 94, 38)}C${at(92, 68, 26, 50, 22, 74)}`
      prev = [X(22), Y(74)]
      firstBend = at(20, 88)
    } else {
      path = `M${x} ${y}C${x} ${y + 110} ${at(8, 92, 34, 62)}C${at(56, 36, 98, 14, 95, 46)}C${at(92, 74, 48, 60, 34, 82)}`
      prev = [X(34), Y(82)]
      firstBend = at(24, 96)
    }
  } else {
    const x = W * (phone ? 0.78 : W < 1000 ? 0.7 : 0.5)
    const top = phone ? 98 : 70
    const backLinks = [...main.querySelectorAll('.back')].map((e) => e.getBoundingClientRect().bottom)
    const y = phone ? Math.max(...backLinks) - box.top - 6 : 104
    path = `M${x} ${top}C${x} ${top + 20} ${x} ${y - 20} ${x} ${y}`
    prev = [x, y]
  }

  // 2. The points it passes beside each block.
  const stops: XY[] = []
  main.querySelectorAll<HTMLElement>('[data-s]').forEach((block) => {
    const side = block.dataset.s
    const r = block.getBoundingClientRect()
    const top = r.top - box.top
    const end = top + r.height
    const x = (f: number) => r.left - box.left + r.width * f
    if (phone) {
      const edge = side === 'r' ? W * 0.045 : W * 0.95
      stops.push([edge, top - 6], [edge + (side === 'r' ? 5 : -5), (top + end) / 2], [edge, end + 6])
      return
    }
    if (side === 'm') {
      const duo = block.querySelector('.duo')!.getBoundingClientRect().top - box.top
      if (duo - top > 60) stops.push([x(0.62), top + 10])
      stops.push([x(0.5), duo + 10], [x(0.52), (duo + end) / 2], [x(0.485), end])
      return
    }
    const out = side === 'l' ? 1 : -1
    if (home) {
      const c = side === 'l' ? 0.62 : 0.38
      stops.push([x(c), top - 5], [x(c + 0.015 * out), (top + end) / 2], [x(c), end + 5])
      return
    }
    const c = side === 'l' ? 0.572 : 0.428
    stops.push([x(c), top - 10], [x(c + 0.014 * out), (top + end) / 2], [x(c), end + 10])
    const section = block.closest('section')!
    if (!section.nextElementSibling?.matches('.posts')) {
      stops.push([x(c + 0.13 * out), end + parseFloat(getComputedStyle(section).paddingBottom) * 0.75])
    }
  })
  while (stops.length > 1 && stops[stops.length - 1][1] > lake - (phone ? 90 : 190)) stops.pop()
  if (phone) {
    const next = main.querySelector('.next')!.getBoundingClientRect()
    stops.push([stops[stops.length - 1][0] < W / 2 ? W * 0.045 : W * 0.95, next.bottom - box.top])
  }

  // 3. Smooth curves through those points, ending in the ink at the bottom of the page.
  stops.forEach(([x, y], i) => {
    const h = (y - prev[1]) * 0.5
    path += `C${i || !home ? `${prev[0]} ${prev[1] + h}` : firstBend} ${x} ${y - h} ${x} ${y}`
    prev = [x, y]
  })
  const endX = W * (phone ? 0.5 : 0.46)
  const h = (lake - prev[1]) * 0.5
  path += `C${prev[0]} ${prev[1] + h} ${endX} ${lake - h} ${endX} ${lake}`

  return { points: meander(evenSteps(path), phone, tide), lake, width: W, height, pen }
}

/** Walks the curves in even 4px steps (much faster than getPointAtLength on a long path). */
function evenSteps(path: string): XY[] {
  const v = path.match(/-?[\d.]+(?:e-?\d+)?/g)!.map(Number)
  const steps: XY[] = [[v[0], v[1]]]
  let [cx, cy] = steps[0]
  let walked = 0
  for (let i = 2; i < v.length; i += 6) {
    const [x1, y1, x2, y2, x3, y3] = v.slice(i, i + 6)
    const x0 = v[i - 2]
    const y0 = v[i - 1]
    for (let j = 1; j <= 240; j++) {
      const t = j / 240
      const u = 1 - t
      const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
      const x = a * x0 + b * x1 + c * x2 + d * x3
      const y = a * y0 + b * y1 + c * y2 + d * y3
      walked += Math.hypot(x - cx, y - cy)
      cx = x
      cy = y
      if (walked >= 4) {
        walked = 0
        steps.push([x, y])
      }
    }
  }
  return steps
}

/** Steep stretches swing gently from side to side. */
function meander(steps: XY[], phone: boolean, tide: number): Point[] {
  const last = steps.length - 1
  const swing = phone ? 7 : 26
  const wave = phone ? 21 : 52
  let lowest = 0
  return steps.map(([x, y], i) => {
    const a = steps[Math.max(0, i - 6)]
    const b = steps[Math.min(last, i + 6)]
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const steep = ((b[1] - a[1]) / length) ** 2 * Math.min(1, i / 60, (last - i) / 60)
    lowest = Math.max(lowest, y)
    return {
      x: x + swing * steep * Math.sin((i * 4) / wave + tide * 1.7) * (0.7 + 0.6 * wobble(i / 60, 3 + tide)),
      y,
      lowest,
    }
  })
}
