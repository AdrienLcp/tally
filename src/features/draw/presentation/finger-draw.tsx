import type React from 'react'
import {
  startTransition,
  useEffect,
  useEffectEvent,
  useReducer,
  useRef,
  useState,
  ViewTransition
} from 'react'

import { sideViewsOf } from '@/features/sheet-frame/sides'
import { randomBelow } from '@/infrastructure/random'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { DoneIcon, RematchIcon } from '@/presentation/components/icons'
import { Link } from '@/presentation/components/link'
import { Pawn } from '@/presentation/components/pawn'
import {
  PAWN_COLOURS,
  type PawnColour
} from '@/presentation/components/pawn-colour'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type DrawKind,
  type DrawOutcome,
  draw,
  fewestParticipants
} from '../draw'
import {
  EMPTY_FINGER_TABLE,
  type Finger,
  fingerTableStatus,
  MAX_FINGERS,
  touchFingerTable
} from '../finger-table'

import './finger-draw.sass'

/** How long the fingers rest, none coming or going, before the draw. */
const STILL_FINGERS_WAIT_MS = 2000

const colourOfSeat = (seat: number): PawnColour => PAWN_COLOURS[seat] ?? 'red'

/** Read on the surface itself: the fingers drawn on it let every touch through. */
const placeOf = (event: React.PointerEvent<HTMLDivElement>) => ({
  id: event.pointerId,
  x: event.nativeEvent.offsetX,
  y: event.nativeEvent.offsetY
})

/** A long press would otherwise open the browser's menu over the fingers. */
const keepContextMenuClosed = (event: React.MouseEvent): void => {
  event.preventDefault()
}

const placeStyle = ({ x, y }: Finger): React.CSSProperties => ({
  '--finger-x': `${x}px`,
  '--finger-y': `${y}px`
})

/**
 * The finger drawn grows, so its sentence leaves the middle of the surface
 * for the end farther from it.
 */
const endAwayFrom = ({
  finger,
  surface
}: {
  finger: Finger
  surface: HTMLElement | null
}): 'end' | 'start' =>
  finger.y > (surface?.clientHeight ?? 0) / 2 ? 'start' : 'end'

type Drawn = {
  outcome: DrawOutcome
  /** Left out, the sentence stays in the middle. */
  sayAt: 'end' | 'start' | undefined
}

type FingerDrawProps = {
  /** Where « Terminer » leads. */
  doneHref: string
  kind: DrawKind
  onByNames: () => void
  teamCount: number
}

/**
 * The draw between the fingers resting on the screen, five at most: once
 * they have held still, the result shows on the fingers themselves and stays
 * after they lift.
 */
