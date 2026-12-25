import type React from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import { ClosedGame } from '@/features/sheet-frame/presentation/closed-game'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type YamsCell,
  type YamsStanding,
  yamsRuleset
} from '../ruleset/yams-ruleset'
import { YamsGrid } from './yams-grid'

/** A yams grid once the table ended the game. */
export const YamsClosedSheet: React.FC<
  ClosedSheetProps<YamsCell, YamsStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()

  return (
    <ClosedGame
      actions={actions}
      board={<YamsGrid sides={sides} standing={log.standing} />}
      length={translate('yams.cells', { count: log.entries.length })}
      verdict={verdictOf({
        ...yamsRuleset.scoresOf(log.standing),
        sides,
        translate
      })}
    />
  )
}
