import type { Translate } from '@/presentation/i18n/translation'

import type { Scores } from './ruleset'
import type { SideView } from './sides'

/** The sides a game goes to, and the sentence that says so. */
export type Verdict = {
  readonly sentence: string
  /** Their places among the sheet's sides: more than one when they tie. */
  readonly winners: readonly number[]
}

/** `null` while nobody has won. */
export const verdictOf = ({
  sides,
  totals,
  translate,
  winners
}: Scores & {
  sides: readonly SideView[]
  translate: Translate
}): Verdict | null => {
  const winning = (winners ?? []).flatMap((place) => sides[place] ?? [])
  const [winner] = winning
  const [place] = winners ?? []

  if (winners === null || winner === undefined || place === undefined) {
    return null
  }

  const points = totals[place] ?? 0

  if (winning.length > 1) {
    return {
      sentence: translate('frame.verdict.tied', {
        count: points,
        names: winning.map(({ name }) => name).join(' & ')
      }),
      winners
    }
  }

  const people = winner.headcount

  return {
    sentence:
      sides.length === 2
        ? translate('frame.verdict.wonTo', {
            losing: totals.find((_, other) => other !== place) ?? 0,
            name: winner.name,
            people,
            winning: points
          })
        : translate('frame.verdict.won', { count: points, name: winner.name }),
    winners
  }
}
