import { describe, expect, it } from 'vitest'

import { standingsAfter } from '@/features/sheet-frame/log'

import {
  type Dart,
  dartsRuleset,
  dartsVisitSchema,
  FINISH_CHOICES,
  FINISH_OPTION,
  isDart,
  visitOf
} from './darts-ruleset'

/** « T20 » is a triple twenty, « D25 » the bull, « 0 » a miss. */
const dart = (word: string): Dart => ({
  number: Number(word.replace(/\D/, '')),
  times: word.startsWith('T') ? 3 : word.startsWith('D') ? 2 : 1
})

const darts = (words: string): Dart[] => words.split(' ').map(dart)

const visit = (
  remaining: number,
  words: string,
  finish: 'any' | 'double' = 'double'
) => {
  const counted = visitOf({ darts: darts(words), finish, remaining })

  return [counted.outcome, counted.remaining, counted.darts.length]
}

/** Visits taken in turn by two sides, from the first. */
const play = (
  visits: readonly string[],
  { options = {}, variantId = '501' } = {}
) => {
  const played = standingsAfter({
    entries: visits.map((words, index) => ({
      entry: { darts: darts(words), side: index % 2 },
      id: index + 1
    })),
    ruleset: dartsRuleset,
    table: { options, sideCount: 2, variantId }
  })

  return played.status === 'failure'
    ? played.error
    : played.data.standings.at(-1)
}

describe('darts', () => {
  it('[darts] takes each visit off the score left', () => {
    expect(play(['T20 T20 T20', '20 5 1'])).toMatchObject({
      next: 0,
      sides: [
        { dartsThrown: 3, remaining: 321 },
        { dartsThrown: 3, remaining: 475 }
      ]
    })
  })

  it('[darts] starts from the score of the variant', () => {
    expect(play(['0 0 0'], { variantId: '301' })).toMatchObject({
      sides: [{ remaining: 301 }, { remaining: 301 }]
    })
  })

  it('[darts] is won on the double that makes zero, the bull being one', () => {
    expect(visit(32, 'D16')).toEqual(['won', 0, 1])
    expect(visit(50, 'D25')).toEqual(['won', 0, 1])
    expect(visit(170, 'T20 T20 D25')).toEqual(['won', 0, 3])
  })

  it('[darts] counts no dart thrown after the winning one', () => {
    expect(visit(32, 'D16 20 20')).toEqual(['won', 0, 1])
  })

  it('[darts] is bust past zero, at zero without a double, and at one', () => {
    expect(visit(32, '10 T20')).toEqual(['bust', 32, 2])
    expect(visit(20, '20')).toEqual(['bust', 20, 1])
    expect(visit(33, 'D16')).toEqual(['bust', 33, 1])
    expect(visit(34, 'D16')).toEqual(['scored', 2, 1])
  })

  it('[darts] finishes on any dart where the table chose so', () => {
    expect(visit(20, '20', 'any')).toEqual(['won', 0, 1])
    expect(visit(33, 'D16 1', 'any')).toEqual(['won', 0, 2])
    expect(visit(20, 'T20', 'any')).toEqual(['bust', 20, 1])
  })

  it('[darts] ends the leg in nine darts, and takes no visit after', () => {
    const nineDarts = ['T20 T20 T20', '0 0 0', 'T20 T20 T20', '0 0 0']
    const won = [...nineDarts, 'T20 T19 D12']
    const last = play(won)

    expect(last).toMatchObject({
      sides: [{ dartsThrown: 9, remaining: 0 }, {}]
    })
    expect(
      typeof last === 'object' ? dartsRuleset.scoresOf(last).winners : last
    ).toEqual([0])
    expect(play([...won, '20 20 20'])).toBe('game_over')
  })

  it('[darts] reads the finish from the table, a double by default', () => {
    expect(play(['0 0 0'])).toMatchObject({ finish: 'double' })
    expect(
      play(['0 0 0'], { options: { [FINISH_OPTION]: FINISH_CHOICES.any } })
    ).toMatchObject({ finish: 'any' })
  })

  it('[darts] knows what a board holds', () => {
    expect(['T25', 'D0', 'T0'].map((word) => isDart(dart(word)))).toEqual([
      false,
      false,
      false
    ])
    expect(['D25', '25', '0', 'T20'].every((word) => isDart(dart(word)))).toBe(
      true
    )
    expect(play(['T25'])).toBe('not_a_dart')
    expect(
      dartsVisitSchema.safeParse({ darts: [{ number: 21, times: 1 }], side: 0 })
        .success
    ).toBe(false)
  })
})
