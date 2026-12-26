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
  type FreeLine,
  type FreeStanding,
  leadersOf
} from '../ruleset/free-ruleset'
import { FreeLog } from './free-log'

/** A free sheet once the table ended it: whoever is ahead wins. */
export const FreeClosedSheet: React.FC<
  ClosedSheetProps<FreeLine, FreeStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const { totals } = log.standing
  const verdict = verdictOf({
    sides,
    totals,
    translate,
    winners: leadersOf(log.standing)
  })

  return (
    <ClosedGame
      actions={actions}
      board={
        <Scoreboard
          losers={losersOf({ sideCount: sides.length, verdict })}
          sides={sides}
          totals={totals}
        />
      }
      length={translate('free.lines', { count: log.entries.length })}
      log={<FreeLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
