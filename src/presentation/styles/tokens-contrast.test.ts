import { readFileSync } from 'node:fs'

import {
  type ContrastPair,
  findContrastFailures,
  WCAG_AA
} from '@adrienlcp/styles/contrast'
import { expect, it } from 'vitest'

const TOKENS = readFileSync(new URL('_tokens.sass', import.meta.url), 'utf8')

const SURFACES = [
  '--ground',
  '--surface',
  '--surface-strong',
  '--surface-press',
  '--float'
]

/** Where a pawn stands: the page, and a panel laid on it. */
const PAWN_GROUNDS = ['--ground', '--surface']

/** A pawn's head and the ink of the initial written on it. */
const PAWN_INKS = {
  '--blue': '--on-pawn',
  '--green': '--on-pawn',
  '--red': '--on-pawn',
  '--violet': '--on-pawn',
  '--yellow': '--on-yellow'
}

const PAIRS: ContrastPair[] = [
  ...SURFACES.flatMap((background) => [
    { background, foreground: '--ink', minimum: WCAG_AA.text },
    { background, foreground: '--ink-soft', minimum: WCAG_AA.text },
    { background, foreground: '--focus', minimum: WCAG_AA.nonText },
    { background, foreground: '--rule-strong', minimum: WCAG_AA.nonText }
  ]),
  { background: '--ink', foreground: '--ground', minimum: WCAG_AA.text },
  { background: '--selection', foreground: '--ink', minimum: WCAG_AA.text },
  ...Object.entries(PAWN_INKS).map(([background, foreground]) => ({
    background,
    foreground,
    minimum: WCAG_AA.text
  })),
  ...PAWN_GROUNDS.flatMap((background) =>
    Object.keys(PAWN_INKS).map((head) => ({
      background,
      foreground: `${head}-rim`,
      minimum: WCAG_AA.nonText
    }))
  )
]

it('[contrast] every ink reads on every surface, in both themes', () => {
  expect(findContrastFailures(TOKENS, PAIRS)).toEqual([])
})
