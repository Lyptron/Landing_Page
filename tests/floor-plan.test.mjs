import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TABLES, fits, moveTable } from '../src/components/sections/process/tables.ts'

const find = (tables, n) => tables.find((t) => t.n === n)

test('tables start in places that fit', () => {
  for (const table of TABLES) assert.ok(fits(TABLES, table), `table ${table.n}`)
})

test('a table moves to free space and the others stay', () => {
  const moved = moveTable(TABLES, 5, 95, 95)
  assert.deepEqual([find(moved, 5).x, find(moved, 5).y], [95, 95])
  assert.deepEqual(find(moved, 4), find(TABLES, 4))
})

test('a table never leaves the room or lands on something', () => {
  assert.equal(moveTable(TABLES, 1, 75, 36), TABLES, 'another table')
  assert.equal(moveTable(TABLES, 1, -50, -50), TABLES, 'the wall')
  let tables = TABLES
  for (let i = 0; i < 2000; i++) {
    tables = moveTable(tables, 1 + (i % 5), (i * 37) % 170, (i * 53) % 170)
    for (const table of tables) assert.ok(fits(tables, table), `step ${i}, table ${table.n}`)
  }
})
