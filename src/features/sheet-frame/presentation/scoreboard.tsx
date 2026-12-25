import type React from 'react'

import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { SideView } from '../sides'
import { Total } from './total'

import './scoreboard.sass'

type ScoreboardProps = {
  /** The side whose turn it is, by its place: its row stands on a panel. */
  active?: number | null
  /** What a side shows under its name and its total: a track, its misses. */
  detailOf?: (place: number) => React.ReactNode
  /** The sides the game is lost for, by their place: their totals step back. */
  losers?: readonly number[]
  sides: readonly SideView[]
  /** `'l'` for two sides whose totals stay under a hundred (default: `'m'`). */
  size?: 'l' | 'm'
  totals: readonly number[]
}

/** Each side with its pawn and its total: the upper half of a sheet. */
export const Scoreboard: React.FC<ScoreboardProps> = ({
  active = null,
  detailOf,
  losers = [],
  sides,
  size = 'm',
  totals
}) => {
  const translate = useTranslate()

  return (
    <section
      aria-label={translate('frame.score')}
      className='scoreboard'
      data-size={size}
    >
      {[...sides.entries()].map(([place, side]) => (
        <div
          className='scoreboard-side'
          data-active={place === active ? '' : undefined}
          data-lost={losers.includes(place) ? '' : undefined}
          data-pawn-colour={side.colour}
          key={place}
        >
          <Pawn colour={side.colour} letter={side.letter} size={size} />
          <h2 className='side-name'>{side.name}</h2>
          <Total value={totals[place] ?? 0} />
          {detailOf?.(place)}
        </div>
      ))}
    </section>
  )
}
