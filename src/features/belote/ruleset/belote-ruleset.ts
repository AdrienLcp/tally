import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import {
  areWholeCards,
  type ByTeam,
  belotePointsOf,
  byTeam,
  cardPointsOf,
  DEAL_POINTS,
  type DealCards,
  roundedToTen,
  teamAhead
} from '@/features/belote-deal/deal-cards'
import { dealCardsShape } from '@/features/belote-deal/deal-schema'
import type { Ruleset } from '@/features/sheet-frame/ruleset'

/** The points a game is played to, by variant (`docs/games/belote.md`). */
export const BELOTE_TARGETS = { 'to-501': 501, 'to-1000': 1000 } as const

export type BeloteVariantId = keyof typeof BELOTE_TARGETS

const isVariantId = (id: string): id is BeloteVariantId => id in BELOTE_TARGETS

/** What a tied deal does, by the option's id: its points held over, or the takers failed. */
export const TIE_OPTION = 'tie'
export const TIE_CHOICES = { fails: 'fails', heldOver: 'held-over' } as const

/** Whether each deal is marked to the point or to the nearest ten. */
export const ROUNDING_OPTION = 'rounding'
export const ROUNDING_CHOICES = { exact: 'exact', toTen: 'to-ten' } as const

export const beloteDealSchema = z.object(dealCardsShape)

export type BeloteDeal = z.infer<typeof beloteDealSchema>

export type BeloteStanding = {
  /** The takers' points of a tied deal, waiting for the team that wins the next one. */
  readonly heldOver: number
  readonly isHeldOverOnTie: boolean
  readonly isRounded: boolean
  readonly target: number
  readonly totals: ByTeam
}

export type BeloteRefusal = 'game_over' | 'not_a_count'

/** How a deal ended for the team that took. */
export type BeloteOutcome = 'failed' | 'made' | 'tied'

/** What a deal comes to on the standing it is written on. */
export const beloteCountOf = (
  standing: BeloteStanding,
  deal: DealCards
): {
  readonly heldOver: number
  readonly marks: ByTeam
  readonly outcome: BeloteOutcome
} => {
  const { taker } = deal
  const cards = cardPointsOf(deal)
  const belote = belotePointsOf(deal)
  const takers = cards.takers + belote.takers
  const defence = cards.defence + belote.defence
  const mark = (points: number): number =>
    standing.isRounded ? roundedToTen(points) : points

  if (takers === defence && standing.isHeldOverOnTie) {
    return {
      heldOver: standing.heldOver + takers,
      marks: byTeam({ defence: mark(defence), taker, takers: 0 }),
      outcome: 'tied'
    }
  }

  return takers > defence
    ? {
        heldOver: 0,
        marks: byTeam({
          defence: mark(defence),
          taker,
          takers: mark(takers + standing.heldOver)
        }),
        outcome: 'made'
      }
    : {
        heldOver: 0,
        marks: byTeam({
          defence: mark(
            Math.max(DEAL_POINTS, cards.defence) +
              belote.defence +
              standing.heldOver
          ),
          taker,
          // The belote stays with its team, even on a failed take.
          takers: belote.takers
        }),
        outcome: 'failed'
      }
}

const winnerOf = ({ target, totals }: BeloteStanding) =>
  teamAhead({
    reached: [totals[0] >= target, totals[1] >= target],
    totals
  })

export const beloteRuleset: Ruleset<BeloteDeal, BeloteStanding, BeloteRefusal> =
  {
    begin: ({ options, variantId }) => ({
      heldOver: 0,
      isHeldOverOnTie: options[TIE_OPTION] !== TIE_CHOICES.fails,
      isRounded: options[ROUNDING_OPTION] === ROUNDING_CHOICES.toTen,
      target: isVariantId(variantId)
        ? BELOTE_TARGETS[variantId]
        : BELOTE_TARGETS['to-1000'],
      totals: [0, 0]
    }),

    scoresOf: (standing) => {
      const winner = winnerOf(standing)

      return {
        totals: standing.totals,
        winners: winner === null ? null : [winner]
      }
    },

    write: (standing, deal) => {
      if (winnerOf(standing) !== null) {
        return Result.failure('game_over')
      }

      if (!areWholeCards(deal)) {
        return Result.failure('not_a_count')
      }

      const { heldOver, marks } = beloteCountOf(standing, deal)

      return Result.success({
        standing: {
          ...standing,
          heldOver,
          totals: [standing.totals[0] + marks[0], standing.totals[1] + marks[1]]
        }
      })
    }
  }
