import type React from 'react'

import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import type { SideView } from '@/features/sheet-frame/sides'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { PetanqueStanding } from '../ruleset/petanque-ruleset'
import { Track } from './track'

/** Each team's total, over its track of as many pips as the game has points. */
export const PetanqueScoreboard: React.FC<{
  losers?: readonly number[]
  sides: readonly SideView[]
  standing: PetanqueStanding
}> = ({ losers, sides, standing: { target, totals } }) => {
  const translate = useTranslate()

  return (
    <Scoreboard
      detailOf={(place) => {
        const total = totals[place] ?? 0

        return (
          <Track
            label={translate('petanque.track', { target, total })}
            target={target}
            total={total}
          />
        )
      }}
      losers={losers}
      sides={sides}
      size='l'
      totals={totals}
    />
  )
}
