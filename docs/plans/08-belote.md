# 08 — Belote

Goal: a belote game between two teams scored deal by deal, the sheet doing
the count the rules ask for.

## Read first

`docs/architecture.md`; the chosen direction's sheet pages. Load `impeccable`.

## Do

1. `docs/games/belote.md` from the published rules of the Fédération
   Française de Belote, cited: the points of a deal, the last trick, the
   belote, the capot, a take that fails, a tied deal, the score a game is
   played to. Then ask Adrien which house rules his tables play (the
   announcements, the target score) and offer those as options.
2. `belote`: the ruleset and its tests. The entry of a deal asks for the
   taker's team and one team's points: the sheet derives the other's and
   says who made it.
3. The draw gives the teams and the first dealer from the sheet; the dealer
   then moves with the deals.

## Tests

Each worked example of the rules: a take made, a take failed, a capot, a
tied deal, the belote on either side; a deal's points that cannot add up are
refused.

## Done when

A game is scored to its target on a phone, with one deal corrected three
deals later, on the deployed app.
