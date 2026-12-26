import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** Which total wins, by the option's id. */
export const WINS_OPTION = 'wins'
export const WINS_CHOICES = { highest: 'highest', lowest: 'lowest' } as const

export type Wins = (typeof WINS_CHOICES)[keyof typeof WINS_CHOICES]

/** The digits one side's points may take on a line. */
export const POINTS_DIGITS = 5

const POINTS_MAX = 10 ** POINTS_DIGITS - 1

/** One line: what it gives or takes each side, by its place, zero for a side left out. */
export const freeLineSchema = z.object({
  points: z.array(z.int().check(z.gte(-POINTS_MAX), z.lte(POINTS_MAX)))
})

export type FreeLine = z.infer<typeof freeLineSchema>

export type FreeStanding = {
  readonly totals: readonly number[]
  readonly wins: Wins
}

export type FreeRefusal = 'blank' | 'not_the_table'

/** The sides ahead: what the sheet says once the table ends the game. */
export const leadersOf = ({ totals, wins }: FreeStanding): number[] => {
  const best =
    wins === WINS_CHOICES.lowest ? Math.min(...totals) : Math.max(...totals)

  return totals.flatMap((total, place) => (total === best ? [place] : []))
}

/** Any game counted in points: the table says what each line is worth, and when the game ends. */
export const freeRuleset: Ruleset<FreeLine, FreeStanding, FreeRefusal> = {
  begin: ({ options, sideCount }) => ({
    totals: Array.from({ length: sideCount }, () => 0),
    wins:
      options[WINS_OPTION] === WINS_CHOICES.lowest
        ? WINS_CHOICES.lowest
        : WINS_CHOICES.highest
  }),

  scoresOf: ({ totals }) => ({ totals, winners: null }),

  write: ({ totals, wins }, { points }) => {
    if (points.length !== totals.length) {
      return Result.failure('not_the_table')
    }

    if (points.every((given) => given === 0)) {
      return Result.failure('blank')
    }

    return Result.success({
      standing: {
        totals: totals.map((total, place) => total + (points[place] ?? 0)),
        wins
      }
    })
  }
}
