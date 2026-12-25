import type React from 'react'
import { useState } from 'react'

import './track.sass'

type TrackProps = {
  label: string
  target: number
  total: number
}

/** As many pips as the game has points, lit up to the total; the pips just won light one after the other. */
export const Track: React.FC<TrackProps> = ({ label, target, total }) => {
  const [lit, setLit] = useState({ from: total, to: total })

  if (lit.to !== total) {
    setLit({ from: lit.to, to: total })
  }

  return (
    <div aria-label={label} className='score-track' role='img'>
      {Array.from({ length: target }, (_, pip) => pip).map((pip) => (
        <i
          data-lit={pip < total ? '' : undefined}
          key={pip}
          style={{
            '--stagger-index':
              pip >= lit.from && pip < lit.to ? pip - lit.from : 0
          }}
        />
      ))}
    </div>
  )
}
