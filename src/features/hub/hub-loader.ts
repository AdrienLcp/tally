import type { GameDefinition } from '@/features/sheet-frame/game-definition'
import { standingNow } from '@/features/sheet-frame/log'
import { openStoredSheet } from '@/features/sheet-frame/opened-sheet'
import { type Sheet, tableOf } from '@/features/sheet-frame/sheet'
import { listSheets } from '@/infrastructure/storage/sheet-storage'

/** A sheet the table left before the end of its game, as the hub offers it back. */
export type ResumableSheet = {
  readonly entryCount: number
  readonly game: GameDefinition
  readonly sheet: Sheet
  /** Each side's total, in the sheet's order. */
  readonly totals: readonly number[]
}

export type HubLoaderData = {
  /** The latest started first. */
  readonly resumable: readonly ResumableSheet[]
}

/** The sheets still being played, counted by their games. */
export const hubLoader = async (): Promise<HubLoaderData> => {
  const sheets = listSheets()
  const played =
    sheets.status === 'success'
      ? sheets.data
          .filter((sheet) => sheet.closedAt === null)
          .toSorted((one, other) => other.startedAt - one.startedAt)
      : []
  const opened = await Promise.all(played.map(openStoredSheet))

  return {
    resumable: opened.flatMap((sealed) =>
      sealed === null
        ? []
        : [
            sealed(({ entries, game, module, sheet, standings }) => ({
              entryCount: entries.length,
              game,
              sheet,
              totals: module.ruleset.scoresOf(
                standingNow({
                  ruleset: module.ruleset,
                  standings,
                  table: tableOf(sheet)
                })
              ).totals
            }))
          ]
    )
  }
}
