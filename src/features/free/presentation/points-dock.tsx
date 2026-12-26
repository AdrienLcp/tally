import type React from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { Button } from '@/presentation/components/button'
import { Dock } from '@/presentation/components/dock'
import { IconButton } from '@/presentation/components/icon-button'
import {
  DoneIcon,
  EraseIcon,
  GoIcon,
  SignIcon
} from '@/presentation/components/icons'
import { Key } from '@/presentation/components/key'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  type TypedPoints,
  typedFigure,
  withDigit,
  withSignTurned
} from './typed-points'

import './points-dock.sass'

type PointsDockProps = {
  isWritable: boolean
  onNext: () => void
  onType: (typed: TypedPoints) => void
  onWrite: () => void
  /** Who the keys give points to, `null` while nobody is picked. */
  side: SideView | null
  typed: TypedPoints
}

/** The keys that give points to the side picked, then to the next one, then write the line. */
export const PointsDock: React.FC<PointsDockProps> = ({
  isWritable,
  onNext,
  onType,
  onWrite,
  side,
  typed
}) => {
  const translate = useTranslate()
  // Kept while the dock folds away, once the line is written.
  const shown = useLast(side)

  const digitKeys = (digits: readonly number[]): React.ReactNode =>
    digits.map((digit) => (
      <Key key={digit} onPress={() => onType(withDigit(typed, digit))}>
        {digit}
      </Key>
    ))

  return (
    <Dock isOpen={side !== null} label={shown?.name ?? ''}>
      {shown !== null && (
        <>
          <div className='dock-head'>
            <Pawn colour={shown.colour} letter={shown.letter} size='s' />
            <h2 className='points-side'>{shown.name}</h2>
            <output
              className='points-typed'
              data-blank={typed === '' ? '' : undefined}
            >
              {typedFigure(typed)}
            </output>
            <IconButton label={translate('free.next')} onPress={onNext}>
              <GoIcon aria-hidden='true' />
            </IconButton>
          </div>
          <div className='keys points-keys'>
            {digitKeys([1, 2, 3])}
            <Key
              aria-label={translate('free.erase')}
              isDisabled={typed === ''}
              onPress={() => onType(typed.slice(0, -1))}
            >
              <EraseIcon aria-hidden='true' />
            </Key>
            {digitKeys([4, 5, 6])}
            <Key
              aria-label={translate('free.sign')}
              onPress={() => onType(withSignTurned(typed))}
            >
              <SignIcon aria-hidden='true' />
            </Key>
            {digitKeys([7, 8, 9, 0])}
          </div>
          <Button isDisabled={!isWritable} onPress={onWrite} variant='primary'>
            <DoneIcon aria-hidden='true' />
            {translate('frame.deal.write')}
          </Button>
        </>
      )}
    </Dock>
  )
}
