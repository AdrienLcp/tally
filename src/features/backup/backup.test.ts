import { describe, expect, it } from 'vitest'

import {
  backupFileName,
  gatherBackup,
  parseBackup,
  serializeBackup
} from './backup'

const backup = gatherBackup({
  entries: {
    'tally.names.v1': '["Mamie Jo","Léa"]',
    'tally.theme': 'dark'
  },
  today: '2026-12-22'
})

describe('backup', () => {
  it('[backup] reads back the file it writes', () => {
    expect(parseBackup(serializeBackup(backup))).toEqual({
      data: backup,
      status: 'success'
    })
  })

  it('[backup] names the file after the day it was written', () => {
    expect(backupFileName(backup)).toBe('tally-2026-12-22.json')
  })

  it('[backup] refuses a file that is not JSON or not the app’s', () => {
    expect(parseBackup('not json')).toEqual({
      error: 'not_a_backup',
      status: 'failure'
    })
    expect(parseBackup('{"app":"pastime","version":1}')).toEqual({
      error: 'not_a_backup',
      status: 'failure'
    })
  })

  it('[backup] calls a file of the app’s with broken entries damaged', () => {
    expect(
      parseBackup('{"app":"tally","version":1,"entries":{"tally.theme":3}}')
    ).toEqual({
      error: 'damaged',
      status: 'failure'
    })
  })

  it('[backup] drops a key that is not the app’s', () => {
    const smuggled = serializeBackup({
      ...backup,
      entries: { ...backup.entries, token: 'x' }
    })
    const parsed = parseBackup(smuggled)

    expect(
      parsed.status === 'success' && Object.keys(parsed.data.entries)
    ).toEqual(['tally.names.v1', 'tally.theme'])
  })
})
