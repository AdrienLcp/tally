import { describe, expect, it } from 'vitest'

import {
  type Chance,
  draw,
  drawOne,
  drawOrder,
  drawTeams,
  fewestParticipants
} from './draw'

/** Answers each ask with the next number, and keeps the bounds it was asked under. */
const scriptedChance = (answers: readonly number[]) => {
  const left = [...answers]
  const bounds: number[] = []
  const random: Chance = (bound) => {
    bounds.push(bound)

    return left.shift() ?? 0
  }

  return { bounds, random }
}

/** A fixed, even source: the same draws on every run (mulberry32). */
const seededChance = (seed: number): Chance => {
  let state = seed

  return (bound) => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed

    return Math.floor((((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32) * bound)
  }
}

const DRAWS = 30_000

/** How far from an even share a count may stand over that many draws. */
const EVEN_SHARE_MARGIN = 0.05

/** Each of `size` participants is picked about `share` times. */
const expectEvenShares = ({
  picks,
  share,
  size
}: {
  picks: readonly number[]
  share: number
  size: number
}): void => {
  for (let participant = 0; participant < size; participant += 1) {
    const count = picks.filter((pick) => pick === participant).length

    expect(Math.abs(count - share) / share).toBeLessThan(EVEN_SHARE_MARGIN)
  }
}

const manyDraws = <Drawn>(drawOnce: () => Drawn): Drawn[] =>
  Array.from({ length: DRAWS }, drawOnce)

describe('one participant', () => {
  it('[draw] is the one chance names among those who drew', () => {
    const { bounds, random } = scriptedChance([3])

    expect(drawOne({ count: 5, random })).toBe(3)
    expect(bounds).toEqual([5])
  })

  it('[draw] comes out about as often for each of five', () => {
    const random = seededChance(1)
    const picks = manyDraws(() => drawOne({ count: 5, random }))

    expectEvenShares({ picks, share: DRAWS / 5, size: 5 })
  })
})

describe('an order', () => {
  it('[draw] takes each place from those still to place', () => {
    // Of 0 1 2 3: the third, then of 0 1 3 the first, of 1 3 the second, then 1.
    const { bounds, random } = scriptedChance([2, 0, 1, 0])

    expect(drawOrder({ count: 4, random })).toEqual([2, 0, 3, 1])
    expect(bounds).toEqual([4, 3, 2, 1])
  })

  it('[draw] puts each of four first, and last, about as often', () => {
    const random = seededChance(2)
    const orders = manyDraws(() => drawOrder({ count: 4, random }))

    expectEvenShares({
      picks: orders.flatMap((order) => order.slice(0, 1)),
      share: DRAWS / 4,
      size: 4
    })
    expectEvenShares({
      picks: orders.flatMap((order) => order.slice(3)),
      share: DRAWS / 4,
      size: 4
    })
  })
})

describe('teams', () => {
  it('[draw] deals the drawn order round the teams', () => {
    // The order 2 0 3 1 dealt in two: 2 and 3, then 0 and 1.
    const { random } = scriptedChance([2, 0, 1, 0])

    expect(drawTeams({ count: 4, random, teamCount: 2 })).toEqual([
      [2, 3],
      [0, 1]
    ])
  })

  it('[draw] gives the first teams one more when the count does not divide', () => {
    const sizesOf = (count: number, teamCount: number): number[] =>
      drawTeams({ count, random: seededChance(3), teamCount }).map(
        (team) => team.length
      )

    expect(sizesOf(5, 2)).toEqual([3, 2])
    expect(sizesOf(7, 3)).toEqual([3, 2, 2])
    expect(sizesOf(8, 3)).toEqual([3, 3, 2])
  })

  it('[draw] puts every participant in one team, once', () => {
    const teams = drawTeams({ count: 7, random: seededChance(4), teamCount: 3 })

    expect(teams.flat().toSorted((one, other) => one - other)).toEqual([
      0, 1, 2, 3, 4, 5, 6
    ])
  })

  it('[draw] puts each of five in the larger team about as often', () => {
    const random = seededChance(5)
    const largerTeams = manyDraws(
      () => drawTeams({ count: 5, random, teamCount: 2 })[0] ?? []
    )

    expectEvenShares({
      picks: largerTeams.flat(),
      share: (DRAWS * 3) / 5,
      size: 5
    })
  })
})

describe('a draw', () => {
  it('[draw] names who starts and who deals the same way', () => {
    expect(
      draw({ count: 3, kind: 'starter', random: () => 1, teamCount: 2 })
    ).toEqual({ chosen: 1, kind: 'starter' })
    expect(
      draw({ count: 3, kind: 'dealer', random: () => 2, teamCount: 2 })
    ).toEqual({ chosen: 2, kind: 'dealer' })
  })

  it('[draw] gives an order, or as many teams as asked', () => {
    expect(
      draw({ count: 3, kind: 'order', random: () => 0, teamCount: 2 })
    ).toEqual({ kind: 'order', order: [0, 1, 2] })
    expect(
      draw({ count: 3, kind: 'teams', random: () => 0, teamCount: 3 })
    ).toEqual({ kind: 'teams', teams: [[0], [1], [2]] })
  })

  it('[draw] needs two participants, or one a team', () => {
    expect(fewestParticipants({ kind: 'starter', teamCount: 4 })).toBe(2)
    expect(fewestParticipants({ kind: 'order', teamCount: 4 })).toBe(2)
    expect(fewestParticipants({ kind: 'teams', teamCount: 2 })).toBe(2)
    expect(fewestParticipants({ kind: 'teams', teamCount: 4 })).toBe(4)
  })
})
