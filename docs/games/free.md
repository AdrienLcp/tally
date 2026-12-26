# Free sheet

The sheet of any game counted in points that Tally does not know: a table
gives points to whom it likes, and Tally adds them. Asked for by Adrien on
2026-12-26. Code: `src/features/free/`.

No federation publishes its rules; these are the sheet's own:

- **An entry is a line**: a count for one side, for some or for all of them,
  below zero where points are taken. A line that gives nothing is not
  written.
- **The score never ends the game**: the table does, with « Fin de partie ».
  Whoever is ahead then wins, ties included.
- A side's count on a line holds five digits at most, a whole number.

## Options

- **Winning total** — the highest (default), or the lowest, for the games
  where points are what everyone avoids.

## Left out

A target that ends the game, a name for the game played, teams (a pair is
entered as one player).
