# Architecture

What is built says so; the rest is the plan. Each step of `docs/plans/`
replaces its part of this file with what was built.

## No server, nothing to pay

Everything is computed and kept on the device. The app is static files on
Cloudflare Pages (free), served at `tally.adrienlcp.com`, deployed from `main`
by GitHub Actions (`docs/operations/`). The Pages project is `tally`, its own
host `tally-2gh.pages.dev` (kept out of search engines by `public/_headers`);
the custom domain is a proxied CNAME to it. Unknown paths answer 200 with the
app.

## Layout

One app at the repository root, no workspace until a second app exists:

```
src/
  features/
    hub/            → the sheets to resume, a new sheet of each game, the draw
    sheet-frame/    → what every game shares:
      ruleset.ts, log.ts          the contract, the fold over the entries
      sheet.ts, sides.ts          a stored sheet, its sides as a screen shows them
      game-definition.ts          what the hub knows of a game before its chunk
      game-module.ts              what the frame gets once the chunk is loaded
      game-registry.ts            the one place a game is registered
      opened-sheet.ts, stored-log.ts, sheet-loader.ts
      dealer.ts, verdict.ts       who deals, the sentence of a result
      presentation/               the table of a new sheet, the sheet's page, and
                                  what the games' sheets are made of
    petanque/       → one folder per game:
      petanque-definition.ts, petanque-module.ts
      ruleset/                    pure rules: a fold over the entries (no React)
      presentation/               the sheet, the entry of an end, the result
    draw/           → one person, the teams, the playing order:
      draw.ts                     the pure draw, its randomness handed in
      finger-table.ts             the fingers resting, a fold over the touches
      sheet-draw.ts, sheet-draw-loader.ts   a sheet's names, its drawn teams
      presentation/               the page, the finger surface, the names
    backup/         → everything the app keeps, out to a file and back
    legal/
    skittles/, darts/, yams/, belote/, coinche/, tarot/, free/   same shape as petanque/
    belote-deal/    → what belote and coinche count and ask the same way
  infrastructure/
    router/         → the routes; the only folder that imports react-router
    storage/        → one module per key, through @adrienlcp/safe-storage
    pwa/            → manifest, service worker registration
    clock.ts, ids.ts, browser.ts, diagnostics.ts, random.ts
  presentation/
    components/     → pawn, die, mark, pill, icon button, fold, dock, text
                      field, segmented choice, page head
    i18n/, styles/
```

A game registers itself in `game-registry.ts`; the hub and the frame read
that registry and know nothing else about the game.

## Routes

| Address                 | Page                                                               |
| ----------------------- | ------------------------------------------------------------------ |
| `/`                     | the hub: one panel per sheet still played, the games, the draw     |
| `/new/:game`            | the table of a new sheet: its variant, its sides' names            |
| `/sheets/:sheetId`      | a sheet — its game's own sheet while played, the result once ended |
| `/draw`                 | the draw on its own, between fingers or names                      |
| `/sheets/:sheetId/draw` | the draw between a sheet's players, opened from the sheet's head   |
| `/backup`               | export and restore                                                 |
| `/legal`                | legal notice and privacy                                           |
| anything else           | not found, with the way back to the hub                            |

Every page is a lazy chunk; a sheet's loader reads the stored sheet, loads
its game and counts its log before the page renders. The theme and the
language are chosen at the foot of the hub: there is no settings page. A page
change cross-fades through React's `<ViewTransition>`, keyed by the address
(`root-route.tsx`).

## A sheet is a log

A sheet (`sheet.ts`) holds its game, its variant, its sides, when it was
started and ended, and the ordered list of its entries, each under a number
it keeps for good. The score is never stored: the game's ruleset folds the
entries into what the sheet shows, on every read (`standingsAfter`,
`log.ts`). Taking an entry back removes it, correcting an old one replaces
it, and the fold runs again — the entries after it need no repair. A change
the rules refuse anywhere along the log is refused whole.

### The contract

```ts
type Table = { options: Record<string, string>; sideCount: number; variantId: string }
type Scores = { totals: readonly number[]; winners: readonly number[] | null }

type Ruleset<Entry, Standing, Refusal extends string> = {
  begin: (table: Table) => Standing
  write: (standing: Standing, entry: Entry) => Result<{ standing: Standing }, Refusal>
  scoresOf: (standing: Standing) => Scores
}

type GameModule<Entry, Standing, Refusal extends string> = {
  ruleset: Ruleset<Entry, Standing, Refusal>
  entrySchema: z.ZodMiniType<Entry>     // an entry read back from storage
  OpenSheet: React.FC<{ sides; variantId; play; onClose }>
  ClosedSheet: React.FC<{ sides; variantId; log; actions }>
}
```

