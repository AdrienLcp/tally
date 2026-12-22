# 03 — Design direction

Goal: a visual direction Adrien picked by comparing complete example pages,
written down as `DESIGN.md` and tokens.

## Done

Adrien picked **Pions** on 2026-12-22, from complete example pages opened
through one index: everything on a games table is round, so a side is a pawn
and a small count is the face of a die. It was drawn without the
`impeccable` skill, at his request; the four directions set beside it (an
oilcloth, a score pad, a transit diagram, a village poster) were removed.

- Its nine pages are the reference for every later step, under
  `.impeccable/directions/pions/`, on the table, games and words of
  `content.md` there. `pnpm directions` serves them at
  `http://127.0.0.1:5542/`; `node .impeccable/directions/capture.mjs pions`
  screenshots them at phone width in both themes, and `node
  .impeccable/directions/links.mjs` checks that every local link opens a
  file. The draw shows five fingers, the most an iPhone carries
  (`docs/architecture.md`, _The draw_).
- In the app: the tokens and their contrast test, the text voices, Rubik
  self-hosted with its fallback faces, the theme switch on the home page, the
  icons, and `DESIGN.md`. Checked in Chromium in light and dark, at 390 and
  360 px.

## Do

1. Adrien sees it on his phone: it is online since 2026-12-22.
2. Close the step: this file goes, the index says done.

## The brief to give impeccable

> Tally is the score sheet of a game played around a table — pétanque,
> Finnish skittles, yams, belote, coinche, tarot. One phone keeps the score
> of one game; it lies on the table or is passed around, between a child and
> a grandparent, indoors in the evening or outdoors in daylight. It also
> draws who starts, with fingers resting on the screen.
>
> The game is on the table, not on the phone: the sheet is glanced at. An
> entry takes a few touches, the totals read at arm's length, a mistake is
> taken back without a hunt. It must feel like the object a table keeps its
> score on, trusted and warm — not a sports dashboard, not a casino, not a
> spreadsheet. French is the reference language, English must fit.
>
> Hard constraints: WCAG AA in light and dark, legible in daylight; never
> colour alone to tell sides apart; touch targets ≥ 44 px; a sheet fits a
> 360 px-wide phone; reduced motion respected; fonts self-hosted. The draw
> page uses the finger count step 02 measured.
>
> Screens to show for each direction, as complete pages:
>
> 1. the hub: the games, a sheet in progress to resume, the draw;
> 2. a pétanque sheet mid-game (two teams, the ends so far, 9–7);
> 3. the entry of a tarot deal at five players (taker, called partner,
>    contract, bouts, points, petit au bout) and the sheet it lands on;
> 4. a yams grid for four players, half filled;
> 5. the draw with five fingers down, and its result;
> 6. the end of a game;
> 7. the app icon.

## Done when

- Adrien has picked a direction from the example pages (or mixed two).
- `DESIGN.md`, the tokens, the type scale, the theme switch
  (`@adrienlcp/theme-preference`) and the real app icons are in the app,
  checked in a browser in light and dark at phone width.
- The example pages are kept under `.impeccable/` as the reference for every
  later step.
