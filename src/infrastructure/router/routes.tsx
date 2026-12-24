import type React from 'react'
import type { RouteObject } from 'react-router'

import { paths } from '@/infrastructure/router/navigation'
import { RootRoute } from '@/infrastructure/router/root-route'

import { ErrorScreen, NotFoundPage } from './route-error'

type RoutedPath = (typeof paths)[keyof typeof paths]

/**
 * Keyed by path, so a path with no page, or a page given twice, fails to
 * compile. Every page is lazy, its loader with it: a route downloads only its
 * own feature. Only this file reads URL params: a loader is handed plain
 * values.
 */
const pageFor = {
  [paths.backup]: async () => ({
    Component: (await import('@/features/backup/backup-page')).BackupPage
  }),
  [paths.draw]: async () => ({
    Component: (await import('@/features/draw/presentation/draw-page')).DrawPage
  }),
  [paths.hub]: async () => {
    const [{ HubPage }, { hubLoader }] = await Promise.all([
      import('@/features/hub/hub-page'),
      import('@/features/hub/hub-loader')
    ])

    return { Component: HubPage, loader: hubLoader }
  },
  [paths.legal]: async () => ({
    Component: (await import('@/features/legal/legal-page')).LegalPage
  }),
  [paths.newSheet]: async () => ({
    Component: (
      await import('@/features/sheet-frame/presentation/new-sheet-page')
    ).NewSheetPage
  }),
  [paths.sheet]: async () => {
    const [{ SheetPage }, { sheetLoader }] = await Promise.all([
      import('@/features/sheet-frame/presentation/sheet-page'),
      import('@/features/sheet-frame/sheet-loader')
    ])

    return {
      Component: SheetPage,
      loader: ({ params }) => sheetLoader(params.sheetId ?? '')
    }
  },
  [paths.sheetDraw]: async () => {
    const [{ SheetDrawPage }, { sheetDrawLoader }] = await Promise.all([
      import('@/features/draw/presentation/draw-page'),
      import('@/features/draw/sheet-draw-loader')
    ])

    return {
      Component: SheetDrawPage,
      loader: ({ params }) => sheetDrawLoader(params.sheetId ?? '')
    }
  }
} satisfies Record<RoutedPath, RouteObject['lazy']>

/** The app renders in the browser only: nothing to show while the first lazy page loads. */
const BlankWhileFirstPageLoads: React.FC = () => null

export const routes: RouteObject[] = [
  {
    Component: RootRoute,
    children: [
      ...Object.values(paths).map((path) => ({
        lazy: pageFor[path],
        path
      })),
      { Component: NotFoundPage, path: '*' }
    ],
    ErrorBoundary: ErrorScreen,
    HydrateFallback: BlankWhileFirstPageLoads
  }
]
