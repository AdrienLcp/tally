---
name: Tally
description: The score sheet of a games table — every side a pawn, every small count the face of a die.
colors:
  ground: "light-dark(oklch(98.5% 0.006 85), oklch(19% 0.035 275))"
  surface: "light-dark(oklch(95.7% 0.011 85), oklch(23.5% 0.042 275))"
  surface-strong: "light-dark(oklch(92.5% 0.014 85), oklch(29.5% 0.048 275))"
  surface-press: "light-dark(oklch(88.5% 0.017 85), oklch(35% 0.052 275))"
  ink: "light-dark(oklch(24% 0.055 275), oklch(95% 0.012 85))"
  ink-soft: "light-dark(oklch(46% 0.045 275), oklch(77% 0.03 275))"
  rule: "light-dark(oklch(79% 0.02 85), oklch(42% 0.05 275))"
  rule-strong: "light-dark(oklch(58% 0.04 275), oklch(62% 0.045 275))"
  selection: "light-dark(oklch(90% 0.13 95), oklch(42% 0.085 95))"
  red: "light-dark(oklch(57% 0.21 27), oklch(70% 0.19 27))"
  red-rim: "light-dark(oklch(45% 0.175 27), oklch(55% 0.19 27))"
  blue: "light-dark(oklch(53% 0.17 258), oklch(72% 0.14 250))"
  blue-rim: "light-dark(oklch(41% 0.15 262), oklch(56% 0.15 255))"
  yellow: "light-dark(oklch(87% 0.17 95), oklch(88% 0.17 95))"
  yellow-rim: "light-dark(oklch(60% 0.12 80), oklch(70% 0.14 85))"
  green: "light-dark(oklch(52.5% 0.14 150), oklch(77% 0.17 150))"
  green-rim: "light-dark(oklch(42% 0.105 152), oklch(60% 0.15 150))"
  violet: "light-dark(oklch(52% 0.19 305), oklch(73% 0.16 305))"
  violet-rim: "light-dark(oklch(40% 0.16 305), oklch(57% 0.17 305))"
  on-pawn: "light-dark(oklch(99% 0.005 85), oklch(19% 0.035 275))"
  on-yellow: "light-dark(oklch(24% 0.055 275), oklch(19% 0.035 275))"
typography:
  total:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 22vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.2
  column-total:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  body:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  label:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  control:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "Rubik, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  pill: "999px"
  surface: "28px"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  s: "0.75rem"
  m: "1rem"
  l: "1.5rem"
  xl: "2rem"
  2xl: "3rem"
components:
  segment:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    height: "44px"
    padding: "0 16px"
  segment-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  pill:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "48px"
    padding: "0 20px"
  pill-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
---

# Design System: Tally

The tokens live in `src/presentation/styles/_tokens.sass`; this file says how
to use them. Every screen was built from the example pages under
`.impeccable/directions/pions/` (`pnpm directions`, then
`http://127.0.0.1:5542/`). Those nine pages are the
reference: a screen that differs from them is a decision, written here
(_Where the app differs from the example pages_). `node
.impeccable/directions/capture.mjs pions` screenshots them at phone width in
both themes; `node .impeccable/directions/links.mjs` checks that every local
link opens a file.

## Overview

**Creative North Star: "Pions" — everything on a games table is round.**

The boules and the jack, the tops of the skittles, the pips of a die, the
pawns in the box, the fingertips of the draw. So each player or team is a
pawn — a coloured disc with an initial — and that pawn is who they are on
every screen. A count from one to six is the face of a die. A child reads it
at once, and so does a grandparent; it stays a tool adults trust, not a toy.

Adrien chose it on 2026-12-22 from three directions built as complete pages.
It was drawn without the `impeccable` skill, at his request.

**Key characteristics:**

- Discs and pips are the only shapes: a pawn, a die face, a round key, a
  pill. Nothing has a corner but a panel, and a panel's is wide.
- **A filled disc is touched, a ringed disc is read.** Keys and the pawns to
  pick are filled; the die faces of a log or of the yams lines are rings.
- Five pawn colours, flat and at full strength, on a calm ground; a side is
  never told by its colour alone — a pawn always carries an initial.
