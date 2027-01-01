export interface Point { x: number; y: number }

/** The blue stop's route: under the words, along, and up into place. A move that is interrupted carries on along the same wire. */
export function wirePath(from: Point, to: Point) {
  const low = Math.max(from.y, to.y + 16)
  const way = Math.sign(to.x - from.x) || 1
  const half = Math.abs(to.x - from.x) / 2
  const down = Math.min(11, low - from.y, half)
  const up = Math.min(11, low - to.y, half)
  return `M${from.x} ${from.y}V${low - down}Q${from.x} ${low} ${from.x + way * down} ${low}H${to.x - way * up}Q${to.x} ${low} ${to.x} ${low - up}V${to.y}`
}
