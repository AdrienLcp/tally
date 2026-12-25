import type React from 'react'

import type { LoggedEntry } from '@/features/sheet-frame/log'
import {
  EntryLog,
  type LogEditing
} from '@/features/sheet-frame/presentation/entry-log'
import { RowScore } from '@/features/sheet-frame/presentation/row-score'
import type { SideView } from '@/features/sheet-frame/sides'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { ByTeam, Team } from './deal-cards'

import './deals-log.sass'

/** A deal as its row shows it: who took, how it ended, the score it made. */
export type DealRow = {
  readonly logged: LoggedEntry<{ readonly taker: Team }>
  readonly marks: ByTeam
  readonly outcome: string
  readonly totals: ByTeam
}

export const DealsLog: React.FC<{
  editing?: LogEditing
  rows: readonly DealRow[]
  sides: readonly SideView[]
}> = ({ editing, rows, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('cards.deal', { number })}
      rows={rows.map(({ logged, marks, outcome, totals }) => {
        const taker = sides[logged.entry.taker]

        return {
          content: (
            <>
              {taker !== undefined && (
                <Pawn
                  colour={taker.colour}
                  label={taker.name}
                  letter={taker.letter}
                  size='s'
                />
              )}
              <span className='deal-outcome'>{outcome}</span>
              <RowScore
                scored={marks.flatMap((mark, team) => (mark > 0 ? [team] : []))}
                totals={totals}
              />
            </>
          ),
          logged
        }
      })}
      title={translate('cards.dealsTitle')}
    />
  )
}
