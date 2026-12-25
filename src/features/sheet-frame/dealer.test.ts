import { expect, it } from 'vitest'

import { i18n } from '@/presentation/i18n/i18n'

import { dealerOf, seatsOf } from './dealer'
import { openSheet, rematchOf, type Sheet } from './sheet'
import { sideViewsOf } from './sides'

const translate = await i18n.load('fr')

const seatsFor = (sides: Sheet['sides']) =>
  seatsOf({
    membersMax: 2,
    sides,
    views: sideViewsOf({ kind: 'teams', sides, translate })
  })

const names = (sides: Sheet['sides']) =>
  Array.from(
    { length: 5 },
    (_, dealsMoved) => dealerOf({ dealsMoved, seats: seatsFor(sides) })?.name
  )

it('[dealer] goes round a table where partners face each other', () => {
  expect(
    names([{ members: ['Léa', 'Marc'] }, { members: ['Tom', 'Jo'] }])
  ).toEqual(['Léa', 'Tom', 'Marc', 'Jo', 'Léa'])
})

it('[dealer] calls a member nobody named by their team', () => {
  expect(names([{ members: ['Léa'] }, { members: [] }])).toEqual([
    'Léa',
    'Équipe B',
    'Léa',
    'Équipe B',
    'Léa'
  ])
})

it('[dealer] goes on round the table in a rematch', () => {
  const sheet = {
    ...openSheet({
      firstDealer: 1,
      gameId: 'belote',
      id: 'one',
      sides: [],
      startedAt: 0,
      variantId: ''
    }),
    entries: [
      { entry: {}, id: 1 },
      { entry: {}, id: 2 }
    ]
  }

  expect(rematchOf({ id: 'two', sheet, startedAt: 1 }).firstDealer).toBe(3)
})

it('[sides] writes the initials of a player on their pawn, two at most', () => {
  const letters = sideViewsOf({
    kind: 'players',
    sides: [['Léa'], ['Mamie Jo'], ['Jean-Luc le Grand'], []].map(
      (members) => ({ members })
    ),
    translate
  }).map(({ letter }) => letter)

  expect(letters).toEqual(['L', 'MJ', 'JL', 'D'])
})
