import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import {
  areWholeCards,
  BELOTE_POINTS,
  type ByTeam,
  belotePointsOf,
  byTeam,
  cardPointsOf,
  roundedToTen,
  teamAhead
} from '@/features/belote-deal/deal-cards'
import { dealCardsShape, teamSchema } from '@/features/belote-deal/deal-schema'
import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** The points a game is played to, by variant (`docs/games/coinche.md`). */
export const COINCHE_TARGETS = { 'to-1000': 1000, 'to-2000': 2000 } as const

export type CoincheVariantId = keyof typeof COINCHE_TARGETS

const isVariantId = (id: string): id is CoincheVariantId =>
  id in COINCHE_TARGETS

/** Whether the bid is added to what the deal gives, by the option's id. */
export const COUNTING_OPTION = 'counting'
export const COUNTING_CHOICES = {
  points: 'points',
  pointsAndBid: 'points-and-bid'
} as const

/** Whether runs and squares are announced. */
export const ANNOUNCEMENTS_OPTION = 'announcements'
export const ANNOUNCEMENTS_CHOICES = {
  with: 'with',
  without: 'without'
} as const

/** A bid of the eight tricks: nothing is bid above it. */
export const CAPOT_BID = 250

const LOWEST_BID = 80
const BID_STEP = 10

/** Every bid, by tens from 80, the capot last. */
export const BIDS = Array.from(
  { length: (CAPOT_BID - LOWEST_BID) / BID_STEP + 1 },
  (_, step) => LOWEST_BID + step * BID_STEP
)

/** What the points are multiplied by: plain, coinched, surcoinched. */
export const STAKES = [1, 2, 4] as const

export type Stake = (typeof STAKES)[number]

/** What a deal is worth to the defence when the contract fails, and to coinched takers. */
const WHOLE_DEAL = 160

/** The highest total of announcements a camp can be handed. */
export const ANNOUNCEMENTS_MAX = 400

export const coincheDealSchema = z.object({
  ...dealCardsShape,
  /** The runs and squares of the one team whose announcements count. */
  announcements: z.nullable(
    z.object({
      points: z.int().check(z.gte(0), z.lte(ANNOUNCEMENTS_MAX)),
      team: teamSchema
    })
  ),
  bid: z.int().check(z.gte(LOWEST_BID), z.lte(CAPOT_BID)),
  stake: z.union([z.literal(1), z.literal(2), z.literal(4)])
})

export type CoincheDeal = z.infer<typeof coincheDealSchema>

export type CoincheStanding = {
  readonly hasAnnouncements: boolean
  readonly isBidCounted: boolean
  /** Whether each team reached the target by more than a belote. */
  readonly reached: readonly [boolean, boolean]
  readonly target: number
  readonly totals: ByTeam
}

export type CoincheRefusal =
  | 'game_over'
  | 'no_announcements'
  | 'not_a_bid'
  | 'not_a_count'

export type CoincheOutcome = 'failed' | 'made'

type Camps = { readonly defence: number; readonly takers: number }

const announcedBy = ({ announcements, taker }: CoincheDeal): Camps => {
  const points = announcements?.points ?? 0

  return announcements?.team === taker
    ? { defence: 0, takers: points }
    : { defence: points, takers: 0 }
}

/** What a deal gives each team, and how it ended. */
export const coincheCountOf = (
  { isBidCounted }: Pick<CoincheStanding, 'isBidCounted'>,
  deal: CoincheDeal
): { readonly marks: ByTeam; readonly outcome: CoincheOutcome } => {
  const { bid, capot, stake, taker } = deal
  const cards = cardPointsOf(deal)
  const belote = belotePointsOf(deal)
  const announced = announcedBy(deal)
  const everyAnnouncement = announced.takers + announced.defence
  const countedBid = isBidCounted ? bid : 0
  const isTakersCapot = capot === taker

  const takers = cards.takers + belote.takers + announced.takers
  const defence = cards.defence + belote.defence + announced.defence
  const isBidReached = bid === CAPOT_BID ? isTakersCapot : takers >= bid
  const isMade = isBidReached && takers > defence

  const marked = (points: Camps): ByTeam =>
    byTeam({
      defence: roundedToTen(points.defence),
      taker,
      takers: roundedToTen(points.takers)
    })

  if (!isMade) {
    return {
      marks: marked({
        defence:
          (WHOLE_DEAL + everyAnnouncement + belote.defence + countedBid) *
          stake,
        takers: belote.takers
      }),
      outcome: 'failed'
    }
  }

  if (stake === 1) {
    // The takers' capot hands them the defence's announcements.
    const moved = isTakersCapot ? announced.defence : 0

    return {
      marks: marked({
        defence: defence - moved,
        takers: takers + moved + countedBid
      }),
      outcome: 'made'
    }
  }

  return {
    marks: marked({
      defence: belote.defence,
      takers:
        ((isTakersCapot ? CAPOT_BID : WHOLE_DEAL) +
          everyAnnouncement +
          belote.takers +
          countedBid) *
        stake
    }),
    outcome: 'made'
  }
}

export const coincheRuleset: Ruleset<
  CoincheDeal,
  CoincheStanding,
  CoincheRefusal
> = {
  begin: ({ options, variantId }) => ({
    hasAnnouncements:
      options[ANNOUNCEMENTS_OPTION] !== ANNOUNCEMENTS_CHOICES.without,
    isBidCounted: options[COUNTING_OPTION] !== COUNTING_CHOICES.points,
    reached: [false, false],
    target: isVariantId(variantId)
      ? COINCHE_TARGETS[variantId]
      : COINCHE_TARGETS['to-2000'],
    totals: [0, 0]
  }),

  scoresOf: ({ reached, totals }) => {
    const winner = teamAhead({ reached, totals })

    return { totals, winners: winner === null ? null : [winner] }
  },

  write: (standing, deal) => {
    const { hasAnnouncements, reached, target, totals } = standing

    if (teamAhead({ reached, totals }) !== null) {
      return Result.failure('game_over')
    }

    if (!areWholeCards(deal)) {
      return Result.failure('not_a_count')
    }

    if (!BIDS.includes(deal.bid)) {
      return Result.failure('not_a_bid')
    }

    if (!hasAnnouncements && deal.announcements !== null) {
      return Result.failure('no_announcements')
    }

    const { marks } = coincheCountOf(standing, deal)
    const after: ByTeam = [totals[0] + marks[0], totals[1] + marks[1]]
    // A belote alone does not end the game: the team must score again.
    const reaches = (team: 0 | 1): boolean =>
      reached[team] ||
      (after[team] >= target &&
        marks[team] > (deal.belote === team ? BELOTE_POINTS : 0))

    return Result.success({
      standing: {
        ...standing,
        reached: [reaches(0), reaches(1)],
        totals: after
      }
    })
  }
}
