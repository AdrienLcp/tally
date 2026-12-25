import type React from 'react'

/** The score an entry made, a total a side: « 9–7 », the totals that moved in full ink. */
export const RowScore: React.FC<{
  scored: readonly number[]
  totals: readonly number[]
}> = ({ scored, totals }) => (
  <span className='row-score'>
    {[...totals.entries()].map(([place, total]) => (
      <span data-scored={scored.includes(place) ? '' : undefined} key={place}>
        {total}
      </span>
    ))}
  </span>
)
