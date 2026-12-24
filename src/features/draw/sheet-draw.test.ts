import { describe, expect, it } from 'vitest'

import { petanqueDefinition } from '@/features/petanque/petanque-definition'
import { openSheet, type Sheet } from '@/features/sheet-frame/sheet'

import {
  namesMaxOf,
  namesOf,
  takesDrawnTeams,
  withTeamsDrawn
} from './sheet-draw'

const blankSheet: Sheet = openSheet({
  gameId: 'petanque',
  id: 'sheet',
  sides: [{ members: ['Léa', 'Marc'] }, { members: ['Tom'] }],
  startedAt: 0,
  variantId: 'to-13'
})

const table = (sheet: Sheet) => ({ game: petanqueDefinition, sheet })

describe('the draw of a sheet', () => {
  it('[sheet-draw] is between the names typed on it, side after side', () => {
    expect(namesOf(blankSheet)).toEqual(['Léa', 'Marc', 'Tom'])
  })

  it('[sheet-draw] takes as many names as its sides hold', () => {
    // Two teams of a triplette at most.
    expect(namesMaxOf(table(blankSheet))).toBe(6)
  })

  it('[sheet-draw] deals the names into the drawn teams, one side a team', () => {
    const drawn = withTeamsDrawn({
      names: ['Léa', 'Marc', 'Tom', 'Mamie Jo'],
      sheet: blankSheet,
      teams: [
        [1, 3],
        [0, 2]
      ]
    })

    expect(drawn.sides).toEqual([
      { members: ['Marc', 'Mamie Jo'] },
      { members: ['Léa', 'Tom'] }
    ])
    expect(drawn.id).toBe('sheet')
  })

  it('[sheet-draw] leaves out a participant no name stands for', () => {
    const drawn = withTeamsDrawn({
      names: ['Léa', 'Marc'],
      sheet: blankSheet,
      teams: [[0, 2], [1]]
    })

    expect(drawn.sides).toEqual([{ members: ['Léa'] }, { members: ['Marc'] }])
  })

  it('[sheet-draw] sets the teams of a sheet nothing is written on', () => {
    expect(takesDrawnTeams(table(blankSheet))).toBe(true)
  })

  it('[sheet-draw] leaves the teams of a game under way, or ended, as they played', () => {
    const underWay = { ...blankSheet, entries: [{ entry: {}, id: 1 }] }
    const ended = { ...blankSheet, closedAt: 1 }

    expect(takesDrawnTeams(table(underWay))).toBe(false)
    expect(takesDrawnTeams(table(ended))).toBe(false)
  })

  it('[sheet-draw] leaves the sides of a game of players alone', () => {
    const ofPlayers = {
      ...petanqueDefinition,
      sides: { ...petanqueDefinition.sides, kind: 'players' as const }
    }

    expect(takesDrawnTeams({ game: ofPlayers, sheet: blankSheet })).toBe(false)
  })
})
