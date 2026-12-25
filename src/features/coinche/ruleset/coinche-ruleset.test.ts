import { describe, expect, it } from 'vitest'

import {
  BIDS,
  CAPOT_BID,
  type CoincheDeal,
  coincheCountOf,
  coincheRuleset
} from './coinche-ruleset'

const A = 0
const B = 1

const deal = (changed: Partial<CoincheDeal>): CoincheDeal => ({
  announcements: null,
  belote: null,
  bid: 100,
  capot: null,
  points: 110,
  stake: 1,
  taker: A,
  ...changed
})

const WITH_BID = { isBidCounted: true }
const POINTS_ONLY = { isBidCounted: false }

const marksOf = (changed: Partial<CoincheDeal>, counting = WITH_BID) =>
  coincheCountOf(counting, deal(changed)).marks

const BLANK = coincheRuleset.begin({
  options: {},
  sideCount: 2,
  variantId: 'to-2000'
})

const scoresAfter = (
  totals: readonly [number, number],
  changed: Partial<CoincheDeal>,
  standing = BLANK
) => {
  const written = coincheRuleset.write({ ...standing, totals }, deal(changed))

  return written.status === 'success'
    ? coincheRuleset.scoresOf(written.data.standing)
    : written.error
}

describe('coinche', () => {
  it('[coinche] adds the bid to the takers’ points on a contract made', () => {
    expect(marksOf({})).toEqual([210, 50])
    expect(marksOf({ bid: 80, points: 52, taker: B })).toEqual([240, 0])
  })

  it('[coinche] gives the defence 160 and the bid on a contract failed', () => {
    expect(marksOf({ points: 99 })).toEqual([0, 260])
    // The bid is reached, but the defence has as much.
    expect(marksOf({ belote: B, bid: 80, points: 90 })).toEqual([0, 260])
  })

  it('[coinche] counts the belote towards the bid, and leaves it to failed takers', () => {
    expect(marksOf({ belote: A, points: 82 })).toEqual([200, 80])
    expect(marksOf({ belote: A, points: 70 })).toEqual([20, 260])
  })

  it('[coinche] doubles and quadruples what the winning camp marks', () => {
    expect(marksOf({ stake: 2 })).toEqual([520, 0])
    expect(marksOf({ stake: 4 })).toEqual([1040, 0])
    expect(marksOf({ points: 60, stake: 2 })).toEqual([0, 520])
    expect(marksOf({ points: 60, stake: 4 })).toEqual([0, 1040])
  })

  it('[coinche] leaves its belote to a defence that coinched and lost', () => {
    expect(marksOf({ belote: B, points: 120, stake: 2 })).toEqual([520, 20])
  })

  it('[coinche] asks for the eight tricks when the capot is bid', () => {
    expect(marksOf({ bid: CAPOT_BID, capot: A, points: 162 })).toEqual([500, 0])
    expect(marksOf({ bid: CAPOT_BID, points: 160 })).toEqual([0, 410])
    expect(
      marksOf({ bid: CAPOT_BID, capot: A, points: 162, stake: 2 })
    ).toEqual([1000, 0])
  })

  it('[coinche] counts announcements towards the bid and hands them to the winners', () => {
    const tierce = { points: 20, team: A } as const

    expect(marksOf({ announcements: tierce, points: 82 })).toEqual([200, 80])
    expect(marksOf({ announcements: tierce, points: 60 })).toEqual([0, 280])
    // The takers' capot takes the defence's announcements.
    expect(
      marksOf({
        announcements: { points: 50, team: B },
        capot: A,
        points: 162
      })
    ).toEqual([400, 0])
  })

  it('[coinche] leaves the bid out where the table counts the points alone', () => {
    // The federation's figures at contrée: 117 marked 120, a coinched deal 320.
    expect(marksOf({ bid: 110, points: 117 }, POINTS_ONLY)).toEqual([120, 50])
    expect(marksOf({ points: 60 }, POINTS_ONLY)).toEqual([0, 160])
    expect(marksOf({ stake: 2 }, POINTS_ONLY)).toEqual([320, 0])
  })

  it('[coinche] ends the game at the target, on the rounded points', () => {
    expect(scoresAfter([1770, 900], { bid: 110, points: 117 })).toEqual({
      totals: [2000, 950],
      winners: [A]
    })
    expect(
      scoresAfter([1880, 900], { points: 117 }, { ...BLANK, ...POINTS_ONLY })
    ).toEqual({ totals: [2000, 950], winners: [A] })
  })

  it('[coinche] plays on while a belote alone carries a team to the target', () => {
    expect(scoresAfter([1980, 900], { belote: A, points: 50 })).toEqual({
      totals: [2000, 1160],
      winners: null
    })
  })

  it('[coinche] refuses a bid out of the scale, and announcements a table plays without', () => {
    expect(BIDS).toHaveLength(18)
    expect(scoresAfter([0, 0], { bid: 85 })).toBe('not_a_bid')
    expect(
      scoresAfter(
        [0, 0],
        { announcements: { points: 20, team: A } },
        { ...BLANK, hasAnnouncements: false }
      )
    ).toBe('no_announcements')
  })
})
