import type React from 'react'

import type {
  PlainTranslationKey,
  Translate
} from '@/presentation/i18n/translation'

import type { SealedGameModule } from './game-module'
import type { SideKind } from './sides'

/** Who sits at a game's table. */
export type SidesShape = {
  readonly kind: SideKind
  /** How many sides hold a score. */
  readonly count: { readonly max: number; readonly min: number }
  /** How many names one side may hold: one player, a triplette's three. */
  readonly membersMax: number
}

/** One way a table plays the game: to 13 points, to 11. */
export type GameVariant = {
  readonly id: string
  /** On the choice of a new sheet: « 13 points ». */
  readonly label: PlainTranslationKey
  /** Beside the game's name on its sheet: « en 13 points ». */
  readonly caption: PlainTranslationKey
}

/**
 * What the hub and the frame know of a game before its chunk is loaded.
 * A game is this object, registered once in `game-registry.ts`.
 */
export type GameDefinition = {
  /** In the address of a new sheet and in every stored sheet: never renamed. */
  readonly id: string
  /** The game's common name, never a trademark. */
  readonly name: PlainTranslationKey
  readonly sides: SidesShape
  /** The first one is offered by default. */
  readonly variants: readonly [GameVariant, ...GameVariant[]]
  /** How much is written on a sheet, in the game's own word: « 9 mènes ». */
  readonly entryCount: (written: {
    count: number
    translate: Translate
  }) => string
  /** The game's mark on the hub, drawn in the pawns' colours. */
  readonly Mark: React.FC
  readonly load: () => Promise<SealedGameModule>
}
