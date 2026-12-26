import type React from 'react'

import type { CountedLog } from '@/features/sheet-frame/game-module'
import {
  EntryLog,
  type LogEditing
} from '@/features/sheet-frame/presentation/entry-log'
import { RowScore } from '@/features/sheet-frame/presentation/row-score'
import type { SideView } from '@/features/sheet-frame/sides'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { DartsStanding, DartsVisit } from '../ruleset/darts-ruleset'
import { dartFigure } from './dart-words'

import './visits-log.sass'

/** The visits: who threw, the darts, the score they left. */
export const VisitsLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<DartsVisit, DartsStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('darts.visit', { number })}
      rows={log.entries.map((logged, index) => {
        const { side } = logged.entry
        const thrower = sides[side]
        const visit = log.standings[index]?.last
        const isBust = visit?.outcome === 'bust'

        return {
          content: (
            <>
              {thrower !== undefined && (
                <Pawn
                  colour={thrower.colour}
                  label={thrower.name}
                  letter={thrower.letter}
                  size='s'
                />
              )}
              <span className='visit-words' data-bust={isBust ? '' : undefined}>
                {isBust && <span>{translate('darts.bust')}</span>}
                <span className='visit-figures'>
                  {(visit?.darts ?? []).map(dartFigure).join(' ')}
                </span>
              </span>
              <RowScore
                scored={isBust ? [] : [0]}
                totals={visit == null ? [] : [visit.remaining]}
              />
            </>
          ),
          logged
        }
      })}
      title={translate('darts.visitsTitle')}
    />
  )
}
