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
  readonly count: {
    readonly max: number
    readonly min: number
    /** How many a new sheet opens with. */
    readonly usual: number
  }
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
 * A rule its publisher leaves to the table: whether a tied deal is held over,
 * how points are rounded. The first choice is the one a new sheet opens with,
 * and the one a sheet without an answer is counted by.
 */
export type GameOption = {
  /** Kept in every stored sheet, as are its choices' ids: never renamed. */
  readonly id: string
  readonly label: PlainTranslationKey
  readonly choices: readonly [
    GameOptionChoice,
    GameOptionChoice,
    ...GameOptionChoice[]
  ]
}

type GameOptionChoice = {
  readonly id: string
  readonly label: PlainTranslationKey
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
  /** The first one is offered by default; empty for a game played one way. */
  readonly variants: readonly GameVariant[]
  readonly options?: readonly GameOption[]
  /** Cards are dealt: the sheet says whose turn it is to deal. */
  readonly hasDealer?: boolean
  /** How much is written on a sheet, in the game's own word: « 9 mènes ». */
  readonly entryCount: (written: {
    count: number
    translate: Translate
  }) => string
  /** The game's mark on the hub, drawn in the pawns' colours. */
  readonly Mark: React.FC
  readonly load: () => Promise<SealedGameModule>
}
