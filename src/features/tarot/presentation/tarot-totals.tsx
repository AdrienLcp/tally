import type React from 'react'

import { Total } from '@/features/sheet-frame/presentation/total'
import type { SideView } from '@/features/sheet-frame/sides'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import '@/presentation/components/seat.sass'
import './tarot-columns.sass'

/** A column a player: the pawn, the name, the total. The deals line up under them. */
export const TarotTotals: React.FC<{
  sides: readonly SideView[]
  totals: readonly number[]
}> = ({ sides, totals }) => {
  const translate = useTranslate()

  return (
    <section aria-label={translate('frame.score')}>
      <ul className='tarot-columns' style={{ '--pawn-count': sides.length }}>
        {[...sides.entries()].map(([place, side]) => (
          <li className='seat' key={place}>
            <Pawn colour={side.colour} letter={side.letter} />
            <span className='seat-name'>{side.name}</span>
            <Total value={totals[place] ?? 0} />
          </li>
        ))}
      </ul>
    </section>
  )
}
