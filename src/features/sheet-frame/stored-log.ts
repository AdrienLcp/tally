import { Result } from '@adrienlcp/result'
import { z } from 'zod/mini'

import type { GameModule } from './game-module'
import { type LoggedEntry, standingsAfter } from './log'
import { type Sheet, tableOf } from './sheet'

/**
 * The log of a stored sheet, each entry read through its game's schema and
 * the whole counted once. `'unreadable'` when an entry is not the game's, or
 * when the rules no longer hold the log: the sheet then reads as absent.
 */
export const readStoredLog = <Entry, Standing, Refusal extends string>({
  module,
  sheet
}: {
  module: GameModule<Entry, Standing, Refusal>
  sheet: Sheet
}): Result<
  {
    readonly entries: readonly LoggedEntry<Entry>[]
    readonly standings: readonly Standing[]
  },
  'unreadable'
> => {
  const entries = z
    .array(z.object({ entry: module.entrySchema, id: z.number() }))
    .safeParse(sheet.entries)

  if (!entries.success) {
    return Result.failure('unreadable')
  }

  const counted = standingsAfter({
    entries: entries.data,
    ruleset: module.ruleset,
    table: tableOf(sheet)
  })

  return counted.status === 'failure'
    ? Result.failure('unreadable')
    : Result.success({
        entries: entries.data,
        standings: counted.data.standings
      })
}
