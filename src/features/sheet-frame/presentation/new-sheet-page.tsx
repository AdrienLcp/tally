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
import { IconButton } from '@/presentation/components/icon-button'
import { AddIcon, GoIcon, RemoveIcon } from '@/presentation/components/icons'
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
import { EntryField } from './entry-field'

import './new-sheet-page.sass'

const typedMembers = (names: readonly string[]): string[] =>
  names.map((name) => name.trim()).filter((name) => name !== '')

/** A side on the form. One taken off folds away and stays, out of the table. */
type FormSide = {
  readonly id: number
  readonly isGone: boolean
  /** Added since the form opened: it unfolds. */
  readonly isNew: boolean
  readonly names: readonly string[]
}

/** The table of a new sheet: how the game is played, and who plays it. Naming anyone is optional. */
const NewSheetForm: React.FC<{ game: GameDefinition }> = ({ game }) => {
  const translate = useTranslate()
  const goTo = useGoTo()
  const suggestionsId = useId()
  const [variantId, setVariantId] = useState(game.variants[0]?.id ?? '')
  const [options, setOptions] = useState<Readonly<Record<string, string>>>(() =>
    Object.fromEntries(
      (game.options ?? []).map(({ choices, id }) => [id, choices[0].id])
    )
  )
  const blankNames = Array.from({ length: game.sides.membersMax }, () => '')
  const [formSides, setFormSides] = useState<readonly FormSide[]>(() =>
    Array.from({ length: game.sides.count.usual }, (_, id) => ({
      id,
      isGone: false,
      isNew: false,
      names: blankNames
    }))
  )
  const [knownNames] = useState(readKnownNames)
  const [hasFailed, setHasFailed] = useState(false)

  const { count, kind } = game.sides
  const seated = formSides.filter((side) => !side.isGone)
  const sides = seated.map(({ names }) => ({ members: typedMembers(names) }))
  const places = sideViewsOf({
    kind,
    sides: seated.map(() => ({ members: [] })),
    translate
  })
  const pawns = sideViewsOf({ kind, sides, translate })

  const change = (id: number, changed: Partial<FormSide>): void =>
    setFormSides(
      formSides.map((side) => (side.id === id ? { ...side, ...changed } : side))
    )

  const start = (): void => {
    const sheet = openSheet({
      gameId: game.id,
      id: newId(),
      ...(game.options !== undefined && { options }),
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
        <div className='table-seats'>
          <ul className='table-sides'>
            {formSides.map(({ id, isGone, isNew, names }) => {
              const place = seated.findIndex((side) => side.id === id)
              const sideName = places[place]?.name ?? ''

              return (
                <li data-new={isNew ? '' : undefined} key={id}>
                  <Fold isOpen={!isGone}>
                    <div className='table-side'>
                      <Pawn
                        colour={pawns[place]?.colour ?? 'red'}
                        letter={pawns[place]?.letter ?? ''}
                      />
                      <div className='side-members'>
                        {[...names.entries()].map(([rank, name]) => (
                          <Fold
                            isOpen={
                              rank === 0 ||
                              name !== '' ||
                              (names[rank - 1] ?? '').trim() !== ''
                            }
                            key={rank}
                          >
                            <TextField
                              autoComplete='off'
                              label={translate('frame.memberOf', {
                                rank: rank + 1,
                                side: sideName
                              })}
                              onChange={(typed) =>
                                change(id, { names: names.with(rank, typed) })
                              }
                              placeholder={translate('frame.member')}
                              suggestionsId={suggestionsId}
                              value={name}
                            />
                          </Fold>
                        ))}
                      </div>
                      {count.max > count.min && (
                        <IconButton
                          isDisabled={seated.length <= count.min}
                          label={translate('frame.sides.remove', {
                            side: sideName
                          })}
                          onPress={() => change(id, { isGone: true })}
                          tone='soft'
                        >
                          <RemoveIcon aria-hidden='true' />
                        </IconButton>
                      )}
                    </div>
                  </Fold>
                </li>
              )
            })}
          </ul>
          <Fold isOpen={seated.length < count.max}>
            <Button
              className='add-side'
              onPress={() =>
                setFormSides([
                  ...formSides,
                  {
                    id: formSides.length,
                    isGone: false,
                    isNew: true,
                    names: blankNames
                  }
                ])
              }
              variant='small'
            >
              <AddIcon aria-hidden='true' />
              {translate('frame.sides.add')}
            </Button>
          </Fold>
        </div>
        <datalist id={suggestionsId}>
          {knownNames.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        {game.options?.map(({ choices, id, label }) => (
          <EntryField key={id} label={translate(label)}>
            <SegmentedChoice
              aria-label={translate(label)}
              onChange={(choice) => setOptions({ ...options, [id]: choice })}
              options={choices.map((choice) => ({
                label: translate(choice.label),
                value: choice.id
              }))}
              value={options[id] ?? choices[0].id}
            />
          </EntryField>
        ))}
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
