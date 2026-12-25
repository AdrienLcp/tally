import type React from 'react'
import { useState } from 'react'

import { prefersReducedMotion } from '@/infrastructure/browser'
import { figureOf } from '@/presentation/figures'

import './total.sass'

/** A total that changes cross-fades: the old figure leaves upwards as the new one rises into its place. */
export const Total: React.FC<{ value: number }> = ({ value }) => {
  const [shown, setShown] = useState(value)
  const [leaving, setLeaving] = useState<number | null>(null)

  if (shown !== value) {
    setShown(value)
    setLeaving(prefersReducedMotion() ? null : shown)
  }

  return (
    <span className='total'>
      <span className='figure' key={value}>
        {figureOf(value)}
      </span>
      {leaving !== null && (
        <span
          aria-hidden='true'
          className='leaving-figure'
          key={`leaving-${leaving}`}
          onAnimationEnd={() => setLeaving(null)}
        >
          {figureOf(leaving)}
        </span>
      )}
    </span>
  )
}
