import type React from 'react'
import { RadioGroup } from 'react-aria-components'

import { Pawn } from './pawn'
import type { PawnColour } from './pawn-colour'
import { RadioOption } from './radio-option'

import './pawn-choice.sass'
import './seat.sass'

type PawnChoiceProps = {
  /** What is asked: « Preneur ». */
  label: string
  onChange: (place: number) => void
  /** The pawns to pick from, each under its place in the sheet. */
  options: readonly {
    colour: PawnColour
    letter: string
    name: string
    place: number
  }[]
  /** The place picked, or `null` before anyone is. */
  value: number | null
}

/** One player or team among the sheet's: a row of pawns, each over its name. */
export const PawnChoice: React.FC<PawnChoiceProps> = ({
  label,
  onChange,
  options,
  value
}) => (
  <RadioGroup
    aria-label={label}
    className='pawn-choice'
    onChange={(picked) => onChange(Number(picked))}
    orientation='horizontal'
    style={{ '--pawn-count': options.length }}
    value={value === null ? null : String(value)}
  >
    {options.map(({ colour, letter, name, place }) => (
      <RadioOption className='seat' key={place} value={String(place)}>
        <Pawn colour={colour} letter={letter} />
        <span className='seat-name'>{name}</span>
      </RadioOption>
    ))}
  </RadioGroup>
)
