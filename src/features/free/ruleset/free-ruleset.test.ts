import { describe, expect, it } from 'vitest'

import { standingsAfter } from '@/features/sheet-frame/log'

import {
  freeRuleset,
  leadersOf,
  WINS_CHOICES,
  WINS_OPTION
} from './free-ruleset'

const play = (
  lines: readonly (readonly number[])[],
  options: Record<string, string> = {}
) => {
  const played = standingsAfter({
    entries: lines.map((points, index) => ({
      entry: { points: [...points] },
      id: index + 1
    })),
    ruleset: freeRuleset,
    table: { options, sideCount: 3, variantId: '' }
  })

  return played.status === 'failure'
    ? played.error
    : played.data.standings.at(-1)
}

const leaders = (
  lines: readonly (readonly number[])[],
  options?: Record<string, string>
) => {
  const standing = play(lines, options)

  return typeof standing === 'object' ? leadersOf(standing) : standing
}

const LINES = [
  [12, 0, 5],
  [-20, 3, 5]
]

describe('free sheet', () => {
  it('[free] adds and takes points, a side left out keeping its total', () => {
    expect(play(LINES)).toMatchObject({ totals: [-8, 3, 10] })
  })

  it('[free] puts the highest total ahead, or the lowest where the table chose so', () => {
    expect(leaders(LINES)).toEqual([2])
    expect(leaders(LINES, { [WINS_OPTION]: WINS_CHOICES.lowest })).toEqual([0])
    expect(leaders([[4, 4, 1]])).toEqual([0, 1])
  })

  it('[free] refuses a line that gives nothing, or not one count a side', () => {
    expect(play([[0, 0, 0]])).toBe('blank')
    expect(play([[1, 2]])).toBe('not_the_table')
  })
})
