import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import {
  ClosedGame,
  losersOf
} from '@/features/sheet-frame/presentation/closed-game'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type PetanqueEnd,
  type PetanqueStanding,
  petanqueRuleset
} from '../ruleset/petanque-ruleset'
import { EndsLog } from './ends-log'
import { PetanqueScoreboard } from './petanque-scoreboard'

/** A pétanque sheet once the table ended the game. */
export const PetanqueClosedSheet: React.FC<
  ClosedSheetProps<PetanqueEnd, PetanqueStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const verdict = verdictOf({
    ...petanqueRuleset.scoresOf(log.standing),
    sides,
    translate
  })

  return (
    <ClosedGame
      actions={actions}
      board={
        <PetanqueScoreboard
          losers={losersOf({ sideCount: sides.length, verdict })}
          sides={sides}
          standing={log.standing}
        />
      }
      length={translate('petanque.ends', { count: log.entries.length })}
      log={<EndsLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
