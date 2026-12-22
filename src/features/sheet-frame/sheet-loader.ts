import { readSheet } from '@/infrastructure/storage/sheet-storage'

import { openStoredSheet, type SealedOpenedSheet } from './opened-sheet'

export type SheetLoaderData =
  | { readonly status: 'missing' }
  | { readonly status: 'ready'; readonly opened: SealedOpenedSheet }

/** The sheet an address names, as the device holds it. */
export const sheetLoader = async (
  sheetId: string
): Promise<SheetLoaderData> => {
  const stored = readSheet(sheetId)

  if (stored.status === 'failure' || stored.data === null) {
    return { status: 'missing' }
  }

  const opened = await openStoredSheet(stored.data)

  return opened === null ? { status: 'missing' } : { opened, status: 'ready' }
}
