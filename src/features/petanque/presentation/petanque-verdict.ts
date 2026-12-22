import type { SideView } from '@/features/sheet-frame/sides'
import type { Translate } from '@/presentation/i18n/translation'

import {
  type PetanqueStanding,
  petanqueRuleset
} from '../ruleset/petanque-ruleset'

/** The side the score gives the game to, and the sentence that says so; `null` while nobody has won. */
export const petanqueVerdictOf = ({
  sides,
  standing,
  translate
}: {
  sides: readonly SideView[]
  standing: PetanqueStanding
  translate: Translate
}): { readonly sentence: string; readonly winner: number } | null => {
  const { totals, winners } = petanqueRuleset.scoresOf(standing)
  const winner = winners?.[0]
  const side = winner === undefined ? undefined : sides[winner]

  if (winner === undefined || side === undefined) {
    return null
  }

  return {
    sentence: translate('petanque.verdict.won', {
      losing: Math.max(...totals.filter((_, index) => index !== winner)),
      name: side.name,
      people: side.headcount,
      winning: totals[winner] ?? 0
    }),
    winner
  }
}
