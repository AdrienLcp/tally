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
  type CoincheDeal,
  type CoincheStanding,
  coincheRuleset
} from '../ruleset/coinche-ruleset'
import { CoincheLog } from './coinche-log'

/** A game of coinche once the table ended it. */
export const CoincheClosedSheet: React.FC<
  ClosedSheetProps<CoincheDeal, CoincheStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const verdict = verdictOf({
    ...coincheRuleset.scoresOf(log.standing),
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
      log={<CoincheLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
