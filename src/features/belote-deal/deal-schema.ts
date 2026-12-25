import { z } from 'zod/mini'

import { DEAL_POINTS } from './deal-cards'

export const teamSchema = z.union([z.literal(0), z.literal(1)])

/** The cards of a deal, as belote and coinche both keep them in an entry. */
export const dealCardsShape = {
  belote: z.nullable(teamSchema),
  capot: z.nullable(teamSchema),
  points: z.int().check(z.gte(0), z.lte(DEAL_POINTS)),
  taker: teamSchema
}
