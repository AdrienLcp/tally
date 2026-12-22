import { Result } from '@adrienlcp/result'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { openSheet } from '@/features/sheet-frame/sheet'

import { memoryStorage, storedKeys } from './memory-storage'
import { listSheets, readSheet, writeSheet } from './sheet-storage'

const sheet = openSheet({
  gameId: 'petanque',
  id: 'known',
  sides: [{ members: ['Mamie Jo', 'Léa'] }, { members: ['Marc', 'Hugo'] }],
  startedAt: 1_797_000_000_000,
  variantId: 'to-13'
})

describe('sheet storage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'localStorage',
      memoryStorage({
        'tally.sheet.v1.known': JSON.stringify(sheet),
        'tally.sheet.v1.torn': '{"id":"torn","gameId":"petanque"}',
        'tally.sheet.v2.later': JSON.stringify({ ...sheet, id: 'later' }),
        'tally.theme': 'dark'
      })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('[storage] reads back the sheet it wrote', () => {
    const edited = { ...sheet, entries: [{ entry: { points: 2 }, id: 1 }] }

    expect(writeSheet(edited)).toEqual(Result.success())
    expect(readSheet('known')).toEqual(Result.success(edited))
  })

  it('[storage] reads a sheet from an unknown version as absent', () => {
    expect(readSheet('later')).toEqual(Result.success(null))
    expect(listSheets()).toEqual(Result.success([sheet]))
  })

  it('[storage] leaves on the device the sheets it does not read', () => {
    listSheets()

    expect(storedKeys(localStorage)).toEqual([
      'tally.sheet.v1.known',
      'tally.sheet.v1.torn',
      'tally.sheet.v2.later',
      'tally.theme'
    ])
  })
})
