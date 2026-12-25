import { Result } from '@adrienlcp/result'
import { describe, expect, it } from 'vitest'

import { standingsAfter, withEntryTakenBack } from '@/features/sheet-frame/log'

import {
  MISSES_CHOICES,
  MISSES_OPTION,
  type SkittlesThrow,
  skittlesRuleset
} from './skittles-ruleset'

/** Throws taken in turn by `sideCount` sides, from the first. */
const inTurn = (sideCount: number, scores: readonly number[]) =>
  scores.map((score, index) => ({
    entry: { score, side: index % sideCount },
    id: index + 1
  }))

const tableOf = (sideCount: number, options: Record<string, string> = {}) => ({
  options,
  sideCount,
  variantId: ''
})

const play = (
  entries: readonly { entry: SkittlesThrow; id: number }[],
  table = tableOf(2)
) => {
  const played = standingsAfter({ entries, ruleset: skittlesRuleset, table })

  if (played.status === 'failure') {
    return played.error
  }

  const last = played.data.standings.at(-1)

  return last === undefined
    ? 'no standing'
    : { ...skittlesRuleset.scoresOf(last), next: last.next }
}

/** Léa at 48 and Marc at 38 after eight throws (`docs/games/skittles.md`). */
const TO_48 = [12, 10, 12, 10, 12, 9, 12, 9]

describe('Finnish skittles', () => {
  it('[skittles] adds the throws of each side and passes the turn', () => {
    expect(play(inTurn(2, TO_48))).toEqual({
      next: 0,
      totals: [48, 38],
      winners: null
    })
    expect(play(inTurn(2, [...TO_48, 1]))).toMatchObject({ next: 1 })
  })

  it('[skittles] gives the game to the side at exactly fifty', () => {
    expect(play(inTurn(2, [...TO_48, 2]))).toMatchObject({
      totals: [50, 38],
      winners: [0]
    })
  })

  it('[skittles] sends a side past fifty back to twenty-five', () => {
    expect(play(inTurn(2, [...TO_48, 3]))).toMatchObject({
      totals: [25, 38],
      winners: null
    })
  })

  it('[skittles] takes no throw once the game is won', () => {
    expect(play(inTurn(2, [...TO_48, 2, 5]))).toBe('game_over')
  })

  it('[skittles] puts a side out at its third miss in a row, the others playing on', () => {
    // Three sides: the first misses three times.
    const thirdMiss = inTurn(3, [0, 5, 6, 0, 5, 6, 0])

    expect(play(thirdMiss, tableOf(3))).toEqual({
      next: 1,
      totals: [0, 10, 12],
      winners: null
    })
    expect(
      play([...thirdMiss, { entry: { score: 4, side: 0 }, id: 8 }], tableOf(3))
    ).toBe('out')
  })

  it('[skittles] passes over the side that is out', () => {
    expect(
      play(inTurn(3, [0, 5, 6, 0, 5, 6, 0, 5, 6]), tableOf(3))
    ).toMatchObject({ next: 1 })
  })

  it('[skittles] forgets the misses at the first throw that scores', () => {
    expect(play(inTurn(2, [0, 5, 0, 5, 7, 5, 0]))).toMatchObject({
      totals: [7, 15],
      winners: null
    })
  })

  it('[skittles] gives the game and its fifty points to the last side in', () => {
    expect(play(inTurn(2, [0, 5, 0, 5, 0]))).toMatchObject({
      totals: [0, 50],
      winners: [1]
    })
  })

  it('[skittles] lets a side miss as often as it likes where the table plays on', () => {
    expect(
      play(
        inTurn(2, [4, 5, 0, 5, 0, 5, 0]),
        tableOf(2, { [MISSES_OPTION]: MISSES_CHOICES.playOn })
      )
    ).toMatchObject({ totals: [4, 15], winners: null })
  })

  it('[skittles] plays on once the throw that ended the game is taken back', () => {
    const won = inTurn(2, [...TO_48, 2])
    const takenBack = withEntryTakenBack({
      entries: won,
      id: 9,
      ruleset: skittlesRuleset,
      table: tableOf(2)
    })

    expect(takenBack).toEqual(Result.success({ entries: won.slice(0, 8) }))
    expect(play(won.slice(0, 8))).toMatchObject({ next: 0, winners: null })
  })
})
