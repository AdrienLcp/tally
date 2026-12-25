import type React from 'react'
import { useId, useState } from 'react'

import { prefersReducedMotion } from '@/infrastructure/browser'
import { Button } from '@/presentation/components/button'
import {
  IconButton,
  IconToggleButton
} from '@/presentation/components/icon-button'
import {
  CorrectIcon,
  RemoveIcon,
  UndoIcon
} from '@/presentation/components/icons'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { LoggedEntry } from '../log'

import './entry-log.sass'

/** One entry as its game shows it. */
export type EntryRow = {
  readonly logged: LoggedEntry<unknown>
  /** On the row's own line, between its number and its actions. */
  readonly content: React.ReactNode
  /** Under that line, over the whole width: what a deal gave each player. */
  readonly detail?: React.ReactNode
}

/** What the log of an open sheet lets the table do; a closed sheet's has none. */
export type LogEditing = {
  /** The entry loaded in the form to be corrected, if any. */
  readonly correctingId: number | null
  readonly onTakeBack: (id: number) => void
  readonly onToggleCorrecting: (id: number) => void
}

type EntryLogProps = {
  editing?: LogEditing
  /** What an entry is called by its place: « Mène 3 ». */
  nameOf: (number: number) => string
  /** The entries in the order written. */
  rows: readonly EntryRow[]
  title: string
}

/** The keyframes that end a row's way out (`entry-log.sass`). */
const ROW_CLOSED = 'row-closes'

type PlacedRow = EntryRow & { readonly number: number }

const holdSameEntries = (
  one: readonly EntryRow[],
  other: readonly EntryRow[]
): boolean =>
  one.length === other.length &&
  one.every((row, index) => row.logged === other[index]?.logged)

/**
 * The rows, with those that just left the log still in their place until they
 * have folded away: `gone` empties itself as each one says it is closed.
 */
const useRowsOnScreen = (rows: readonly EntryRow[]) => {
  const [drawn, setDrawn] = useState(rows)
  const [leaving, setLeaving] = useState<readonly PlacedRow[]>([])

  if (!holdSameEntries(drawn, rows)) {
    setDrawn(rows)

    if (!prefersReducedMotion()) {
      setLeaving([
        // An entry written under the number of one still leaving takes its row over.
        ...leaving.filter((gone) =>
          rows.every((row) => row.logged.id !== gone.logged.id)
        ),
        ...drawn
          .map((row, index) => ({ ...row, number: index + 1 }))
          .filter((was) => rows.every((row) => row.logged.id !== was.logged.id))
      ])
    }
  }

  const onScreen = leaving
    .toSorted((one, other) => one.number - other.number)
    .reduce<(PlacedRow & { readonly isLeaving: boolean })[]>(
      (placed, gone) =>
        placed.toSpliced(Math.min(gone.number - 1, placed.length), 0, {
          ...gone,
          isLeaving: true
        }),
      rows.map((row, index) => ({
        ...row,
        isLeaving: false,
        number: index + 1
      }))
    )

  return {
    onGone: (id: number) =>
      setLeaving((current) => current.filter((gone) => gone.logged.id !== id)),
    onScreen
  }
}

/** What was written on the sheet, the latest on top. */
export const EntryLog: React.FC<EntryLogProps> = ({
  editing,
  nameOf,
  rows,
  title
}) => {
  const translate = useTranslate()
  const titleId = useId()
  // The entries the page opened on: any other is new, and grows in.
  const [writtenBefore] = useState(() => rows.map((row) => row.logged))
  const { onGone, onScreen } = useRowsOnScreen(rows)
  const last = rows.at(-1)

  return (
    <section aria-labelledby={titleId} className='entry-log'>
      <div className='log-head'>
        <h2 className='log-title' id={titleId}>
          {title}
        </h2>
        {editing !== undefined && (
          <Button
            isDisabled={last === undefined}
            onPress={() => {
              if (last !== undefined) {
                editing.onTakeBack(last.logged.id)
              }
            }}
            variant='small'
          >
            <UndoIcon aria-hidden='true' />
            {translate('frame.undo')}
          </Button>
        )}
      </div>
      <ol className='log-rows' reversed>
        {onScreen
          .toReversed()
          .map(({ content, detail, isLeaving, logged, number }) => (
            <li
              data-correcting={
                editing?.correctingId === logged.id ? '' : undefined
              }
              data-leaving={isLeaving ? '' : undefined}
              data-new={
                !isLeaving && !writtenBefore.includes(logged) ? '' : undefined
              }
              inert={isLeaving}
              key={logged.id}
              onAnimationEnd={(event) => {
                if (
                  isLeaving &&
                  event.target === event.currentTarget &&
                  event.animationName === ROW_CLOSED
                ) {
                  onGone(logged.id)
                }
              }}
            >
              <div
                className='log-row'
                data-detailed={detail === undefined ? undefined : ''}
              >
                <div className='row-line'>
                  <span className='row-number'>{number}</span>
                  {content}
                  {editing !== undefined && (
                    <span className='row-actions'>
                      <IconToggleButton
                        isSelected={editing.correctingId === logged.id}
                        label={translate('frame.correctEntry', {
                          entry: nameOf(number)
                        })}
                        onChange={() => editing.onToggleCorrecting(logged.id)}
                        tone='soft'
                      >
                        <CorrectIcon aria-hidden='true' />
                      </IconToggleButton>
                      <IconButton
                        label={translate('frame.removeEntry', {
                          entry: nameOf(number)
                        })}
                        onPress={() => editing.onTakeBack(logged.id)}
                        tone='soft'
                      >
                        <RemoveIcon aria-hidden='true' />
                      </IconButton>
                    </span>
                  )}
                </div>
                {detail}
              </div>
            </li>
          ))}
      </ol>
    </section>
  )
}
