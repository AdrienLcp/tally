/** The pawns of the box, in the order the sides of a sheet take them. */
export const PAWN_COLOURS = [
  'red',
  'blue',
  'yellow',
  'green',
  'violet'
] as const

export type PawnColour = (typeof PAWN_COLOURS)[number]
