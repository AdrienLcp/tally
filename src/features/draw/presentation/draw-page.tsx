import { classNames } from '@adrienlcp/react'
import type React from 'react'
import { startTransition, useState, ViewTransition } from 'react'

import { takesSeveralFingers } from '@/infrastructure/browser'
import { warnOnFailure } from '@/infrastructure/diagnostics'
import {
  paths,
  sheetPathFor,
  useRouteData
} from '@/infrastructure/router/navigation'
import { NotFoundPage } from '@/infrastructure/router/route-error'
import { rememberNames } from '@/infrastructure/storage/names-storage'
import { writeSheet } from '@/infrastructure/storage/sheet-storage'
import { Fold } from '@/presentation/components/fold'
import { Main } from '@/presentation/components/main'
import { PageHead } from '@/presentation/components/page-head'
import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import {
  DRAW_KINDS,
  type DrawKind,
  type DrawOutcome,
  fewestParticipants
} from '../draw'
import {
  firstDrawOf,
  namesMaxOf,
  namesOf,
  type SheetTable,
  withDrawKept
} from '../sheet-draw'
import type { SheetDrawLoaderData } from '../sheet-draw-loader'
import { FingerDraw } from './finger-draw'
import { NameDraw } from './name-draw'

import './draw-page.sass'

const TEAM_COUNTS = [2, 3, 4]

/** How many names a draw of its own takes: a long table of skittles. */
const NAMES_MAX = 12

const useSheetDrawData = () => useRouteData<SheetDrawLoaderData>()

/**
 * The draw: what it gives, then the fingers or the names it is between. From
 * a sheet it opens on the sheet's own names and teams, and the sheet keeps what
 * was drawn.
 */
const Draw: React.FC<{ opened: SheetTable | null }> = ({ opened }) => {
  const translate = useTranslate()
  // The sheet as the draws leave it: the teams first, then who deals.
  const [table, setTable] = useState(opened)
  const sheetNames = table === null ? [] : namesOf(table.sheet)
  const namesMax = table === null ? NAMES_MAX : namesMaxOf(table)
  const [kind, setKind] = useState<DrawKind>(
    opened === null ? 'one' : firstDrawOf(opened.game)
  )
  const [chosenTeamCount, setChosenTeamCount] = useState(TEAM_COUNTS[0] ?? 2)
  const [names, setNames] = useState<readonly string[]>(() =>
    Array.from({ length: namesMax }, (_, rank) => sheetNames[rank] ?? '')
  )
  const teamCount = table?.sheet.sides.length ?? chosenTeamCount
  // The app decides when it can: the names of a sheet's players, or a screen no finger rests on.
  const [isByNames, setIsByNames] = useState(
    sheetNames.length >= fewestParticipants({ kind, teamCount }) ||
      !takesSeveralFingers()
  )
  const [hasSaveFailed, setHasSaveFailed] = useState(false)

  const doneHref = table === null ? paths.hub : sheetPathFor(table.sheet.id)

  const keepDrawn = (drawn: {
    names: string[]
    outcome: DrawOutcome
  }): void => {
    warnOnFailure(
      rememberNames(drawn.names),
      'The names could not be remembered'
    )

    const kept = table === null ? null : withDrawKept({ ...drawn, table })

    if (table !== null && kept !== null) {
      setTable({ ...table, sheet: kept })
      setHasSaveFailed(writeSheet(kept).status === 'failure')
    }
  }

  return (
    <Main className={classNames('draw-page', !isByNames && 'one-screen')}>
      <title>{`${translate('draw.title')} — ${translate('app.name')}`}</title>
      <PageHead backHref={doneHref} title={translate('draw.title')} />
      <div>
        <SegmentedChoice
          aria-label={translate('draw.kind.label')}
          layout='grid'
          onChange={(picked) => startTransition(() => setKind(picked))}
          options={DRAW_KINDS.map((offered) => ({
            label: translate(`draw.kind.${offered}`),
            value: offered
          }))}
          value={kind}
        />
        <Fold isOpen={kind === 'teams' && table === null}>
          <SegmentedChoice
            aria-label={translate('draw.teamCount.label')}
            className='team-counts'
            onChange={(picked) =>
              startTransition(() => setChosenTeamCount(Number(picked)))
            }
            options={TEAM_COUNTS.map((count) => ({
              label: translate('draw.teamCount.option', { count }),
              value: String(count)
            }))}
            value={String(chosenTeamCount)}
          />
        </Fold>
        <Fold isOpen={hasSaveFailed}>
          <p className='save-failed' role='alert'>
            {hasSaveFailed && translate('frame.startFailed')}
          </p>
        </Fold>
      </div>
      <ViewTransition
        default='none'
        enter='auto'
        exit='auto'
        key={`${isByNames ? 'names' : 'fingers'}-${kind}-${teamCount}`}
      >
        {isByNames ? (
          <NameDraw
            doneHref={doneHref}
            kind={kind}
            names={names}
            onByFingers={() => startTransition(() => setIsByNames(false))}
            onDrawn={keepDrawn}
            onNamesChange={setNames}
            teamCount={teamCount}
          />
        ) : (
          <FingerDraw
            doneHref={doneHref}
            kind={kind}
            onByNames={() => startTransition(() => setIsByNames(true))}
            teamCount={teamCount}
          />
        )}
      </ViewTransition>
    </Main>
  )
}

/** The draw on its own, opened from the hub. */
export const DrawPage: React.FC = () => <Draw opened={null} />

/** The draw between the players of a sheet, opened from it. */
export const SheetDrawPage: React.FC = () => {
  const data = useSheetDrawData()

  return data.status === 'missing' ? (
    <NotFoundPage />
  ) : (
    <Draw key={data.table.sheet.id} opened={data.table} />
  )
}
