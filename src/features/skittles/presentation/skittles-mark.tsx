import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** The twelve skittles from above, as they are set: three, four, three, two. */
const ROWS = [
  { across: [14.4, 24, 33.6], down: 10 },
  { across: [9.6, 19.2, 28.8, 38.4], down: 19 },
  { across: [14.4, 24, 33.6], down: 28 },
  { across: [19.2, 28.8], down: 37 }
]

export const SkittlesMark: React.FC = () => (
  <Mark>
    {ROWS.flatMap(({ across, down }) =>
      across.map((place) => (
        <circle
          className='yellow'
          cx={place}
          cy={down}
          key={`${place} ${down}`}
          r='3.9'
        />
      ))
    )}
  </Mark>
)
