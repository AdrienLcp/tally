# 04 — Frame and pétanque

Goal: everything a game shares, proven on the simplest real game, so each
later step only writes its game. Ends with a pétanque game scored on a phone.

## Read first

`docs/architecture.md`; `toolkit/conventions/routing.md`, `i18n.md`,
`react-components.md`, `sass.md`, `loading.md`, `motion.md`, `testing.md`;
`DESIGN.md`. Load `impeccable` before the markup. The leads:
`C:/git/pastime/src/features/game-frame/game-registry.ts` and
`game-module.ts`; `C:/git/scoreboard/packages/core/src/match/ruleset.ts` and
`match-log.ts`; `C:/git/budget/src/features/budget/backup.ts`.

## Do

1. **The contract on paper first.** Write the ruleset and module types, then
   walk the six entries of `docs/architecture.md` (_A sheet is a log_) through
   them: a pétanque end, a skittles throw, a yams cell, a belote deal, a
   coinche deal, a tarot deal at five. The contract is right when none needs
   an escape hatch.
2. `docs/games/petanque.md` from the published rules (the FIPJP's official
   rules of the game; the FFPJP publishes them in French), cited: ends, the
   points of an end, the winning score and the shorter games a table plays.
3. Router (data mode): the hub, a game's page, the settings, the legal page;
   French and English.
4. `sheet-frame`: the sides (players or teams, names typed once and offered
   again), the log — add, correct, take back —, the fold, the end of a game,
   the same table again. Every change saved; a reload or a locked screen
   resumes the sheet. The screen stays awake while a sheet is open.
5. Storage through `@adrienlcp/safe-storage`, versioned keys read through
   schemas; the JSON backup and its restore.
6. `petanque`: the ruleset and its tests, the sheet, the entry of an end.
7. Hub: the games (those not built yet are absent, not greyed), the sheet to
   resume.

Ask Adrien when the sheets are designed: do finished sheets stay as a
history?

## Tests

- The ruleset: each worked example of the rules; an end the rules refuse.
- The log: taking back and correcting an old entry give the score of the
  log as if it had been right from the start.
- A stored sheet from an unknown version reads as absent.

## Done when

A pétanque game is scored to its end on a phone, installed, in aeroplane
mode: a wrong end corrected mid-game, the page reloaded and the screen locked
on the way.
