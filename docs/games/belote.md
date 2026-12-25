# Belote

The rules the sheet counts by, where they are published, and what the sheet
decides where they are silent. Code: `src/features/belote/`, and
`src/features/belote-deal/` for what coinche counts the same way.

## Source

**Règles officielles de la belote**, Fédération Française de Belote, version
of 27 January 2016:
<https://www.ffbelote.org/documents/regles-officielles-de-la-Belote-27-01-2016.pdf>.
Read on 2026-12-26. The federation keeps its text's rights: this file says
the rules in its own words.

## What the sheet takes from the rules

| Rule                                                                                               | Section  | In the sheet                                                              |
| -------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------- |
| The first dealer is drawn; the deal then goes round.                                               | 3.1, 4.2 | « Léa distribue », moving on with each deal; the draw sets the first one. |
| Nobody takes: the deal passes, with no score.                                                      | 4.2      | A touch on the dealer passes the deal; nothing is written.                |
| The belote is worth 20, whatever happens to the take.                                              | 7        | Neither team, or the one that holds it.                                   |
| A deal is worth 162, or 252 to the team that takes every trick.                                    | 9        | The takers' points are entered, the defence's are the rest.               |
| The take is made when the takers have more than the defence, the belote counted.                   | 10.1     | Each team then marks its own.                                             |
| A take that fails gives the defence every point of the cards.                                      | 10.2     | 162, or 252; the takers keep their belote.                                |
| A tie (81 all, or 91 with a belote): the points are held over, unless the table decides otherwise. | 10.1.3   | The defence marks its own; the takers' wait, « 81 points en jeu ».        |
| Rounding to ten is optional.                                                                       | 10.3     | An option.                                                                |
| A game goes to a number of deals or of points.                                                     | 10.4     | 1,000 points (default) or 501.                                            |

## Options

- **A tied deal** — held over (default), or the takers fail.
- **Score** — to the point (default), or to the nearest ten, a five going up.

## What the rules do not say

- **Who gets the points held over**: the team that wins the next deal, its
  takers if they make it, the defence if they fail. Tied again, they add up.
- **Both teams past the target**: the higher total wins; level, the table
  deals again.

## Left to the table

The no-trumps and all-trumps takes the federation offers as a variant
(section 11), and announcements, which it does not play at belote.

## Worked example

The federation's own, rounded: at 910, a deal of 85 marks 90 and wins at
1,000. The other deals of the tests are the project's.
