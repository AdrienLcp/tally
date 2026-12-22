import type React from 'react'

import { DieFace } from '@/presentation/components/die'
import {
  IconButton,
  IconToggleButton
} from '@/presentation/components/icon-button'
import { CorrectIcon, RemoveIcon } from '@/presentation/components/icons'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { EndRow } from './end-rows'

import './ends-log.sass'

/** The keyframes that end a row's way out (`ends-log.sass`). */
const ROW_CLOSED = 'row-closes'

/** What a row of an open sheet lets the table do to its end; a closed sheet's log has none. */
type EndActions = {
  /** The end loaded in the entry to be corrected, if any. */
  correctingId: number | null
  /** A row taken back has finished folding away. */
  onGone: (id: number) => void
  onRemove: (id: number) => void
  onToggleCorrecting: (id: number) => void
}

type EndsLogProps = {
  actions?: EndActions
  /** The ends to draw, the latest first. */
  rows: readonly EndRow[]
}

/** The ends of the game, the latest on top: who scored, how many points, the score it made. */
export const EndsLog: React.FC<EndsLogProps> = ({ actions, rows }) => {
  const translate = useTranslate()

  return (
    <ol className='ends-log' reversed>
      {rows.map((row) => (
        <li
          data-correcting={actions?.correctingId === row.id ? '' : undefined}
          data-leaving={row.isLeaving ? '' : undefined}
          data-new={row.isNew ? '' : undefined}
          inert={row.isLeaving}
          key={row.id}
          onAnimationEnd={(event) => {
            if (
              row.isLeaving &&
              event.target === event.currentTarget &&
              event.animationName === ROW_CLOSED
            ) {
              actions?.onGone(row.id)
            }
          }}
        >
          <div className='end-row'>
            <span className='end-number'>{row.number}</span>
            <Pawn
              colour={row.side.colour}
              label={row.side.name}
              letter={row.side.letter}
              size='s'
            />
            <DieFace
              count={row.points}
              key={row.points}
              label={translate('petanque.points', { count: row.points })}
            />
            <span className='end-score'>
              {[...row.totals.entries()].map(([place, total]) => (
                <span
                  data-scored={place === row.scorer ? '' : undefined}
                  key={place}
                >
                  {total}
                </span>
              ))}
            </span>
            {actions !== undefined && (
              <>
                <IconToggleButton
                  isSelected={actions.correctingId === row.id}
                  label={translate('petanque.correctEnd', {
                    number: row.number
                  })}
                  onChange={() => actions.onToggleCorrecting(row.id)}
                  tone='soft'
                >
                  <CorrectIcon aria-hidden='true' />
                </IconToggleButton>
                <IconButton
                  label={translate('petanque.removeEnd', {
                    number: row.number
                  })}
                  onPress={() => actions.onRemove(row.id)}
                  tone='soft'
                >
                  <RemoveIcon aria-hidden='true' />
                </IconButton>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
