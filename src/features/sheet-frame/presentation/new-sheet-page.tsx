import type React from 'react'
import { useId, useState } from 'react'

import { nowMs } from '@/infrastructure/clock'
import { warnOnFailure } from '@/infrastructure/diagnostics'
import { newId } from '@/infrastructure/ids'
import {
  paths,
  sheetPathFor,
  useGameParam,
  useGoTo
} from '@/infrastructure/router/navigation'
import { NotFoundPage } from '@/infrastructure/router/route-error'
import {
  readKnownNames,
  rememberNames
} from '@/infrastructure/storage/names-storage'
import { writeSheet } from '@/infrastructure/storage/sheet-storage'
import { Button } from '@/presentation/components/button'
import { Fold } from '@/presentation/components/fold'
import { GoIcon } from '@/presentation/components/icons'
import { Main } from '@/presentation/components/main'
import { PageHead } from '@/presentation/components/page-head'
import { Pawn } from '@/presentation/components/pawn'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { TextField } from '@/presentation/components/text-field'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import type { GameDefinition } from '../game-definition'
import { findGame } from '../game-registry'
import { openSheet } from '../sheet'
import { sideViewsOf } from '../sides'

import './new-sheet-page.sass'

const typedMembers = (names: readonly string[]): string[] =>
  names.map((name) => name.trim()).filter((name) => name !== '')

/** The table of a new sheet: how the game is played, and who plays it. Naming anyone is optional. */
const NewSheetForm: React.FC<{ game: GameDefinition }> = ({ game }) => {
  const translate = useTranslate()
  const goTo = useGoTo()
  const suggestionsId = useId()
  const [variantId, setVariantId] = useState(game.variants[0].id)
  // shortcut: the form opens the fewest sides the game takes and offers no way to add one, add it with the first game whose count varies (skittles).
  const [names, setNames] = useState<readonly (readonly string[])[]>(() =>
    Array.from({ length: game.sides.count.min }, () =>
      Array.from({ length: game.sides.membersMax }, () => '')
    )
  )
  const [knownNames] = useState(readKnownNames)
  const [hasFailed, setHasFailed] = useState(false)

  const { kind } = game.sides
  const memberRanks = Array.from(
    { length: game.sides.membersMax },
    (_, rank) => rank
  )
  const places = sideViewsOf({
    kind,
    sides: names.map(() => ({ members: [] })),
    translate
  })
  const pawns = sideViewsOf({
    kind,
    sides: names.map((members) => ({ members: typedMembers(members) })),
    translate
  })

  const start = (): void => {
    const sides = names.map((members) => ({ members: typedMembers(members) }))
    const sheet = openSheet({
      gameId: game.id,
      id: newId(),
      sides,
      startedAt: nowMs(),
      variantId
    })

    if (writeSheet(sheet).status === 'failure') {
      setHasFailed(true)
      return
    }

    warnOnFailure(
      rememberNames(sides.flatMap((side) => side.members)),
      'The names could not be remembered'
    )
    goTo(sheetPathFor(sheet.id))
  }

  return (
    <Main className='new-sheet-page'>
      <title>{`${translate(game.name)} — ${translate('app.name')}`}</title>
      <PageHead backHref={paths.hub} title={translate(game.name)} />
      <form
        className='table-form'
        onSubmit={(event) => {
          event.preventDefault()
          start()
        }}
      >
        {game.variants.length > 1 && (
          <SegmentedChoice
            aria-label={translate('frame.variant')}
            onChange={setVariantId}
            options={game.variants.map((variant) => ({
              label: translate(variant.label),
              value: variant.id
            }))}
            value={variantId}
          />
        )}
        <ul className='table-sides'>
          {names.map((members, sideIndex) => (
            <li className='table-side' key={places[sideIndex]?.letter}>
              <Pawn
                colour={pawns[sideIndex]?.colour ?? 'red'}
                letter={pawns[sideIndex]?.letter ?? ''}
              />
              <div className='side-members'>
                {memberRanks.map((memberIndex) => (
                  <Fold
                    isOpen={
                      memberIndex === 0 ||
                      (members[memberIndex] ?? '') !== '' ||
                      (members[memberIndex - 1] ?? '').trim() !== ''
                    }
                    key={memberIndex}
                  >
                    <TextField
                      autoComplete='off'
                      label={translate('frame.memberOf', {
                        rank: memberIndex + 1,
                        side: places[sideIndex]?.name ?? ''
                      })}
                      onChange={(typed) =>
                        setNames(
                          names.map((side, index) =>
                            index === sideIndex
                              ? side.with(memberIndex, typed)
                              : side
                          )
                        )
                      }
                      placeholder={translate('frame.member')}
                      suggestionsId={suggestionsId}
                      value={members[memberIndex] ?? ''}
                    />
                  </Fold>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <datalist id={suggestionsId}>
          {knownNames.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <Fold isOpen={hasFailed}>
          <p className='start-failed' role='alert'>
            {hasFailed && translate('frame.startFailed')}
          </p>
        </Fold>
        <Button className='start' type='submit' variant='primary'>
          {translate('frame.start')}
          <GoIcon aria-hidden='true' />
        </Button>
      </form>
    </Main>
  )
}

/** The page a game's mark opens from the hub. */
export const NewSheetPage: React.FC = () => {
  const game = findGame(useGameParam())

  return game === null ? (
    <NotFoundPage />
  ) : (
    <NewSheetForm game={game} key={game.id} />
  )
}