`play` is the counted log (`entries`, the `standings` after each, the
`standing` now) with `add`, `correct`, `takeBack` and `accepts({ entry,
replacing? })`: a sheet offers only what the rules take, so a refusal is
never an error message. The frame counts and saves; the game says what the
table did and draws its own sheet. A registry holds games of different types
side by side, so a module is sealed (`sealGameModule`) and its three types
come back together to whoever opens it — no cast, no `unknown` entry handed
to a ruleset.

### The entries, walked through it

| Game             | `Entry`                                                             | `Standing` remembers                                         | Refuses                                           | `winners`                                    |
| ---------------- | ------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------- | -------------------------------------------- |
| Pétanque         | `{ side, points }`                                                  | the target, a total a side                                   | a count out of 1–6, an end past the target        | the first side at the target                 |
| Finnish skittles | `{ side, score }`, 0 for a miss                                     | totals, misses in a row, who is out                          | a throw by a side that is out                     | the side at exactly 50, or the last one in   |
| Darts            | `{ side, darts }`, one to three darts                               | the score each side has left, its darts, the last visit      | a visit once the leg is won, a triple bull        | the side that brings its score to zero       |
| Yams             | `{ side, line, value }`, in any order                               | each side's filled cells                                     | a cell filled twice, a value its line cannot hold | the highest totals once every cell is filled |
| Belote           | `{ taker, points, belote, capot }`                                  | a total a team, the points held over                         | points that do not add up                         | the first team at the variant's target       |
| Coinche          | `{ taker, bid, stake, points, belote, capot, announcements }`       | a total a team, who reached the target by more than a belote | a bid out of the scale, points that do not add up | the first team at the variant's target       |
| Tarot            | `{ taker, partner, contract, bouts, points, petit, handful, slam }` | a total a player, summing to zero                            | points over 91, a partner who is the taker        | never: the table ends the game               |
| Free sheet       | `{ points }`, one count a side                                      | a total a side                                               | a line that gives nothing                         | never: the table ends the game               |

What each asked of the contract:

- **`Standing` is the game's own.** Skittles must remember misses in a row,
  yams which cells are filled; nothing outside the game reads a standing but
  through `scoresOf`.
- **An entry names its side.** A throw corrected or taken back does not shift
  whose throw the others were; a yams cell is filled in any order.
- **`accepts` takes `replacing`.** Correcting a yams cell offers that cell
  again; correcting a pétanque end offers the counts the rest of the log
  still allows.
- **`winners` is a list, or `null`.** Two players may tie at yams; at tarot
  and on a free sheet the score never decides, so a game is ended by the table: `closedAt` on
  the sheet, set by the frame's « Fin de partie », which every game gets. A
  sheet ended with nothing written is removed.
- **`Table` carries the count of sides.** Tarot at three, four or five and
  skittles at any count read it in `begin`.
- **A game draws its own sheet.** A yams grid is not a list of ends; the
  frame hands the closed sheet its own actions (the same table again, a new
  sheet, back to correct) as a slot.

`Table.variantId` is the one choice a sheet's caption names (« en 13
points »); `Table.options` holds the house rules a definition lists, each by
its id, and a ruleset reads its default for one that is missing: a sheet
stored before an option existed still counts.

### What the sheets share

`sheet-frame/presentation/` holds the pieces: the scoreboard, the log of
entries with its corrections (`entry-log.tsx`), the draft of an entry and its
correction (`use-entry-draft.ts`), the count of a deal before it is written
(`deal-count.tsx`), the end of a game (`game-won.tsx`, `closed-game.tsx`). A
game brings its entry form and what a row of its log says.

### The dealer

A definition with `hasDealer` gets « Léa distribue » over its sheet. Who
deals is derived: the first dealer moved on by the entries written, round the
seats (`dealer.ts`; partners face each other). Touching it passes the deal by
moving `firstDealer`, kept on the sheet: a passed deal is not an entry. A
rematch goes on where the last deal stopped.

### Sides

A side is the names typed for it, possibly none (`sides.ts`). A team shows
its letter on its pawn and its members joined by « & », or « Équipe A »; a
player shows their initial, or « Joueur 1 ». Colours follow the order of the
sides. Names typed are remembered, the latest first, and offered again on
the next sheet.

## The draw

`draw.ts` turns a count of participants and a source of randomness into a
result: one of them, teams, or a playing order. A
participant is a number — a finger's place among the fingers resting, a
name's among the names typed — so the module knows neither surface.

- **Randomness is handed in** as `(bound) => a whole number below it`. The
  app hands `randomBelow` (`infrastructure/random.ts`):
  `crypto.getRandomValues`, a word drawn again when it falls in the uneven
  tail of 2³², so no participant comes out more often than another. A test
  hands a scripted or a seeded one.
- **Teams are an order dealt round the teams**, so their sizes differ by one
  at most and the first teams hold the extra participant (five into two:
  three and two). A draw takes two participants at least, and one a team.

