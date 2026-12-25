import { Result } from '@adrienlcp/result'
import { describe, expect, it } from 'vitest'

import { standingsAfter, withEntryCorrected } from '@/features/sheet-frame/log'

import { valuesOf, YAMS_LINES, type YamsLine } from './yams-lines'
import { nextToPlay, type YamsCell, yamsRuleset } from './yams-ruleset'

/** The full column of the worked example (`docs/games/yams.md`): 63 above, 254 in all. */
const FULL_COLUMN: readonly [YamsLine, number][] = [
  ['ones', 3],
  ['twos', 6],
  ['threes', 9],
  ['fours', 12],
  ['fives', 15],
  ['sixes', 18],
  ['threeOfAKind', 17],
  ['fourOfAKind', 22],
  ['fullHouse', 25],
  ['smallStraight', 30],
  ['largeStraight', 40],
  ['yams', 0],
  ['chance', 22]
]

const SCATTERED = [7, 0, 12, 3, 9, 1, 11, 5, 2, 10, 4, 8, 6].flatMap((place) =>
  FULL_COLUMN.slice(place, place + 1)
)

const columnOf = (
  cells: readonly (readonly [YamsLine, number])[],
  side = 0
): YamsCell[] => cells.map(([line, value]) => ({ line, side, value }))

const logOf = (cells: readonly YamsCell[]) =>
  cells.map((entry, index) => ({ entry, id: index + 1 }))

const rulesOf = (sideCount: number) => ({
  ruleset: yamsRuleset,
  table: { options: {}, sideCount, variantId: '' }
})

const play = (cells: readonly YamsCell[], sideCount = 1) => {
  const played = standingsAfter({
    ...rulesOf(sideCount),
    entries: logOf(cells)
  })

  if (played.status === 'failure') {
    return played.error
  }

  const last = played.data.standings.at(-1)

  return last === undefined
    ? 'no standing'
    : { ...yamsRuleset.scoresOf(last), next: nextToPlay(last) }
}

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, step) => from + step)

describe('yams', () => {
  it('[yams] offers each line what five dice can give it', () => {
    expect(valuesOf('ones')).toEqual([0, 1, 2, 3, 4, 5])
    expect(valuesOf('sixes')).toEqual([0, 6, 12, 18, 24, 30])
    expect(valuesOf('threeOfAKind')).toEqual([0, ...range(5, 30)])
    // Four ones and a two make six; four sixes and a five, twenty-nine.
    expect(valuesOf('fourOfAKind')).toEqual([0, ...range(5, 30)])
    expect(valuesOf('fullHouse')).toEqual([0, 25])
    expect(valuesOf('smallStraight')).toEqual([0, 30])
    expect(valuesOf('largeStraight')).toEqual([0, 40])
    expect(valuesOf('yams')).toEqual([0, 50])
    expect(valuesOf('chance')).toEqual(range(5, 30))
  })

  it('[yams] refuses a value its line cannot score', () => {
    expect(play([{ line: 'fives', side: 0, value: 12 }])).toBe('not_a_value')
    expect(play([{ line: 'fullHouse', side: 0, value: 28 }])).toBe(
      'not_a_value'
    )
  })

  it('[yams] sums a full column and its bonus, in whatever order it was filled', () => {
    const full = { next: null, totals: [254], winners: [0] }

    expect(play(columnOf(FULL_COLUMN))).toEqual(full)
    expect(play(columnOf(SCATTERED))).toEqual(full)
  })

  it('[yams] gives the bonus at 63 above, not at 62', () => {
    const upper = columnOf(FULL_COLUMN.slice(0, 6))
    const oneShort = upper.with(0, { line: 'ones', side: 0, value: 2 })

    expect(play(upper)).toMatchObject({ totals: [98] })
    expect(play(oneShort)).toMatchObject({ totals: [62] })
  })

  it('[yams] takes the bonus back when a cell is corrected under it', () => {
    const upper = columnOf(FULL_COLUMN.slice(0, 6))
    const corrected = withEntryCorrected({
      ...rulesOf(1),
      entries: logOf(upper),
      entry: { line: 'sixes', side: 0, value: 12 },
      id: 6
    })

    expect(corrected.status).toBe('success')
    expect(
      corrected.status === 'success' &&
        play(corrected.data.entries.map(({ entry }) => entry))
    ).toMatchObject({ totals: [57] })
  })

  it('[yams] fills a cell once', () => {
    expect(
      standingsAfter({
        ...rulesOf(1),
        entries: logOf(columnOf([FULL_COLUMN[0] ?? ['ones', 0], ['ones', 4]]))
      })
    ).toEqual(Result.failure('already_filled'))
  })

  it('[yams] gives the turn to the first player with the fewest cells', () => {
    const cells: YamsCell[] = [
      { line: 'chance', side: 0, value: 20 },
      { line: 'ones', side: 1, value: 3 },
      { line: 'yams', side: 2, value: 50 },
      { line: 'twos', side: 0, value: 4 }
    ]

    expect(play(cells.slice(0, 1), 3)).toMatchObject({ next: 1 })
    expect(play(cells.slice(0, 3), 3)).toMatchObject({ next: 0 })
    // The second player's cell taken back: the turn is theirs again.
    expect(play(cells.toSpliced(1, 1), 3)).toMatchObject({ next: 1 })
  })

  it('[yams] names every player with the highest total once the grid is full', () => {
    const columns = [
      ...columnOf(FULL_COLUMN),
      ...columnOf(FULL_COLUMN, 1),
      ...columnOf(
        YAMS_LINES.map((line) => [line, line === 'chance' ? 5 : 0] as const),
        2
      )
    ]

    expect(play(columns.slice(0, -1), 3)).toMatchObject({ winners: null })
    expect(play(columns, 3)).toMatchObject({
      totals: [254, 254, 5],
      winners: [0, 1]
    })
  })
})
