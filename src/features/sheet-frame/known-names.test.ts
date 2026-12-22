import { describe, expect, it } from 'vitest'

import { withNamesRemembered } from './known-names'

describe('the names a device offers again', () => {
  it('[names] puts the names just typed first and keeps each one once', () => {
    expect(
      withNamesRemembered({
        known: ['Marc', 'Léa', 'Hugo'],
        typed: ['Mamie Jo', 'léa']
      })
    ).toEqual(['Mamie Jo', 'léa', 'Marc', 'Hugo'])
  })

  it('[names] drops the oldest names past forty', () => {
    const known = Array.from({ length: 40 }, (_, index) => `Player ${index}`)
    const remembered = withNamesRemembered({ known, typed: ['Inès'] })

    expect(remembered).toHaveLength(40)
    expect(remembered[0]).toBe('Inès')
    expect(remembered.at(-1)).toBe('Player 38')
  })
})
