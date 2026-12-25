import type React from 'react'

import {
  BLANK_CARDS,
  type CardsDraft
} from '@/features/belote-deal/cards-fields'
import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { Fold } from '@/presentation/components/fold'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  type BeloteDeal,
  type BeloteStanding,
  beloteRuleset
} from '../ruleset/belote-ruleset'
import { BeloteEntry } from './belote-entry'
import { BeloteLog } from './belote-log'

/** A game of belote while it is played: the two totals, the deal to write, the deals. */
export const BeloteSheet: React.FC<
  OpenSheetProps<BeloteDeal, BeloteStanding>
> = ({ onClose, play, sides }) => {
  const translate = useTranslate()
  const {
    accepts,
    before,
    draft,
    editing,
    formRef,
    isCorrecting,
    setDraft,
    write
  } = useEntryDraft<BeloteDeal, BeloteStanding, CardsDraft>({
    blank: BLANK_CARDS,
    draftOf: (deal) => deal,
    play
  })
  const verdict = verdictOf({
    ...beloteRuleset.scoresOf(play.standing),
    sides,
    translate
  })
  const isEntering = verdict === null || isCorrecting
  const { heldOver, totals } = play.standing
  const shownHeldOver = useLast(heldOver === 0 ? null : heldOver)

  return (
    <>
      <div>
        <Scoreboard sides={sides} totals={totals} />
        <Fold isOpen={heldOver > 0}>
          <p className='held-over'>
            {shownHeldOver !== null &&
              translate('belote.heldOver', { count: shownHeldOver })}
          </p>
        </Fold>
      </div>
      <div ref={formRef}>
        <Fold isOpen={isEntering}>
          <BeloteEntry
            before={before ?? { ...play.standing, heldOver: 0, totals: [0, 0] }}
            draft={draft}
            isAccepted={accepts}
            onChange={setDraft}
            onWrite={write}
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
      <BeloteLog editing={editing} log={play} sides={sides} />
    </>
  )
}