### By fingers

The fingers resting are a fold over the touches (`finger-table.ts`), as a
score is a fold over a sheet's entries; the surface (`finger-draw.tsx`) only
hands it pointer events and draws what it holds.

- **Five fingers at most.** A sixth one resting is kept aside: the draw waits
  for it to lift and says « 5 doigts au plus ».
- **Five touches taken back in a row are one finger too many**: what an
  iPhone does at the sixth finger. The surface says so and starts over.
- **The draw falls once the fingers held still for two seconds**: none
  arriving, none leaving. A finger that moves is followed and restarts
  nothing.
- **The result stays once the fingers lift**, until « Relancer » or
  « Terminer ».
- The surface reads `offsetX`/`offsetY` on itself, its children let every
  touch through, and it takes no scroll, zoom, selection or long-press menu:
  the page of step 02, kept.

It counts on what two real phones gave on 2026-12-22, read on a bare touch
page since removed (`git show 2770bc5`):

| Phone                    | Fingers held at once          | One finger more                                   | `navigator.maxTouchPoints` |
| ------------------------ | ----------------------------- | ------------------------------------------------- | -------------------------- |
| iPhone 13                | 5                             | all five are taken back at once (`pointercancel`) | 5                          |
| Samsung Galaxy S25 Ultra | 10, every finger of two hands | not tried                                         | 5                          |

- **Five fingers hold on both phones**: the draw asks for five anywhere.
- **Past five, only the phone knows.** The Samsung announces 5 and carries
  10, so the announced number is no limit to read; the iPhone carries 5 and
  says nothing before the sixth.
- Not measured: the system gestures (three fingers, the screenshot swipe, the
  edges) — no touch was taken back on the Samsung with ten fingers down — and
  whether the page was in a tab or installed. Five is iOS's own limit on an
  iPhone, whatever opens the page.

### By names

Up to twelve names on its own, as many as its sides hold from a sheet
(`name-draw.tsx`). A name's rank gives its pawn; the names typed are
remembered as a sheet's are. The page opens on the names when the screen
takes one touch at a time (`takesSeveralFingers`, `browser.ts`) or when the
sheet already has enough names, on the fingers otherwise; either leads to the
other.

### From a sheet

The sheet's head opens `/sheets/:sheetId/draw`, whose loader reads the
stored sheet and its game's definition, never the game's chunk
(`sheet-draw-loader.ts`). The names are the sheet's, side after side.

- **Teams drawn by names become the sheet's sides** when the game is played
  in teams and nothing is written on the sheet yet (`sheet-draw.ts`), saved
  as the draw falls. Once an end is written, a side's score belongs to those
  who played it: the draw shows its teams and changes nothing.
- **The order drawn becomes the players' order**, and **the person drawn**
  deals first where cards are dealt, plays first elsewhere (`withDrawKept`),
  under the same condition: nothing written yet.
- A draw by fingers names nobody, so it changes no sheet.

## Storage

Every key starts with `tally.` (the audience opt-out apart) and each is read
through its schema: a value the app no longer understands reads as absent,
and is left on the device.

| Key                   | Holds                                                  |
| --------------------- | ------------------------------------------------------ |
| `tally.sheet.v1.<id>` | one sheet; one key a sheet, so a torn one costs itself |
| `tally.names.v1`      | the names typed, the latest first, forty at most       |
| `tally.locale`        | the language chosen                                    |
| `tally.theme`         | the theme chosen                                       |
| `analytics:ignore`    | the refusal of the audience measure                    |

A sheet is written on every change of its log (`use-sheet-play.ts`), so a
reload or a locked phone resumes it; a write the browser refuses is said on
the sheet. A sheet of another version of the format, or of a game the app
does not score, reads as absent. An ended sheet stays in storage, listed
nowhere yet.

The backup (`features/backup/`) is one JSON file, `tally-<day>.json`,
carrying every `tally.*` entry as stored; restoring replaces them all, after
a confirmation that names the backup's day.

## PWA

Installable and offline after the first visit: the service worker
(`src/service-worker/`) precaches the whole build and answers every address
with the app. A new version is swapped in on its own at a moment of rest —
before the first touch, or on a screen that calls `useUpdateAtRest`
(`infrastructure/pwa/app-update.ts`), the hub today — never over a
sheet being filled. The manifest is a typed module with its test; the icons
are drawn in `scripts/icons/` and rendered by `pnpm icons`. The screen stays
awake while a sheet is played (`useScreenAwake`, `@adrienlcp/browser`).

The worker is checked on the deployed site in Playwright's Chromium
(`C:/git/toolkit/conventions/pwa.md`): the Claude desktop browser pane
registers none.

Dev port: **5540** (`strictPort`); the preview of the built app on 5541.
