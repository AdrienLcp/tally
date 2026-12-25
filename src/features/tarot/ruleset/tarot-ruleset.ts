import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** The contracts, from the lowest, and what each multiplies (`docs/games/tarot.md`). */
export const CONTRACT_MULTIPLIERS = {
  // The order the bids go up in.
  guard: 2,
  guardAgainst: 6,
  guardWithout: 4,
  small: 1
} as const

export const CONTRACTS = [
  'small',
  'guard',
  'guardWithout',
  'guardAgainst'
] as const satisfies readonly (keyof typeof CONTRACT_MULTIPLIERS)[]

/** The points the attack must make, by how many of the three bouts it holds. */
export const POINTS_TO_MAKE = [56, 51, 41, 36] as const

export const BOUTS = [0, 1, 2, 3] as const

export const HANDFULS = ['none', 'single', 'double', 'triple'] as const

const HANDFUL_POINTS = { double: 30, none: 0, single: 20, triple: 40 } as const

/** Who took the last trick with the petit. */
export const PETITS = ['none', 'attack', 'defence'] as const

export const SLAMS = [
  'none',
  'made',
  'announcedMade',
  'announcedFailed',
  'defence'
] as const

/** What a slam adds for the attack, before it is shared. */
const SLAM_POINTS = {
  announcedFailed: -200,
  announcedMade: 400,
  defence: -200,
  made: 200,
  none: 0
} as const

/** Every card of the pack, in points. */
export const PACK_POINTS = 91

const CONTRACT_BASE = 25
const PETIT_POINTS = 10

/** A partner is called at five, and only there. */
export const PLAYERS_WITH_A_PARTNER = 5

export const tarotDealSchema = z.object({
  bouts: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  contract: z.enum(CONTRACTS),
  handful: z.enum(HANDFULS),
  /** The player who holds the king called; `null` when the taker plays alone. */
  partner: z.nullable(z.int().check(z.gte(0))),
  petit: z.enum(PETITS),
  /** What the attack made: the defence has the rest of the pack. */
  points: z.int().check(z.gte(0), z.lte(PACK_POINTS)),
  slam: z.enum(SLAMS),
  taker: z.int().check(z.gte(0))
})

export type TarotDeal = z.infer<typeof tarotDealSchema>

export type TarotStanding = { readonly totals: readonly number[] }

export type TarotRefusal =
  | 'no_partner_at_this_table'
  | 'not_a_count'
  | 'partner_is_taker'
  | 'slam_against_the_contract'
  | 'unknown_player'

export type TarotCount = {
  /** What the contract is worth: 25 and the margin, times the contract, signed for the attack. */
  readonly contractPoints: number
  /** What the handful gives the attack, signed. */
  readonly handfulPoints: number
  readonly isMade: boolean
  /** Points over the ones to make, or under them. */
  readonly margin: number
  readonly multiplier: number
  readonly petitPoints: number
  /** What one defender gives the attack, or takes from it when negative. */
  readonly score: number
  readonly slamPoints: number
}

/** How a deal is counted, before it is shared round the table. */
export const tarotCountOf = ({
  bouts,
  contract,
  handful,
  petit,
  points,
  slam
}: TarotDeal): TarotCount => {
  const margin = points - POINTS_TO_MAKE[bouts]
  const isMade = margin >= 0
  const winnersSign = isMade ? 1 : -1
  const multiplier = CONTRACT_MULTIPLIERS[contract]
  const contractPoints =
    winnersSign * (CONTRACT_BASE + Math.abs(margin)) * multiplier
  const petitSign = petit === 'none' ? 0 : petit === 'attack' ? 1 : -1
  const petitPoints = petitSign * PETIT_POINTS * multiplier
  // Whoever showed it, the handful goes to the camp that wins the deal.
  const handfulPoints = winnersSign * HANDFUL_POINTS[handful]
  const slamPoints = SLAM_POINTS[slam]

  return {
    contractPoints,
    handfulPoints,
    isMade,
    margin,
    multiplier,
    petitPoints,
    score: contractPoints + petitPoints + handfulPoints + slamPoints,
    slamPoints
  }
}

/**
 * What a deal gives each player. Every defender gives or takes the score; at
 * five the taker has two shares and the partner one; a taker alone, all of
 * them. A deal always sums to zero.
 */
export const tarotTakesOf = ({
  deal,
  playerCount
}: {
  deal: TarotDeal
  playerCount: number
}): number[] => {
  const { score } = tarotCountOf(deal)
  const { partner, taker } = deal
  const defenders = playerCount - (partner === null ? 1 : 2)
  const takerShares = partner === null ? defenders : defenders - 1

  return Array.from({ length: playerCount }, (_, player) =>
    player === taker ? score * takerShares : player === partner ? score : -score
  )
}

/** A slam is the attack's on a contract made, the defence's on one failed. */
const isSlamPossible = (deal: TarotDeal): boolean => {
  const { isMade } = tarotCountOf(deal)

  switch (deal.slam) {
    case 'made':
    case 'announcedMade':
      return isMade
    case 'defence':
      return !isMade
    default:
      return true
  }
}

export const tarotRuleset: Ruleset<TarotDeal, TarotStanding, TarotRefusal> = {
  begin: ({ sideCount }) => ({
    totals: Array.from({ length: sideCount }, () => 0)
  }),

  // The score never ends a game of tarot: the table does.
  scoresOf: ({ totals }) => ({ totals, winners: null }),

  write: ({ totals }, deal) => {
    const { partner, points, taker } = deal
    const playerCount = totals.length

    if (!Number.isInteger(points) || points < 0 || points > PACK_POINTS) {
      return Result.failure('not_a_count')
    }

    if (partner !== null && playerCount !== PLAYERS_WITH_A_PARTNER) {
      return Result.failure('no_partner_at_this_table')
    }

    if (taker >= playerCount || (partner ?? 0) >= playerCount) {
      return Result.failure('unknown_player')
    }

    if (partner === taker) {
      return Result.failure('partner_is_taker')
    }

    if (!isSlamPossible(deal)) {
      return Result.failure('slam_against_the_contract')
    }

    const takes = tarotTakesOf({ deal, playerCount })

    return Result.success({
      standing: {
        totals: totals.map((total, player) => total + (takes[player] ?? 0))
      }
    })
  }
}
