import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import { ClosedGame } from '@/features/sheet-frame/presentation/closed-game'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { TarotDeal, TarotStanding } from '../ruleset/tarot-ruleset'
import { TarotLog } from './tarot-log'
import { TarotTotals } from './tarot-totals'

/** A game of tarot once the table ended it: the highest total wins. */
export const TarotClosedSheet: React.FC<
  ClosedSheetProps<TarotDeal, TarotStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const { totals } = log.standing
  const best = Math.max(...totals)

  return (
    <ClosedGame
      actions={actions}
      board={<TarotTotals sides={sides} totals={totals} />}
      length={translate('cards.deals', { count: log.entries.length })}
      log={<TarotLog log={log} sides={sides} />}
      verdict={verdictOf({
        sides,
        totals,
        translate,
        winners: totals.flatMap((total, place) =>
          total === best ? [place] : []
        )
      })}
    />
  )
}
