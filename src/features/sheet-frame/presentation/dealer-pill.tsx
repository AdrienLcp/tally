import type React from 'react'

import { Button } from '@/presentation/components/button'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { Seat } from '../dealer'

import './dealer-pill.sass'

type DealerPillProps = {
  dealer: Seat
  /** The deal goes to the next player: everyone passed, or someone else deals first. */
  onPass: () => void
}

/** Who deals. It moves on with each deal written, or with a touch. */
export const DealerPill: React.FC<DealerPillProps> = ({ dealer, onPass }) => {
  const translate = useTranslate()
  const sentence = translate('frame.dealer.deals', { name: dealer.name })

  return (
    <Button
      aria-label={translate('frame.dealer.pass', { sentence })}
      className='dealer-pill'
      onPress={onPass}
      variant='small'
    >
      <span className='dealer' key={`${dealer.side.letter} ${dealer.name}`}>
        <Pawn
          colour={dealer.side.colour}
          letter={dealer.side.letter}
          size='s'
        />
        {sentence}
      </span>
    </Button>
  )
}
