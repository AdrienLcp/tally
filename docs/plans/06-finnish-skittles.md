# 06 — Finnish skittles

Goal: a game of Finnish skittles scored throw by throw, for players or teams.

Mölkky is a trademark of its maker: the game's title is « quilles
finlandaises » / "Finnish skittles", and a sentence says the sheet keeps a
Mölkky score.

## Read first

`docs/architecture.md`; the chosen direction's sheet pages. Load `impeccable`.

## Do

1. `docs/games/skittles.md` from the published rules (the maker's rules
   shipped with the game; the International Mölkky Organisation's competition
   rules), cited: what a throw scores, the exact 50, the fall back to 25,
   the misses in a row that put a player out, how a game ends when one side
   is left. The house rules a table may switch.
2. `skittles`: the ruleset and its tests, the sheet with whose turn it is,
   the entry of a throw in one touch (a miss, or 1 to 12).
3. The draw gives the playing order from the sheet.

## Tests

Each worked example of the rules: an exact 50, a score that falls back, a
third miss in a row, a throw taken back after it had ended the game.

## Done when

A game of four players is scored to its end on a phone outdoors, on the
deployed app.
