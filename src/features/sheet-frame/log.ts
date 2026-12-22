import { Result } from '@adrienlcp/result'

import type { Ruleset, Table } from './ruleset'

/**
 * One entry of a sheet's log, under the number it keeps while the entries
 * around it are corrected or taken back.
 */
export type LoggedEntry<Entry> = {
  readonly entry: Entry
  readonly id: number
}

type Rules<Entry, Standing, Refusal extends string> = {
  readonly ruleset: Ruleset<Entry, Standing, Refusal>
  readonly table: Table
}

type Log<Entry, Standing, Refusal extends string> = Rules<
  Entry,
  Standing,
  Refusal
> & {
  readonly entries: readonly LoggedEntry<Entry>[]
}

/** A log the rules hold from its first entry to its last. */
type HeldLog<Entry, Refusal> = Result<
  { readonly entries: readonly LoggedEntry<Entry>[] },
  Refusal
>

/**
 * The standing after each entry, in the log's order: the score is never
 * stored, it is this fold, run again on every read. The first entry the rules
 * refuse stops it.
 */
export const standingsAfter = <Entry, Standing, Refusal extends string>({
  entries,
  ruleset,
  table
}: Log<Entry, Standing, Refusal>): Result<
  { readonly standings: readonly Standing[] },
  Refusal
> => {
  const standings: Standing[] = []
  let standing = ruleset.begin(table)

  for (const { entry } of entries) {
    const written = ruleset.write(standing, entry)

    if (written.status === 'failure') {
      return written
    }

    standing = written.data.standing
    standings.push(standing)
  }

  return Result.success({ standings })
}

/** The standing now: after the last entry, or of the blank sheet. */
export const standingNow = <Entry, Standing, Refusal extends string>({
  ruleset,
  standings,
  table
}: Rules<Entry, Standing, Refusal> & {
  readonly standings: readonly Standing[]
}): Standing => standings.at(-1) ?? ruleset.begin(table)

const heldBy = <Entry, Standing, Refusal extends string>(
  rules: Rules<Entry, Standing, Refusal>,
  entries: readonly LoggedEntry<Entry>[]
): HeldLog<Entry, Refusal> => {
  const replayed = standingsAfter({ ...rules, entries })

  return replayed.status === 'failure' ? replayed : Result.success({ entries })
}

/** The log with `entry` written at its end. */
export const withEntryAdded = <Entry, Standing, Refusal extends string>({
  entries,
  entry,
  ...rules
}: Log<Entry, Standing, Refusal> & {
  readonly entry: Entry
}): HeldLog<Entry, Refusal> =>
  heldBy(rules, [
    ...entries,
    { entry, id: Math.max(0, ...entries.map((logged) => logged.id)) + 1 }
  ])

/**
 * The log with the entry numbered `id` rewritten. Every entry after it is
 * counted again, so the score is the one of a log written right from the
 * start; a correction that makes a later entry break the rules is refused.
 */
export const withEntryCorrected = <Entry, Standing, Refusal extends string>({
  entries,
  entry,
  id,
  ...rules
}: Log<Entry, Standing, Refusal> & {
  readonly entry: Entry
  readonly id: number
}): HeldLog<Entry, Refusal> =>
  heldBy(
    rules,
    entries.map((logged) => (logged.id === id ? { entry, id } : logged))
  )

/** The log without the entry numbered `id`, the entries after it counted again. */
export const withEntryTakenBack = <Entry, Standing, Refusal extends string>({
  entries,
  id,
  ...rules
}: Log<Entry, Standing, Refusal> & {
  readonly id: number
}): HeldLog<Entry, Refusal> =>
  heldBy(
    rules,
    entries.filter((logged) => logged.id !== id)
  )
