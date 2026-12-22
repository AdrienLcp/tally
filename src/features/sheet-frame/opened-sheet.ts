import type { GameDefinition } from './game-definition'
import type { GameModule } from './game-module'
import { findGame } from './game-registry'
import type { LoggedEntry } from './log'
import type { Sheet } from './sheet'
import { readStoredLog } from './stored-log'

/** A stored sheet ready to show: its game loaded, its log read through the game's schema and counted. */
export type OpenedSheet<Entry, Standing, Refusal extends string> = {
  readonly entries: readonly LoggedEntry<Entry>[]
  readonly game: GameDefinition
  readonly module: GameModule<Entry, Standing, Refusal>
  readonly sheet: Sheet
  readonly standings: readonly Standing[]
}

/** An opened sheet whose game types stay sealed until a page opens it. */
export type SealedOpenedSheet = <Opened>(
  open: <Entry, Standing, Refusal extends string>(
    opened: OpenedSheet<Entry, Standing, Refusal>
  ) => Opened
) => Opened

const sealOpenedSheet =
  <Entry, Standing, Refusal extends string>(
    opened: OpenedSheet<Entry, Standing, Refusal>
  ): SealedOpenedSheet =>
  (open) =>
    open(opened)

/**
 * `null` for a sheet of a game the app does not score, or whose log its game
 * cannot read: such a sheet reads as absent.
 */
export const openStoredSheet = async (
  sheet: Sheet
): Promise<SealedOpenedSheet | null> => {
  const game = findGame(sheet.gameId)

  if (game === null) {
    return null
  }

  const sealedModule = await game.load()

  return sealedModule((module) => {
    const log = readStoredLog({ module, sheet })

    return log.status === 'failure'
      ? null
      : sealOpenedSheet({ ...log.data, game, module, sheet })
  })
}
