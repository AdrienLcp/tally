# 09 — Coinche

Goal: a coinche game scored deal by deal: the contract, who coinched, made or
not.

Coinche is its own game in the registry, beside belote: what the two share
in counting a deal's cards is one module both rulesets read.

## Read first

`docs/games/belote.md`, `docs/architecture.md`; the chosen direction's sheet
pages. Load `impeccable`.

## Do

1. `docs/games/coinche.md` from the published rules of the Fédération
   Française de Belote for coinche, cited: the contracts and their suits, the
   capot and the general, coinche and surcoinche, the belote inside a
   contract. Tables count a made contract in more than one way: the doc
   lists the ways the rules and common play know, and Adrien says which his
   tables play before the options are built.
2. `coinche`: the ruleset and its tests; the entry of a deal — the taking
   team, the contract, coinched or surcoinched, the points made.

## Tests

Each worked example of the rules: a contract made and failed, each
multiplier, a capot announced and not made, every way of counting offered.

## Done when

A game is scored to its target on a phone, on the deployed app.
