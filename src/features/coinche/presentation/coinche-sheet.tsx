import type React from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { GameWon } from '@/features/sheet-frame/presentation/game-won'
import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { verdictOf } from '@/features/sheet-frame/verdict'
import { Fold } from '@/presentation/components/fold'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type CoincheDeal,
  type CoincheStanding,
  coincheRuleset
} from '../ruleset/coinche-ruleset'
import { BLANK_DEAL, type CoincheDraft, CoincheEntry } from './coinche-entry'
import { CoincheLog } from './coinche-log'

/** A game of coinche while it is played: the two totals, the deal to write, the deals. */
export const CoincheSheet: React.FC<
  OpenSheetProps<CoincheDeal, CoincheStanding>
> = ({ onClose, play, sides }) => {
  const translate = useTranslate()
  const { accepts, draft, editing, formRef, isCorrecting, setDraft, write } =
    useEntryDraft<CoincheDeal, CoincheStanding, CoincheDraft>({
      blank: BLANK_DEAL,
      draftOf: (deal) => deal,
      play
    })
  const verdict = verdictOf({
    ...coincheRuleset.scoresOf(play.standing),
    sides,
    translate
  })
  const isEntering = verdict === null || isCorrecting

  return (
    <>
      <Scoreboard sides={sides} totals={play.standing.totals} />
      <div ref={formRef}>
        <Fold isOpen={isEntering}>
          <CoincheEntry
            draft={draft}
            isAccepted={accepts}
            onChange={setDraft}
            onWrite={write}
            sides={sides}
            standing={play.standing}
          />
        </Fold>
        <GameWon
          isOpen={!isEntering}
          onClose={onClose}
          sides={sides}
          verdict={verdict}
        />
      </div>
      <CoincheLog editing={editing} log={play} sides={sides} />
    </>
  )
}
