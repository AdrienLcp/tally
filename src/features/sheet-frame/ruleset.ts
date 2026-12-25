import type { Result } from '@adrienlcp/result'

/** What a ruleset is told of the table before the first entry. */
export type Table = {
  /** How many sides hold a score: two teams, five players. */
  readonly sideCount: number
  /** The choice made for each of the game's options, by option id. */
  readonly options: Readonly<Record<string, string>>
  readonly variantId: string
}

/** What every sheet shows, whatever its game. */
export type Scores = {
  /** Each side's total, in the order of the sheet's sides. */
  readonly totals: readonly number[]
  /**
   * The sides the score makes winners, once it decides the game. `null` while
   * the game is still played — for good in a game only the table ends.
   */
  readonly winners: readonly number[] | null
}

/**
 * A game's scoring rules, as a fold over a sheet's entries. `Standing` is
 * whatever the game remembers between two entries — the totals at pétanque,
 * the misses in a row at skittles, the filled cells at yams — and nothing
 * outside the game reads it but through `scoresOf`.
 */
export type Ruleset<Entry, Standing, Refusal extends string> = {
  /** The standing of a sheet nothing is written on yet. */
  readonly begin: (table: Table) => Standing
  /**
   * The standing one entry on, or why the rules refuse the entry. Wrapped so
   * the success arm stays known while `Standing` is still generic.
   */
  readonly write: (
    standing: Standing,
    entry: Entry
  ) => Result<{ readonly standing: Standing }, Refusal>
  readonly scoresOf: (standing: Standing) => Scores
}
