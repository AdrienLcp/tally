/** How many names the device keeps to offer again. */
const KNOWN_NAMES_LIMIT = 40

const sameName = (one: string, other: string): boolean =>
  one.localeCompare(other, undefined, { sensitivity: 'base' }) === 0

/**
 * The names the device offers on the next sheet: the ones just typed first,
 * each kept once whatever its capitals or accents were, the oldest dropped
 * past the limit.
 */
export const withNamesRemembered = ({
  known,
  typed
}: {
  known: readonly string[]
  typed: readonly string[]
}): string[] =>
  [...typed, ...known]
    .filter(
      (name, index, names) =>
        names.findIndex((earlier) => sameName(earlier, name)) === index
    )
    .slice(0, KNOWN_NAMES_LIMIT)
