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

import type {
  SkittlesStanding,
  SkittlesThrow
} from '../ruleset/skittles-ruleset'

import './throws-log.sass'

/** The throws: who threw, what it scored, the total it made. */
export const ThrowsLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<SkittlesThrow, SkittlesStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('skittles.throw', { number })}
      rows={log.entries.map((logged, index) => {
        const { score, side } = logged.entry
        const thrower = sides[side]
        const total = log.standings[index]?.sides[side]?.total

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
              <span
                className='throw-score'
                data-missed={score === 0 ? '' : undefined}
              >
                {score === 0 ? translate('skittles.miss') : `+${score}`}
              </span>
              <RowScore
                scored={[0]}
                totals={total === undefined ? [] : [total]}
              />
            </>
          ),
          logged
        }
      })}
      title={translate('skittles.throwsTitle')}
    />
  )
}
