import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import {
  ClosedGame,
  losersOf
} from '@/features/sheet-frame/presentation/closed-game'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type SkittlesStanding,
  type SkittlesThrow,
  skittlesRuleset
} from '../ruleset/skittles-ruleset'
import { SkittlesScoreboard } from './skittles-scoreboard'
import { ThrowsLog } from './throws-log'

/** A game of skittles once the table ended it. */
export const SkittlesClosedSheet: React.FC<
  ClosedSheetProps<SkittlesThrow, SkittlesStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const verdict = verdictOf({
    ...skittlesRuleset.scoresOf(log.standing),
    sides,
    translate
  })

  return (
    <ClosedGame
      actions={actions}
      board={
        <SkittlesScoreboard
          losers={losersOf({ sideCount: sides.length, verdict })}
          sides={sides}
          standing={log.standing}
        />
      }
      length={translate('skittles.throws', { count: log.entries.length })}
      log={<ThrowsLog log={log} sides={sides} />}
      verdict={verdict}
    />
  )
}
