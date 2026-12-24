import { describe, expect, it } from 'vitest'

import {
  EMPTY_FINGER_TABLE,
  type FingerTable,
  fingerTableStatus,
  type Touch,
  touchFingerTable
} from './finger-table'

const after = (
  touches: readonly Touch[],
  table: FingerTable = EMPTY_FINGER_TABLE
): FingerTable => touches.reduce(touchFingerTable, table)

const down = (id: number): Touch => ({ id, type: 'down', x: id * 10, y: 0 })

const lifted = (id: number): Touch => ({ id, type: 'lifted' })

const takenBack = (id: number): Touch => ({ id, type: 'taken-back' })

const FIVE_DOWN = [down(1), down(2), down(3), down(4), down(5)]

const statusOf = (table: FingerTable) => fingerTableStatus({ fewest: 2, table })

describe('the fingers resting on the surface', () => {
  it('[fingers] seats each finger on the lowest free place', () => {
    const table = after([down(1), down(2), down(3), lifted(2), down(9)])

    expect(table.fingers.map(({ id, seat }) => [id, seat])).toEqual([
      [1, 0],
      [3, 2],
      [9, 1]
    ])
  })

  it('[fingers] follows a finger that moves, without starting the wait again', () => {
    const rested = after([down(1), down(2)])
    const moved = touchFingerTable(rested, { id: 2, type: 'moved', x: 7, y: 8 })

    expect(moved.fingers[1]).toMatchObject({ id: 2, x: 7, y: 8 })
    expect(moved.gathering).toBe(rested.gathering)
  })

  it('[fingers] starts the wait again when a finger comes or goes', () => {
    const two = after([down(1), down(2)])
    const three = touchFingerTable(two, down(3))
    const twoAgain = touchFingerTable(three, lifted(1))

    expect(three.gathering).toBeGreaterThan(two.gathering)
    expect(twoAgain.gathering).toBeGreaterThan(three.gathering)
  })

  it('[fingers] keeps a lifted finger to draw while it leaves', () => {
    const table = after([down(1), down(2), lifted(1)])
    const [leaving] = table.leaving

    expect(table.fingers.map((finger) => finger.id)).toEqual([2])
    expect(leaving).toMatchObject({ id: 1, seat: 0 })
    expect(
      touchFingerTable(table, { key: leaving?.key ?? '', type: 'gone' }).leaving
    ).toEqual([])
  })

  it('[fingers] ignores a touch it never saw come down', () => {
    const table = after([down(1)])

    expect(touchFingerTable(table, lifted(7))).toBe(table)
    expect(touchFingerTable(table, takenBack(7))).toBe(table)
  })

  it('[fingers] forgets every finger to draw again', () => {
    const cleared = after([...FIVE_DOWN, { type: 'cleared' }])

    expect(cleared.fingers).toEqual([])
    expect(cleared.leaving).toEqual([])
    expect(statusOf(cleared)).toBe('empty')
  })
})

describe('where a table stands before its draw', () => {
  it('[fingers] waits for as many fingers as the draw needs', () => {
    expect(statusOf(EMPTY_FINGER_TABLE)).toBe('empty')
    expect(statusOf(after([down(1)]))).toBe('short')
    expect(statusOf(after([down(1), down(2)]))).toBe('gathered')
    expect(
      fingerTableStatus({ fewest: 3, table: after([down(1), down(2)]) })
    ).toBe('short')
  })

  it('[fingers] takes five fingers and holds the draw while a sixth rests', () => {
    const six = after([...FIVE_DOWN, down(6)])

    expect(six.fingers).toHaveLength(5)
    expect(statusOf(after(FIVE_DOWN))).toBe('gathered')
    expect(statusOf(six)).toBe('overfull')
  })

  it('[fingers] draws between the five once the sixth is lifted', () => {
    const six = after([...FIVE_DOWN, down(6)])
    const five = touchFingerTable(six, lifted(6))

    expect(statusOf(five)).toBe('gathered')
    expect(five.gathering).toBeGreaterThan(six.gathering)
  })

  it('[fingers] reads five fingers taken back at once as a sixth finger', () => {
    const takenAway = after([
      ...FIVE_DOWN,
      takenBack(1),
      takenBack(2),
      takenBack(3),
      takenBack(4),
      takenBack(5)
    ])

    expect(takenAway.fingers).toEqual([])
    expect(statusOf(takenAway)).toBe('overfull')
    // The browser also says each cancelled touch left the surface.
    expect(statusOf(after([lifted(1), lifted(2)], takenAway))).toBe('overfull')
  })

  it('[fingers] starts over with the next finger down', () => {
    const takenAway = after([...FIVE_DOWN, ...[1, 2, 3, 4, 5].map(takenBack)])

    expect(statusOf(after([down(11)], takenAway))).toBe('short')
    expect(statusOf(after([down(11), down(12)], takenAway))).toBe('gathered')
  })

  it('[fingers] takes fingers lifted or taken back one by one for the table leaving', () => {
    expect(
      statusOf(after([...FIVE_DOWN, ...[1, 2, 3, 4, 5].map(lifted)]))
    ).toBe('empty')
    expect(
      statusOf(after([down(1), down(2), takenBack(1), takenBack(2)]))
    ).toBe('empty')
    expect(
      statusOf(
        after([
          ...FIVE_DOWN,
          takenBack(1),
          lifted(2),
          ...[3, 4, 5].map(takenBack)
        ])
      )
    ).toBe('empty')
  })
})