- Rows are parted by space, seldom by a rule.
- The largest type on a sheet is a total, beside its pawn.

## Colors

Every colour is `light-dark()` in OKLCH. The evening is not a grey dark mode:
a deep night ground in the ink's own hue (275), the pawns brightened to stay
vivid, their initials turned dark.

### Ground and ink

- `--ground` — the page: a soft warm white, not a yellowed cream.
- `--surface` — a panel laid on the page (the sheet to resume, a setting).
- `--surface-strong` — what is pressed at rest: a key, a pill, the bed of a
  segmented choice. `--surface-press` is its hovered and pressed state.
- `--ink` — text, and the fill of what is chosen: a pressed segment, a primary
  pill, a switch that is on. `--ground` is written on it.
- `--ink-soft` — secondary text: a count beside a name, a footer.
- `--rule` — a hairline between two blocks, and the ring of what is only
  read: a die face in the log, an empty pip of a track (`--hole` in the
  example pages).
- `--rule-strong` — the boundary of a control drawn on the ground, 3:1.
- `--focus` — the ring, in the ink.
- `--selection` — selected text, a yellow tint the ink reads on.

### The pawns

Red, blue, yellow, green, violet — the pawns of every family game box, the
fifth for a tarot at five. Each has a head (`--red`), a rim a shade deeper
(`--red-rim`: its base seen from above, and yellow's only boundary on the
light ground) and the ink of its initial: `--on-pawn`, or `--on-yellow` on
yellow.

The same person keeps the same pawn on every page of a sheet. At pétanque the
two teams are one pawn each, « A » red and « B » blue.

`tokens-contrast.test.ts` holds every pair above at WCAG AA in both themes:
each ink on each surface, each initial on its head, each rim on the ground
and on a panel.

## Typography

One family: **Rubik**, variable, self-hosted (`public/fonts/`, SIL OFL). Its
softened corners rhyme with the discs, its numerals stay sturdy at the size
of a total, and its digits are tabular in the file itself — a score never
changes width as it counts. Lexend and Albert Sans were set aside for having
no tabular figures, Golos Text and Figtree for reading flatter.

Four weights, each with its job, each a voice in `_typography.sass`:

| Weight | Voice                                                | Where                                                                            |
| ------ | ---------------------------------------------------- | -------------------------------------------------------------------------------- |
| 400    | `body`, `prose`, `small`                             | running text, a footer                                                           |
| 500    | `control`                                            | the word pressed: a segment, a small pill                                        |
| 600    | `label`, `side-name`                                 | a pill, a key; a side's name beside its pawn                                     |
| 700    | `title`, `heading`, `subheading`, `total`, `initial` | a page's name, a section, a block's name at body size, a total, a pawn's initial |

The scale, in rem. The app declares the steps it uses; a screen that needs
another takes it from here:

| Step                  | Size             | For                                                                     |
| --------------------- | ---------------- | ----------------------------------------------------------------------- |
| `--text-xs`           | 0.8125           | a name under a pawn, a table's small print                              |
| `--text-s`            | 0.9375           | controls, secondary text                                                |
| `--text-m`            | 1.0625           | the body                                                                |
| `--text-l`            | 1.3125           | a section, a sheet's name in its header                                 |
| `--text-column-total` | 1.375            | a column's total at the foot of a table: the tarot sheet, the yams grid |
| `--text-xl`           | 1.75             | a page's title, the hub's « Tally »                                     |
| `--text-2xl`          | 2.5              | a count being entered, a total of a game counted in hundreds            |
| `--text-total`        | 4.5 → 5.5, fluid | a side's total                                                          |

A selected segment keeps its weight: a heavier word would widen and push its
neighbours.

**Fallback faces.** `_fonts.sass` draws Arial scaled to Rubik per weight,
the digits apart, from `pnpm exec measure-font public/fonts/rubik-latin.woff2
public/fonts/rubik-latin-ext.woff2 --weight 400 --weight 500 --weight 600
--weight 700 --text-from src/presentation/i18n/dictionary-fr.ts --text-from
src/presentation/i18n/dictionary-en.ts --figures --figure-feature tnum
--family Rubik` (measure-font 0.2.2, 2026-12-22). The faces are
`font-display: optional`, so nothing swaps under a reader. Measured in
Chromium at 390 px, the fallback sets within 1 % of Rubik on a line of body
text and up to 4 % narrower on a single bold word (« Éditeur », 74.5 against
77.9 px).

