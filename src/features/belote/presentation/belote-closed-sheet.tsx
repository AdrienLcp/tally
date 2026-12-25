import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import {
  ClosedGame,
  losersOf
} from '@/features/sheet-frame/presentation/closed-game'
import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type BeloteDeal,
  type BeloteStanding,
  beloteRuleset
} from '../ruleset/belote-ruleset'
import { BeloteLog } from './belote-log'

/** A game of belote once the table ended it. */
export const BeloteClosedSheet: React.FC<
  ClosedSheetProps<BeloteDeal, BeloteStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const verdict = verdictOf({
    ...beloteRuleset.scoresOf(log.standing),
    sides,
    translate
  })

  return (
    <ClosedGame
      actions={actions}
      board={
        <Scoreboard
          losers={losersOf({ sideCount: sides.length, verdict })}
          sides={sides}
          totals={log.standing.totals}
        />
      }
      length={translate('cards.deals', { count: log.entries.length })}
      log={<BeloteLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
