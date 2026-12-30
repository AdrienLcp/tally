import type React from 'react'

import { reloadPage } from '@/infrastructure/browser'
import { AppShell } from '@/presentation/app-shell'
import { Button } from '@/presentation/components/button'
import { Link } from '@/presentation/components/link'
import { Main } from '@/presentation/components/main'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { paths, useCurrentPath, useRouteFailure } from './navigation'

import './route-error.sass'

/**
 * The root route's error boundary. It replaces the whole root route, so it
 * draws its own shell; without the router's link provider, the way back is a
 * full page load, which is also what clears a half-broken state.
 */
export const ErrorScreen: React.FC = () => {
  const translate = useTranslate()
  const reason = useRouteFailure()

  return (
    <AppShell>
      <Main className='route-error'>
        <title>{`${translate('crash.title')} — ${translate('app.name')}`}</title>
        <h1 className='route-error-title'>{translate('crash.title')}</h1>
        <p>
          <code>{reason}</code>
        </p>
        <Button onPress={reloadPage} variant='primary'>
          {translate('crash.reload')}
        </Button>
        <Link href={paths.hub} variant='quiet'>
          {translate('notFound.toHub')}
        </Link>
      </Main>
    </AppShell>
  )
}

/** An address no route owns, or a sheet the device no longer holds: said plainly, never rerouted. */
export const NotFoundPage: React.FC = () => {
  const translate = useTranslate()
  const path = useCurrentPath()

  return (
    <Main className='route-error'>
      <title>{`${translate('notFound.title')} — ${translate('app.name')}`}</title>
      <h1 className='route-error-title'>{translate('notFound.title')}</h1>
      <p>
        <code>{path}</code>
      </p>
      <Link href={paths.hub} variant='primary'>
        {translate('notFound.toHub')}
      </Link>
    </Main>
  )
}
