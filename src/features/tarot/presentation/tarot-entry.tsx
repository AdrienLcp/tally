import type React from 'react'

import { DealCount } from '@/features/sheet-frame/presentation/deal-count'
import { EntryField } from '@/features/sheet-frame/presentation/entry-field'
import type { SideView } from '@/features/sheet-frame/sides'
import { Die } from '@/presentation/components/die'
import { Fold } from '@/presentation/components/fold'
import { KeyChoice } from '@/presentation/components/key'
import { PawnChoice } from '@/presentation/components/pawn-choice'
import { PointsField } from '@/presentation/components/points-field'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  BOUTS,
  CONTRACTS,
  HANDFULS,
  PACK_POINTS,
  PETITS,
  PLAYERS_WITH_A_PARTNER,
  POINTS_TO_MAKE,
  SLAMS,
  type TarotDeal,
  tarotTakesOf
} from '../ruleset/tarot-ruleset'
import { formulaOf, outcomeOf } from './deal-words'

/**
 * A deal while it is entered. A taker who plays alone at five is their own
 * partner here: the king they called is in their hand or in the dog.
 */
export type TarotDraft = Omit<TarotDeal, 'contract' | 'taker'> & {
  readonly contract: TarotDeal['contract'] | null
  readonly taker: number | null
}

export const BLANK_DEAL: TarotDraft = {
  bouts: 2,
  contract: null,
  handful: 'none',
  partner: null,
  petit: 'none',
  points: POINTS_TO_MAKE[2],
  slam: 'none',
  taker: null
}

export const draftOf = (deal: TarotDeal, playerCount: number): TarotDraft => ({
  ...deal,
  partner:
    playerCount === PLAYERS_WITH_A_PARTNER ? (deal.partner ?? deal.taker) : null
})

const dealOf = (draft: TarotDraft, playerCount: number): TarotDeal | null => {
  const { contract, partner, taker } = draft
  const isPartnerMissing =
    playerCount === PLAYERS_WITH_A_PARTNER && partner === null

  return contract === null || taker === null || isPartnerMissing
    ? null
    : {
        ...draft,
        contract,
        partner: partner === taker ? null : partner,
        taker
      }
}

type TarotEntryProps = {
  draft: TarotDraft
  isAccepted: (deal: TarotDeal) => boolean
  onChange: (draft: TarotDraft) => void
  onWrite: (deal: TarotDeal) => void
  sides: readonly SideView[]
}

/** The entry of a deal, in the order the table says it, then how it is counted. */
export const TarotEntry: React.FC<TarotEntryProps> = ({
  draft,
  isAccepted,
  onChange,
  onWrite,
  sides
}) => {
  const translate = useTranslate()
  const change = (changed: Partial<TarotDraft>): void =>
    onChange({ ...draft, ...changed })

  const { bouts, contract, handful, partner, petit, points, slam, taker } =
    draft
  const deal = dealOf(draft, sides.length)
  const goal = POINTS_TO_MAKE[bouts]
  const seats = [...sides.entries()].map(([place, side]) => ({
    ...side,
    place
  }))

  const takerLabel = translate('tarot.taker')
  const partnerLabel = translate('tarot.kingCalled')
  const contractLabel = translate('tarot.contract')
  const boutsLabel = translate('tarot.bouts')
  const pointsLabel = translate('tarot.points')
  const petitLabel = translate('tarot.petit.label')
  const handfulLabel = translate('tarot.handful.label')
  const slamLabel = translate('tarot.slam.label')

  return (
    <div className='entry-form'>
      <EntryField label={takerLabel}>
        <PawnChoice
          label={takerLabel}
          onChange={(place) => change({ partner: null, taker: place })}
          options={seats}
          value={taker}
        />
      </EntryField>
      {sides.length === PLAYERS_WITH_A_PARTNER && (
        <Fold isOpen={taker !== null}>
          <EntryField label={partnerLabel}>
            <PawnChoice
              label={partnerLabel}
              onChange={(place) => change({ partner: place })}
              options={seats.map((seat) =>
                seat.place === taker
                  ? { ...seat, name: translate('tarot.ownKing') }
                  : seat
              )}
              value={partner}
            />
          </EntryField>
        </Fold>
      )}
      <EntryField label={contractLabel}>
        <SegmentedChoice
          aria-label={contractLabel}
          layout='grid'
          onChange={(picked) => change({ contract: picked })}
          options={CONTRACTS.map((offered) => ({
            label: translate(`tarot.contracts.${offered}`),
            value: offered
          }))}
          value={contract}
        />
      </EntryField>
      <EntryField
        label={boutsLabel}
        result={translate('tarot.toMake', { goal })}
      >
        <KeyChoice
          columns={4}
          label={boutsLabel}
          onChange={(picked) =>
            change({
              bouts: BOUTS.find((count) => String(count) === picked) ?? 0
            })
          }
          options={BOUTS.map((count) => ({
            content: count === 0 ? '0' : <Die count={count} />,
            label: String(count),
            value: String(count)
          }))}
          value={String(bouts)}
        />
      </EntryField>
      <EntryField
        label={pointsLabel}
        result={translate('cards.defencePoints', {
          points: PACK_POINTS - points
        })}
      >
        <PointsField
          goal={goal}
          label={pointsLabel}
          max={PACK_POINTS}
          onChange={(next) => change({ points: next })}
          value={points}
        />
      </EntryField>
      <EntryField label={petitLabel}>
        <SegmentedChoice
          aria-label={petitLabel}
          onChange={(picked) => change({ petit: picked })}
          options={PETITS.map((camp) => ({
            label: translate(`tarot.petit.${camp}`),
            value: camp
          }))}
          value={petit}
        />
      </EntryField>
      <EntryField label={handfulLabel}>
        <SegmentedChoice
          aria-label={handfulLabel}
          layout='grid'
          onChange={(picked) => change({ handful: picked })}
          options={HANDFULS.map((size) => ({
            label: translate(`tarot.handful.${size}`),
            value: size
          }))}
          value={handful}
        />
      </EntryField>
      <EntryField label={slamLabel}>
        <SegmentedChoice
          aria-label={slamLabel}
          layout='grid'
          onChange={(picked) => change({ slam: picked })}
          options={SLAMS.map((end) => ({
            label: translate(`tarot.slam.${end}`),
            value: end
          }))}
          value={slam}
        />
      </EntryField>
      <DealCount
        formula={deal === null ? undefined : formulaOf(deal)}
        isWritable={deal !== null && isAccepted(deal)}
        onWrite={() => {
          if (deal !== null) {
            onWrite(deal)
          }
        }}
        outcome={deal === null ? null : outcomeOf({ deal, translate })}
        sides={sides}
        takes={
          deal === null ? [] : tarotTakesOf({ deal, playerCount: sides.length })
        }
      />
    </div>
  )
}
