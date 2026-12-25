import { Result } from '@adrienlcp/result'
import { describe, expect, it } from 'vitest'

import {
  type LoggedEntry,
  standingsAfter,
  withEntryAdded,
  withEntryCorrected,
  withEntryTakenBack
} from './log'
import type { Ruleset } from './ruleset'

/** A game of one side that counts up to ten and never past it. */
const countingToTen: Ruleset<number, number, 'past_ten'> = {
  begin: () => 0,
  scoresOf: (total) => ({
    totals: [total],
    winners: total === 10 ? [0] : null
  }),
  write: (total, points) =>
    total + points > 10
      ? Result.failure('past_ten')
      : Result.success({ standing: total + points })
}

const rules = {
  ruleset: countingToTen,
  table: { options: {}, sideCount: 1, variantId: 'ten' }
}

const logOf = (...points: number[]): LoggedEntry<number>[] =>
  points.map((entry, index) => ({ entry, id: index + 1 }))

const totalsAfter = (entries: readonly LoggedEntry<number>[]) =>
  standingsAfter({ ...rules, entries })

describe('a sheet’s log', () => {
  it('[log] counts the score after each entry, in order', () => {
    expect(totalsAfter(logOf(2, 3, 1))).toEqual(
      Result.success({ standings: [2, 5, 6] })
    )
  })

  it('[log] numbers a new entry after every entry it holds', () => {
    expect(
      withEntryAdded({ ...rules, entries: logOf(2, 3), entry: 4 })
    ).toEqual(Result.success({ entries: logOf(2, 3, 4) }))
  })

  it('[log] refuses an entry the rules refuse', () => {
    expect(
      withEntryAdded({ ...rules, entries: logOf(6, 3), entry: 2 })
    ).toEqual(Result.failure('past_ten'))
  })

  it('[log] gives, once an old entry is taken back, the score of a log that never held it', () => {
    const takenBack = withEntryTakenBack({
      ...rules,
      entries: logOf(2, 3, 1),
      id: 1
    })

    expect(takenBack).toEqual(
      Result.success({
        entries: [
          { entry: 3, id: 2 },
          { entry: 1, id: 3 }
        ]
      })
    )
    expect(
      totalsAfter([
        { entry: 3, id: 2 },
        { entry: 1, id: 3 }
      ])
    ).toEqual(Result.success({ standings: [3, 4] }))
  })

  it('[log] gives, once an old entry is corrected, the score of a log written right from the start', () => {
    const corrected = withEntryCorrected({
      ...rules,
      entries: logOf(2, 3, 1),
      entry: 5,
      id: 1
    })

    expect(corrected).toEqual(Result.success({ entries: logOf(5, 3, 1) }))
    expect(totalsAfter(logOf(5, 3, 1))).toEqual(
      Result.success({ standings: [5, 8, 9] })
    )
  })

  it('[log] refuses a correction that makes a later entry break the rules', () => {
    expect(
      withEntryCorrected({
        ...rules,
        entries: logOf(2, 3, 4),
        entry: 6,
        id: 1
      })
    ).toEqual(Result.failure('past_ten'))
  })
})
