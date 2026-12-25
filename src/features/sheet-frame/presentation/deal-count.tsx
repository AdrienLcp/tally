import type React from 'react'

import { Button } from '@/presentation/components/button'
import { DoneIcon } from '@/presentation/components/icons'
import { Pawn } from '@/presentation/components/pawn'
import { takeOf } from '@/presentation/figures'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { SideView } from '../sides'

import '@/presentation/components/seat.sass'
import './deal-count.sass'

type DealCountProps = {
  /** How the points were made: « (25 + 8 + 10) × 2 = 86 ». */
  formula?: string
  /** Whether the entry is whole and the rules take it. */
  isWritable: boolean
  onWrite: () => void
  /** What the deal came to: « Réussie de 8 »; `null` while the entry is not whole. */
  outcome: string | null
  sides: readonly SideView[]
  /** What the deal gives each side, by its place. */
  takes: readonly number[]
}

/** What the entry amounts to before it is written: how the deal ended, and what each side takes. */
export const DealCount: React.FC<DealCountProps> = ({
  formula,
  isWritable,
  onWrite,
  outcome,
  sides,
  takes
}) => {
  const translate = useTranslate()

  return (
    <section aria-live='polite' className='deal-count'>
      <div className='count-words'>
        <h2 className='count-outcome'>
          {outcome ?? translate('frame.deal.blank')}
        </h2>
        {formula !== undefined && <p className='count-formula'>{formula}</p>}
      </div>
      <ul className='count-takes' style={{ '--pawn-count': sides.length }}>
        {[...sides.entries()].map(([place, side]) => {
          const take = takes[place] ?? 0

          return (
            <li className='seat' key={place}>
              <Pawn colour={side.colour} letter={side.letter} />
              <span className='seat-name'>{side.name}</span>
              <span
                className='count-take'
                data-gain={take > 0 ? '' : undefined}
              >
                {outcome === null ? '\u2013' : takeOf(take)}
              </span>
            </li>
          )
        })}
      </ul>
      <Button isDisabled={!isWritable} onPress={onWrite} variant='primary'>
        <DoneIcon aria-hidden='true' />
        {translate('frame.deal.write')}
      </Button>
    </section>
  )
}