## Layout

- A phone held upright, 360 px and up. One column, capped at `--page-width`
  (30 rem) and centred on anything wider; `--gutter` is 1.25 rem.
- Airy and calm: blocks stand `--space-l` apart, a panel pads by
  `--space-m` to `--space-l`.
- On a sheet, the first screen holds the sides and their totals in its upper
  half and the entry within the thumb's reach in the lower half; the log
  starts below.
- A touch target is 44 px at least; a pill is 3 rem tall, a round key up to
  3.5 rem.

## Elevation & Depth

Flat colour. One soft shadow in the whole app, under what truly floats over
the page: the dock stuck to the bottom of a yams grid or a free sheet
(`0 0.5rem 2rem`, the ink at 14 %). No gradient, no glass, no glow, no stack
of identical rounded cards.

## Shapes

- `--radius-pill` — everything pressed that is not a disc.
- `--radius-surface` (28 px) — a panel.
- A disc is `border-radius: 50%` on a square box.
- A pawn is a head on a darker rim, 11 % of its size wide; its initial is
  44 % of its size, bold. Sizes in the example pages: 2, 2.25, 2.5 and
  3.5 rem. A pawn named but not on the board is its rim alone.
- A die face is a 2 rem ring holding one to six pips, laid out as a die's.
- Icons are drawn in one 2 px stroke, round caps and joins, 1.5 rem.

## Motion

Short and quiet: `--transition-fast` 120 ms for a hover, a press or a colour,
`--transition-base` 200 ms for a fade, `--transition-slow` 260 ms for what
moves, all on `--ease-out` — nothing bounces. `reduced-motion.css` collapses
the three.

- **A pip or a pawn arrives by growing from its centre**, with a fade.
- **A total changes** with a short cross-fade and a slight rise.
- **A row of the log enters and leaves** with its height folding, the rows
  under it gliding to their place.
- **The pips of a new die face** arrive one after the other, 45 ms apart.
- **The theme** opens as a disc growing from the segment pressed, over
  `--transition-slow × 2`, the old scheme held still under it
  (`_page-motion.sass`, `theme-switch.tsx`). Measured in Chromium at
  390 × 844: the disc goes from 0 to 1266 px in 530 ms.

- **A page changes** with a cross-fade (`<ViewTransition>`, keyed by the
  address); so does a sheet between its played and its ended view, and the
  whole page when the language changes.
- **The track** lights the pips just won one after the other, 45 ms apart.
- **The entry and the result** take each other's place by folding
  (`Fold`, `grid-template-rows` between `1fr` and `0fr`); a name's field
  on a new sheet unfolds the same way once the one before it is filled.
- **A row taken back** fades, then folds, by keyframes rather than a
  transition: an end taken back while it is still arriving leaves all the
  same.

The draw (`features/draw/presentation/`):

- **A finger arrives as a pawn does**, growing from the touch with a fade,
  and leaves the same way backwards, by keyframes: a finger lifted while it
  is still arriving leaves all the same.
- **The wait is drawn**: a wide ring closes on each finger for the two
  seconds the fingers hold still, and lands on the finger's own ring as the
  draw falls. A finger arriving or leaving starts every ring again. This is
  the one build-up in the app, and it lasts exactly as long as the wait.
- **The finger drawn grows** by half and takes a second ring; the others
  shrink to a faded dot, over `--transition-slow`. Teams and an order turn
  each pawn to its team's colour and letter, or to its rank.
- **A result by names unfolds** above the names (`Fold`), its content
  growing a little from its place; a name changed folds it away.
- **Fingers and names take each other's place** with a cross-fade; so does
  the surface cleared by « Relancer ».
- **Reduced motion**: the rings are closed at once and nothing grows or
  fades. The two seconds stay: they are the time to add or lift a finger,
  not an animation.

## Components

### In the app

