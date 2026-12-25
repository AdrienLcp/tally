import type { Result } from '@adrienlcp/result'
import { useState } from 'react'

import { writeSheet } from '@/infrastructure/storage/sheet-storage'

import type { Play } from '../game-module'
import {
  type LoggedEntry,
  standingNow,
  standingsAfter,
  withEntryAdded,
  withEntryCorrected,
  withEntryTakenBack
} from '../log'
import type { OpenedSheet } from '../opened-sheet'
import { tableOf } from '../sheet'

type Kept<Entry> = {
  readonly closedAt: number | null
  readonly entries: readonly LoggedEntry<Entry>[]
  readonly firstDealer: number
}

/**
 * A sheet being filled: its log held in the page, counted again on every
 * render, and written to the device on every change — a reload or a locked
 * phone resumes where the table was.
 */
export const useSheetPlay = <Entry, Standing, Refusal extends string>({
  entries,
  module,
  sheet
}: Pick<
  OpenedSheet<Entry, Standing, Refusal>,
  'entries' | 'module' | 'sheet'
>) => {
  const [kept, setKept] = useState<Kept<Entry>>({
    closedAt: sheet.closedAt,
    entries,
    firstDealer: sheet.firstDealer ?? 0
  })
  const [isSaveFailing, setIsSaveFailing] = useState(false)

  const rules = { ruleset: module.ruleset, table: tableOf(sheet) }
  const log = { ...rules, entries: kept.entries }

  const keep = (next: Kept<Entry>): void => {
    setKept(next)
    setIsSaveFailing(
      writeSheet({ ...sheet, ...next, entries: [...next.entries] }).status ===
        'failure'
    )
  }

  /** A log the rules refuse changes nothing: the sheet only offers what they take. */
  const keepHeld = (
    held: Result<{ readonly entries: readonly LoggedEntry<Entry>[] }, Refusal>
  ): void => {
    if (held.status === 'success') {
      keep({ ...kept, entries: held.data.entries })
    }
  }

  const counted = standingsAfter(log)
  const standings = counted.status === 'success' ? counted.data.standings : []

  const play: Play<Entry, Standing> = {
    accepts: ({ entry, replacing }) =>
      (replacing === undefined
        ? withEntryAdded({ ...log, entry })
        : withEntryCorrected({ ...log, entry, id: replacing })
      ).status === 'success',
    add: (entry) => keepHeld(withEntryAdded({ ...log, entry })),
    correct: ({ entry, id }) =>
      keepHeld(withEntryCorrected({ ...log, entry, id })),
    entries: kept.entries,
    standing: standingNow({ ...rules, standings }),
    standings,
    takeBack: (id) => keepHeld(withEntryTakenBack({ ...log, id }))
  }

  return {
    closedAt: kept.closedAt,
    /** How many times the deal has moved on since the first seat. */
    dealsMoved: kept.firstDealer + kept.entries.length,
    isSaveFailing,
    /** The deal goes to the next seat with nothing written: everyone passed. */
    passDeal: () => keep({ ...kept, firstDealer: kept.firstDealer + 1 }),
    play,
    /** Ends the game at `closedAt`, or with `null` opens the sheet again to correct it. */
    setClosedAt: (closedAt: number | null) => keep({ ...kept, closedAt })
  }
}
