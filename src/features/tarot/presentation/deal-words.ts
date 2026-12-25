import type { SideView } from '@/features/sheet-frame/sides'
import type { Translate } from '@/presentation/i18n/translation'

import {
  PLAYERS_WITH_A_PARTNER,
  type TarotDeal,
  tarotCountOf
} from '../ruleset/tarot-ruleset'

type Wording = { deal: TarotDeal; translate: Translate }

/** « Réussie de 8 », « Chutée de 4 ». */
export const outcomeOf = ({ deal, translate }: Wording): string => {
  const { isMade, margin } = tarotCountOf(deal)

  return isMade
    ? translate('tarot.outcome.made', { margin })
    : translate('tarot.outcome.failed', { margin: -margin })
}

const signed = (points: number): string =>
  points === 0 ? '' : points > 0 ? ` + ${points}` : ` \u2212 ${-points}`

/** How the score was made, seen from the camp that won the deal: « (25 + 8 + 10) × 2 = 86 ». */
export const formulaOf = (deal: TarotDeal): string => {
  const {
    handfulPoints,
    isMade,
    margin,
    multiplier,
    petitPoints,
    score,
    slamPoints
  } = tarotCountOf(deal)
  const winnersSign = isMade ? 1 : -1
  const contract = `25 + ${Math.abs(margin)}${signed((winnersSign * petitPoints) / multiplier)}`

  return `${multiplier === 1 ? contract : `(${contract}) × ${multiplier}`}${signed(
    winnersSign * handfulPoints
  )}${signed(winnersSign * slamPoints)} =${signed(winnersSign * score).replace(' +', '') || ' 0'}`
}

/** A deal in a line: « Léa, garde, avec Hugo : réussie de 8, petit au bout ». */
export const dealInWords = ({
  deal,
  sides,
  translate
}: Wording & { sides: readonly SideView[] }): string => {
  const partner = deal.partner === null ? undefined : sides[deal.partner]
  const taken = [
    sides[deal.taker]?.name ?? '',
    translate(`tarot.contracts.${deal.contract}`).toLocaleLowerCase(),
    partner !== undefined && translate('tarot.with', { name: partner.name }),
    partner === undefined &&
      sides.length === PLAYERS_WITH_A_PARTNER &&
      translate('tarot.alone')
  ]
  const ended = [
    outcomeOf({ deal, translate }).toLocaleLowerCase(),
    deal.petit !== 'none' && translate('tarot.petit.label').toLocaleLowerCase(),
    deal.handful !== 'none' &&
      translate('tarot.handful.label').toLocaleLowerCase(),
    deal.slam !== 'none' && translate('tarot.slam.label').toLocaleLowerCase()
  ]
  const joined = (words: readonly (string | false)[]): string =>
    words.filter((word) => word !== false).join(', ')

  return translate('tarot.deal', { ended: joined(ended), taken: joined(taken) })
}
