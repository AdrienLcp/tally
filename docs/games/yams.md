# Yams

The rules the sheet counts by, where they are published, and what the sheet
decides where they are silent. Code: `src/features/yams/`.

## Source

Yams has no federation. The grid is the one of Yahtzee, a trademark of its
maker, under the names a French family gives its lines:

- **Yahtzee rules**, Hasbro, G2662:
  <https://instructions.hasbro.com/api/download/G2662_en-us_yahtzee-dice-game.pdf>.
- The French names of the lines: <https://fr.wikipedia.org/wiki/Yahtzee>.

Read on 2026-12-26.

## What the sheet takes from the rules

| Rule                                                                    | In the sheet                                                     |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Thirteen lines, one filled a turn, in any order, for zero if need be.   | An entry is a cell: a player, a line, its value.                 |
| The upper lines score the sum of their own dice.                        | 0 to five times the face.                                        |
| 63 points or more above earn 35.                                        | « 42/63 » on the way there, « +35 » once won.                    |
| Three and four of a kind score the sum of the five dice.                | 0, or 5 to 30.                                                   |
| Full house 25, small straight 30, large straight 40, five of a kind 50. | That value, or 0.                                                |
| Chance scores the sum of the five dice.                                 | 5 to 30: it cannot be struck, five dice always sum to something. |
| The highest total wins.                                                 | Once every cell is filled.                                       |

The values a line offers are counted from the 252 rolls of five dice
(`ruleset/yams-lines.ts`), not written by hand.

## What the rules do not say

- **A tie**: every player with the highest total wins.
- **Whose turn it is**: the first player with the fewest cells filled. Any
  cell can still be filled at any time; the column on a panel only says who
  is expected.

## Left out

The 100 points of a second five of a kind, and its joker: the maker's rules
have them, the grid most French families play has not.

## Worked example

3, 6, 9, 12, 15 and 18 above make 63, and 35 with them; then 17, 22, 25, 30,
40, 0 and 22 below: 254. With 2 ones in place of 3 the bonus is lost.
