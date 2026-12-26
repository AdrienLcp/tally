import { figureOf } from '@/presentation/figures'

import { POINTS_DIGITS } from '../ruleset/free-ruleset'

/** Points as they are typed: an optional sign, then digits; empty before the first key. */
export type TypedPoints = string

export const pointsTyped = (typed: TypedPoints): number =>
  typed === '-' ? 0 : Number(typed)

export const typedFrom = (points: number): TypedPoints =>
  points === 0 ? '' : String(points)

export const withDigit = (typed: TypedPoints, digit: number): TypedPoints => {
  const sign = typed.startsWith('-') ? '-' : ''
  const digits = `${typed.slice(sign.length)}${digit}`.replace(/^0+(?=\d)/, '')

  return digits.length > POINTS_DIGITS ? typed : `${sign}${digits}`
}

export const withSignTurned = (typed: TypedPoints): TypedPoints =>
  typed.startsWith('-') ? typed.slice(1) : `-${typed}`

/** The figure being typed, a lone sign waiting for its digits. */
export const typedFigure = (typed: TypedPoints): string =>
  typed === '-' ? figureOf(-1).slice(0, 1) : figureOf(pointsTyped(typed))
