import { z } from 'zod/mini'

import type { Table } from './ruleset'

/**
 * A sheet as it is kept: its game, its table and the log of what was written
 * on it. No score: the game's ruleset counts it from the log on every read.
 * An entry is kept as the game wrote it and read back through the game's own
 * schema.
 */
export const sheetSchema = z.object({
  /** When the table ended the game, in epoch milliseconds; `null` while it is played. */
  closedAt: z.nullable(z.number()),
  entries: z.array(z.object({ entry: z.unknown(), id: z.number() })),
  gameId: z.string(),
  id: z.string(),
  /** Each side's names, in the order typed: one player, or a team's members. May be empty. */
  sides: z.array(z.object({ members: z.array(z.string()) })),
  startedAt: z.number(),
  variantId: z.string()
})

export type Sheet = z.infer<typeof sheetSchema>

export type SheetSide = Sheet['sides'][number]

export const tableOf = (sheet: Sheet): Table => ({
  sideCount: sheet.sides.length,
  variantId: sheet.variantId
})

/** A sheet nothing is written on yet. */
export const openSheet = ({
  gameId,
  id,
  sides,
  startedAt,
  variantId
}: Pick<
  Sheet,
  'gameId' | 'id' | 'sides' | 'startedAt' | 'variantId'
>): Sheet => ({
  closedAt: null,
  entries: [],
  gameId,
  id,
  sides,
  startedAt,
  variantId
})

/** The same table again: a blank sheet of the same game, variant and sides. */
export const rematchOf = ({
  id,
  sheet,
  startedAt
}: {
  id: string
  sheet: Sheet
  startedAt: number
}): Sheet => openSheet({ ...sheet, id, startedAt })
