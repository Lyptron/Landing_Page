// The example café's floor plan, in the units of its 150 by 158 drawing.
export interface Table { n: number; x: number; y: number; seats: number }

export const TABLES: Table[] = [
  { n: 1, x: 32, y: 36, seats: 2 },
  { n: 2, x: 75, y: 36, seats: 2 },
  { n: 3, x: 118, y: 36, seats: 2 },
  { n: 4, x: 40, y: 93, seats: 4 },
  { n: 5, x: 110, y: 93, seats: 4 },
]

const ROOM = { left: 7, right: 143, top: 9, bottom: 152 }
const FIXED = [
  { x: 111, y: 139, halfWidth: 26, halfHeight: 7 }, // counter
  { x: 21, y: 141, halfWidth: 13, halfHeight: 13 }, // door
]
/** Space a table takes, chairs included. */
const footprint = ({ x, y, seats }: Table) => ({ x, y, halfWidth: seats === 2 ? 13 : 24, halfHeight: 22 })

export function fits(tables: Table[], table: Table) {
  const a = footprint(table)
  return (
    a.x - a.halfWidth >= ROOM.left && a.x + a.halfWidth <= ROOM.right &&
    a.y - a.halfHeight >= ROOM.top && a.y + a.halfHeight <= ROOM.bottom &&
    [...tables.filter(({ n }) => n !== table.n).map(footprint), ...FIXED].every(
      (b) => Math.abs(a.x - b.x) >= a.halfWidth + b.halfWidth || Math.abs(a.y - b.y) >= a.halfHeight + b.halfHeight,
    )
  )
}

/** Moves a table, sliding along whatever is in the way. Returns the same list when it cannot move. */
export function moveTable(tables: Table[], n: number, x: number, y: number) {
  const table = tables.find((t) => t.n === n)
  if (!table) return tables
  const moved = [{ ...table, x, y }, { ...table, x }, { ...table, y }]
    .find((t) => (t.x !== table.x || t.y !== table.y) && fits(tables, t))
  return moved ? tables.map((t) => (t.n === n ? moved : t)) : tables
}
