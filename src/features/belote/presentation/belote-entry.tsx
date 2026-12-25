import type React from 'react'

import {
  type CardsDraft,
  CardsFields
} from '@/features/belote-deal/cards-fields'
import { DealCount } from '@/features/sheet-frame/presentation/deal-count'
import type { SideView } from '@/features/sheet-frame/sides'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  type BeloteDeal,
  type BeloteStanding,
  beloteCountOf
} from '../ruleset/belote-ruleset'

type BeloteEntryProps = {
  /** The standing the deal is written on. */
  before: BeloteStanding
  draft: CardsDraft
  isAccepted: (deal: BeloteDeal) => boolean
  onChange: (draft: CardsDraft) => void
  onWrite: (deal: BeloteDeal) => void
  sides: readonly SideView[]
}

/** The entry of a deal: who took, what they made, and what it comes to. */
export const BeloteEntry: React.FC<BeloteEntryProps> = ({
  before,
  draft,
  isAccepted,
  onChange,
  onWrite,
  sides
}) => {
  const translate = useTranslate()
  const deal = draft.taker === null ? null : { ...draft, taker: draft.taker }
  const count = deal === null ? null : beloteCountOf(before, deal)

  return (
    <div className='entry-form'>
      <CardsFields
        draft={draft}
        onChange={(changed) => onChange({ ...draft, ...changed })}
        sides={sides}
      />
      <DealCount
        isWritable={deal !== null && isAccepted(deal)}
        onWrite={() => {
          if (deal !== null) {
            onWrite(deal)
          }
        }}
        outcome={
          count === null ? null : translate(`belote.outcome.${count.outcome}`)
        }
        sides={sides}
        takes={count?.marks ?? []}
      />
    </div>
  )
}
