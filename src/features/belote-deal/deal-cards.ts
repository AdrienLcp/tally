/**
 * What belote and coinche share in counting a deal: the cards' points, the
 * belote, the rounding and the end of a game (`docs/games/belote.md`).
 */

/** The cards and the last trick, shared between the two teams. */
export const DEAL_POINTS = 162

/** The same once a team takes the eight tricks: the last one is then worth 100. */
export const CAPOT_POINTS = 252

export const BELOTE_POINTS = 20

/** The two teams, by their place among the sheet's sides. */
export type Team = 0 | 1

export const TEAMS = [0, 1] as const

export const otherThan = (team: Team): Team => (team === 0 ? 1 : 0)

/** A figure for each team, by its place. */
export type ByTeam = readonly [number, number]

/** How the cards of a deal fell. */
export type DealCards = {
  /** The team that holds the king and queen of trumps, if one announced them. */
  readonly belote: Team | null
  /** The team that took the eight tricks, if one did. */
  readonly capot: Team | null
  /** The takers' cards and last trick; the other team's are the rest. */
  readonly points: number
  readonly taker: Team
}

/** `[team 0, team 1]` out of a figure for the takers and one for the defence. */
export const byTeam = ({
  defence,
  taker,
  takers
}: {
  defence: number
  taker: Team
  takers: number
}): ByTeam => (taker === 0 ? [takers, defence] : [defence, takers])

/** A capot leaves the takers every point of the cards, or none. */
export const areWholeCards = ({ capot, points, taker }: DealCards): boolean =>
  Number.isInteger(points) &&
  points >= 0 &&
  points <= DEAL_POINTS &&
  (capot === null || points === (capot === taker ? DEAL_POINTS : 0))

/** What each camp's tricks are worth, the last one and a capot counted. */
export const cardPointsOf = ({
  capot,
  points,
  taker
}: DealCards): { readonly defence: number; readonly takers: number } => {
  if (capot === null) {
    return { defence: DEAL_POINTS - points, takers: points }
  }

  return capot === taker
    ? { defence: 0, takers: CAPOT_POINTS }
    : { defence: CAPOT_POINTS, takers: 0 }
}

/** The points of the belote for each camp. */
export const belotePointsOf = ({
  belote,
  taker
}: Pick<DealCards, 'belote' | 'taker'>): {
  readonly defence: number
  readonly takers: number
} => ({
  defence: belote === otherThan(taker) ? BELOTE_POINTS : 0,
  takers: belote === taker ? BELOTE_POINTS : 0
})

/** To the nearest ten, a five going up: 84 is 80, 85 is 90. */
export const roundedToTen = (points: number): number =>
  Math.round(points / 10) * 10

/**
 * The team ahead among those at the target, or `null` while none is there or
 * they are level: the table then deals again.
 */
export const teamAhead = ({
  reached,
  totals
}: {
  /** Whether each team may win: its total is at the target. */
  reached: readonly [boolean, boolean]
  totals: ByTeam
}): Team | null => {
  if (reached[0] && reached[1]) {
    return totals[0] === totals[1] ? null : totals[0] > totals[1] ? 0 : 1
  }

  return reached[0] ? 0 : reached[1] ? 1 : null
}
