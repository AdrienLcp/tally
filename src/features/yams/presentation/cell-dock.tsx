import type React from 'react'

import type { SideView } from '@/features/sheet-frame/sides'
import { Fold } from '@/presentation/components/fold'
import { IconButton } from '@/presentation/components/icon-button'
import { RemoveIcon } from '@/presentation/components/icons'
import { Key } from '@/presentation/components/key'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import { valuesOf, type YamsLine } from '../ruleset/yams-lines'

import './cell-dock.sass'

/** The cell being filled, and what it holds already. */
export type DockedCell = {
  readonly line: YamsLine
  readonly player: SideView
  readonly value: number | undefined
}

type CellDockProps = {
  cell: DockedCell | null
  onClear: () => void
  onValue: (value: number) => void
}

/** The values the picked cell may take, stuck to the bottom of the screen: one touch fills it. */
export const CellDock: React.FC<CellDockProps> = ({
  cell,
  onClear,
  onValue
}) => {
  const translate = useTranslate()
  // Kept while the dock folds away, once the cell is filled.
  const shown = useLast(cell)

  return (
    <div className='cell-dock' data-closed={cell === null ? '' : undefined}>
      <Fold isOpen={cell !== null}>
        {shown !== null && (
          <section
            aria-label={`${shown.player.name}, ${translate(`yams.lines.${shown.line}`)}`}
            className='dock-values'
          >
            <div className='dock-head'>
              <Pawn
                colour={shown.player.colour}
                letter={shown.player.letter}
                size='s'
              />
              <h2 className='dock-line'>
                {translate(`yams.lines.${shown.line}`)}
              </h2>
              {shown.value !== undefined && (
                <IconButton
                  label={translate('yams.clear')}
                  onPress={onClear}
                  tone='soft'
                >
                  <RemoveIcon aria-hidden='true' />
                </IconButton>
              )}
            </div>
            <div className='keys'>
              {valuesOf(shown.line).map((value) => (
                <Key
                  aria-pressed={value === shown.value}
                  data-selected={value === shown.value ? '' : undefined}
                  key={value}
                  onPress={() => onValue(value)}
                >
                  {value}
                </Key>
              ))}
            </div>
          </section>
        )}
      </Fold>
    </div>
  )
}
