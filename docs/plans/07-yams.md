# 07 — Yams

Goal: a yams grid for one to several players, filled in any order, summed by
the sheet.

Adrien left the grid to this plan: the single column of thirteen lines. A
grid with several columns is not planned.

## Read first

`docs/architecture.md`; the yams page of the chosen direction. Load
`impeccable`.

## Do

1. `docs/games/yams.md`, cited. Yams has no federation: the thirteen lines
   and the upper bonus are those of the maker's published rules of Yahtzee (a
   trademark, named in a sentence only); where the French grid a family plays
   differs from them, the doc says which one the sheet counts and why.
2. `yams`: the ruleset and its tests — a cell is a player, a line and its
   value; a line's value is checked against what that line can score; a cell
   may be struck (zero). The sheet is the grid; the entry of a cell offers
   the values that line can take.
3. Whose turn it is follows the cells filled, never a counter kept apart.

## Tests

Each line's possible values; the upper bonus at its threshold; a grid filled
in a scattered order; a cell corrected after the bonus was won.

## Done when

A game of three players is filled to its last cell on a phone, on the
deployed app.
