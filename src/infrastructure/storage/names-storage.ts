import { Result } from '@adrienlcp/result'
import {
  type StorageWriteError,
  writeStoredJson
} from '@adrienlcp/safe-storage'
import { z } from 'zod/mini'

import { withNamesRemembered } from '@/features/sheet-frame/known-names'

import { readStoredShape } from './read-stored-shape'

/** The names typed on this device, the latest first: a new sheet offers them again. */
export const KNOWN_NAMES_KEY = 'tally.names.v1'

const knownNamesSchema = z.array(z.string())

/** Nothing to offer when the device kept none, or when what it kept cannot be read. */
export const readKnownNames = (): string[] => {
  const stored = readStoredShape({
    key: KNOWN_NAMES_KEY,
    schema: knownNamesSchema
  })

  return stored.status === 'success' && stored.data !== null ? stored.data : []
}

export const rememberNames = (
  typed: readonly string[]
): Result<void, StorageWriteError> =>
  typed.length === 0
    ? Result.success()
    : writeStoredJson({
        key: KNOWN_NAMES_KEY,
        value: withNamesRemembered({ known: readKnownNames(), typed })
      })
