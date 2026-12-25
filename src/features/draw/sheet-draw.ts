import type { GameDefinition } from '@/features/sheet-frame/game-definition'
import type { Sheet } from '@/features/sheet-frame/sheet'

import type { DrawKind, DrawOutcome } from './draw'

/** A sheet whose players draw, and the game it scores. */
export type SheetTable = {
  readonly game: GameDefinition
  readonly sheet: Sheet
}

/** The names typed on a sheet, side after side: who its draw is between. */
export const namesOf = (sheet: Sheet): string[] =>
  sheet.sides.flatMap((side) => side.members)

/** How many names a sheet's draw takes: every side full. */
export const namesMaxOf = ({ game, sheet }: SheetTable): number =>
  sheet.sides.length * game.sides.membersMax

/** What a table draws first: its teams, who deals, or the order its players take turns in. */
export const firstDrawOf = ({ hasDealer, sides }: GameDefinition): DrawKind =>
  sides.kind === 'teams' ? 'teams' : hasDealer === true ? 'one' : 'order'

/** The seat of a name on the sheet: the place it deals from. */
const seatNamed = ({ game, sheet }: SheetTable, name: string): number =>
  Array.from({ length: game.sides.membersMax }, (_, rank) =>
    sheet.sides.map((side) => side.members[rank])
  )
    .flat()
    .indexOf(name)

/**
 * The sheet once a draw between names fell, or `null` when it changes
 * nothing. Teams become the sides of a game of teams, an order the order of
 * its players; the person drawn deals first where cards are dealt, and starts
 * where players take turns. Once an entry is written, a side's score belongs
 * to the people who played it, and nothing moves.
 */
export const withDrawKept = ({
  names,
  outcome,
  table
}: {
  /** The names the draw was between, a participant being its place here. */
  names: readonly string[]
  outcome: DrawOutcome
  table: SheetTable
}): Sheet | null => {
  const { game, sheet } = table

  if (sheet.closedAt !== null || sheet.entries.length > 0) {
    return null
  }

  const isOfTeams = game.sides.kind === 'teams'

  switch (outcome.kind) {
    case 'teams':
      return isOfTeams
        ? {
            ...sheet,
            sides: outcome.teams.map((team) => ({
              members: team.flatMap((participant) => names[participant] ?? [])
            }))
          }
        : null
    case 'order':
      return isOfTeams
        ? null
        : {
            ...sheet,
            // A side nobody named keeps its chair, after the names drawn.
            sides: Array.from(
              { length: Math.max(sheet.sides.length, outcome.order.length) },
              (_, place) => ({
                members: [names[outcome.order[place] ?? -1] ?? []].flat()
              })
            )
          }
    case 'one': {
      const seat = seatNamed(table, names[outcome.chosen] ?? '')

      if (seat === -1) {
        return null
      }

      if (game.hasDealer === true) {
        return { ...sheet, firstDealer: seat }
      }

      return isOfTeams
        ? null
        : {
            ...sheet,
            sides: [...sheet.sides.slice(seat), ...sheet.sides.slice(0, seat)]
          }
    }
    default:
      return outcome satisfies never
  }
}
