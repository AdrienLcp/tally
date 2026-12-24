import type React from 'react'
import { useId, useRef, useState } from 'react'

import { type SideView, sideViewsOf } from '@/features/sheet-frame/sides'
import { prefersReducedMotion } from '@/infrastructure/browser'
import { randomBelow } from '@/infrastructure/random'
import { readKnownNames } from '@/infrastructure/storage/names-storage'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { DoneIcon } from '@/presentation/components/icons'
import { Link } from '@/presentation/components/link'
import { Pawn } from '@/presentation/components/pawn'
import { TextField } from '@/presentation/components/text-field'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  type DrawKind,
  type DrawOutcome,
  draw,
  fewestParticipants
} from '../draw'

import './name-draw.sass'

/** A draw decides nothing between fewer: both fields stand open from the start. */
const NAMES_OPEN_AT_FIRST = 2

/** A result, and who it was drawn between: the names may change under it while it folds away. */
type Drawn = {
  readonly outcome: DrawOutcome
  readonly participants: readonly SideView[]
  /** Counts the draws, so a result that comes out twice is still seen to arrive. */
  readonly round: number
}

const Outcome: React.FC<Drawn> = ({ outcome, participants }) => {
  const translate = useTranslate()

  switch (outcome.kind) {
    case 'starter':
    case 'dealer': {
      const chosen = participants[outcome.chosen]

      return (
        chosen !== undefined && (
          <div className='drawn-one'>
            <Pawn colour={chosen.colour} letter={chosen.letter} size='l' />
            <p className='drawn-sentence'>
              {translate(`draw.result.name.${outcome.kind}`, {
                name: chosen.name
              })}
            </p>
          </div>
        )
      )
    }
    case 'order':
      return (
        <ol className='drawn-list'>
          {outcome.order.flatMap((participant, place) => {
            const placed = participants[participant]

            return placed === undefined
              ? []
              : [
                  <li key={participant}>
                    <span className='drawn-place'>{place + 1}</span>
                    <Pawn colour={placed.colour} letter={placed.letter} />
                    <span className='drawn-name'>{placed.name}</span>
                  </li>
                ]
          })}
        </ol>
      )
    case 'teams':
      return (
        <ul className='drawn-list'>
          {sideViewsOf({
            kind: 'teams',
            sides: outcome.teams.map((team) => ({
              members: team.flatMap(
                (participant) => participants[participant]?.name ?? []
              )
            })),
            translate
          }).map((team) => (
            <li key={team.letter}>
              <Pawn colour={team.colour} letter={team.letter} />
              <span className='drawn-name'>{team.name}</span>
            </li>
          ))}
        </ul>
      )
    default:
      return outcome satisfies never
  }
}

type NameDrawProps = {
  /** Where « Terminer » leads. */
  doneHref: string
  kind: DrawKind
  /** One field a name, typed or not; the draw is between the names typed. */
  names: readonly string[]
  onByFingers: () => void
  /** Told each result with the names it was drawn between, in the order of its participants. */
  onDrawn: (drawn: { names: string[]; outcome: DrawOutcome }) => void
  onNamesChange: (names: readonly string[]) => void
  teamCount: number
}

/**
 * The draw between names: a sheet's players, or names typed for it. The way
 * in for whoever cannot rest a finger on the screen.
 */
export const NameDraw: React.FC<NameDrawProps> = ({
  doneHref,
  kind,
  names,
  onByFingers,
  onDrawn,
  onNamesChange,
  teamCount
}) => {
  const translate = useTranslate()
  const suggestionsId = useId()
  const result = useRef<HTMLElement>(null)
  const [knownNames] = useState(readKnownNames)
  const [drawn, setDrawn] = useState<Drawn | null>(null)
  // Kept while the result folds away, once a name is changed.
  const shown = useLast(drawn)

  const typed = names.map((name) => name.trim())
  const ranks = names.map((_, rank) => rank)
  // A name keeps the pawn of its field, whichever fields around it are left empty.
  const pawns = sideViewsOf({
    kind: 'players',
    sides: typed.map((name) => ({ members: name === '' ? [] : [name] })),
    translate
  })
  const participants = pawns.filter((_, rank) => typed[rank] !== '')
  const fewest = fewestParticipants({ kind, teamCount })

  const drawBetweenNames = (): void => {
    const outcome = draw({
      count: participants.length,
      kind,
      random: randomBelow,
      teamCount
    })

    setDrawn({ outcome, participants, round: (drawn?.round ?? 0) + 1 })
    onDrawn({ names: participants.map(({ name }) => name), outcome })
    result.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'nearest'
    })
  }

  return (
    <div className='name-draw'>
      <Fold isOpen={drawn !== null}>
        <section
          aria-label={translate('draw.result.title')}
          aria-live='polite'
          className='draw-result'
          ref={result}
        >
          {shown !== null && (
            <div className='drawn' key={shown.round}>
              <Outcome {...shown} />
            </div>
          )}
          <Link href={doneHref} variant='primary'>
            <DoneIcon aria-hidden='true' />
            {translate('draw.done')}
          </Link>
        </section>
      </Fold>

      <form
        className='names-form'
        onSubmit={(event) => {
          event.preventDefault()
          drawBetweenNames()
        }}
      >
        <ul className='draw-names'>
          {ranks.map((rank) => {
            const name = names[rank] ?? ''
            const isTyped = typed[rank] !== ''

            return (
              <li key={rank}>
                <Fold
                  isOpen={
                    rank < NAMES_OPEN_AT_FIRST ||
                    name !== '' ||
                    (typed[rank - 1] ?? '') !== ''
                  }
                >
                  <div className='draw-name'>
                    <Pawn
                      colour={pawns[rank]?.colour ?? 'red'}
                      letter={isTyped ? (pawns[rank]?.letter ?? '') : ''}
                    />
                    <TextField
                      autoComplete='off'
                      label={translate('draw.name', { rank: rank + 1 })}
                      onChange={(next) => {
                        onNamesChange(names.with(rank, next))
                        setDrawn(null)
                      }}
                      placeholder={translate('frame.member')}
                      suggestionsId={suggestionsId}
                      value={name}
                    />
                  </div>
                </Fold>
              </li>
            )
          })}
        </ul>
        <datalist id={suggestionsId}>
          {knownNames.map((known) => (
            <option key={known} value={known} />
          ))}
        </datalist>
        <div className='draw-actions'>
          <Button
            isDisabled={participants.length < fewest}
            type='submit'
            variant={drawn === null ? 'primary' : 'pill'}
          >
            {translate('draw.start')}
          </Button>
          <Button onPress={onByFingers} variant='pill'>
            {translate('draw.byFingers')}
          </Button>
        </div>
      </form>
    </div>
  )
}
