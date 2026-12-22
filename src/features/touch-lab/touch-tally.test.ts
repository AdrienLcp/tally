import { describe, expect, test } from 'vitest'

import { EMPTY_TOUCH_TALLY, type TouchChange, tallyTouch } from './touch-tally'

const down = (id: number): TouchChange => ({
  finger: { id, x: id, y: id },
  type: 'down'
})

const after = (changes: readonly TouchChange[]) =>
  changes.reduce(tallyTouch, EMPTY_TOUCH_TALLY)

describe('touch tally', () => {
  test('counts the fingers down and remembers the most it saw', () => {
    const tally = after([
      down(1),
      down(2),
      down(3),
      { fingerId: 2, type: 'lifted' }
    ])

    expect(tally.fingers.map((finger) => finger.id)).toEqual([1, 3])
    expect(tally.highestCount).toBe(3)
  })

  test('counts apart the fingers the system took back', () => {
    const tally = after([
      down(1),
      down(2),
      { fingerId: 1, type: 'taken-away' },
      { fingerId: 2, type: 'taken-away' }
    ])

    expect(tally).toEqual({ fingers: [], highestCount: 2, takenAwayCount: 2 })
  })

  test('keeps a finished try readable until the next first finger', () => {
    const finished = after([
      down(1),
      down(2),
      { fingerId: 1, type: 'taken-away' },
      { fingerId: 2, type: 'lifted' }
    ])

    expect(finished).toEqual({
      fingers: [],
      highestCount: 2,
      takenAwayCount: 1
    })
    expect(tallyTouch(finished, down(7))).toMatchObject({
      highestCount: 1,
      takenAwayCount: 0
    })
  })

  test('follows a finger that moves and ignores one it never saw', () => {
    const tally = after([
      down(1),
      { finger: { id: 1, x: 40, y: 50 }, type: 'moved' },
      { finger: { id: 9, x: 0, y: 0 }, type: 'moved' },
      { fingerId: 9, type: 'taken-away' }
    ])

    expect(tally).toEqual({
      fingers: [{ id: 1, x: 40, y: 50 }],
      highestCount: 1,
      takenAwayCount: 0
    })
  })
})
