import type { SideView } from '@/features/sheet-frame/sides'
import type { Verdict } from '@/features/sheet-frame/verdict'
import type { Translate } from '@/presentation/i18n/translation'

import {
  BULL,
  type Dart,
  type DartsStanding,
  dartsRuleset,
  pointsOf
} from '../ruleset/darts-ruleset'

const LETTERS = { 1: '', 2: 'D', 3: 'T' } as const

/** A dart as players write it: « T20 », « D16 », « 5 »; the bull is « 50 ». */
export const dartFigure = (dart: Dart): string =>
  dart.number === BULL
    ? String(pointsOf(dart))
    : `${LETTERS[dart.times]}${dart.number}`

/** A dart as it is said: « Triple 20 », « Raté ». */
export const dartInWords = ({
  dart,
  translate
}: {
  dart: Dart
  translate: Translate
}): string => {
  const { number, times } = dart

  if (number === 0) {
    return translate('darts.miss')
  }

  return number === BULL || times === 1
    ? String(pointsOf(dart))
    : translate(times === 2 ? 'darts.double' : 'darts.triple', { number })
}

/** Who finished, and in how many darts: a score left says nothing of a leg won. */
export const dartsVerdictOf = ({
  sides,
  standing,
  translate
}: {
  sides: readonly SideView[]
  standing: DartsStanding
  translate: Translate
}): Verdict | null => {
  const { winners } = dartsRuleset.scoresOf(standing)
  const [place] = winners ?? []
  const winner = sides[place ?? -1]

  return winners === null || place === undefined || winner === undefined
    ? null
    : {
        sentence: translate('darts.won', {
          count: standing.sides[place]?.dartsThrown ?? 0,
          name: winner.name
        }),
        winners
      }
}
