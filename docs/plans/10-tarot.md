# 10 — Tarot

Goal: a tarot game at three, four or five players scored deal by deal, every
deal summing to zero. Tarot is the ruleset that earns the app: the count
nobody at the table wants to do by hand.

## Read first

`docs/architecture.md`; the tarot pages of the chosen direction. Load
`impeccable`.

## Do

1. `docs/games/tarot.md` from the official rules of the Fédération Française
   de Tarot, cited: the contracts and their multipliers, the points to make
   by number of bouts, the petit au bout, the handfuls, the slam announced or
   not, how a deal's score is shared at three, four and five — the called
   partner, the taker who calls themself — and what a table does with a
   player who sits out. Then ask Adrien which house rules his tables play.
2. `tarot`: the ruleset and its tests. The entry of a deal follows the order
   the table says it in: who took, which contract, with whom (at five), how
   many bouts, how many points, then the bonuses. It asks for the points of
   one camp and derives the other's.
3. The sheet: one column per player, one line per deal, the running totals;
   a deal opens to show how its score was made.

## Tests

- Each worked example of the rules, at three, four and five players.
- Every deal sums to zero, whatever the entry.
- A deal corrected early in the game moves every total after it.

## Done when

A game at five players is scored for an evening on a phone — a deal with a
petit au bout, a handful, a failed contract — on the deployed app, and the
totals match a count done by hand on two deals.
