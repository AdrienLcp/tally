import type { CountedLog } from '@/features/sheet-frame/game-module'
import type { LoggedEntry } from '@/features/sheet-frame/log'
import type { SideView } from '@/features/sheet-frame/sides'

import type { PetanqueEnd, PetanqueStanding } from '../ruleset/petanque-ruleset'

/** One end as its row of the log shows it. */
export type EndRow = {
  readonly id: number
  /** Drawn while it folds away: the end was just taken back. */
  readonly isLeaving: boolean
  /** Written or corrected since the page opened: its pawn and its pips grow in. */
  readonly isNew: boolean
  /** Its place in the game, from one. */
  readonly number: number
  readonly points: number
  /** The scoring side's place among the sheet's sides. */
  readonly scorer: number
  readonly side: SideView
  /** The score once the end is counted, a total a side. */
  readonly totals: readonly number[]
}

/** The ends in the order played. */
export const endRowsOf = ({
  log,
  sides,
  writtenBefore = log.entries
}: {
  log: CountedLog<PetanqueEnd, PetanqueStanding>
  sides: readonly SideView[]
  /** The entries the page opened on: any other is new. */
  writtenBefore?: readonly LoggedEntry<PetanqueEnd>[]
}): EndRow[] =>
  log.entries.flatMap((logged, index) => {
    const side = sides[logged.entry.side]

    return side === undefined
      ? []
      : [
          {
            id: logged.id,
            isLeaving: false,
            isNew: !writtenBefore.includes(logged),
            number: index + 1,
            points: logged.entry.points,
            scorer: logged.entry.side,
            side,
            totals: log.standings[index]?.totals ?? []
          }
        ]
  })
