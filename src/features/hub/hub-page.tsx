import type React from 'react'
import { useId } from 'react'

import { GAMES } from '@/features/sheet-frame/game-registry'
import { sideViewsOf } from '@/features/sheet-frame/sides'
import { useUpdateAtRest } from '@/infrastructure/pwa/app-update'
import {
  newSheetPathFor,
  paths,
  sheetPathFor,
  useRouteData
} from '@/infrastructure/router/navigation'
import { GoIcon } from '@/presentation/components/icons'
import { Link } from '@/presentation/components/link'
import { Main } from '@/presentation/components/main'
import { Pawn } from '@/presentation/components/pawn'
import { figureOf } from '@/presentation/figures'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { LanguageSwitch } from '@/presentation/language-switch'
import { ThemeSwitch } from '@/presentation/theme-switch'

import { BrandMark } from './brand-mark'
import { DrawMark } from './draw-mark'
import type { HubLoaderData, ResumableSheet } from './hub-loader'

import './hub-page.sass'

const useHubData = () => useRouteData<HubLoaderData>()

/** A sheet left mid-game: its score as it stands, and the way back to it. */
const ResumePanel: React.FC<ResumableSheet> = ({
  entryCount,
  game,
  sheet,
  totals
}) => {
  const translate = useTranslate()
  const titleId = useId()
  const sides = sideViewsOf({
    kind: game.sides.kind,
    sides: sheet.sides,
    translate
  })

  return (
    <section aria-labelledby={titleId} className='resume-panel'>
      <div className='resume-head'>
        <h2 className='resume-game' id={titleId}>
          {translate(game.name)}
        </h2>
        <p className='resume-length'>
          {game.entryCount({ count: entryCount, translate })}
        </p>
      </div>
      <ul className='resume-sides'>
        {[...sides.entries()].map(([place, side]) => (
          <li key={place}>
            <Pawn colour={side.colour} letter={side.letter} />
            <span className='resume-name'>{side.name}</span>
            <span className='resume-total'>{figureOf(totals[place] ?? 0)}</span>
          </li>
        ))}
      </ul>
      <Link href={sheetPathFor(sheet.id)} variant='primary'>
        {translate('hub.resume')}
        <GoIcon aria-hidden='true' />
      </Link>
    </section>
  )
}

/** Where the app opens: the sheets to resume, then a new sheet of each game. */
export const HubPage: React.FC = () => {
  const translate = useTranslate()
  const newSheetTitleId = useId()
  const { resumable } = useHubData()
  useUpdateAtRest()

  return (
    <Main className='hub-page'>
      <title>{translate('app.name')}</title>
      <header className='brand'>
        <BrandMark />
        <h1 className='app-name'>{translate('app.name')}</h1>
      </header>

      {resumable.map((resumableSheet) => (
        <ResumePanel key={resumableSheet.sheet.id} {...resumableSheet} />
      ))}

      <section aria-labelledby={newSheetTitleId}>
        <h2 className='games-title' id={newSheetTitleId}>
          {translate('hub.newSheet')}
        </h2>
        <ul className='games'>
          {GAMES.map((game) => (
            <li key={game.id}>
              <Link className='game' href={newSheetPathFor(game.id)}>
                <game.Mark />
                {translate(game.name)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Link className='draw-link' href={paths.draw}>
        <DrawMark />
        {translate('draw.title')}
        <GoIcon aria-hidden='true' />
      </Link>

      <div className='device-choices'>
        <ThemeSwitch />
        <LanguageSwitch />
      </div>
    </Main>
  )
}
