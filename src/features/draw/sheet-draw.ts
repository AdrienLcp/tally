import type { GameDefinition } from '@/features/sheet-frame/game-definition'
import type { Sheet } from '@/features/sheet-frame/sheet'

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

/**
 * Whether the teams a sheet draws become its sides: a game played in teams,
 * with nothing written yet. Once an end is written, a side's score belongs to
 * the people who played it.
 */
export const takesDrawnTeams = ({ game, sheet }: SheetTable): boolean =>
  game.sides.kind === 'teams' &&
  sheet.closedAt === null &&
  sheet.entries.length === 0

/** The sheet with one side a drawn team, each holding the names drawn into it. */
export const withTeamsDrawn = ({
  names,
  sheet,
  teams
}: {
  /** The names the draw was between, a participant being its place here. */
  names: readonly string[]
  sheet: Sheet
  teams: readonly (readonly number[])[]
}): Sheet => ({
  ...sheet,
  sides: teams.map((team) => ({
    members: team.flatMap((participant) => names[participant] ?? [])
  }))
})
