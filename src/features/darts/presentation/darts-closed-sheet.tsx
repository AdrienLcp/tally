import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import {
  ClosedGame,
  losersOf
} from '@/features/sheet-frame/presentation/closed-game'
import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { DartsStanding, DartsVisit } from '../ruleset/darts-ruleset'
import { dartsVerdictOf } from './dart-words'
import { VisitsLog } from './visits-log'

/** A leg of darts once the table ended it. */
export const DartsClosedSheet: React.FC<
  ClosedSheetProps<DartsVisit, DartsStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const verdict = dartsVerdictOf({ sides, standing: log.standing, translate })

  return (
    <ClosedGame
      actions={actions}
      board={
        <Scoreboard
          losers={losersOf({ sideCount: sides.length, verdict })}
          sides={sides}
          totals={log.standing.sides.map(({ remaining }) => remaining)}
        />
      }
      length={translate('darts.visits', { count: log.entries.length })}
      log={<VisitsLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
