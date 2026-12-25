import type React from 'react'
import { startTransition, useState, ViewTransition } from 'react'

import { useScreenAwake } from '@/infrastructure/browser'
import { nowMs } from '@/infrastructure/clock'
import { warnOnFailure } from '@/infrastructure/diagnostics'
import { newId } from '@/infrastructure/ids'
import {
  paths,
  sheetDrawPathFor,
  sheetPathFor,
  useGoTo,
  useRouteData
} from '@/infrastructure/router/navigation'
import { NotFoundPage } from '@/infrastructure/router/route-error'
import { removeSheet, writeSheet } from '@/infrastructure/storage/sheet-storage'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { IconLink } from '@/presentation/components/icon-button'
import {
  CorrectIcon,
  DrawIcon,
  NewSheetIcon,
  RematchIcon
} from '@/presentation/components/icons'
import { Link } from '@/presentation/components/link'
import { Main } from '@/presentation/components/main'
import { PageHead } from '@/presentation/components/page-head'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { dealerOf, seatsOf } from '../dealer'
import { variantOf } from '../game-registry'
import type { OpenedSheet } from '../opened-sheet'
import { rematchOf } from '../sheet'
import type { SheetLoaderData } from '../sheet-loader'
import { sideViewsOf } from '../sides'
import { DealerPill } from './dealer-pill'
import { useSheetPlay } from './use-sheet-play'

import './sheet-page.sass'

const useSheetData = () => useRouteData<SheetLoaderData>()

/** One stored sheet: its game's own sheet while it is played, the result once the table ended it. */
const StoredSheet = <Entry, Standing, Refusal extends string>({
  entries,
  game,
  module,
  sheet
}: OpenedSheet<Entry, Standing, Refusal>) => {
  const translate = useTranslate()
  const goTo = useGoTo()
  const { closedAt, dealsMoved, isSaveFailing, passDeal, play, setClosedAt } =
    useSheetPlay({ entries, module, sheet })
  const [hasRematchFailed, setHasRematchFailed] = useState(false)
  useScreenAwake(closedAt === null)

  const table = {
    sides: sideViewsOf({
      kind: game.sides.kind,
      sides: sheet.sides,
      translate
    }),
    variantId: sheet.variantId
  }

  const variant = variantOf({ game, variantId: sheet.variantId })
  const dealer =
    game.hasDealer === true
      ? dealerOf({
          dealsMoved,
          seats: seatsOf({
            membersMax: game.sides.membersMax,
            sides: sheet.sides,
            views: table.sides
          })
        })
      : undefined
  const isWon = module.ruleset.scoresOf(play.standing).winners !== null

  /** A sheet ended with nothing written on it is thrown away. */
  const close = (): void => {
    if (play.entries.length > 0) {
      startTransition(() => setClosedAt(nowMs()))
      return
    }

    warnOnFailure(removeSheet(sheet.id), 'The empty sheet could not be removed')
    goTo(paths.hub)
  }

  const playAgain = (): void => {
    const rematch = rematchOf({ id: newId(), sheet, startedAt: nowMs() })

    if (writeSheet(rematch).status === 'failure') {
      setHasRematchFailed(true)
      return
    }

    goTo(sheetPathFor(rematch.id))
  }

  return (
    <Main className='sheet-page'>
      <title>{`${translate(game.name)} — ${translate('app.name')}`}</title>
      <PageHead
        action={
          <IconLink
            href={sheetDrawPathFor(sheet.id)}
            label={translate('draw.title')}
          >
            <DrawIcon aria-hidden='true' />
          </IconLink>
        }
        backHref={paths.hub}
        caption={variant === undefined ? undefined : translate(variant.caption)}
        title={translate(game.name)}
      />
      <Fold isOpen={isSaveFailing || hasRematchFailed}>
        <p className='save-failed' role='alert'>
          {(isSaveFailing || hasRematchFailed) && translate('frame.saveFailed')}
        </p>
      </Fold>
      <ViewTransition
        default='none'
        enter='auto'
        exit='auto'
        key={closedAt === null ? 'open' : 'closed'}
      >
        {closedAt === null ? (
          <div className='sheet-body'>
            {dealer !== undefined && (
              <Fold isOpen={!isWon}>
                <DealerPill dealer={dealer} onPass={passDeal} />
              </Fold>
            )}
            <module.OpenSheet {...table} onClose={close} play={play} />
            <Button onPress={close} variant='quiet'>
              {translate('frame.close')}
            </Button>
          </div>
        ) : (
          <div className='sheet-body'>
            <module.ClosedSheet
              {...table}
              actions={
                <div className='closed-actions'>
                  <Button
                    className='rematch'
                    onPress={playAgain}
                    variant='primary'
                  >
                    <RematchIcon aria-hidden='true' />
                    {translate('frame.rematch')}
                  </Button>
                  <Link href={paths.hub} variant='pill'>
                    <NewSheetIcon aria-hidden='true' />
                    {translate('frame.newSheet')}
                  </Link>
                  <Button
                    onPress={() => startTransition(() => setClosedAt(null))}
                    variant='pill'
                  >
                    <CorrectIcon aria-hidden='true' />
                    {translate('frame.correct')}
                  </Button>
                </div>
              }
              log={play}
            />
          </div>
        )}
      </ViewTransition>
    </Main>
  )
}

/** A sheet's page: whatever its loader found under the address. */
export const SheetPage: React.FC = () => {
  const data = useSheetData()

  return data.status === 'missing' ? (
    <NotFoundPage />
  ) : (
    data.opened((opened) => <StoredSheet key={opened.sheet.id} {...opened} />)
  )
}
