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
  /** The seat that dealt first, or would have after the deals passed by; absent for the first seat. */
  firstDealer: z.optional(z.number()),
  gameId: z.string(),
  id: z.string(),
  /** The choice made for each of the game's options, by option id; absent on a game without any. */
  options: z.optional(z.record(z.string(), z.string())),
  /** Each side's names, in the order typed: one player, or a team's members. May be empty. */
  sides: z.array(z.object({ members: z.array(z.string()) })),
  startedAt: z.number(),
  variantId: z.string()
})

export type Sheet = z.infer<typeof sheetSchema>

export type SheetSide = Sheet['sides'][number]

export const tableOf = (sheet: Sheet): Table => ({
  options: sheet.options ?? {},
  sideCount: sheet.sides.length,
  variantId: sheet.variantId
})

/** A sheet nothing is written on yet. */
export const openSheet = ({
  firstDealer,
  gameId,
  id,
  options,
  sides,
  startedAt,
  variantId
}: Omit<Sheet, 'closedAt' | 'entries'>): Sheet => ({
  closedAt: null,
  entries: [],
  ...(firstDealer !== undefined && { firstDealer }),
  gameId,
  id,
  ...(options !== undefined && { options }),
  sides,
  startedAt,
  variantId
})

/** The same table again: a blank sheet of the same game, rules and sides, the deal going on round the table. */
export const rematchOf = ({
  id,
  sheet,
  startedAt
}: {
  id: string
  sheet: Sheet
  startedAt: number
}): Sheet =>
  openSheet({
    ...sheet,
    ...(sheet.firstDealer !== undefined && {
      firstDealer: sheet.firstDealer + sheet.entries.length
    }),
    id,
    startedAt
  })
