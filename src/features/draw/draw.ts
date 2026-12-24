/**
 * The chance a draw is handed: a whole number from 0 up to `bound`, `bound`
 * left out, each as likely as the others.
 */
export type Chance = (bound: number) => number

/** What a table draws, in the order the page offers it. */
export const DRAW_KINDS = ['starter', 'dealer', 'teams', 'order'] as const

export type DrawKind = (typeof DRAW_KINDS)[number]

/**
 * What a draw gave. A participant is their place among those who drew: a
 * finger's among the fingers resting, a name's among the names typed.
 */
export type DrawOutcome =
  | { readonly kind: 'dealer' | 'starter'; readonly chosen: number }
  | { readonly kind: 'order'; readonly order: readonly number[] }
  | { readonly kind: 'teams'; readonly teams: readonly (readonly number[])[] }

type Drawing = {
  /** How many take part. */
  readonly count: number
  readonly random: Chance
}

export const drawOne = ({ count, random }: Drawing): number => random(count)

/** Every participant once, each order as likely as the others. */
export const drawOrder = ({ count, random }: Drawing): number[] => {
  const left = Array.from({ length: count }, (_, participant) => participant)

  return Array.from({ length: count }, () =>
    left.splice(random(left.length), 1)
  ).flat()
}

/**
 * Every participant in one team. When the count does not divide, the first
 * teams hold one more; who they are is drawn like the rest.
 */
export const drawTeams = ({
  count,
  random,
  teamCount
}: Drawing & { readonly teamCount: number }): number[][] => {
  const order = drawOrder({ count, random })

  return Array.from({ length: teamCount }, (_, team) =>
    order
      .filter((_, rank) => rank % teamCount === team)
      .toSorted((one, other) => one - other)
  )
}

/** A draw between fewer would decide nothing, or leave a team empty. */
export const fewestParticipants = ({
  kind,
  teamCount
}: {
  kind: DrawKind
  teamCount: number
}): number => (kind === 'teams' ? Math.max(2, teamCount) : 2)

export const draw = ({
  count,
  kind,
  random,
  teamCount
}: Drawing & {
  readonly kind: DrawKind
  /** Read for teams alone. */
  readonly teamCount: number
}): DrawOutcome => {
  switch (kind) {
    case 'starter':
    case 'dealer':
      return { chosen: drawOne({ count, random }), kind }
    case 'order':
      return { kind, order: drawOrder({ count, random }) }
    case 'teams':
      return { kind, teams: drawTeams({ count, random, teamCount }) }
    default:
      return kind satisfies never
  }
}
