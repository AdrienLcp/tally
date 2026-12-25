import { describe, expect, it } from 'vitest'

import { standingsAfter, withEntryCorrected } from '@/features/sheet-frame/log'

import {
  BOUTS,
  CONTRACTS,
  HANDFULS,
  PETITS,
  SLAMS,
  type TarotDeal,
  tarotRuleset,
  tarotTakesOf
} from './tarot-ruleset'

const deal = (changed: Partial<TarotDeal>): TarotDeal => ({
  bouts: 2,
  contract: 'guard',
  handful: 'none',
  partner: null,
  petit: 'none',
  points: 41,
  slam: 'none',
  taker: 0,
  ...changed
})

const takesOf = (changed: Partial<TarotDeal>, playerCount = 4) =>
  tarotTakesOf({ deal: deal(changed), playerCount })

const rulesOf = (sideCount: number) => ({
  ruleset: tarotRuleset,
  table: { options: {}, sideCount, variantId: '' }
})

const logOf = (deals: readonly TarotDeal[]) =>
  deals.map((entry, index) => ({ entry, id: index + 1 }))

const play = (deals: readonly TarotDeal[], sideCount: number) => {
  const played = standingsAfter({
    ...rulesOf(sideCount),
    entries: logOf(deals)
  })

  return played.status === 'success'
    ? played.data.standings.at(-1)?.totals
    : played.error
}

/** The four deals of the example pages: Léa, Hugo, Mamie Jo, Marc, Inès. */
const LEA = 0
const HUGO = 1
const MAMIE_JO = 2
const MARC = 3
const INES = 4

const EVENING = [
  deal({ contract: 'small', partner: INES, points: 37, taker: MARC }),
  deal({ partner: LEA, points: 61, taker: MAMIE_JO }),
  deal({ contract: 'small', points: 45, taker: HUGO }),
  deal({ partner: HUGO, petit: 'attack', points: 49, taker: LEA })
]

describe('tarot', () => {
  it('[tarot] counts the federation’s five examples at four players', () => {
    expect(takesOf({ handful: 'single', petit: 'attack', points: 49 })).toEqual(
      [318, -106, -106, -106]
    )
    expect(
      takesOf({ contract: 'guardWithout', petit: 'defence', points: 45 })
    ).toEqual([228, -76, -76, -76])
    expect(
      takesOf({
        contract: 'small',
        handful: 'single',
        petit: 'attack',
        points: 34
      })
    ).toEqual([-126, 42, 42, 42])
    expect(takesOf({ handful: 'single', points: 52 })).toEqual([
      276, -92, -92, -92
    ])
    expect(
      takesOf({
        handful: 'single',
        petit: 'attack',
        points: 87,
        slam: 'announcedMade'
      })
    ).toEqual([1746, -582, -582, -582])
  })

  it('[tarot] asks for 56, 51, 41 or 36 points by the bouts held', () => {
    const justMade = [56, 51, 41, 36]

    for (const bouts of BOUTS) {
      const points = justMade[bouts] ?? 0

      expect(takesOf({ bouts, points })[0]).toBe(150)
      expect(takesOf({ bouts, points: points - 1 })[0]).toBe(-156)
    }
  })

  it('[tarot] multiplies by the contract', () => {
    expect(CONTRACTS.map((contract) => takesOf({ contract })[1])).toEqual([
      -25, -50, -100, -150
    ])
  })

  it('[tarot] gives the petit to its camp, whoever wins the deal', () => {
    expect(takesOf({ petit: 'defence' })[0]).toBe(90)
    expect(takesOf({ petit: 'defence', points: 40 })[0]).toBe(-216)
    expect(takesOf({ petit: 'attack', points: 40 })[0]).toBe(-96)
  })

  it('[tarot] adds the handful to the winning camp, not multiplied', () => {
    expect(
      HANDFULS.map(
        (handful) => takesOf({ contract: 'guardAgainst', handful })[1]
      )
    ).toEqual([-150, -170, -180, -190])
    expect(takesOf({ handful: 'triple', points: 40 })[1]).toBe(92)
  })

  it('[tarot] counts a slam, made or not, by whoever makes it', () => {
    expect(takesOf({ points: 91, slam: 'made' })[1]).toBe(-350)
    expect(takesOf({ points: 80, slam: 'announcedFailed' })[1]).toBe(72)
    expect(takesOf({ points: 0, slam: 'defence' })[1]).toBe(332)
  })

  it('[tarot] shares a deal between two defenders at three', () => {
    expect(takesOf({}, 3)).toEqual([100, -50, -50])
  })

  it('[tarot] gives the partner one share and the taker two at five', () => {
    expect(takesOf({ partner: HUGO, petit: 'attack', points: 49 }, 5)).toEqual([
      172, 86, -86, -86, -86
    ])
  })

  it('[tarot] gives a taker alone at five every share', () => {
    expect(takesOf({ contract: 'small', points: 45 }, 5)).toEqual([
      116, -29, -29, -29, -29
    ])
  })

  it('[tarot] sums every deal to zero, whatever is entered', () => {
    for (const playerCount of [3, 4, 5]) {
      for (const partner of playerCount === 5 ? [null, 3] : [null]) {
        for (const petit of PETITS) {
          for (const handful of HANDFULS) {
            for (const slam of SLAMS) {
              for (const points of [0, 40, 41, 91]) {
                const takes = takesOf(
                  { handful, partner, petit, points, slam },
                  playerCount
                )

                expect(takes.reduce((sum, take) => sum + take, 0)).toBe(0)
              }
            }
          }
        }
      }
    }
  })

  it('[tarot] adds up an evening at five', () => {
    expect(play(EVENING, 5)).toEqual([262, 141, 94, -263, -234])
  })

  it('[tarot] counts every total again once an early deal is corrected', () => {
    const corrected = withEntryCorrected({
      ...rulesOf(5),
      entries: logOf(EVENING),
      // Marc made his small after all, by four.
      entry: deal({
        contract: 'small',
        partner: INES,
        points: 45,
        taker: MARC
      }),
      id: 1
    })

    expect(
      corrected.status === 'success' &&
        play(
          corrected.data.entries.map(({ entry }) => entry),
          5
        )
    ).toEqual([204, 83, 36, -147, -176])
  })

  it('[tarot] refuses a deal the table cannot have played', () => {
    expect(play([deal({ points: 92 })], 4)).toBe('not_a_count')
    expect(play([deal({ partner: 1 })], 4)).toBe('no_partner_at_this_table')
    expect(play([deal({ partner: 0 })], 5)).toBe('partner_is_taker')
    expect(play([deal({ taker: 4 })], 4)).toBe('unknown_player')
    expect(play([deal({ points: 40, slam: 'made' })], 4)).toBe(
      'slam_against_the_contract'
    )
  })

  it('[tarot] never ends a game by its score', () => {
    expect(tarotRuleset.scoresOf({ totals: [5000, -5000] }).winners).toBeNull()
  })
})
