import type React from 'react'

import {
  BLANK_CARDS,
  type CardsDraft,
  CardsFields,
  TeamField
} from '@/features/belote-deal/cards-fields'
import { DealCount } from '@/features/sheet-frame/presentation/deal-count'
import { EntryField } from '@/features/sheet-frame/presentation/entry-field'
import type { SideView } from '@/features/sheet-frame/sides'
import { Fold } from '@/presentation/components/fold'
import { KeyChoice } from '@/presentation/components/key'
import { PointsField } from '@/presentation/components/points-field'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { useLast } from '@/presentation/use-last'

import {
  ANNOUNCEMENTS_MAX,
  BIDS,
  CAPOT_BID,
  type CoincheDeal,
  type CoincheStanding,
  coincheCountOf,
  STAKES
} from '../ruleset/coinche-ruleset'

import './coinche-entry.sass'

/** A deal while it is entered: nobody has taken, nothing is bid. */
export type CoincheDraft = CardsDraft &
  Pick<CoincheDeal, 'announcements' | 'stake'> & { readonly bid: number | null }

export const BLANK_DEAL: CoincheDraft = {
  ...BLANK_CARDS,
  announcements: null,
  bid: null,
  stake: 1
}

const STAKE_NAMES = { 1: 'plain', 2: 'coinched', 4: 'surcoinched' } as const

/** A run of three, the smallest announcement. */
const FIRST_ANNOUNCEMENT = 20

const dealOf = (draft: CoincheDraft): CoincheDeal | null =>
  draft.taker === null || draft.bid === null
    ? null
    : { ...draft, bid: draft.bid, taker: draft.taker }

type CoincheEntryProps = {
  draft: CoincheDraft
  isAccepted: (deal: CoincheDeal) => boolean
  onChange: (draft: CoincheDraft) => void
  onWrite: (deal: CoincheDeal) => void
  sides: readonly SideView[]
  standing: CoincheStanding
}

/** The entry of a deal: who took, for how much, what they made, and what it comes to. */
export const CoincheEntry: React.FC<CoincheEntryProps> = ({
  draft,
  isAccepted,
  onChange,
  onWrite,
  sides,
  standing
}) => {
  const translate = useTranslate()
  const deal = dealOf(draft)
  const count = deal === null ? null : coincheCountOf(standing, deal)
  const bidLabel = translate('coinche.bid')
  const stakeLabel = translate('coinche.stake.label')
  const announcedLabel = translate('coinche.announcedPoints')
  const announced = useLast(draft.announcements)

  return (
    <div className='entry-form'>
      <CardsFields
        draft={draft}
        onChange={(changed) => onChange({ ...draft, ...changed })}
        sides={sides}
      >
        <EntryField label={bidLabel}>
          <KeyChoice
            columns={6}
            label={bidLabel}
            onChange={(bid) => onChange({ ...draft, bid: Number(bid) })}
            options={BIDS.map((bid) => ({
              content: (
                <span className='bid-word'>
                  {bid === CAPOT_BID ? translate('cards.capot') : bid}
                </span>
              ),
              value: String(bid)
            }))}
            value={draft.bid === null ? null : String(draft.bid)}
          />
        </EntryField>
        <SegmentedChoice
          aria-label={stakeLabel}
          className='stake-choice'
          onChange={(picked) =>
            onChange({
              ...draft,
              stake: STAKES.find((stake) => String(stake) === picked) ?? 1
            })
          }
          options={STAKES.map((stake) => ({
            label: translate(`coinche.stake.${STAKE_NAMES[stake]}`),
            value: String(stake)
          }))}
          value={String(draft.stake)}
        />
      </CardsFields>
      {standing.hasAnnouncements && (
        <div>
          <TeamField
            label={translate('coinche.announcements.label')}
            nobody={translate('cards.nobody')}
            onChange={(team) =>
              onChange({
                ...draft,
                announcements:
                  team === null
                    ? null
                    : { points: announced?.points ?? FIRST_ANNOUNCEMENT, team }
              })
            }
            sides={sides}
            value={draft.announcements?.team ?? null}
          />
          <Fold isOpen={draft.announcements !== null}>
            <div className='announced-points'>
              <PointsField
                hasScale={false}
                label={announcedLabel}
                max={ANNOUNCEMENTS_MAX}
                onChange={(points) => {
                  if (draft.announcements !== null) {
                    onChange({
                      ...draft,
                      announcements: { ...draft.announcements, points }
                    })
                  }
                }}
                step={10}
                value={announced?.points ?? FIRST_ANNOUNCEMENT}
              />
            </div>
          </Fold>
        </div>
      )}
      <DealCount
        isWritable={deal !== null && isAccepted(deal)}
        onWrite={() => {
          if (deal !== null) {
            onWrite(deal)
          }
        }}
        outcome={
          count === null ? null : translate(`coinche.outcome.${count.outcome}`)
        }
        sides={sides}
        takes={count?.marks ?? []}
      />
    </div>
  )
}
