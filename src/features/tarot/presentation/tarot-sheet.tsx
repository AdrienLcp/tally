import type React from 'react'
import { useState } from 'react'

import type { OpenSheetProps } from '@/features/sheet-frame/game-module'
import { useEntryDraft } from '@/features/sheet-frame/presentation/use-entry-draft'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { AddIcon } from '@/presentation/components/icons'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { TarotDeal, TarotStanding } from '../ruleset/tarot-ruleset'
import { BLANK_DEAL, draftOf, type TarotDraft, TarotEntry } from './tarot-entry'
import { TarotLog } from './tarot-log'
import { TarotTotals } from './tarot-totals'

/** A game of tarot while it is played: a total a player, the deal to write, the deals. */
export const TarotSheet: React.FC<OpenSheetProps<TarotDeal, TarotStanding>> = ({
  play,
  sides
}) => {
  const translate = useTranslate()
  const [isAdding, setIsAdding] = useState(false)
  const { accepts, draft, editing, formRef, isCorrecting, setDraft, write } =
    useEntryDraft<TarotDeal, TarotStanding, TarotDraft>({
      blank: BLANK_DEAL,
      draftOf: (deal) => draftOf(deal, sides.length),
      play
    })
  const isEntering = isAdding || isCorrecting

  return (
    <>
      <TarotTotals sides={sides} totals={play.standing.totals} />
      <div ref={formRef}>
        <Fold isOpen={!isEntering}>
          <Button
            className='new-deal'
            onPress={() => setIsAdding(true)}
            variant='primary'
          >
            <AddIcon aria-hidden='true' />
            {translate('tarot.newDeal')}
          </Button>
        </Fold>
        <Fold isOpen={isEntering}>
          <TarotEntry
            draft={draft}
            isAccepted={accepts}
            onChange={setDraft}
            onWrite={(deal) => {
              write(deal)
              setIsAdding(false)
            }}
            sides={sides}
          />
        </Fold>
      </div>
      <TarotLog
        editing={{
          ...editing,
          onToggleCorrecting: (id) => {
            setIsAdding(false)
            editing.onToggleCorrecting(id)
          }
        }}
        log={play}
        sides={sides}
      />
    </>
  )
}
