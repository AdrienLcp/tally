import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

import { UPPER_LINES, valuesOf, YAMS_LINES, type YamsLine } from './yams-lines'

/** The upper lines earn the bonus from this sum on (`docs/games/yams.md`). */
export const BONUS_THRESHOLD = 63

export const UPPER_BONUS = 35

/** One cell filled: whose, which line, and what it scores, zero when struck. */
export const yamsCellSchema = z.object({
  line: z.enum(YAMS_LINES),
  /** The player's place among the sheet's sides. */
  side: z.int().check(z.gte(0)),
  value: z.int().check(z.gte(0))
})

export type YamsCell = z.infer<typeof yamsCellSchema>

/** One player's column: the lines filled so far. */
export type YamsColumn = Readonly<Partial<Record<YamsLine, number>>>

export type YamsStanding = { readonly columns: readonly YamsColumn[] }

export type YamsRefusal = 'already_filled' | 'not_a_value' | 'unknown_side'

const sumOf = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0)

/** The sum of the upper lines, before their bonus. */
export const upperSumOf = (column: YamsColumn): number =>
  sumOf(UPPER_LINES.map((line) => column[line] ?? 0))

export const hasBonus = (column: YamsColumn): boolean =>
  upperSumOf(column) >= BONUS_THRESHOLD

const totalOf = (column: YamsColumn): number =>
  sumOf(Object.values(column)) + (hasBonus(column) ? UPPER_BONUS : 0)

const filledIn = (column: YamsColumn): number => Object.keys(column).length

/** Whose turn it is: the first player with the fewest cells filled; nobody once the grid is full. */
export const nextToPlay = ({ columns }: YamsStanding): number | null => {
  const fewest = Math.min(...columns.map(filledIn))

  return fewest === YAMS_LINES.length
    ? null
    : columns.findIndex((column) => filledIn(column) === fewest)
}

export const yamsRuleset: Ruleset<YamsCell, YamsStanding, YamsRefusal> = {
  begin: ({ sideCount }) => ({
    columns: Array.from({ length: sideCount }, () => ({}))
  }),

  scoresOf: (standing) => {
    const totals = standing.columns.map(totalOf)
    const best = Math.max(...totals)

    return {
      totals,
      winners:
        nextToPlay(standing) === null
          ? totals.flatMap((total, place) => (total === best ? [place] : []))
          : null
    }
  },

  write: ({ columns }, { line, side, value }) => {
    const column = columns[side]

    if (column === undefined) {
      return Result.failure('unknown_side')
    }

    if (column[line] !== undefined) {
      return Result.failure('already_filled')
    }

    if (!valuesOf(line).includes(value)) {
      return Result.failure('not_a_value')
    }

    return Result.success({
      standing: { columns: columns.with(side, { ...column, [line]: value }) }
    })
  }
}
