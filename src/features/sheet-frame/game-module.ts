import type React from 'react'
import type { z } from 'zod/mini'

import type { LoggedEntry } from './log'
import type { Ruleset } from './ruleset'
import type { SideView } from './sides'

/** A sheet's log as its game reads it: counted, entry by entry. */
export type CountedLog<Entry, Standing> = {
  readonly entries: readonly LoggedEntry<Entry>[]
  /** The standing after each entry, in the log's order. */
  readonly standings: readonly Standing[]
  /** The standing now: after the last entry, or of the blank sheet. */
  readonly standing: Standing
}

/**
 * What a game's sheet reads and writes. Every change is counted again and
 * saved by the frame; the game only says what the table did.
 */
export type Play<Entry, Standing> = CountedLog<Entry, Standing> & {
  /**
   * Whether the rules take `entry` at the end of the log, or in the place of
   * the entry numbered `replacing`. A sheet offers only what they take.
   */
  readonly accepts: (candidate: { entry: Entry; replacing?: number }) => boolean
  readonly add: (entry: Entry) => void
  readonly correct: (correction: { entry: Entry; id: number }) => void
  readonly takeBack: (id: number) => void
}

type SheetTable = {
  /** The sides in the sheet's order: the index a ruleset counts them by. */
  readonly sides: readonly SideView[]
  readonly variantId: string
}

export type OpenSheetProps<Entry, Standing> = SheetTable & {
  readonly play: Play<Entry, Standing>
  /** The table ends the game here. */
  readonly onClose: () => void
}

export type ClosedSheetProps<Entry, Standing> = SheetTable & {
  readonly log: CountedLog<Entry, Standing>
  /** The frame's own: the same table again, another sheet, back to correct. */
  readonly actions: React.ReactNode
}

/** What a game hands the frame once its chunk is loaded. */
export type GameModule<Entry, Standing, Refusal extends string> = {
  readonly ruleset: Ruleset<Entry, Standing, Refusal>
  /** Checks an entry read back from storage or from a backup. */
  readonly entrySchema: z.ZodMiniType<Entry>
  /** The sheet while the game is played: the score, the entry, the log. */
  readonly OpenSheet: React.FC<OpenSheetProps<Entry, Standing>>
  /** The sheet once the table ended the game: the result, the log to read. */
  readonly ClosedSheet: React.FC<ClosedSheetProps<Entry, Standing>>
}

/**
 * A game module whose three types stay sealed inside it. The registry holds
 * games of different types side by side; whoever opens one gets its types
 * back together, so a sheet is only ever handed the entries its own ruleset
 * counts.
 */
export type SealedGameModule = <Opened>(
  open: <Entry, Standing, Refusal extends string>(
    module: GameModule<Entry, Standing, Refusal>
  ) => Opened
) => Opened

export const sealGameModule =
  <Entry, Standing, Refusal extends string>(
    module: GameModule<Entry, Standing, Refusal>
  ): SealedGameModule =>
  (open) =>
    open(module)
