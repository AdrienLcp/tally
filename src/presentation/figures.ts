/** The sign a figure below zero is written with: as wide as a plus, unlike a hyphen. */
const MINUS = '\u2212'

/** A total as a sheet writes it: « 262 », « −263 ». */
export const figureOf = (value: number): string =>
  value < 0 ? `${MINUS}${-value}` : String(value)

/** What a deal gives or takes, its sign always written: « +172 », « −86 ». */
export const takeOf = (value: number): string =>
  value > 0 ? `+${value}` : figureOf(value)
