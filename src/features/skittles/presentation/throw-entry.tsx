import type React from 'react'
import { useId } from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { Key } from '@/presentation/components/key'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { HIGHEST_THROW } from '../ruleset/skittles-ruleset'

import './throw-entry.sass'

const SCORES = Array.from({ length: HIGHEST_THROW }, (_, index) => index + 1)

type ThrowEntryProps = {
  /** Whether the rules take this score where the entry writes. */
  isOffered: (score: number) => boolean
  onThrow: (score: number) => void
  thrower: SideView
  title: string
  /** The score that would win the game, if one throw can. */
  winning: number
}

/** The entry of one throw, in one touch: a miss, or one to twelve. */
export const ThrowEntry: React.FC<ThrowEntryProps> = ({
  isOffered,
  onThrow,
  thrower,
  title,
  winning
}) => {
  const translate = useTranslate()
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className='throw-entry'>
      <div className='throw-head'>
        <Pawn colour={thrower.colour} letter={thrower.letter} />
        <h2 className='throw-title' id={titleId}>
          {title}
        </h2>
      </div>
      <div className='keys'>
        {SCORES.map((score) => (
          <Key
            aria-label={
              score === winning
                ? translate('skittles.wins', { count: score })
                : undefined
            }
            className='throw-key'
            data-wins={score === winning ? '' : undefined}
            isDisabled={!isOffered(score)}
            key={score}
            onPress={() => onThrow(score)}
          >
            {score}
          </Key>
        ))}
        <Key
          className='miss-key'
          isDisabled={!isOffered(0)}
          onPress={() => onThrow(0)}
        >
          {translate('skittles.miss')}
        </Key>
      </div>
    </section>
  )
}
