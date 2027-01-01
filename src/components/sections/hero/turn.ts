/** The hero's three products stand on a circle. Position 0, 1 or 2 puts that product in front; 3 is 0 again. */
export const mod = (n: number) => ((n % 3) + 3) % 3

/** Steps from position `from` to product `to`, the short way round: -1, 0 or 1. */
export function shortWay(from: number, to: number) {
  const steps = mod(to - from)
  return steps === 2 ? -1 : steps
}

/** Where product `index` stands: `side` from -1 (left) to 1 (right), and how near it is, 1 in front to 0 behind. */
export function place(index: number, position: number) {
  const angle = ((index - position) * Math.PI * 2) / 3
  return { side: Math.sin(angle), near: (Math.cos(angle) + 1) / 2 }
}