export const FingerDraw: React.FC<FingerDrawProps> = ({
  doneHref,
  kind,
  onByNames,
  teamCount
}) => {
  const translate = useTranslate()
  const [table, touch] = useReducer(touchFingerTable, EMPTY_FINGER_TABLE)
  const [drawn, setDrawn] = useState<Drawn | null>(null)
  const [round, setRound] = useState(0)
  const surface = useRef<HTMLDivElement>(null)
  const outcome = drawn?.outcome ?? null

  const fewest = fewestParticipants({ kind, teamCount })
  const status = fingerTableStatus({ fewest, table })
  const waitRun =
    outcome === null && status === 'gathered' ? table.gathering : null

  const drawBetweenFingers = useEffectEvent(() => {
    const fallen = draw({
      count: table.fingers.length,
      kind,
      random: randomBelow,
      teamCount
    })
    const grown = 'chosen' in fallen ? table.fingers[fallen.chosen] : undefined

    setDrawn({
      outcome: fallen,
      sayAt: grown && endAwayFrom({ finger: grown, surface: surface.current })
    })
  })

  useEffect(() => {
    if (waitRun === null) {
      return
    }

    const wait = setTimeout(drawBetweenFingers, STILL_FINGERS_WAIT_MS)

    return () => clearTimeout(wait)
  }, [waitRun])

  const teams =
    outcome?.kind === 'teams'
      ? sideViewsOf({
          kind: 'teams',
          sides: outcome.teams.map(() => ({ members: [] })),
          translate
        })
      : []

  /** What the finger resting at `place` shows: its own colour, then what the draw made of it. */
  const lookOf = ({ place, seat }: { place: number; seat: number }) => {
    const own = { colour: colourOfSeat(seat), letter: '', standing: undefined }

    switch (outcome?.kind) {
      case undefined:
        return own
      case 'starter':
      case 'dealer':
        return {
          ...own,
          standing: outcome.chosen === place ? 'drawn' : 'out'
        }
      case 'order':
        return {
          ...own,
          letter: String(outcome.order.indexOf(place) + 1),
          standing: 'placed'
        }
      case 'teams': {
        const team =
          teams[outcome.teams.findIndex((members) => members.includes(place))]

        return {
          colour: team?.colour ?? own.colour,
          letter: team?.letter ?? '',
          standing: 'placed'
        }
      }
      default:
        return outcome satisfies never
    }
  }

  const say = (): string => {
    if (outcome !== null) {
      return translate(`draw.result.finger.${outcome.kind}`)
    }

    switch (status) {
      case 'empty':
        return translate('draw.fingers.rest')
      case 'short':
        return translate('draw.fingers.atLeast', { min: fewest })
      case 'gathered':
        return translate('draw.fingers.holdStill', {
          count: table.fingers.length
        })
      case 'overfull':
        return translate('draw.fingers.atMost', { max: MAX_FINGERS })
      default:
        return status satisfies never
    }
  }

  /** Once drawn, the fingers stay as they were: they may lift and the result is still read. */
  const whileGathering = (act: () => void): void => {
    if (outcome === null) {
      act()
    }
  }

  const drawAgain = (): void => {
    startTransition(() => {
      setDrawn(null)
      setRound(round + 1)
      touch({ type: 'cleared' })
    })
  }

  const said = say()

  return (
    <div className='finger-draw'>
      <div
        aria-label={translate('draw.fingers.surface')}
        className='finger-surface'
        onContextMenu={keepContextMenuClosed}
        onPointerCancel={(event) =>
          whileGathering(() =>
            touch({ id: event.pointerId, type: 'taken-back' })
          )
        }
        onPointerDown={(event) =>
          whileGathering(() => touch({ ...placeOf(event), type: 'down' }))
        }
        onPointerLeave={(event) =>
          whileGathering(() => touch({ id: event.pointerId, type: 'lifted' }))
        }
        onPointerMove={(event) =>
          whileGathering(() => touch({ ...placeOf(event), type: 'moved' }))
        }
        onPointerUp={(event) =>
          whileGathering(() => touch({ id: event.pointerId, type: 'lifted' }))
        }
        ref={surface}
        role='application'
        style={{ '--finger-wait': `${STILL_FINGERS_WAIT_MS}ms` }}
      >
        <ViewTransition default='none' enter='auto' exit='auto' key={round}>
          <div className='fingers-round'>
            <p className='surface-say' data-at={drawn?.sayAt} role='status'>
              <span key={said}>{said}</span>
            </p>
            {table.leaving.map((finger) => (
              <span
                className='finger'
                data-leaving=''
                key={finger.key}
                onAnimationEnd={() => touch({ key: finger.key, type: 'gone' })}
                style={placeStyle(finger)}
              >
                <Pawn colour={colourOfSeat(finger.seat)} letter='' />
              </span>
            ))}
            {table.fingers.map((finger, place) => {
              const { colour, letter, standing } = lookOf({
                place,
                seat: finger.seat
              })

              return (
                <span
                  className='finger'
                  data-standing={standing}
                  key={finger.id}
                  style={placeStyle(finger)}
                >
                  <Pawn colour={colour} letter={letter} />
                  {waitRun !== null && (
                    <i
                      className='gather-ring'
                      data-pawn-colour={colour}
                      key={waitRun}
                    />
                  )}
                </span>
              )
            })}
          </div>
        </ViewTransition>
      </div>

      <div>
        <Fold isOpen={outcome === null}>
          <Button className='by-names' onPress={onByNames} variant='pill'>
            {translate('draw.byNames')}
          </Button>
        </Fold>
        <Fold isOpen={outcome !== null}>
          <div className='result-actions'>
            <Button onPress={drawAgain} variant='pill'>
              <RematchIcon aria-hidden='true' />
              {translate('draw.again')}
            </Button>
            <Link href={doneHref} variant='primary'>
              <DoneIcon aria-hidden='true' />
              {translate('draw.done')}
            </Link>
          </div>
        </Fold>
      </div>
    </div>
  )
}
