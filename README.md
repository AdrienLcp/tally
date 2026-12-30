# Tally

The score sheet of a game played around a table: pétanque, Finnish skittles,
darts, yams, belote, coinche, tarot, and a free sheet for any other game
counted in points. One phone keeps the score of one game, offline, with no
account and nothing to install. It also draws one person, the teams
or the playing order, with fingers on the screen or from the players' names.

**Open:** [tally.adrienlcp.com](https://tally.adrienlcp.com)

<p>
  <img alt="The hub: a sheet to resume, the eight games, the draw" src="docs/screenshots/hub.webp" width="180" />
  <img alt="Pétanque: nine to seven, end by end" src="docs/screenshots/petanque.webp" width="180" />
  <img alt="Finnish skittles: one throw from fifty" src="docs/screenshots/skittles.webp" width="180" />
  <img alt="Darts: two darts of a visit thrown, from 501" src="docs/screenshots/darts.webp" width="180" />
  <img alt="Yams: the grid of three players" src="docs/screenshots/yams.webp" width="180" />
  <img alt="Tarot at five: the totals and the last deals" src="docs/screenshots/tarot.webp" width="180" />
  <img alt="The free sheet: points for two players out of four" src="docs/screenshots/free.webp" width="180" />
</p>

## How a score is counted

A sheet keeps what happened — an end, a throw, a cell, a deal — in order, and
never the score. The game's rules count the whole log again on every read, so
an entry of an hour ago is corrected or taken back and every total after it
follows. A sheet offers only what the rules take: at pétanque, a team at 11
is not offered three points.

Each game's rules come from the text its federation or its maker publishes,
and that text's worked examples are tests:

| Game             | Rules                                              | How the sheet reads them                           |
| ---------------- | -------------------------------------------------- | -------------------------------------------------- |
| Pétanque         | FIPJP, FFPJP                                       | [`docs/games/petanque.md`](docs/games/petanque.md) |
| Finnish skittles | International Mölkky Organisation                  | [`docs/games/skittles.md`](docs/games/skittles.md) |
| Darts            | World Darts Federation, Darts Regulation Authority | [`docs/games/darts.md`](docs/games/darts.md)       |
| Yams             | the maker's rules of Yahtzee                       | [`docs/games/yams.md`](docs/games/yams.md)         |
| Belote           | Fédération Française de Belote                     | [`docs/games/belote.md`](docs/games/belote.md)     |
| Coinche          | Fédération Française de Belote                     | [`docs/games/coinche.md`](docs/games/coinche.md)   |
| Tarot            | Fédération Française de Tarot                      | [`docs/games/tarot.md`](docs/games/tarot.md)       |

The free sheet has no rule but its own: points given or taken, side by side
([`docs/games/free.md`](docs/games/free.md)).

Sheets live on the phone; a JSON backup carries them to another one. What the
app is for is in [`PRODUCT.md`](PRODUCT.md), the shape of the code in
[`docs/architecture.md`](docs/architecture.md), its look in
[`DESIGN.md`](DESIGN.md).

## Develop

Node 26 and pnpm 12 (`corepack enable`).

```sh
pnpm install
pnpm dev        # http://localhost:5540
pnpm validate   # lint, spell, build, test: what CI runs
```

`pnpm preview` serves the production build, service worker included, on port
5541.

## Deploy

Every push to `main` that passes CI deploys `dist/` to Cloudflare Workers.
Shipping (`pnpm ship`), the hosting, the CI secrets and what to do when a
step breaks: [`docs/operations/`](docs/operations/README.md).

## License

AGPL-3.0.
