/** Smooth wobble between 0 and 1. The same inputs always give the same value, so a river can be redrawn exactly. */
export const wobble = (x: number, seed: number) => {
  const hash = (n: number) => {
    const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453
    return v - Math.floor(v)
  }
  const i = Math.floor(x)
  const f = x - i
  const ease = f * f * (3 - 2 * f)
  return hash(i) * (1 - ease) + hash(i + 1) * ease
}
