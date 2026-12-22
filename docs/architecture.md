# Architecture

What is planned, before the first line of code: each step of
`docs/plans/` replaces its part of this file with what was built.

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
    hub/            → the games, the sheet to resume
    sheet-frame/    → what every game shares: the sides, the log of entries,
                      correcting and taking back, save and resume, the end
                      of a game, the same table again
    draw/           → who starts, who deals, teams, order — by fingers or
                      by names
    petanque/       → one folder per game:
      ruleset/        pure rules: a fold over the entries (no React)
      presentation/   the sheet and the form of one entry
    skittles/, yams/, belote/, coinche/, tarot/ …  same shape
  infrastructure/
    storage/        → sheets, names, settings through @adrienlcp/safe-storage
    pwa/            → manifest, service worker registration
```

A game registers itself in one place; the hub and the frame read that
registry and know nothing else about the game. Reference:
`C:/git/pastime/src/features/game-frame/game-registry.ts`, `game-module.ts`.

## A sheet is a log

A sheet holds its game, its variant, its sides and the ordered list of its
entries. The score is never stored: a game's ruleset folds the entries into
what the sheet shows, on every read. Taking an entry back removes it,
correcting an old one replaces it, and the fold runs again — the deals after
it need no repair. Reference for the fold and its contract:
`C:/git/scoreboard/packages/core/src/match/ruleset.ts`, `match-log.ts`.

A ruleset answers a `Result`: an entry the rules refuse (a fourteenth point
at pétanque, tarot points that do not add up) is refused with its reason,
never stored.

The contract must fit six shapes of entry, checked on paper before the frame
is written (step 04):

| Game             | Sides                          | One entry                                                           |
| ---------------- | ------------------------------ | ------------------------------------------------------------------- |
| Pétanque         | two teams                      | an end: the team that scores, its points                            |
| Finnish skittles | players or teams, two and more | a throw: the pins' score, or a miss                                 |
| Yams             | players, one and more          | a cell: a player, a line, its value — in any order                  |
| Belote           | two teams                      | a deal: the taker, the points, the belote, the capot                |
| Coinche          | two teams                      | a deal: the contract, coinched or not, made or not                  |
| Tarot            | three to five players          | a deal: the taker, the contract, the bouts, the points, the bonuses |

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

Every key starts with `tally.` and carries its version, and each is read
through its schema: a value the app no longer understands reads as absent.
The backup file carries every `tally.*` entry. Reference:
`C:/git/budget/src/features/budget/backup.ts`.

## PWA

Installable and offline after the first visit: the service worker
(`src/service-worker/`) precaches the whole build and answers every address
with the app. A new version is swapped in on its own at a moment of rest —
before the first touch, or on a screen that calls `useUpdateAtRest`
(`infrastructure/pwa/app-update.ts`), the home page today — never over a
sheet being filled. The manifest is a typed module with its test; the icons
are drawn in `scripts/icons/` and rendered by `pnpm icons`. The screen will
stay awake while a sheet is open (`useScreenAwake`, `@adrienlcp/browser`).

The worker is checked on the deployed site in Playwright's Chromium
(`C:/git/toolkit/conventions/pwa.md`): the Claude desktop browser pane
registers none.

Dev port: **5540** (`strictPort`); the preview of the built app on 5541.
