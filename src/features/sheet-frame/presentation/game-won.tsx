import type React from 'react'

import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import type { SideView } from '../sides'
import type { Verdict } from '../verdict'

import './game-won.sass'

type GameWonProps = {
  /** Folded while an entry is being corrected, even on a game already won. */
  isOpen: boolean
  onClose: () => void
  sides: readonly SideView[]
  verdict: Verdict | null
}

/** Who won, in the place of the entry: it unfolds as the entry folds away. */
export const GameWon: React.FC<GameWonProps> = ({
  isOpen,
  onClose,
  sides,
  verdict
}) => {
  const translate = useTranslate()
  // Kept while it folds away, once an entry is corrected or taken back.
  const shownSentence = useLast(verdict?.sentence ?? null)
  const shownWinner = sides[useLast(verdict?.winners[0] ?? null) ?? -1]

  return (
    <Fold isOpen={isOpen}>
      <section className='game-won'>
        {shownWinner !== undefined && (
          <Pawn
            colour={shownWinner.colour}
            letter={shownWinner.letter}
            size='l'
          />
        )}
        <p aria-live='polite' className='won-sentence'>
          {shownSentence}
        </p>
        <Button onPress={onClose} variant='primary'>
          {translate('frame.close')}
        </Button>
      </section>
    </Fold>
  )
}
