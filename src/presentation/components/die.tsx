import type React from 'react'

import './die.sass'

const PIPS = [1, 2, 3, 4, 5, 6] as const

type DieProps = {
  /** One to six. */
  count: number
}

/** The pips of a die's face, in the ink of whatever holds them. Decoration: its holder says the number. */
export const Die: React.FC<DieProps> = ({ count }) => (
  <span aria-hidden='true' className='die' data-count={count}>
    {PIPS.slice(0, count).map((pip) => (
      <i key={pip} />
    ))}
  </span>
)

type DieFaceProps = DieProps & {
  /** The count in words: « 3 points ». */
  label: string
}

/** A count that is read, not pressed: a ringed face with its pips. */
export const DieFace: React.FC<DieFaceProps> = ({ count, label }) => (
  <span aria-label={label} className='die-face' role='img'>
    <Die count={count} />
  </span>
)
