import type React from 'react'
import { useId } from 'react'

import type { ClosedSheetProps } from '@/features/sheet-frame/game-module'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type PetanqueEnd,
  type PetanqueStanding,
  petanqueRuleset
} from '../ruleset/petanque-ruleset'
import { endRowsOf } from './end-rows'
import { EndsLog } from './ends-log'
import { petanqueVerdictOf } from './petanque-verdict'
import { Scoreboard } from './scoreboard'

import './petanque-closed-sheet.sass'
import './petanque-sheet.sass'

/** A pétanque sheet once the table ended the game: who won, the score, the ends to read back. */
export const PetanqueClosedSheet: React.FC<
  ClosedSheetProps<PetanqueEnd, PetanqueStanding>
> = ({ actions, log, sides }) => {
  const translate = useTranslate()
  const logTitleId = useId()
  const { totals } = petanqueRuleset.scoresOf(log.standing)
  const verdict = petanqueVerdictOf({
    sides,
    standing: log.standing,
    translate
  })

  return (
    <>
      <div className='verdict'>
        <h2 className='verdict-sentence'>
          {verdict?.sentence ?? translate('petanque.verdict.stopped')}
        </h2>
        <p className='verdict-length'>
          {translate('petanque.ends', { count: log.entries.length })}
        </p>
      </div>

      <Scoreboard
        losers={
          verdict === null
            ? []
            : sides
                .map((_, place) => place)
                .filter((place) => place !== verdict.winner)
        }
        sides={sides}
        target={log.standing.target}
        totals={totals}
      />

      {actions}

      <section aria-labelledby={logTitleId} className='ends'>
        <div className='ends-head'>
          <h2 className='ends-title' id={logTitleId}>
            {translate('petanque.endsTitle')}
          </h2>
        </div>
        <EndsLog rows={endRowsOf({ log, sides }).toReversed()} />
      </section>
    </>
  )
}
