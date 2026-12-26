import { beloteDefinition } from '@/features/belote/belote-definition'
import { coincheDefinition } from '@/features/coinche/coinche-definition'
import { dartsDefinition } from '@/features/darts/darts-definition'
import { freeDefinition } from '@/features/free/free-definition'
import { petanqueDefinition } from '@/features/petanque/petanque-definition'
import { skittlesDefinition } from '@/features/skittles/skittles-definition'
import { tarotDefinition } from '@/features/tarot/tarot-definition'
import { yamsDefinition } from '@/features/yams/yams-definition'

import type { GameDefinition, GameVariant } from './game-definition'

/**
 * Every game the app scores, in the order the hub shows them. Adding a game
 * is one line here; nothing else in the frame or the hub names a game.
 */
export const GAMES: readonly GameDefinition[] = [
  petanqueDefinition,
  skittlesDefinition,
  dartsDefinition,
  yamsDefinition,
  beloteDefinition,
  coincheDefinition,
  tarotDefinition,
  freeDefinition
]

export const findGame = (id: string): GameDefinition | null =>
  GAMES.find((game) => game.id === id) ?? null

/** The variant a sheet was opened with, or the game's first once that one is retired; none for a game played one way. */
export const variantOf = ({
  game,
  variantId
}: {
  game: GameDefinition
  variantId: string
}): GameVariant | undefined =>
  game.variants.find((variant) => variant.id === variantId) ?? game.variants[0]
