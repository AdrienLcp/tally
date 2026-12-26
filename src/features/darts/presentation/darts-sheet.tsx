import type React from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { Fold } from '@/presentation/components/fold'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type Dart,
  type DartsStanding,
  type DartsVisit,
  startOf,
  VISIT_DARTS,
  visitOf
} from '../ruleset/darts-ruleset'
import { dartsVerdictOf } from './dart-words'
import { VisitEntry } from './visit-entry'
import { VisitsLog } from './visits-log'

/** The visit being thrown; `side` is `null` for whoever's turn it is. */
type VisitDraft = {
  readonly darts: readonly Dart[]
  readonly side: number | null
}

/** A leg of darts while it is played: the score each side has left, the visit being thrown, the visits. */
export const DartsSheet: React.FC<
  OpenSheetProps<DartsVisit, DartsStanding>
> = ({ onClose, play, sides, variantId }) => {
  const translate = useTranslate()
  const {
    accepts,
    before,
    draft,
    editing,
    formRef,
    isCorrecting,
    number,
    setDraft,
    write
  } = useEntryDraft<DartsVisit, DartsStanding, VisitDraft>({
    blank: { darts: [], side: null },
    // A visit is thrown again whole: three touches.
    draftOf: ({ side }) => ({ darts: [], side }),
    play
  })
  const { finish, next } = play.standing
  const verdict = dartsVerdictOf({ sides, standing: play.standing, translate })
  const isEntering = verdict === null || isCorrecting
  const side = draft.side ?? next
  const thrower = sides[side]
  const remaining = before?.sides[side]?.remaining ?? startOf(variantId)

  const visitWith = (darts: readonly Dart[]) =>
    visitOf({ darts, finish, remaining })

  /** The visit this dart ends, or `null` while there are more to throw. */
  const visitEndedBy = (dart: Dart): DartsVisit | null => {
    const visit = visitWith([...draft.darts, dart])

    return visit.outcome === 'scored' && visit.darts.length < VISIT_DARTS
      ? null
      : { darts: [...visit.darts], side }
  }

  return (
    <>
      <Scoreboard
        active={isEntering ? side : null}
        sides={sides}
        totals={play.standing.sides.map((standing) => standing.remaining)}
      />
      <div ref={formRef}>
        <Fold isOpen={isEntering}>
          {thrower !== undefined && (
            <VisitEntry
              darts={draft.darts}
              isOffered={(dart) => {
                const ended = visitEndedBy(dart)

                return ended === null || accepts(ended)
              }}
              onDart={(dart) => {
                const ended = visitEndedBy(dart)

                if (ended === null) {
                  setDraft({ ...draft, darts: [...draft.darts, dart] })
                } else {
                  write(ended)
                }
              }}
              onTakeBack={(place) =>
                setDraft({ ...draft, darts: draft.darts.slice(0, place) })
              }
              remaining={visitWith(draft.darts).remaining}
              thrower={thrower}
              title={
                isCorrecting
                  ? translate('darts.visit', { number })
                  : translate('frame.turn', { name: thrower.name })
              }
              wins={(dart) =>
                visitWith([...draft.darts, dart]).outcome === 'won'
              }
            />
          )}
        </Fold>
        <GameWon
          isOpen={!isEntering}
          onClose={onClose}
          sides={sides}
          verdict={verdict}
        />
      </div>
      <VisitsLog editing={editing} log={play} sides={sides} />
    </>
  )
}
