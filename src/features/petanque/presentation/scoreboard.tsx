import type React from 'react'
import { useState } from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { prefersReducedMotion } from '@/infrastructure/browser'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './scoreboard.sass'

/** A total that changes cross-fades: the old figure leaves upwards as the new one rises into its place. */
const Total: React.FC<{ value: number }> = ({ value }) => {
  const [shown, setShown] = useState(value)
  const [leaving, setLeaving] = useState<number | null>(null)

  if (shown !== value) {
    setShown(value)
    setLeaving(prefersReducedMotion() ? null : shown)
  }

  return (
    <p className='total'>
      <span className='figure' key={value}>
        {value}
      </span>
      {leaving !== null && (
        <span
          aria-hidden='true'
          className='leaving-figure'
          key={`leaving-${leaving}`}
          onAnimationEnd={() => setLeaving(null)}
        >
          {leaving}
        </span>
      )}
    </p>
  )
}

type TrackProps = {
  label: string
  target: number
  total: number
}

/** As many pips as the game has points, lit up to the total; the pips just won light one after the other. */
const Track: React.FC<TrackProps> = ({ label, target, total }) => {
  const [lit, setLit] = useState({ from: total, to: total })

  if (lit.to !== total) {
    setLit({ from: lit.to, to: total })
  }

  return (
    <div aria-label={label} className='track' role='img'>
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

type ScoreboardProps = {
  /** The sides the game is lost for, by their place: their totals step back. */
  losers?: readonly number[]
  sides: readonly SideView[]
  target: number
  totals: readonly number[]
}

/** Each side with its pawn, its total and its track: the upper half of a pétanque sheet. */
export const Scoreboard: React.FC<ScoreboardProps> = ({
  losers = [],
  sides,
  target,
  totals
}) => {
  const translate = useTranslate()

  return (
    <section aria-label={translate('frame.score')} className='scoreboard'>
      {sides.map((side, place) => {
        const total = totals[place] ?? 0

        return (
          <div
            className='scoreboard-side'
            data-lost={losers.includes(place) ? '' : undefined}
            data-pawn-colour={side.colour}
            key={side.letter}
          >
            <Pawn colour={side.colour} letter={side.letter} size='l' />
            <h2 className='side-name'>{side.name}</h2>
            <Total value={total} />
            <Track
              label={translate('petanque.track', { target, total })}
              target={target}
              total={total}
            />
          </div>
        )
      })}
    </section>
  )
}
