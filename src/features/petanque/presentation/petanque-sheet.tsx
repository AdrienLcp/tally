import type React from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { Fold } from '@/presentation/components/fold'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type PetanqueEnd,
  type PetanqueStanding,
  petanqueRuleset
} from '../ruleset/petanque-ruleset'
import { EndEntry, type EndPick } from './end-entry'
import { EndsLog } from './ends-log'
import { PetanqueScoreboard } from './petanque-scoreboard'

const NOTHING_PICKED: EndPick = { points: null, side: null }

/**
 * A pétanque sheet while the game is played: each team's total and its
 * track, the entry of the next end, then the ends, the latest first.
 */
export const PetanqueSheet: React.FC<
  OpenSheetProps<PetanqueEnd, PetanqueStanding>
> = ({ onClose, play, sides }) => {
  const translate = useTranslate()
  const {
    accepts,
    draft,
    editing,
    formRef,
    isCorrecting,
    number,
    setDraft,
    write
  } = useEntryDraft<PetanqueEnd, PetanqueStanding, EndPick>({
    blank: NOTHING_PICKED,
    draftOf: (end) => end,
    play
  })
  const verdict = verdictOf({
    ...petanqueRuleset.scoresOf(play.standing),
    sides,
    translate
  })
  const isEntering = verdict === null || isCorrecting

  /** A side and its points make an end: it is written as soon as both are picked. */
  const choose = ({ points, side }: EndPick): void => {
    if (points === null || side === null) {
      setDraft({ points, side })
    } else {
      write({ points, side })
    }
  }

  return (
    <>
      <PetanqueScoreboard sides={sides} standing={play.standing} />
      <div ref={formRef}>
        <Fold isOpen={isEntering}>
          <EndEntry
            isOffered={accepts}
            number={number}
            onPick={choose}
            pick={draft}
            sides={sides}
          />
        </Fold>
        <GameWon
          isOpen={!isEntering}
          onClose={onClose}
          sides={sides}
          verdict={verdict}
        />
      </div>
      <EndsLog editing={editing} log={play} sides={sides} />
    </>
  )
}
