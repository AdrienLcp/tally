import type React from 'react'

import { Total } from '@/features/sheet-frame/presentation/total'
import type { SideView } from '@/features/sheet-frame/sides'
import { Pawn } from '@/presentation/components/pawn'
import { ToggleButton } from '@/presentation/components/toggle-button'
import { takeOf } from '@/presentation/figures'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './free-board.sass'

type FreeBoardProps = {
  onPick: (place: number | null) => void
  /** What the line being written gives each side. */
  pending: readonly number[]
  picked: number | null
  sides: readonly SideView[]
  totals: readonly number[]
}

/** Each side and its total; touching one opens the keys that give it points. */
export const FreeBoard: React.FC<FreeBoardProps> = ({
  onPick,
  pending,
  picked,
  sides,
  totals
}) => {
  const translate = useTranslate()

  return (
    <ul aria-label={translate('frame.score')} className='free-board'>
      {[...sides.entries()].map(([place, side]) => {
        const given = pending[place] ?? 0

        return (
          <li key={place}>
            <ToggleButton
              className='free-row'
              isSelected={place === picked}
              onChange={(isPicked) => onPick(isPicked ? place : null)}
            >
              <Pawn colour={side.colour} letter={side.letter} />
              <span className='row-name'>{side.name}</span>
              <span
                className='row-pending'
                data-blank={given === 0 ? '' : undefined}
              >
                {given !== 0 && takeOf(given)}
              </span>
              <Total value={totals[place] ?? 0} />
            </ToggleButton>
          </li>
        )
      })}
    </ul>
  )
}
