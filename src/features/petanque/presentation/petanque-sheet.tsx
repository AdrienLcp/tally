import type React from 'react'
import { useId, useRef, useState } from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { prefersReducedMotion } from '@/infrastructure/browser'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { UndoIcon } from '@/presentation/components/icons'
import { Pawn } from '@/presentation/components/pawn'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  type PetanqueEnd,
  type PetanqueStanding,
  petanqueRuleset
} from '../ruleset/petanque-ruleset'
import { EndEntry, type EndPick } from './end-entry'
import { type EndRow, endRowsOf } from './end-rows'
import { EndsLog } from './ends-log'
import { petanqueVerdictOf } from './petanque-verdict'
import { Scoreboard } from './scoreboard'

import './petanque-sheet.sass'

const NOTHING_PICKED: EndPick = { points: null, side: null }

/** The rows of the log with those just taken back still in their place, the latest first. */
const withLeavingRows = ({
  leaving,
  rows
}: {
  leaving: readonly EndRow[]
  rows: readonly EndRow[]
}): EndRow[] =>
  leaving
    // An end written under the number of one still leaving takes its row over.
    .filter((gone) => rows.every((row) => row.id !== gone.id))
    .toSorted((one, other) => one.number - other.number)
    .reduce(
      (drawn, gone) =>
        drawn.toSpliced(Math.min(gone.number - 1, drawn.length), 0, gone),
      [...rows]
    )
    .toReversed()

/**
 * A pétanque sheet while the game is played: each team's total and its
 * track, the entry of the next end, then the ends, the latest first.
 */
export const PetanqueSheet: React.FC<
  OpenSheetProps<PetanqueEnd, PetanqueStanding>
> = ({ onClose, play, sides }) => {
  const translate = useTranslate()
  const logTitleId = useId()
  const entry = useRef<HTMLDivElement>(null)
  const [pick, setPick] = useState(NOTHING_PICKED)
  const [correctingId, setCorrectingId] = useState<number | null>(null)
  const [writtenBefore] = useState(play.entries)
  const [leaving, setLeaving] = useState<readonly EndRow[]>([])

  const { totals } = petanqueRuleset.scoresOf(play.standing)
  const verdict = petanqueVerdictOf({
    sides,
    standing: play.standing,
    translate
  })
  // Kept while the result folds away, once an end is corrected or taken back.
  const shownSentence = useLast(verdict?.sentence ?? null)
  const shownWinner = sides[useLast(verdict?.winner ?? null) ?? -1]

  const rows = endRowsOf({ log: play, sides, writtenBefore })
  const corrected = rows.find((row) => row.id === correctingId)
  const isEntering = verdict === null || corrected !== undefined

  const stopCorrecting = (): void => {
    setCorrectingId(null)
    setPick(NOTHING_PICKED)
  }

  /** A side and its points make an end: it is written as soon as both are picked. */
  const choose = (next: EndPick): void => {
    if (next.points === null || next.side === null) {
      setPick(next)
      return
    }

    const end = { points: next.points, side: next.side }

    if (corrected === undefined) {
      play.add(end)
    } else {
      play.correct({ entry: end, id: corrected.id })
    }

    stopCorrecting()
  }

  const toggleCorrecting = (id: number): void => {
    const row = rows.find((candidate) => candidate.id === id)

    if (row === undefined || id === correctingId) {
      stopCorrecting()
      return
    }

    // The entry takes the end's place: change its side or its points.
    setCorrectingId(id)
    setPick({ points: row.points, side: row.scorer })
    entry.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center'
    })
  }

  const takeBack = (id: number): void => {
    const row = rows.find((candidate) => candidate.id === id)

    if (row !== undefined && !prefersReducedMotion()) {
      setLeaving([
        ...leaving.filter((gone) => gone.id !== id),
        { ...row, isLeaving: true }
      ])
    }

    play.takeBack(id)

    if (id === correctingId) {
      stopCorrecting()
    }
  }

  const lastRow = rows.at(-1)

  return (
    <>
      <Scoreboard sides={sides} target={play.standing.target} totals={totals} />

      <div ref={entry}>
        <Fold isOpen={isEntering}>
          <EndEntry
            isOffered={(end) =>
              play.accepts({ entry: end, replacing: corrected?.id })
            }
            number={corrected?.number ?? rows.length + 1}
            onPick={choose}
            pick={pick}
            sides={sides}
          />
        </Fold>
        <Fold isOpen={!isEntering}>
          <section className='end-result'>
            {shownWinner !== undefined && (
              <Pawn
                colour={shownWinner.colour}
                letter={shownWinner.letter}
                size='l'
              />
            )}
            <p aria-live='polite' className='result-sentence'>
              {shownSentence}
            </p>
            <Button onPress={onClose} variant='primary'>
              {translate('frame.close')}
            </Button>
          </section>
        </Fold>
      </div>

      <section aria-labelledby={logTitleId} className='ends'>
        <div className='ends-head'>
          <h2 className='ends-title' id={logTitleId}>
            {translate('petanque.endsTitle')}
          </h2>
          <Button
            isDisabled={lastRow === undefined}
            onPress={() => {
              if (lastRow !== undefined) {
                takeBack(lastRow.id)
                stopCorrecting()
              }
            }}
            variant='small'
          >
            <UndoIcon aria-hidden='true' />
            {translate('petanque.undo')}
          </Button>
        </div>
        <EndsLog
          actions={{
            correctingId,
            onGone: (id) =>
              setLeaving((rowsLeaving) =>
                rowsLeaving.filter((row) => row.id !== id)
              ),
            onRemove: takeBack,
            onToggleCorrecting: toggleCorrecting
          }}
          rows={withLeavingRows({ leaving, rows })}
        />
      </section>
    </>
  )
}
