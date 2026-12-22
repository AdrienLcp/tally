import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

/**
 * The points a game is played to, by variant: 13, or 11 for the games a
 * competition shortens (`docs/games/petanque.md`, article 5).
 */
export const PETANQUE_TARGETS = { 'to-11': 11, 'to-13': 13 } as const

export type PetanqueVariantId = keyof typeof PETANQUE_TARGETS

const DEFAULT_TARGET = PETANQUE_TARGETS['to-13']

const isVariantId = (id: string): id is PetanqueVariantId =>
  id in PETANQUE_TARGETS

/** A team holds six boules at most, so an end scores one to six points. */
export const MAX_POINTS_OF_AN_END = 6

/** One end: the team that scores, and how many of its boules beat the other's best. */
export const petanqueEndSchema = z.object({
  points: z.int().check(z.gte(1), z.lte(MAX_POINTS_OF_AN_END)),
  /** The scoring team's place among the sheet's sides. */
  side: z.int().check(z.gte(0))
})

export type PetanqueEnd = z.infer<typeof petanqueEndSchema>

export type PetanqueStanding = {
  /** The points that win the game. */
  readonly target: number
  readonly totals: readonly number[]
}

export type PetanqueRefusal =
  | 'game_over'
  | 'not_a_count'
  | 'past_target'
  | 'unknown_side'

export const petanqueRuleset: Ruleset<
  PetanqueEnd,
  PetanqueStanding,
  PetanqueRefusal
> = {
  begin: ({ sideCount, variantId }) => ({
    target: isVariantId(variantId)
      ? PETANQUE_TARGETS[variantId]
      : DEFAULT_TARGET,
    totals: Array.from({ length: sideCount }, () => 0)
  }),

  scoresOf: ({ target, totals }) => {
    const winner = totals.findIndex((total) => total >= target)

    return { totals, winners: winner === -1 ? null : [winner] }
  },

  write: ({ target, totals }, { points, side }) => {
    const total = totals[side]

    if (totals.some((reached) => reached >= target)) {
      return Result.failure('game_over')
    }

    if (
      !Number.isInteger(points) ||
      points < 1 ||
      points > MAX_POINTS_OF_AN_END
    ) {
      return Result.failure('not_a_count')
    }

    if (total === undefined) {
      return Result.failure('unknown_side')
    }

    // The sheet's own rule, not the federation's: a game stops at its target,
    // so the last end is written as the points that reach it.
    if (total + points > target) {
      return Result.failure('past_target')
    }

    return Result.success({
      standing: { target, totals: totals.with(side, total + points) }
    })
  }
}
