import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** The score that wins, reached exactly (`docs/games/skittles.md`). */
export const WINNING_SCORE = 50

/** Where a throw past the winning score sends a side back. */
export const FALLBACK_SCORE = 25

/** Twelve skittles: one fallen counts its number, several count how many. */
export const HIGHEST_THROW = 12

/** Misses in a row that put a side out. */
export const MISSES_OUT = 3

/** The table's answer to three misses in a row, by the option's id. */
export const MISSES_OPTION = 'three-misses'
export const MISSES_CHOICES = { out: 'out', playOn: 'play-on' } as const

/** One throw: who threw, and what it scores, zero for a miss. */
export const skittlesThrowSchema = z.object({
  score: z.int().check(z.gte(0), z.lte(HIGHEST_THROW)),
  /** The throwing side's place among the sheet's sides. */
  side: z.int().check(z.gte(0))
})

export type SkittlesThrow = z.infer<typeof skittlesThrowSchema>

type SideStanding = {
  readonly isOut: boolean
  /** Misses since its last throw that scored. */
  readonly misses: number
  readonly total: number
}

export type SkittlesStanding = {
  readonly isOutAtThreeMisses: boolean
  /** The side whose turn it is, by its place. */
  readonly next: number
  readonly sides: readonly SideStanding[]
}

export type SkittlesRefusal =
  | 'game_over'
  | 'not_a_throw'
  | 'out'
  | 'unknown_side'

const isWinner = ({ total }: SideStanding): boolean => total === WINNING_SCORE

/** The next side in the order round the table that is still in. */
const nextAfter = (side: number, sides: readonly SideStanding[]): number =>
  sides
    .map((_, step) => (side + 1 + step) % sides.length)
    .find((place) => sides[place]?.isOut === false) ?? side

const afterThrow = ({
  isOutAtThreeMisses,
  score,
  side
}: {
  isOutAtThreeMisses: boolean
  score: number
  side: SideStanding
}): SideStanding => {
  if (score === 0) {
    const misses = side.misses + 1
    const isOut = isOutAtThreeMisses && misses >= MISSES_OUT

    return { isOut, misses, total: isOut ? 0 : side.total }
  }

  const total = side.total + score

  return {
    isOut: false,
    misses: 0,
    total: total > WINNING_SCORE ? FALLBACK_SCORE : total
  }
}

export const skittlesRuleset: Ruleset<
  SkittlesThrow,
  SkittlesStanding,
  SkittlesRefusal
> = {
  begin: ({ options, sideCount }) => ({
    isOutAtThreeMisses: options[MISSES_OPTION] !== MISSES_CHOICES.playOn,
    next: 0,
    sides: Array.from({ length: sideCount }, () => ({
      isOut: false,
      misses: 0,
      total: 0
    }))
  }),

  scoresOf: ({ sides }) => {
    const winner = sides.findIndex(isWinner)

    return {
      totals: sides.map(({ total }) => total),
      winners: winner === -1 ? null : [winner]
    }
  },

  write: ({ isOutAtThreeMisses, sides }, { score, side: place }) => {
    const side = sides[place]

    if (sides.some(isWinner)) {
      return Result.failure('game_over')
    }

    if (!Number.isInteger(score) || score < 0 || score > HIGHEST_THROW) {
      return Result.failure('not_a_throw')
    }

    if (side === undefined) {
      return Result.failure('unknown_side')
    }

    if (side.isOut) {
      return Result.failure('out')
    }

    const thrown = sides.with(
      place,
      afterThrow({ isOutAtThreeMisses, score, side })
    )
    const stillIn = thrown.filter(({ isOut }) => !isOut)

    // The last side left is given the fifty points, and the game with them.
    const after =
      stillIn.length === 1
        ? thrown.map((one) =>
            one.isOut ? one : { ...one, total: WINNING_SCORE }
          )
        : thrown

    return Result.success({
      standing: {
        isOutAtThreeMisses,
        next: nextAfter(place, after),
        sides: after
      }
    })
  }
}
