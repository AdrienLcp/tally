import {
  generatePath,
  isRouteErrorResponse,
  type PathParam,
  useLoaderData,
  useLocation,
  useNavigate,
  useParams,
  useRouteError
} from 'react-router'

/** Every address the app answers. */
export const paths = {
  backup: '/backup',
  draw: '/draw',
  hub: '/',
  legal: '/legal',
  newSheet: '/new/:game',
  sheet: '/sheets/:sheetId',
  sheetDraw: '/sheets/:sheetId/draw'
} as const

const pathFor = <Path extends string>(
  path: Path,
  params: Record<PathParam<Path>, string>
): string => generatePath<string>(path, params)

export const newSheetPathFor = (gameId: string): string =>
  pathFor(paths.newSheet, { game: gameId })

export const sheetPathFor = (sheetId: string): string =>
  pathFor(paths.sheet, { sheetId })

/** The draw between the players of a sheet. */
export const sheetDrawPathFor = (sheetId: string): string =>
  pathFor(paths.sheetDraw, { sheetId })

/** The game a new sheet is asked for, as the address spells it. */
export const useGameParam = (): string =>
  useParams<PathParam<typeof paths.newSheet>>().game ?? ''

/** The address asked for, as the router matched it. */
export const useCurrentPath = (): string => useLocation().pathname

/**
 * What a route's loader resolved; each feature pairs it with its own hook,
 * typed with the resolved value — `useRouteData<SheetLoaderData>()` — never the
 * loader: react-router reads a loader's type as a server's and strips the
 * functions a client loader hands over.
 */
export { useLoaderData as useRouteData }

/**
 * A navigation superseded by the next one rejects with `AbortError`:
 * expected control flow, not a failure.
 */
export const ignoreSupersededNavigation = (error: unknown): void => {
  if (error instanceof Error && error.name === 'AbortError') {
    return
  }

  throw error
}

/** Moves to another page after an action, not on a link: a sheet just opened. */
export const useGoTo = (): ((path: string) => void) => {
  const navigate = useNavigate()

  return (path) => {
    void Promise.resolve(navigate(path)).catch(ignoreSupersededNavigation)
  }
}

/** What broke, in one line: shown so it can be reported. */
export const useRouteFailure = (): string => {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return `${error.status} ${error.statusText}`.trim()
  }

  return error instanceof Error ? error.message : String(error)
}
