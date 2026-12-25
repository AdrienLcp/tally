import type React from 'react'

import type { CountedLog } from '@/features/sheet-frame/game-module'
import {
  EntryLog,
  type LogEditing
} from '@/features/sheet-frame/presentation/entry-log'
import type { SideView } from '@/features/sheet-frame/sides'
import { takeOf } from '@/presentation/figures'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type TarotDeal,
  type TarotStanding,
  tarotTakesOf
} from '../ruleset/tarot-ruleset'
import { dealInWords } from './deal-words'

import './tarot-columns.sass'

/** The deals: each in words, over what it gave each player. */
export const TarotLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<TarotDeal, TarotStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <EntryLog
      editing={editing}
      nameOf={(number) => translate('cards.deal', { number })}
      rows={log.entries.map((logged) => {
        const takes = tarotTakesOf({
          deal: logged.entry,
          playerCount: sides.length
        })

        return {
          content: (
            <span className='deal-words'>
              {dealInWords({ deal: logged.entry, sides, translate })}
            </span>
          ),
          detail: (
            <ul
              className='tarot-columns'
              style={{ '--pawn-count': sides.length }}
            >
              {[...takes.entries()].map(([place, take]) => (
                <li data-gain={take > 0 ? '' : undefined} key={place}>
                  {takeOf(take)}
                </li>
              ))}
            </ul>
          ),
          logged
        }
      })}
      title={translate('cards.dealsTitle')}
    />
  )
}
