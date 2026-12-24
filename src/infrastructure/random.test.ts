import { describe, expect, it } from 'vitest'

import { randomBelow, wholeBelow } from './random'

const LAST_WORD = 2 ** 32 - 1

const wordsInTurn = (words: readonly number[]): (() => number) => {
  const left = [...words]

  return () => left.shift() ?? 0
}

describe('a whole number below a bound', () => {
  it('[random] is the word’s remainder', () => {
    expect(wholeBelow({ bound: 5, nextWord: wordsInTurn([13]) })).toBe(3)
  })

  it('[random] throws away a word that would favour the low numbers', () => {
    // 2³² words shared between 3 leave one over: the last word.
    expect(
      wholeBelow({ bound: 3, nextWord: wordsInTurn([LAST_WORD, 5]) })
    ).toBe(2)
  })

  it('[random] keeps the last word a bound shares evenly', () => {
    expect(wholeBelow({ bound: 4, nextWord: wordsInTurn([LAST_WORD]) })).toBe(3)
  })

  it('[random] stays below its bound with the browser’s own chance', () => {
    const drawn = Array.from({ length: 200 }, () => randomBelow(5))

    expect(drawn.every((value) => Number.isInteger(value))).toBe(true)
    expect(Math.min(...drawn)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...drawn)).toBeLessThan(5)
  })
})
