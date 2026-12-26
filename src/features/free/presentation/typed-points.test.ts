import { expect, it } from 'vitest'

import {
  pointsTyped,
  typedFigure,
  typedFrom,
  withDigit,
  withSignTurned
} from './typed-points'

const type = (digits: readonly number[], from = '') =>
  digits.reduce(withDigit, from)

it('[free] types a count digit by digit, five at most, with no leading zero', () => {
  expect(type([1, 2, 0])).toBe('120')
  expect(type([0, 0, 7])).toBe('7')
  expect(type([1, 2, 3, 4, 5, 6])).toBe('12345')
})

it('[free] turns the sign before or after the digits', () => {
  expect(pointsTyped(type([1, 5], withSignTurned('')))).toBe(-15)
  expect(withSignTurned('-15')).toBe('15')
  expect(pointsTyped('-')).toBe(0)
})

it('[free] writes the figure with its minus sign', () => {
  expect(['', '-', '-15', '8'].map(typedFigure)).toEqual([
    '0',
    '\u2212',
    '\u221215',
    '8'
  ])
  expect(typedFrom(-4)).toBe('-4')
  expect(typedFrom(0)).toBe('')
})
