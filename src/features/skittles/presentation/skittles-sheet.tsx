import type React from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { Fold } from '@/presentation/components/fold'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type SkittlesStanding,
  type SkittlesThrow,
  skittlesRuleset,
  WINNING_SCORE
} from '../ruleset/skittles-ruleset'
import { SkittlesScoreboard } from './skittles-scoreboard'
import { ThrowEntry } from './throw-entry'
import { ThrowsLog } from './throws-log'

/** Whose throw the form writes: `null` for whoever's turn it is. */
type ThrowDraft = { readonly side: number | null }

/** A game of skittles while it is played: whose turn it is among the totals, the throw to write, the throws. */
export const SkittlesSheet: React.FC<
  OpenSheetProps<SkittlesThrow, SkittlesStanding>
> = ({ onClose, play, sides }) => {
  const translate = useTranslate()
  const {
    accepts,
    before,
    draft,
    editing,
    formRef,
    isCorrecting,
    number,
    write
  } = useEntryDraft<SkittlesThrow, SkittlesStanding, ThrowDraft>({
    blank: { side: null },
    draftOf: ({ side }) => ({ side }),
    play
  })
  const verdict = verdictOf({
    ...skittlesRuleset.scoresOf(play.standing),
    sides,
    translate
  })
  const isEntering = verdict === null || isCorrecting
  const side = draft.side ?? play.standing.next
  const thrower = sides[side]

  return (
    <>
      <SkittlesScoreboard
        active={isEntering ? side : null}
        sides={sides}
        standing={play.standing}
      />
      <div ref={formRef}>
        <Fold isOpen={isEntering}>
          {thrower !== undefined && (
            <ThrowEntry
              isOffered={(score) => accepts({ score, side })}
              onThrow={(score) => write({ score, side })}
              thrower={thrower}
              title={
                isCorrecting
                  ? translate('skittles.throw', { number })
                  : translate('frame.turn', { name: thrower.name })
              }
              winning={WINNING_SCORE - (before?.sides[side]?.total ?? 0)}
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
      <ThrowsLog editing={editing} log={play} sides={sides} />
    </>
  )
}
