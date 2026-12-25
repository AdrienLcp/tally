import type { SheetSide } from './sheet'
import type { SideView } from './sides'

/** A chair at the table: a player, or a member of a team. */
export type Seat = {
  readonly name: string
  readonly side: SideView
}

/**
 * The chairs in the order the deal goes round. Partners face each other, so
 * the teams alternate: a member of A, one of B, the other of A, the other of B.
 */
export const seatsOf = ({
  membersMax,
  sides,
  views
}: {
  membersMax: number
  sides: readonly SheetSide[]
  views: readonly SideView[]
}): Seat[] =>
  Array.from({ length: membersMax }, (_, rank) =>
    views.map((side, place) => ({
      name: sides[place]?.members[rank] ?? side.name,
      side
    }))
  ).flat()

/** Who deals once the deal moved on `dealsMoved` times since the first seat. */
export const dealerOf = ({
  dealsMoved,
  seats
}: {
  dealsMoved: number
  seats: readonly Seat[]
}): Seat | undefined => seats[dealsMoved % seats.length]
