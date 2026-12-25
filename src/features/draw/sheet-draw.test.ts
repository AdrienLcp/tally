import { describe, expect, it } from 'vitest'

import { beloteDefinition } from '@/features/belote/belote-definition'
import { petanqueDefinition } from '@/features/petanque/petanque-definition'
import type { GameDefinition } from '@/features/sheet-frame/game-definition'
import { openSheet, type Sheet } from '@/features/sheet-frame/sheet'
import { skittlesDefinition } from '@/features/skittles/skittles-definition'

import type { DrawOutcome } from './draw'
import { namesMaxOf, namesOf, withDrawKept } from './sheet-draw'

const blankSheet: Sheet = openSheet({
  gameId: 'petanque',
  id: 'sheet',
  sides: [{ members: ['Léa', 'Marc'] }, { members: ['Tom'] }],
  startedAt: 0,
  variantId: 'to-13'
})

const ofPlayers = (names: readonly string[]): Sheet => ({
  ...blankSheet,
  sides: names.map((name) => ({ members: name === '' ? [] : [name] }))
})

const keep = ({
  game = petanqueDefinition,
  names = ['Léa', 'Marc', 'Tom', 'Mamie Jo'],
  outcome,
  sheet = blankSheet
}: {
  game?: GameDefinition
  names?: readonly string[]
  outcome: DrawOutcome
  sheet?: Sheet
}) => withDrawKept({ names, outcome, table: { game, sheet } })

const table = (sheet: Sheet) => ({ game: petanqueDefinition, sheet })

describe('the draw of a sheet', () => {
  it('[sheet-draw] is between the names typed on it, side after side', () => {
    expect(namesOf(blankSheet)).toEqual(['Léa', 'Marc', 'Tom'])
  })

  it('[sheet-draw] takes as many names as its sides hold', () => {
    // Two teams of a triplette at most.
    expect(namesMaxOf(table(blankSheet))).toBe(6)
  })

  it('[sheet-draw] makes the drawn teams the sides of a game of teams', () => {
    const drawn = keep({
      outcome: {
        kind: 'teams',
        teams: [
          [1, 3],
          [0, 2]
        ]
      }
    })

    expect(drawn?.sides).toEqual([
      { members: ['Marc', 'Mamie Jo'] },
      { members: ['Léa', 'Tom'] }
    ])
    expect(drawn?.id).toBe('sheet')
  })

  it('[sheet-draw] leaves out a participant no name stands for', () => {
    expect(
      keep({
        names: ['Léa', 'Marc'],
        outcome: { kind: 'teams', teams: [[0, 2], [1]] }
      })?.sides
    ).toEqual([{ members: ['Léa'] }, { members: ['Marc'] }])
  })

  it('[sheet-draw] changes nothing on a game under way, or ended', () => {
    const outcome: DrawOutcome = { kind: 'teams', teams: [[0], [1]] }
    const underWay = { ...blankSheet, entries: [{ entry: {}, id: 1 }] }

    expect(keep({ outcome, sheet: underWay })).toBeNull()
    expect(keep({ outcome, sheet: { ...blankSheet, closedAt: 1 } })).toBeNull()
  })

  it('[sheet-draw] seats the players of a game in the order drawn, the unnamed last', () => {
    const outcome: DrawOutcome = { kind: 'order', order: [2, 0, 1] }

    expect(
      keep({
        game: skittlesDefinition,
        names: ['Léa', 'Marc', 'Tom'],
        outcome,
        sheet: ofPlayers(['Léa', 'Marc', 'Tom', ''])
      })?.sides
    ).toEqual(ofPlayers(['Tom', 'Léa', 'Marc', '']).sides)
    expect(keep({ outcome })).toBeNull()
  })

  it('[sheet-draw] has the player drawn start, the others following in their order', () => {
    expect(
      keep({
        game: skittlesDefinition,
        names: ['Léa', 'Marc', 'Tom'],
        outcome: { chosen: 1, kind: 'one' },
        sheet: ofPlayers(['Léa', 'Marc', 'Tom'])
      })?.sides
    ).toEqual(ofPlayers(['Marc', 'Tom', 'Léa']).sides)
  })

  it('[sheet-draw] has the player drawn deal first where cards are dealt', () => {
    const sheet = {
      ...blankSheet,
      sides: [{ members: ['Léa', 'Marc'] }, { members: ['Tom', 'Mamie Jo'] }]
    }

    // Partners face each other: Léa, Tom, Marc, Mamie Jo.
    expect(
      keep({
        game: beloteDefinition,
        outcome: { chosen: 1, kind: 'one' },
        sheet
      })
    ).toEqual({ ...sheet, firstDealer: 2 })
  })
})
