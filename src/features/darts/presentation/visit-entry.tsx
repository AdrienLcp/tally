import type React from 'react'
import { useId, useState } from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { Key } from '@/presentation/components/key'
import { Pawn } from '@/presentation/components/pawn'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  BULL,
  type Dart,
  HIGHEST_SECTOR,
  isDart,
  VISIT_DARTS
} from '../ruleset/darts-ruleset'
import { dartFigure, dartInWords } from './dart-words'

import './visit-entry.sass'

const SECTORS = Array.from({ length: HIGHEST_SECTOR }, (_, index) => index + 1)
const PLACES = Array.from({ length: VISIT_DARTS }, (_, place) => place)

const TIMES = { double: 2, single: 1, triple: 3 } as const

type Multiplier = keyof typeof TIMES

type VisitEntryProps = {
  /** The darts of the visit already thrown. */
  darts: readonly Dart[]
  /** Whether the rules take this dart next. */
  isOffered: (dart: Dart) => boolean
  onDart: (dart: Dart) => void
  /** Takes back the dart at this place, and those after it. */
  onTakeBack: (place: number) => void
  /** The score left once these darts are counted. */
  remaining: number
  thrower: SideView
  title: string
  wins: (dart: Dart) => boolean
}

/** The entry of one visit, a touch a dart: the third one, a bust or the winning one writes it. */
export const VisitEntry: React.FC<VisitEntryProps> = ({
  darts,
  isOffered,
  onDart,
  onTakeBack,
  remaining,
  thrower,
  title,
  wins
}) => {
  const translate = useTranslate()
  const titleId = useId()
  const [multiplier, setMultiplier] = useState<Multiplier>('single')

  const throwDart = (dart: Dart): void => {
    onDart(dart)
    setMultiplier('single')
  }

  const keyOf = (number: number, className?: string): React.ReactNode => {
    const dart: Dart = { number, times: TIMES[multiplier] }
    const words = dartInWords({ dart, translate })
    const isWinning = wins(dart)

    return (
      <Key
        aria-label={
          isWinning ? translate('darts.wins', { dart: words }) : words
        }
        className={className}
        data-wins={isWinning ? '' : undefined}
        isDisabled={!isDart(dart) || !isOffered(dart)}
        key={number}
        onPress={() => throwDart(dart)}
      >
        {number}
      </Key>
    )
  }

  const miss: Dart = { number: 0, times: 1 }

  return (
    <section aria-labelledby={titleId} className='visit-entry'>
      <div className='visit-head'>
        <Pawn colour={thrower.colour} letter={thrower.letter} />
        <h2 className='visit-title' id={titleId}>
          {title}
        </h2>
      </div>
      <div className='visit-darts'>
        {PLACES.map((place) => {
          const dart = darts[place]

          return (
            <div className='visit-place' key={place}>
              <span aria-hidden='true' className='visit-hole' />
              {dart !== undefined && (
                <Key
                  aria-label={translate('frame.removeEntry', {
                    entry: dartInWords({ dart, translate })
                  })}
                  className='thrown-dart'
                  onPress={() => onTakeBack(place)}
                >
                  {dartFigure(dart)}
                </Key>
              )}
            </div>
          )
        })}
        <output className='visit-left'>
          {translate('darts.left', { count: remaining })}
        </output>
      </div>
      <SegmentedChoice
        aria-label={translate('darts.multiplier')}
        onChange={setMultiplier}
        options={[
          { label: translate('darts.multipliers.single'), value: 'single' },
          { label: translate('darts.multipliers.double'), value: 'double' },
          { label: translate('darts.multipliers.triple'), value: 'triple' }
        ]}
        value={multiplier}
      />
      <div className='keys'>
        {SECTORS.map((number) => keyOf(number))}
        {keyOf(BULL, 'bull-key')}
        <Key
          className='miss-key'
          isDisabled={!isOffered(miss)}
          onPress={() => throwDart(miss)}
        >
          {translate('darts.miss')}
        </Key>
      </div>
    </section>
  )
}
