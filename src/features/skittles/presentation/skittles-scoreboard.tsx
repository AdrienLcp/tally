import type React from 'react'

import { Scoreboard } from '@/features/sheet-frame/presentation/scoreboard'
import type { SideView } from '@/features/sheet-frame/sides'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { MISSES_OUT, type SkittlesStanding } from '../ruleset/skittles-ruleset'

import './skittles-scoreboard.sass'

const MISS_PLACES = Array.from({ length: MISSES_OUT }, (_, place) => place)

/** Each side's total, its misses in a row lit under its name; a side that is out steps back. */
export const SkittlesScoreboard: React.FC<{
  active?: number | null
  losers?: readonly number[]
  sides: readonly SideView[]
  standing: SkittlesStanding
}> = ({ active, losers = [], sides, standing }) => {
  const translate = useTranslate()
  const out = standing.sides.flatMap(({ isOut }, place) =>
    isOut ? [place] : []
  )

  return (
    <Scoreboard
      active={active}
      detailOf={(place) => {
        const side = standing.sides[place]

        return (
          standing.isOutAtThreeMisses &&
          side !== undefined && (
            <div
              aria-label={
                side.isOut
                  ? translate('skittles.out')
                  : translate('skittles.missesInARow', { count: side.misses })
              }
              className='misses'
              role='img'
            >
              {MISS_PLACES.map((miss) => (
                <i data-lit={miss < side.misses ? '' : undefined} key={miss} />
              ))}
            </div>
          )
        )
      }}
      losers={[...new Set([...losers, ...out])]}
      sides={sides}
      totals={standing.sides.map(({ total }) => total)}
    />
  )
}
