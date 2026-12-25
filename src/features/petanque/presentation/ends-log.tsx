import type React from 'react'

import type { CountedLog } from '@/features/sheet-frame/game-module'
import {
  EntryLog,
  type LogEditing
} from '@/features/sheet-frame/presentation/entry-log'
import { RowScore } from '@/features/sheet-frame/presentation/row-score'
import type { SideView } from '@/features/sheet-frame/sides'
import { DieFace } from '@/presentation/components/die'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { PetanqueEnd, PetanqueStanding } from '../ruleset/petanque-ruleset'

type EndsLogProps = {
  editing?: LogEditing
  log: CountedLog<PetanqueEnd, PetanqueStanding>
  sides: readonly SideView[]
}

/** The ends of the game: who scored, how many points, the score it made. */
export const EndsLog: React.FC<EndsLogProps> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('petanque.end', { number })}
      rows={log.entries.map((logged, index) => {
        const { points, side } = logged.entry
        const scorer = sides[side]

        return {
          content: (
            <>
              {scorer !== undefined && (
                <Pawn
                  colour={scorer.colour}
                  label={scorer.name}
                  letter={scorer.letter}
                  size='s'
                />
              )}
              <DieFace
                count={points}
                key={points}
                label={translate('petanque.points', { count: points })}
              />
              <RowScore
                scored={[side]}
                totals={log.standings[index]?.totals ?? []}
              />
            </>
          ),
          logged
        }
      })}
      title={translate('petanque.endsTitle')}
    />
  )
}
