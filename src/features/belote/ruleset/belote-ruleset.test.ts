import { describe, expect, it } from 'vitest'

import { standingsAfter } from '@/features/sheet-frame/log'

import {
  type BeloteDeal,
  type BeloteVariantId,
  beloteCountOf,
  beloteRuleset,
  ROUNDING_CHOICES,
  ROUNDING_OPTION,
  TIE_CHOICES,
  TIE_OPTION
} from './belote-ruleset'

const A = 0
const B = 1

const deal = (
  taker: 0 | 1,
  points: number,
  rest: Partial<BeloteDeal> = {}
): BeloteDeal => ({ belote: null, capot: null, points, taker, ...rest })

type Options = Record<string, string>

const play = (
  deals: readonly BeloteDeal[],
  options: Options = {},
  variantId: BeloteVariantId = 'to-1000'
) => {
  const played = standingsAfter({
    entries: deals.map((entry, index) => ({ entry, id: index + 1 })),
    ruleset: beloteRuleset,
    table: { options, sideCount: 2, variantId }
  })

  if (played.status === 'failure') {
    return played.error
  }

  const last = played.data.standings.at(-1)

  return last === undefined
    ? 'no standing'
    : { ...beloteRuleset.scoresOf(last), heldOver: last.heldOver }
}

const totalsOf = (deals: readonly BeloteDeal[], options?: Options) => {
  const played = play(deals, options)

  return typeof played === 'string' ? played : played.totals
}

describe('belote', () => {
  it('[belote] marks what each team made on a take that holds', () => {
    expect(totalsOf([deal(A, 100)])).toEqual([100, 62])
    expect(totalsOf([deal(B, 82)])).toEqual([80, 82])
  })

  it('[belote] gives every point to the defence on a take that fails', () => {
    expect(totalsOf([deal(A, 80)])).toEqual([0, 162])
  })

  it('[belote] counts the belote in the contract, for either side', () => {
    // 72 and the belote beat 90.
    expect(totalsOf([deal(A, 72, { belote: A })])).toEqual([92, 90])
    // 90 falls to 72 and the belote.
    expect(totalsOf([deal(A, 90, { belote: B })])).toEqual([0, 182])
  })

  it('[belote] leaves the belote to its team on a take that fails', () => {
    expect(totalsOf([deal(A, 60, { belote: A })])).toEqual([20, 162])
  })

  it('[belote] counts 252 for the eight tricks, whoever takes them', () => {
    expect(totalsOf([deal(A, 162, { capot: A })])).toEqual([252, 0])
    expect(totalsOf([deal(A, 0, { capot: B })])).toEqual([0, 252])
    expect(totalsOf([deal(A, 162, { belote: B, capot: A })])).toEqual([252, 20])
  })

  it('[belote] refuses points that are not a deal’s', () => {
    expect(play([deal(A, 163)])).toBe('not_a_count')
    expect(play([deal(A, 100, { capot: A })])).toBe('not_a_count')
  })

  it('[belote] holds the takers’ points over on a tied deal, for whoever wins the next', () => {
    expect(play([deal(A, 81)])).toEqual({
      heldOver: 81,
      totals: [0, 81],
      winners: null
    })
    expect(play([deal(A, 81), deal(A, 100)])).toMatchObject({
      heldOver: 0,
      totals: [181, 143]
    })
    expect(totalsOf([deal(A, 81), deal(A, 60)])).toEqual([0, 324])
  })

  it('[belote] ties at ninety-one once a belote is counted', () => {
    expect(play([deal(A, 71, { belote: A })])).toMatchObject({
      heldOver: 91,
      totals: [0, 91]
    })
  })

  it('[belote] fails the takers on a tie where the table says so', () => {
    expect(
      play([deal(A, 81)], { [TIE_OPTION]: TIE_CHOICES.fails })
    ).toMatchObject({ heldOver: 0, totals: [0, 162] })
  })

  it('[belote] rounds to the nearest ten where the table says so, and wins by it', () => {
    const toTen = { [ROUNDING_OPTION]: ROUNDING_CHOICES.toTen }

    expect(totalsOf([deal(A, 84)], toTen)).toEqual([80, 80])
    expect(totalsOf([deal(A, 85)], toTen)).toEqual([90, 80])
    // The federation's example: at 910, a deal of 85 makes 1,000.
    const at910 = {
      heldOver: 0,
      isHeldOverOnTie: true,
      isRounded: true,
      target: 1000,
      totals: [910, 500] as const
    }

    expect(beloteCountOf(at910, deal(A, 85)).marks).toEqual([90, 80])
    const written = beloteRuleset.write(at910, deal(A, 85))
    expect(
      written.status === 'success' &&
        beloteRuleset.scoresOf(written.data.standing)
    ).toEqual({ totals: [1000, 580], winners: [A] })
  })

  it('[belote] gives the game to the higher total when both pass the target', () => {
    const near501 = (totals: readonly [number, number]) => {
      const written = beloteRuleset.write(
        {
          heldOver: 0,
          isHeldOverOnTie: true,
          isRounded: false,
          target: 501,
          totals
        },
        deal(A, 82)
      )

      return (
        written.status === 'success' &&
        beloteRuleset.scoresOf(written.data.standing)
      )
    }

    expect(near501([480, 490])).toEqual({ totals: [562, 570], winners: [B] })
    // Level past the target: the table deals again.
    expect(near501([488, 490])).toEqual({ totals: [570, 570], winners: null })
  })

  it('[belote] takes no deal once a team is at the target', () => {
    const capots = [1, 2].map(() => deal(A, 162, { capot: A }))

    expect(play(capots, {}, 'to-501')).toMatchObject({
      totals: [504, 0],
      winners: [A]
    })
    expect(play([...capots, deal(A, 90)], {}, 'to-501')).toBe('game_over')
  })
})
