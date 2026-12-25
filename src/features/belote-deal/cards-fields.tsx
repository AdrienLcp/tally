import type React from 'react'

import { EntryField } from '@/features/sheet-frame/presentation/entry-field'
import type { SideView } from '@/features/sheet-frame/sides'
import { Fold } from '@/presentation/components/fold'
import { PawnChoice } from '@/presentation/components/pawn-choice'
import { PointsField } from '@/presentation/components/points-field'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  DEAL_POINTS,
  type DealCards,
  otherThan,
  TEAMS,
  type Team
} from './deal-cards'

/** The cards of a deal while they are entered: nobody has taken yet. */
export type CardsDraft = Omit<DealCards, 'taker'> & {
  readonly taker: Team | null
}

/** Level, one point to the takers' side: the fewest that make a plain deal. */
export const BLANK_CARDS: CardsDraft = {
  belote: null,
  capot: null,
  points: DEAL_POINTS / 2 + 1,
  taker: null
}

const NOBODY = 'nobody'

/** Neither team, or one of the two, by its letter. */
export const TeamField: React.FC<{
  label: string
  /** The answer for neither team: « Aucune ». */
  nobody: string
  onChange: (team: Team | null) => void
  sides: readonly SideView[]
  value: Team | null
}> = ({ label, nobody, onChange, sides, value }) => (
  <EntryField label={label}>
    <SegmentedChoice
      aria-label={label}
      onChange={(picked) =>
        onChange(TEAMS.find((team) => String(team) === picked) ?? null)
      }
      options={[
        { label: nobody, value: NOBODY },
        ...TEAMS.map((team) => ({
          label: sides[team]?.letter ?? '',
          value: String(team)
        }))
      ]}
      value={value === null ? NOBODY : String(value)}
    />
  </EntryField>
)

type CardsFieldsProps<Draft extends CardsDraft> = {
  /** Between who took and what they made: the contract of a coinche. */
  children?: React.ReactNode
  draft: Draft
  onChange: (changed: Partial<CardsDraft>) => void
  sides: readonly SideView[]
}

/** Who took, what their tricks are worth, who holds the belote, who took them all. */
export const CardsFields = <Draft extends CardsDraft>({
  children,
  draft,
  onChange,
  sides
}: CardsFieldsProps<Draft>) => {
  const translate = useTranslate()
  const takerLabel = translate('cards.taker')
  const pointsLabel = translate('cards.takersPoints')
  const { belote, capot, points, taker } = draft

  return (
    <>
      <EntryField label={takerLabel}>
        <PawnChoice
          label={takerLabel}
          onChange={(place) => {
            const picked = TEAMS.find((team) => team === place)

            if (picked !== undefined) {
              // The team that took them all stays the same: its points change camp.
              onChange({
                taker: picked,
                ...(capot !== null && {
                  points: capot === picked ? DEAL_POINTS : 0
                })
              })
            }
          }}
          options={[...sides.entries()].map(([place, side]) => ({
            ...side,
            place
          }))}
          value={taker}
        />
      </EntryField>
      {children}
      <TeamField
        label={translate('cards.capot')}
        nobody={translate('cards.nobody')}
        onChange={(team) =>
          onChange({
            capot: team,
            points:
              team === null
                ? BLANK_CARDS.points
                : team === (taker ?? otherThan(team))
                  ? DEAL_POINTS
                  : 0
          })
        }
        sides={sides}
        value={capot}
      />
      <Fold isOpen={capot === null}>
        <EntryField
          label={pointsLabel}
          result={translate('cards.defencePoints', {
            points: DEAL_POINTS - points
          })}
        >
          <PointsField
            label={pointsLabel}
            max={DEAL_POINTS}
            onChange={(next) => onChange({ points: next })}
            value={points}
          />
        </EntryField>
      </Fold>
      <TeamField
        label={translate('cards.belote')}
        nobody={translate('cards.nobody')}
        onChange={(team) => onChange({ belote: team })}
        sides={sides}
        value={belote}
      />
    </>
  )
}
