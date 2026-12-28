import { wobble } from './noise'
import type { Route } from './route'

/** Inks the river: a few loose pen lines running with the current, broken where the pen lifts. */
export function paint(canvas: HTMLCanvasElement, route: Route, tide: number, lakeColour: string) {
  const { points, width: W, height: H, pen, lake } = route
  const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(13e6 / (W * H)))
  canvas.width = W * scale
  canvas.height = H * scale
  const c = canvas.getContext('2d')!
  c.scale(scale, scale)
  c.strokeStyle = getComputedStyle(canvas).color
  c.lineCap = c.lineJoin = 'round'

  const last = points.length - 1
  const across = points.map((_, i) => {
    const a = points[Math.max(0, i - 7)]
    const b = points[Math.min(last, i + 7)]
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1
    return [-(b.y - a.y) / length, (b.x - a.x) / length]
  })

  ;[-1, 0, 1].forEach((lane, b) => {
    let i = Math.round(b * 5)
    let k = b * 1000
    while (i < last) {
      const length = Math.round((9 + 20 * wobble(k * 0.77, 11 + tide)) * (0.5 + pen * 0.28))
      const end = Math.min(last, i + length)
      const lean = (wobble(k * 0.61, 12 + tide) - 0.5) * 3.4 * pen
      c.lineWidth = pen * (1.45 + 0.75 * wobble(k * 0.83, 13 + tide))
      c.globalAlpha = 0.84 + 0.16 * wobble(k * 0.7, 14 + tide)
      c.beginPath()
      for (let t = i; t <= end; t++) {
        const offset =
          lane * pen * (2.6 + 6.4 * wobble(t / 34, 20 + tide)) +
          lean * ((t - i) / length - 0.5) +
          pen * 1.1 * (wobble(t / 16, 30 + b + tide) - 0.5)
        c.lineTo(points[t].x + across[t][0] * offset, points[t].y + across[t][1] * offset)
      }
      c.stroke()
      i = end + 2 + Math.round((lane ? 4 : 16) * wobble(k * 0.9, 15 + tide) ** 2)
      k++
    }
  })
  c.globalAlpha = 1

  // The lake: long ripples lying on the water, closer together until the page turns to ink.
  c.strokeStyle = c.fillStyle = lakeColour
  const swell = (x: number, row: number) =>
    pen *
    (3.2 * Math.sin(x / (31 * pen) + row * 1.9 + tide) + 3 * (wobble(x / (46 * pen), 50 + row + tide) - 0.5))
  c.beginPath()
  c.moveTo(-5, lake + 6)
  for (let x = -5; x <= W + 5; x += 5) c.lineTo(x, lake - 5 * pen + swell(x, 0))
  c.lineTo(W + 5, lake + 6)
  c.fill()

  const ripples = [
    { up: 11.5, full: 0.88 },
    { up: 18.5, full: 0.66 },
    { up: 26, full: 0.4 },
  ]
  ripples.forEach(({ up, full }, row) => {
    let x = -30 * wobble(row, 60 + tide)
    let k = row * 100
    while (x < W) {
      const length = pen * (26 + 46 * wobble(k * 0.77, 61 + tide)) * (0.55 + full * 0.6)
      c.lineWidth = pen * (2.5 - 0.35 * row)
      c.beginPath()
      for (let t = 0; t <= length; t += 4) c.lineTo(x + t, lake - up * pen + swell(x + t, row + 1) * 0.8)
      c.stroke()
      x += length + pen * (7 + (1 - full) * 75 * wobble(k * 0.9, 62 + tide))
      k++
    }
  })
}
