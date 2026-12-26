import type React from 'react'

import { Mark } from '@/presentation/components/mark'

/** Three pawns down a margin, the points each was given beside it. */
const LINES = [
  { colour: 'red', down: 9, points: [23, 32.5, 42] },
  { colour: 'blue', down: 24, points: [23] },
  { colour: 'green', down: 39, points: [23, 32.5] }
]

export const FreeMark: React.FC = () => (
  <Mark>
    {LINES.map(({ colour, down, points }) => (
      <g key={colour}>
        <circle className={colour} cx='9' cy={down} r='6' />
        {points.map((across) => (
          <circle className='yellow' cx={across} cy={down} key={across} r='3' />
        ))}
      </g>
    ))}
  </Mark>
)
