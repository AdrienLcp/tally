import type React from 'react'

import type { CountedLog } from '@/features/sheet-frame/game-module'
import {
  EntryLog,
  type LogEditing
} from '@/features/sheet-frame/presentation/entry-log'
import type { SideView } from '@/features/sheet-frame/sides'
import { Pawn } from '@/presentation/components/pawn'
import { takeOf } from '@/presentation/figures'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { FreeLine, FreeStanding } from '../ruleset/free-ruleset'

import './free-log.sass'

/** The lines: who was given what, a side left out unnamed. */
export const FreeLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<FreeLine, FreeStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('free.line', { number })}
      rows={log.entries.map((logged) => ({
        content: (
          <ul className='line-takes'>
            {[...sides.entries()].map(([place, side]) => {
              const given = logged.entry.points[place] ?? 0

              return (
                given !== 0 && (
                  <li key={place}>
                    <Pawn
                      colour={side.colour}
                      label={side.name}
                      letter={side.letter}
                      size='s'
                    />
                    {takeOf(given)}
                  </li>
                )
              )
            })}
          </ul>
        ),
        logged
      }))}
      title={translate('free.linesTitle')}
    />
  )
}
