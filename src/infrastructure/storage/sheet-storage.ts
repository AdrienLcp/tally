import { Result } from '@adrienlcp/result'
import {
  removeStored,
  type StorageReadError,
  type StorageUnavailable,
  type StorageWriteError,
  writeStoredJson
} from '@adrienlcp/safe-storage'

import { type Sheet, sheetSchema } from '@/features/sheet-frame/sheet'

import { listAppKeys } from './app-entries-storage'
import { readStoredShape } from './read-stored-shape'

/**
 * One key per sheet, so a sheet this version cannot read costs that sheet
 * alone. The version is in the key: a sheet written by another version of
 * the format is not listed, and is left where it is for the app that reads it.
 */
export const SHEET_KEY_PREFIX = 'tally.sheet.v1.'

const sheetKey = (sheetId: string): string => `${SHEET_KEY_PREFIX}${sheetId}`

/** `null` when the device holds no sheet under this id. */
export const readSheet = (
  sheetId: string
): Result<Sheet | null, StorageReadError> =>
  readStoredShape({ key: sheetKey(sheetId), schema: sheetSchema })

export const writeSheet = (sheet: Sheet): Result<void, StorageWriteError> =>
  writeStoredJson({ key: sheetKey(sheet.id), value: sheet })

export const removeSheet = (
  sheetId: string
): Result<void, StorageUnavailable> => removeStored(sheetKey(sheetId))

/** Every sheet of the device this version reads; one it cannot read is absent. */
export const listSheets = (): Result<Sheet[], StorageUnavailable> => {
  const keys = listAppKeys()

  if (keys.status === 'failure') {
    return keys
  }

  return Result.success(
    keys.data
      .filter((key) => key.startsWith(SHEET_KEY_PREFIX))
      .flatMap((key) => {
        const sheet = readStoredShape({ key, schema: sheetSchema })

        return sheet.status === 'success' && sheet.data !== null
          ? [sheet.data]
          : []
      })
  )
}
