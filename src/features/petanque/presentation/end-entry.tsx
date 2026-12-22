import type React from 'react'
import { useId } from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { Die } from '@/presentation/components/die'
import { Pawn } from '@/presentation/components/pawn'
import { ToggleButton } from '@/presentation/components/toggle-button'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  MAX_POINTS_OF_AN_END,
  type PetanqueEnd
} from '../ruleset/petanque-ruleset'

import './end-entry.sass'

/** What the entry holds so far: a side, its points, or neither yet. */
export type EndPick = {
  readonly points: number | null
  readonly side: number | null
}

const POINTS = Array.from(
  { length: MAX_POINTS_OF_AN_END },
  (_, index) => index + 1
)

type EndEntryProps = {
  /** Whether the rules take this end where the entry writes. */
  isOffered: (end: PetanqueEnd) => boolean
  /** The end being written or corrected, from one. */
  number: number
  onPick: (pick: EndPick) => void
  pick: EndPick
  sides: readonly SideView[]
}

/**
 * The entry of one end: the side that scores and its points, in two touches
 * and either order. A side or a count the rules would refuse is not offered.
 */
export const EndEntry: React.FC<EndEntryProps> = ({
  isOffered,
  number,
  onPick,
  pick,
  sides
}) => {
  const translate = useTranslate()
  const titleId = useId()
  const places = sides.map((_, place) => place)

  const isSideOffered = (side: number): boolean =>
    pick.points === null
      ? POINTS.some((points) => isOffered({ points, side }))
      : isOffered({ points: pick.points, side })

  const arePointsOffered = (points: number): boolean =>
    pick.side === null
      ? places.some((side) => isOffered({ points, side }))
      : isOffered({ points, side: pick.side })

  return (
    <section aria-labelledby={titleId} className='end-entry'>
      <div className='entry-head'>
        <h2 className='entry-title' id={titleId}>
          {translate('petanque.end', { number })}
        </h2>
        <fieldset
          aria-label={translate('petanque.whoScores')}
          className='entry-sides'
        >
          {sides.map((side, place) => (
            <ToggleButton
              aria-label={side.name}
              className='pawn-pick'
              isDisabled={!isSideOffered(place)}
              isSelected={pick.side === place}
              key={side.letter}
              onChange={(isPicked) =>
                onPick({ ...pick, side: isPicked ? place : null })
              }
            >
              <Pawn colour={side.colour} letter={side.letter} />
            </ToggleButton>
          ))}
        </fieldset>
      </div>
      <fieldset
        aria-label={translate('petanque.pointsLabel')}
        className='pip-keys'
        data-pawn-colour={
          pick.side === null ? undefined : sides[pick.side]?.colour
        }
      >
        {POINTS.map((points) => (
          <ToggleButton
            aria-label={translate('petanque.points', { count: points })}
            className='pip-key'
            isDisabled={!arePointsOffered(points)}
            isSelected={pick.points === points}
            key={points}
            onChange={(isPicked) =>
              onPick({ ...pick, points: isPicked ? points : null })
            }
          >
            <Die count={points} />
          </ToggleButton>
        ))}
      </fieldset>
    </section>
  )
}
