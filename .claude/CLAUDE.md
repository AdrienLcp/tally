# Tally

The score sheet of a game played around a table — pétanque, Finnish
skittles, darts, yams, belote, coinche, tarot, or a free sheet for any other
— on one phone, offline, with no account. It also draws who starts, with fingers on the screen or from the
players' names. Personal project (`github.com/AdrienLcp/tally`, served at
`tally.adrienlcp.com`).

## Conventions

This repo has no `.claude/rules/`: the conventions are `C:/git/toolkit` (load
the `adrien-stack` skill before writing code). Pastime (`C:/git/pastime`) is
the working reference: the same shape — static, offline, installable, several
games behind one frame. English in everything committed; the UI dictionaries
are French (reference) and English.

## Where things are

- `PRODUCT.md` — who it is for, what it holds and what it leaves to
  Scoreboard.
- `docs/plans/README.md` — the build plan index. Read it first, then open
  only the step being worked on.
- `docs/architecture.md` — the shape every game follows.
- `docs/games/<game>.md` — one file per game: its rules as published, their
  source, the options, the worked examples. Read the one of the game being
  touched.

## Rules that matter most

1. **No server, nothing to pay.** Static files on Cloudflare Workers; every
   sheet, name and setting lives on the device.
2. **A ruleset comes from the published rules**, of the game's federation or
   its maker, cited in `docs/games/<game>.md` and read at that game's step.
   Each worked example of those rules is a test.
3. **A score is derived from the sheet's log of entries**, on every read.
   Correcting a mistake is editing the log.
4. **One game at one table.** A tournament, pools, a bracket or a second
   screen belongs to Scoreboard (`C:/git/scoreboard`).
5. **A trademark names a game in a sentence** (Mölkky, Yahtzee); a screen's
   title uses the common name (quilles finlandaises, yams).
6. **How many fingers a phone reports is measured** on a real iPhone and a
   real Android phone (`docs/architecture.md`, _The draw_), and the draw is
   built on those numbers.
