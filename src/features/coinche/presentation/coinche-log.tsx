import type React from 'react'

import { DealsLog } from '@/features/belote-deal/deals-log'
import type { CountedLog } from '@/features/sheet-frame/game-module'
import type { LogEditing } from '@/features/sheet-frame/presentation/entry-log'
import type { SideView } from '@/features/sheet-frame/sides'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  CAPOT_BID,
  type CoincheDeal,
  type CoincheStanding,
  coincheCountOf
} from '../ruleset/coinche-ruleset'

/** The deals: who took and for how much, how it ended, the score it made. */
export const CoincheLog: React.FC<{
  editing?: LogEditing
  log: CountedLog<CoincheDeal, CoincheStanding>
  sides: readonly SideView[]
}> = ({ editing, log, sides }) => {
  const translate = useTranslate()

  return (
    <DealsLog
      editing={editing}
      rows={log.entries.map((logged, index) => {
        const { bid, stake } = logged.entry
        const { marks, outcome } = coincheCountOf(log.standing, logged.entry)
        const contract =
          bid === CAPOT_BID ? translate('cards.capot') : String(bid)

        return {
          logged,
          marks,
          outcome: `${contract}${stake === 1 ? '' : ` ×${stake}`}, ${translate(`coinche.logged.${outcome}`)}`,
          totals: log.standings[index]?.totals ?? [0, 0]
        }
      })}
      sides={sides}
    />
  )
}
