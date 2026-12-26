import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** The scores a leg starts from, by its variant's id (`docs/games/darts.md`). */
export const DARTS_STARTS = { '301': 301, '501': 501, '701': 701 } as const

export type DartsVariantId = keyof typeof DARTS_STARTS

/** What the last dart must land in, by the option's id. */
export const FINISH_OPTION = 'finish'
export const FINISH_CHOICES = { any: 'any', double: 'double' } as const

export type Finish = (typeof FINISH_CHOICES)[keyof typeof FINISH_CHOICES]

export const VISIT_DARTS = 3

/** The outer bull; its double is the bull itself, fifty. */
export const BULL = 25

export const HIGHEST_SECTOR = 20

const dartSchema = z.object({
  /** The sector hit, the bull's 25, or zero for a dart that scores nothing. */
  number: z.int().check(
    z.gte(0),
    z.lte(BULL),
    z.refine((number) => number <= HIGHEST_SECTOR || number === BULL)
  ),
  /** Single, double or triple. */
  times: z.union([z.literal(1), z.literal(2), z.literal(3)])
})

export type Dart = z.infer<typeof dartSchema>

/** One visit to the board: who threw, and up to three darts. */
export const dartsVisitSchema = z.object({
  darts: z.array(dartSchema).check(z.minLength(1), z.maxLength(VISIT_DARTS)),
  /** The throwing side's place among the sheet's sides. */
  side: z.int().check(z.gte(0))
})

export type DartsVisit = z.infer<typeof dartsVisitSchema>

/** What a visit comes to. */
export type CountedVisit = {
  /** The darts that count: none after the one that ends the visit. */
  readonly darts: readonly Dart[]
  readonly outcome: 'bust' | 'scored' | 'won'
  /** The score left after it: the one before it, when it is bust. */
  readonly remaining: number
}

export type DartsStanding = {
  readonly finish: Finish
  /** The visit just written, `null` on a blank sheet. */
  readonly last: CountedVisit | null
  /** The side whose turn it is, by its place. */
  readonly next: number
  readonly sides: readonly {
    readonly dartsThrown: number
    readonly remaining: number
  }[]
}

export type DartsRefusal = 'game_over' | 'not_a_dart' | 'unknown_side'

export const pointsOf = ({ number, times }: Dart): number => number * times

/** A bull has no triple, and a dart that misses is neither double nor triple. */
export const isDart = ({ number, times }: Dart): boolean =>
  number === BULL ? times < 3 : number > 0 || times === 1

export const startOf = (variantId: string): number =>
  Object.entries(DARTS_STARTS).find(([id]) => id === variantId)?.[1] ??
  DARTS_STARTS['501']

/** A visit counted dart by dart: it stops at the dart that wins, or that is bust. */
export const visitOf = ({
  darts,
  finish,
  remaining
}: {
  darts: readonly Dart[]
  finish: Finish
  remaining: number
}): CountedVisit => {
  // No double makes one: a side left with it could never finish.
  const lowestLeft = finish === FINISH_CHOICES.double ? 2 : 1
  let left = remaining

  for (const [index, dart] of darts.entries()) {
    const counted = darts.slice(0, index + 1)
    left -= pointsOf(dart)

    if (left === 0 && (finish === FINISH_CHOICES.any || dart.times === 2)) {
      return { darts: counted, outcome: 'won', remaining: 0 }
    }

    if (left < lowestLeft) {
      return { darts: counted, outcome: 'bust', remaining }
    }
  }

  return { darts, outcome: 'scored', remaining: left }
}

export const dartsRuleset: Ruleset<DartsVisit, DartsStanding, DartsRefusal> = {
  begin: ({ options, sideCount, variantId }) => ({
    finish:
      options[FINISH_OPTION] === FINISH_CHOICES.any
        ? FINISH_CHOICES.any
        : FINISH_CHOICES.double,
    last: null,
    next: 0,
    sides: Array.from({ length: sideCount }, () => ({
      dartsThrown: 0,
      remaining: startOf(variantId)
    }))
  }),

  scoresOf: ({ sides }) => {
    const winner = sides.findIndex(({ remaining }) => remaining === 0)

    return {
      totals: sides.map(({ remaining }) => remaining),
      winners: winner === -1 ? null : [winner]
    }
  },

  write: ({ finish, sides }, { darts, side: place }) => {
    const side = sides[place]

    if (sides.some(({ remaining }) => remaining === 0)) {
      return Result.failure('game_over')
    }

    if (side === undefined) {
      return Result.failure('unknown_side')
    }

    if (!darts.every(isDart)) {
      return Result.failure('not_a_dart')
    }

    const visit = visitOf({ darts, finish, remaining: side.remaining })

    return Result.success({
      standing: {
        finish,
        last: visit,
        next: (place + 1) % sides.length,
        sides: sides.with(place, {
          dartsThrown: side.dartsThrown + visit.darts.length,
          remaining: visit.remaining
        })
      }
    })
  }
}
