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
    hub/            → the sheets to resume, a new sheet of each game
    sheet-frame/    → what every game shares:
      ruleset.ts, log.ts          the contract, the fold over the entries
      sheet.ts, sides.ts          a stored sheet, its sides as a screen shows them
      game-definition.ts          what the hub knows of a game before its chunk
      game-module.ts              what the frame gets once the chunk is loaded
      game-registry.ts            the one place a game is registered
      opened-sheet.ts, stored-log.ts, sheet-loader.ts
      presentation/               the table of a new sheet, the sheet's page
    petanque/       → one folder per game:
      petanque-definition.ts, petanque-module.ts
      ruleset/                    pure rules: a fold over the entries (no React)
      presentation/               the sheet, the entry of an end, the result
    backup/         → everything the app keeps, out to a file and back
    legal/
    draw/, skittles/, yams/, belote/, coinche/, tarot/ … to come, same shape
  infrastructure/
    router/         → the routes; the only folder that imports react-router
    storage/        → one module per key, through @adrienlcp/safe-storage
    pwa/            → manifest, service worker registration
    clock.ts, ids.ts, browser.ts, diagnostics.ts
  presentation/
    components/     → pawn, die, mark, pill, icon button, fold, text field
    i18n/, styles/
```

A game registers itself in `game-registry.ts`; the hub and the frame read
that registry and know nothing else about the game. A game not built yet is
absent from it, so absent from the hub.

## Routes

| Address            | Page                                                               |
| ------------------ | ------------------------------------------------------------------ |
| `/`                | the hub: one panel per sheet still played, then the games          |
| `/new/:game`       | the table of a new sheet: its variant, its sides' names            |
| `/sheets/:sheetId` | a sheet — its game's own sheet while played, the result once ended |
| `/backup`          | export and restore                                                 |
| `/legal`           | legal notice and privacy                                           |
| anything else      | not found, with the way back to the hub                            |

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
type Table = { sideCount: number; variantId: string }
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

### The six entries, walked through it

Checked on paper before the frame was written (step 04); only pétanque is
built.

| Game             | `Entry`                                                | `Standing` remembers                | Refuses                                           | `winners`                                    |
| ---------------- | ------------------------------------------------------ | ----------------------------------- | ------------------------------------------------- | -------------------------------------------- |
| Pétanque         | `{ side, points }`                                     | the target, a total a side          | a count out of 1–6, an end past the target        | the first side at the target                 |
| Finnish skittles | `{ side, score }`, 0 for a miss                        | totals, misses in a row, who is out | a throw by a side that is out                     | the side at exactly 50, or the last one in   |
| Yams             | `{ side, line, value }`, in any order                  | each side's filled cells            | a cell filled twice, a value its line cannot hold | the highest totals once every cell is filled |
| Belote           | `{ taker, points, belote, capot }`                     | a total a team                      | points that do not add up                         | the first team at the variant's target       |
| Coinche          | `{ taker, contract, coinched, made, points }`          | a total a team                      | a contract the variant does not allow             | the first team at the variant's target       |
| Tarot at five    | `{ taker, partner, contract, bouts, points, bonuses }` | a total a player, summing to zero   | points over 91, a partner who is the taker        | never: the table ends the game               |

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
  the score never decides, so a game is ended by the table: `closedAt` on
  the sheet, set by the frame's « Fin de partie », which every game gets. A
  sheet ended with nothing written is removed.
- **`Table` carries the count of sides.** Tarot at three, four or five and
  skittles at any count read it in `begin`.
- **A game draws its own sheet.** A yams grid is not a list of ends; the
  frame hands the closed sheet its own actions (the same table again, a new
  sheet, back to correct) as a slot.

Known limit: `Table.variantId` is one string. Pétanque's two targets fit; a
game whose options combine (the house rules of belote, coinche and tarot,
steps 08–10) will widen `Table`, not the ruleset.

### Sides

A side is the names typed for it, possibly none (`sides.ts`). A team shows
its letter on its pawn and its members joined by « & », or « Équipe A »; a
player shows their initial, or « Joueur 1 ». Colours follow the order of the
sides. Names typed are remembered, the latest first, and offered again on
the next sheet.

## The draw

One pure module turns a count of participants and a source of randomness
into a result — one of them, teams, an order — and two surfaces feed it:
fingers resting on the screen, or the names of a sheet's players. Randomness
comes from `crypto.getRandomValues` through one helper, handed in so a test
fixes it.

The finger surface counts on what two real phones gave on 2026-12-22, read
on a bare touch page since removed (`git show 2770bc5`):

| Phone                    | Fingers held at once          | One finger more                                   | `navigator.maxTouchPoints` |
| ------------------------ | ----------------------------- | ------------------------------------------------- | -------------------------- |
| iPhone 13                | 5                             | all five are taken back at once (`pointercancel`) | 5                          |
| Samsung Galaxy S25 Ultra | 10, every finger of two hands | not tried                                         | 5                          |

- **Five fingers hold on both phones**: the draw may ask for five anywhere.
- **Past five, only the phone knows.** The Samsung announces 5 and carries
  10, so the announced number is no limit to read; the iPhone carries 5 and
  says nothing before the sixth.
- **A sixth finger on an iPhone is not refused: it takes the five others
  away.** The draw reads every finger taken back at once as one finger too
  many, never as the table leaving, and a table of more than five there
  draws by names.
- Not measured: the system gestures (three fingers, the screenshot swipe, the
  edges) — no touch was taken back on the Samsung with ten fingers down — and
  whether the page was in a tab or installed. Five is iOS's own limit on an
  iPhone, whatever opens the page.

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
