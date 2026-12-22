import type React from 'react'

import type { PawnColour } from './pawn-colour'

import './pawn.sass'

type PawnProps = {
  colour: PawnColour
  /** What tells this pawn from another of its colour: a team's letter, a player's initial. */
  letter: string
  /**
   * Who the pawn stands for, said aloud where the pawn alone says it. Left
   * out, the pawn is decoration beside a name already written.
   */
  label?: string
  /** `'s'` in a row of a log, `'l'` beside a total. */
  size?: 'l' | 'm' | 's'
}

/** A side of the sheet: a coloured disc on its darker rim, carrying an initial. */
export const Pawn: React.FC<PawnProps> = ({
  colour,
  label,
  letter,
  size = 'm'
}) =>
  label === undefined ? (
    <span
      aria-hidden='true'
      className='pawn'
      data-pawn-colour={colour}
      data-size={size}
    >
      {letter}
    </span>
  ) : (
    <span
      aria-label={label}
      className='pawn'
      data-pawn-colour={colour}
      data-size={size}
      role='img'
    >
      {letter}
    </span>
  )
