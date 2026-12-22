import {
  PAWN_COLOURS,
  type PawnColour
} from '@/presentation/components/pawn-colour'
import type { Translate } from '@/presentation/i18n/translation'

import type { SheetSide } from './sheet'

/** Players each hold their own score, or teams hold one between their members. */
export type SideKind = 'players' | 'teams'

/** A side as every page of its sheet shows it: the same pawn, the same name. */
export type SideView = {
  readonly colour: PawnColour
  /** What its pawn carries: a team's letter, a player's initial. */
  readonly letter: string
  /** How many people the side is, a side nobody named counting as one: « gagne » or « gagnent ». */
  readonly headcount: number
  readonly name: string
}

const CODE_POINT_OF_A = 65

const letterOf = ({
  index,
  kind,
  members
}: {
  index: number
  kind: SideKind
  members: readonly string[]
}): string => {
  const initial = Array.from(members[0] ?? '')[0]

  return kind === 'players' && initial !== undefined
    ? initial.toLocaleUpperCase()
    : String.fromCodePoint(CODE_POINT_OF_A + index)
}

/**
 * The sides of a sheet as they are drawn. A side nobody named is called by
 * its place: « Équipe A », « Joueur 2 ».
 */
export const sideViewsOf = ({
  kind,
  sides,
  translate
}: {
  kind: SideKind
  sides: readonly SheetSide[]
  translate: Translate
}): SideView[] =>
  sides.map(({ members }, index) => {
    const letter = letterOf({ index, kind, members })

    return {
      colour: PAWN_COLOURS[index % PAWN_COLOURS.length] ?? 'red',
      headcount: Math.max(1, members.length),
      letter,
      name:
        members.length > 0
          ? members.join(' & ')
          : kind === 'teams'
            ? translate('frame.sides.team', { letter })
            : translate('frame.sides.player', { number: index + 1 })
    }
  })
