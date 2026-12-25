import { Result } from '@adrienlcp/result'
import { describe, expect, it } from 'vitest'

import { standingsAfter } from '@/features/sheet-frame/log'

import {
  type PetanqueEnd,
  type PetanqueVariantId,
  petanqueEndSchema,
  petanqueRuleset
} from './petanque-ruleset'

const A = 0
const B = 1

const end = (side: number, points: number): PetanqueEnd => ({ points, side })

/** The nine ends of the example game (`docs/games/petanque.md`): 9–7. */
const NINE_ENDS = [
  end(A, 2),
  end(B, 1),
  end(B, 3),
  end(A, 1),
  end(A, 3),
  end(B, 2),
  end(A, 1),
  end(B, 1),
  end(A, 2)
]

/** The four that finish it: 13–10. */
const LAST_ENDS = [end(B, 2), end(A, 3), end(B, 1), end(A, 1)]

const play = (
  ends: readonly PetanqueEnd[],
  variantId: PetanqueVariantId = 'to-13'
) =>
  standingsAfter({
    entries: ends.map((entry, index) => ({ entry, id: index + 1 })),
    ruleset: petanqueRuleset,
    table: { options: {}, sideCount: 2, variantId }
  })

const scoresAfter = (ends: readonly PetanqueEnd[]) => {
  const played = play(ends)

  return played.status === 'success'
    ? played.data.standings.map((standing) => standing.totals.join('–'))
    : played.error
}

const winnersAfter = (
  ends: readonly PetanqueEnd[],
  variantId?: PetanqueVariantId
) => {
  const played = play(ends, variantId)
  const last = played.status === 'success' ? played.data.standings.at(-1) : null

  return last === null || last === undefined
    ? 'no standing'
    : petanqueRuleset.scoresOf(last).winners
}

describe('pétanque', () => {
  it('[petanque] counts the example game end by end', () => {
    expect(scoresAfter(NINE_ENDS)).toEqual([
      '2–0',
      '2–1',
      '2–4',
      '3–4',
      '6–4',
      '6–6',
      '7–6',
      '7–7',
      '9–7'
    ])
  })

  it('[petanque] names no winner while no team has 13 points', () => {
    expect(winnersAfter(NINE_ENDS)).toBeNull()
  })

  it('[petanque] gives the game to the team that reaches 13', () => {
    const whole = [...NINE_ENDS, ...LAST_ENDS]

    expect(scoresAfter(whole).at(-1)).toBe('13–10')
    expect(winnersAfter(whole)).toEqual([A])
  })

  it('[petanque] plays the short game to 11', () => {
    const elevenToTwo = [end(B, 2), end(A, 5), end(A, 6)]

    expect(winnersAfter(elevenToTwo, 'to-11')).toEqual([A])
    expect(winnersAfter(elevenToTwo, 'to-13')).toBeNull()
  })

  it('[petanque] refuses an end that would take a team past 13', () => {
    expect(play([...NINE_ENDS, end(A, 5)])).toEqual(
      Result.failure('past_target')
    )
  })

  it('[petanque] refuses an end once the game is over', () => {
    expect(play([...NINE_ENDS, ...LAST_ENDS, end(B, 1)])).toEqual(
      Result.failure('game_over')
    )
  })

  it('[petanque] refuses an end of no point, or of more boules than a team holds', () => {
    expect(play([end(A, 0)])).toEqual(Result.failure('not_a_count'))
    expect(play([end(A, 7)])).toEqual(Result.failure('not_a_count'))
  })

  it('[petanque] refuses an end for a team the sheet does not hold', () => {
    expect(play([end(2, 1)])).toEqual(Result.failure('unknown_side'))
  })

  it('[petanque] reads back only an end the rules could hold', () => {
    expect(petanqueEndSchema.safeParse({ points: 3, side: 1 }).success).toBe(
      true
    )
    expect(petanqueEndSchema.safeParse({ points: 7, side: 0 }).success).toBe(
      false
    )
    expect(petanqueEndSchema.safeParse({ points: '3', side: 0 }).success).toBe(
      false
    )
  })
})
