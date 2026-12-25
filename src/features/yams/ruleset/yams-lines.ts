/** The thirteen lines of the grid, from top to bottom (`docs/games/yams.md`). */
export const UPPER_LINES = [
  'ones',
  'twos',
  'threes',
  'fours',
  'fives',
  'sixes'
] as const

export const LOWER_LINES = [
  'threeOfAKind',
  'fourOfAKind',
  'fullHouse',
  'smallStraight',
  'largeStraight',
  'yams',
  'chance'
] as const

export const YAMS_LINES = [...UPPER_LINES, ...LOWER_LINES] as const

export type YamsLine = (typeof YAMS_LINES)[number]

/** Five dice, in ascending order. */
type Roll = readonly number[]

const FACES = [1, 2, 3, 4, 5, 6]
const DICE = 5

const sumOf = (dice: Roll): number => dice.reduce((sum, die) => sum + die, 0)

/** How many dice show the same face, the most first: a full house is 3, 2. */
const groupsOf = (roll: Roll): number[] =>
  FACES.map((face) => roll.filter((die) => die === face).length).toSorted(
    (one, other) => other - one
  )

const holdsStraightOf = (roll: Roll, length: number): boolean =>
  FACES.some((first) =>
    Array.from({ length }, (_, step) => first + step).every((face) =>
      roll.includes(face)
    )
  )

const scoreOf = (line: YamsLine, roll: Roll): number => {
  const [most = 0, second = 0] = groupsOf(roll)

  switch (line) {
    case 'threeOfAKind':
      return most >= 3 ? sumOf(roll) : 0
    case 'fourOfAKind':
      return most >= 4 ? sumOf(roll) : 0
    case 'fullHouse':
      return most === 3 && second === 2 ? 25 : 0
    case 'smallStraight':
      return holdsStraightOf(roll, 4) ? 30 : 0
    case 'largeStraight':
      return holdsStraightOf(roll, 5) ? 40 : 0
    case 'yams':
      return most === DICE ? 50 : 0
    case 'chance':
      return sumOf(roll)
    default: {
      const face = UPPER_LINES.indexOf(line) + 1

      return sumOf(roll.filter((die) => die === face))
    }
  }
}

const rollsOf = (dice: number): Roll[] =>
  dice === 0
    ? [[]]
    : rollsOf(dice - 1).flatMap((roll) =>
        FACES.filter((face) => face >= (roll.at(-1) ?? 1)).map((face) => [
          ...roll,
          face
        ])
      )

/** Every roll of five dice: 252, whatever the order they fell in. */
const ROLLS = rollsOf(DICE)

/** What a line can score, in ascending order: what some roll of five dice gives it, zero when it is struck. */
export const valuesOf = (line: YamsLine): number[] =>
  [...new Set(ROLLS.map((roll) => scoreOf(line, roll)))].toSorted(
    (one, other) => one - other
  )