- **Brand mark** (`features/hub/brand-mark.tsx`) — the five of a die, each
  pip a pawn: red, blue, yellow, green, violet. Beside « Tally » on the hub,
  2.5 rem. A game's mark on the hub is drawn the same way (`Mark`,
  `presentation/components/mark.tsx`): pétanque is two boules and the jack.
- **Pawn** (`pawn.tsx`) — the disc with an initial, in 2, 2.5 and 3.5 rem
  (3.125 rem inside a pick). `[data-pawn-colour]` also colours whatever
  holds it: a side's track, the keys of the side picked. Chosen, it wears a
  ring on the ground of its holder (`--ring-ground`).
- **Die**, **die face** (`die.tsx`) — the pips alone inside a key; a ringed
  face where a count is read.
- **Pill** (`button.tsx`, `link.tsx`, `pressable.sass`) — one look for a
  button and a link: `pill`, `primary` (the ink; pressed or hovered, the
  ink mixed with 14 % of the ground), `small` (44 px, in a block's head),
  `quiet` (an underlined word).
- **Icon button** (`icon-button.tsx`) — a 44 px disc with an icon, its
  `aria-label` and a tooltip; as a toggle it fills with the ink when on.
- **Fold** (`fold.tsx`) — what opens and closes by its height, inert while
  closed.
- **Text field** (`text-field.tsx`) — a pill on `--surface-strong`, named by
  its `aria-label`, with the placeholder as its only visible word.
- **Page head** (`page-head.tsx`) — the way back, the page's name, a
  caption under it on a sheet (« en 13 points »), and one icon button at
  its end: the dice that open the sheet's draw.
- **Draw mark** (`features/hub/draw-mark.tsx`) — five fingertips, one of
  them ringed. On the hub it heads a wide pill under the games, « Tirage au
  sort »: the draw is not a game, so it is not a game's row.
- **Fingers** (`finger-draw.tsx`) — a panel that takes every touch. Each
  fingertip is a 3.75 rem pawn with one ring, in the pawn colours in the
  order the fingers came; the sentence of the surface is a `heading` in its
  middle. Beside a finger that grew, the sentence goes to the surface's
  other end. While it is played the page is one screen tall, so the surface
  takes all the room left.
- **Names of a draw** (`name-draw.tsx`) — the fields of a new sheet, a pawn
  a name; the result is a panel above them: the pawn drawn beside its
  sentence, or the list of teams or ranks.
- **Scoreboard**, **entry log** (`features/sheet-frame/presentation/`) — a
  side's pawn, name and total, over pétanque's track or the misses of
  skittles; the entries, the latest first, each with its two icon buttons.
- **End entry** (`features/petanque/presentation/`) — two pawns to pick and
  six pip keys.
- **Key** (`key.tsx`) — a round key that writes what it says in one touch;
  as a choice, a line of them holds one answer: a bid, a count of bouts. The
  key that wins the game is ringed.
- **Pawn choice** (`pawn-choice.tsx`) — a row of pawns over their names, the
  one picked ringed: who took.
- **Points field** (`points-field.tsx`) — a count typed, moved by one, or
  slid along its scale; the count a contract asks for is a hole in the scale.
- **Deal count** (`deal-count.tsx`) — a panel at the foot of a deal's entry:
  how it ends, how it is counted, what each side takes, « Inscrire ».
- **Dealer** (`dealer-pill.tsx`) — a small pill over the sheet, « Léa
  distribue »; a touch passes the deal.
- **Dock** (`dock.tsx`) — the keys that fill what is picked, stuck to the
  bottom on `--float`, the one shadow of the app: the values of a yams cell,
  the points of a free sheet. What it fills is scrolled just above it as it
  unfolds (`use-kept-above-dock.ts`).
- **Free board** (`features/free/presentation/free-board.tsx`) — the sides of
  a free sheet, each row a pill to press: ringed once picked, the points
  being written beside its total.
- **Visit entry** (`features/darts/presentation/visit-entry.tsx`) — three
  rings a dart fills with the ink as it lands, touched to take it back, over
  one key a sector.
- **Language switch** (`presentation/language-switch.tsx`) — the segmented
  choice over « Français », « English ».
- **Segmented choice** (`presentation/components/segmented-choice.tsx`) — one
  answer among a few, in a pill: a `RadioGroup`. The bed is
  `--surface-strong`, the chosen segment is filled with the ink. It carries
  no visible name: the answers say what is chosen, the name is its
  `aria-label`. Laid as a `grid`, each answer is a pill of its own, two a
  line and an odd one out on its whole line, for answers too long to share
  one pill: the three draws.
- **Theme switch** (`presentation/theme-switch.tsx`) — the segmented choice
  over « Système », « Clair », « Sombre ».
- **Switch** — a track that fills with the ink when on.
- **Panel** — `--surface` and `--radius-surface`, no border
  (`measurement-switch.sass`).
- **Text link** — underlined, in its text's own colour.

### Where the app differs from the example pages

- **The table of a new sheet** has no example page. Under the game's name:
  the variants as a segmented choice (« 13 points », « 11 points »), then
  each side's pawn beside its names' fields, a field unfolding once the one
  before it is filled, and one primary pill, « Commencer ». No name is
  asked for: an unnamed team is « Équipe A ».
- **The backup page** has none either: two pills, « Exporter » and
  « Importer »; a file picked unfolds a panel that names the backup's day
  and asks before replacing.
- **The hub** shows one panel per sheet still played, not one; the theme and
  the language sit under the games.
- **The result** shows no duration (« 48 minutes » on `end.html`): a game
  left over lunch would read as three hours.
- **« Fin de partie »** stays under every played sheet, as a quiet word: a
  table may stop before the score decides, and the result then says
  « Partie arrêtée ».
- **A house rule** is a labelled segmented choice under the names; a table of
  players is lengthened by « Ajouter » and shortened by the bin beside a name.
- **A tarot deal** in the log is a sentence (« Léa, garde, avec Hugo :
  réussie de 8, petit au bout ») over what it gave each player, in the
  columns of the totals: it reads without being opened.
- **A tarot deal's entry** unfolds from « Nouvelle donne »: it is taller than
  the screen, and the totals are what the table looks at between two deals.
- **The result** is set in `title`; `--text-2xl` is a deal's count of points and
  a total beside other columns.
- **The draw by names** has no example page: « Par les prénoms » under the
  surface leads to it, « Avec les doigts » back. Its result stays above the
  names, with « Terminer »; « Tirer » stays under them and draws again.
- **The draw of teams** asks how many — two, three or four — under the three
  draws, when it is not a sheet's; a sheet's teams are its sides.
- **The sentence of a result by fingers** leaves the middle of the surface
  when a finger grew, where `draw-result.html` keeps it: a finger drawn in
  the middle would cover it.

## App icon

A die's five in the five pawn colours on the night ink (`#181c39`), the same
by day and by night. `scripts/icons/icon.svg` rounds its corners;
`maskable.svg` is full bleed with the five inside the central 80 %;
`public/favicon.svg` drops the rims, to read at 16 px. `pnpm icons` renders
the PNGs.

## Do's and Don'ts

### Do:

- Give every side its pawn, and keep it on every page of the sheet.
- Write a count from one to six as pips wherever it is read at a glance.
- Fill what is pressed, ring what is read.
- Let a control speak by its name, its icon and its place: a button is a verb
  of one or two words, a repeated action an icon alone.

### Don't:

- Tell two sides apart by colour alone, or drop a pawn's initial.
- Draw a shape with corners where a disc or a pill would do.
- Add a tagline, a caption or a line of explanation a screen is understood
  without.
- Turn a pawn into an avatar: no photo, no gradient, no badge on it.

## Open issues

- A game was played on one real phone (2026-12-23, installed, in aeroplane
  mode); no other phone or browser was tried. `light-dark()` needs
  Safari 17.5.
- The draw was walked in Chromium and in WebKit with simulated fingers, and
  opened on an iPhone (2026-12-24); no draw between real fingers was
  reported. Playwright's WebKit for Windows crashes on the view transition
  into the finger page, which an iPhone does not: there it is walked with
  `document.startViewTransition` removed.
- On the hub, belote, coinche and tarot are told apart by their names more
  than by their marks.
- At five players and 360 px, the tarot sheet's totals are 22 px against a
  21 px title: there is no more room.
- The example pages take Rubik from Google Fonts; the app self-hosts it.
