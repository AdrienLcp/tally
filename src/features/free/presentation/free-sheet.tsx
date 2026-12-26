import type React from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { useKeptAboveDock } from '@/presentation/components/use-kept-above-dock'

import type { FreeLine, FreeStanding } from '../ruleset/free-ruleset'
import { FreeBoard } from './free-board'
import { FreeLog } from './free-log'
import { PointsDock } from './points-dock'
import { pointsTyped, type TypedPoints, typedFrom } from './typed-points'

import './free-sheet.sass'

type LineDraft = {
  /** The side the keys give points to, by its place. */
  readonly picked: number | null
  readonly typed: readonly TypedPoints[]
}

/** A free sheet while it is filled: the totals, the points of the line being written, the lines. */
export const FreeSheet: React.FC<OpenSheetProps<FreeLine, FreeStanding>> = ({
  play,
  sides
}) => {
  const { accepts, draft, editing, formRef, setDraft, write } = useEntryDraft<
    FreeLine,
    FreeStanding,
    LineDraft
  >({
    blank: { picked: null, typed: sides.map(() => '') },
    draftOf: ({ points }) => ({
      picked: points.findIndex((given) => given !== 0),
      typed: points.map(typedFrom)
    }),
    play
  })
  const { picked, typed } = draft
  const line: FreeLine = { points: typed.map(pointsTyped) }
  useKeptAboveDock({
    picked,
    pickedSelector: '.free-row[data-selected]',
    sheet: formRef
  })

  const pick = (place: number | null): void =>
    setDraft({ ...draft, picked: place })

  return (
    <>
      <div className='free-sheet' ref={formRef}>
        <FreeBoard
          onPick={pick}
          pending={line.points}
          picked={picked}
          sides={sides}
          totals={play.standing.totals}
        />
        <PointsDock
          isWritable={accepts(line)}
          onNext={() => pick(((picked ?? 0) + 1) % sides.length)}
          onType={(next) =>
            picked !== null &&
            setDraft({ ...draft, typed: typed.with(picked, next) })
          }
          onWrite={() => write(line)}
          side={sides[picked ?? -1] ?? null}
          typed={typed[picked ?? -1] ?? ''}
        />
      </div>
      <FreeLog editing={editing} log={play} sides={sides} />
    </>
  )
}
