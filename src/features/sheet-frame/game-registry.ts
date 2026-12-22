import { petanqueDefinition } from '@/features/petanque/petanque-definition'

import type { GameDefinition, GameVariant } from './game-definition'

/**
 * Every game the app scores, in the order the hub shows them. Adding a game
 * is one line here; nothing else in the frame or the hub names a game.
 */
export const GAMES: readonly GameDefinition[] = [petanqueDefinition]

export const findGame = (id: string): GameDefinition | null =>
  GAMES.find((game) => game.id === id) ?? null

/** The variant a sheet was opened with, or the game's first once that one is retired. */
export const variantOf = ({
  game,
  variantId
}: {
  game: GameDefinition
  variantId: string
}): GameVariant =>
  game.variants.find((variant) => variant.id === variantId) ?? game.variants[0]
