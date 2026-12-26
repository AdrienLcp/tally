# Darts

The rules the sheet counts by, where they are published, and what the sheet
decides where they are silent. Code: `src/features/darts/`. The game scored
is the one that counts down to zero (501), a leg a sheet.

## Source

- **WDF** — _Playing and Tournament Rules_, World Darts Federation, twentieth
  revised edition, 28 February 2018, listed on <https://dartswdf.com/rules>.
- **DRA** — _Rule Book_, Darts Regulation Authority, in force from 31 March
  2026, linked from <https://www.thedra.co.uk/dra-rulebook>.

Read on 2026-12-26. The two agree on every rule below.

## What the sheet takes from the rules

| Rule                                                                                             | Rule no.                   | In the sheet                                                                         |
| ------------------------------------------------------------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------ |
| A visit is three darts at most; it ends early on the dart that wins or that is bust.             | DRA 6.2.6                  | An entry is a visit, a touch a dart; the dart that ends it writes it.                |
| A visit is taken off the score left; a leg starts from a fixed odd number.                       | WDF 3.01                   | The totals count down from 501, 301 or 701.                                          |
| Any dart starts the count.                                                                       | WDF 2.01, DRA 6.3.1        | Nothing to choose.                                                                   |
| The last dart lands in a double, the bull being the double of 25.                                | WDF 2.02–2.04, DRA 6.3.1–2 | « Simple », « Double », « Triple » above the keys; the key that wins is ringed.      |
| Past zero, at zero without a double, or at one, the whole visit is void and the score goes back. | WDF 2.05, DRA 6.3.3        | « Dépassé » in the log; the score does not move.                                     |
| A dart thrown after the winning one does not count.                                              | WDF 2.09, DRA 6.3.10       | Left out of the visit, also when a correction makes an earlier dart the winning one. |
| A dart that bounces out or falls scores nothing and is not thrown again.                         | WDF 3.02, DRA 6.2.7        | « Raté ».                                                                            |

## Options

- **Start** — 501 (default), 301 or 701. WDF 3.01 names 501 and 701 as
  examples; 301 is the short game of a family table.
- **Finish** — on a double (default), or anywhere: a table of beginners can
  spend an evening on the last double. Anywhere, a visit is bust past zero
  only.

## What the rules do not say

- **Whose turn it is** follows the visits written: the side after the last one
  that threw.
- **A pair** is entered as one player, under the name it likes.
- **The result** says how many darts the winner threw, the darts of a bust
  visit included.

## Left to the table

- Who throws first (a dart at the bull in a tournament): the sheet's draw can
  say it.
- Legs and sets: a sheet is one leg, « Revanche » opens the next one with the
  same order.
- Cricket and the other games of the board are not scored.

## Worked examples

Neither text carries a numbered one; the tests hold the project's own. From
501, T20 T20 T20 leaves 321. From 32, D16 wins; from 33, D16 leaves one and
is bust. Nine darts are enough: 180, 180, then T20 T19 D12.
