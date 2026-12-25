import type React from 'react'

import { DealsLog } from '@/features/belote-deal/deals-log'
import type { CountedLog } from '@/features/sheet-frame/game-module'
import type { LogEditing } from '@/features/sheet-frame/presentation/entry-log'
import type { SideView } from '@/features/sheet-frame/sides'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type BeloteDeal,
  type BeloteStanding,
  beloteCountOf
} from '../ruleset/belote-ruleset'

/** The deals: who took, how it ended, the score it made. */
export const BeloteLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<BeloteDeal, BeloteStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <DealsLog
      editing={editing}
      rows={log.entries.flatMap((logged, index) => {
        const after = log.standings[index]
        const before = log.standings[index - 1] ?? {
          ...log.standing,
          heldOver: 0
        }

        if (after === undefined) {
          return []
        }

        const { marks, outcome } = beloteCountOf(before, logged.entry)

        return [
          {
            logged,
            marks,
            outcome: translate(`belote.outcome.${outcome}`),
            totals: after.totals
          }
        ]
      })}
      sides={sides}
    />
  )
}
