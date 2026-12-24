import { findGame } from '@/features/sheet-frame/game-registry'
import { readSheet } from '@/infrastructure/storage/sheet-storage'

import type { SheetTable } from './sheet-draw'

export type SheetDrawLoaderData =
  | { readonly status: 'missing' }
  | { readonly status: 'ready'; readonly table: SheetTable }

/** The sheet whose players draw, as the device holds it; its log is not read. */
export const sheetDrawLoader = async (
  sheetId: string
): Promise<SheetDrawLoaderData> => {
  const stored = readSheet(sheetId)

  if (stored.status === 'failure' || stored.data === null) {
    return { status: 'missing' }
  }

  const game = findGame(stored.data.gameId)

  return game === null
    ? { status: 'missing' }
    : { status: 'ready', table: { game, sheet: stored.data } }
}
