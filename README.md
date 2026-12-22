# Tally

The score sheet of a game played around a table: pétanque, Finnish skittles,
yams, belote, coinche, tarot. One phone keeps the score of one game, offline,
with no account and nothing to install. It also draws who starts, who deals,
the teams or the playing order, with fingers on the screen or from the
players' names.

**Open:** [tally.adrienlcp.com](https://tally.adrienlcp.com)

Being built: what it is for is in [`PRODUCT.md`](PRODUCT.md), the steps in
[`docs/plans/`](docs/plans/README.md), the shape of the code in
[`docs/architecture.md`](docs/architecture.md).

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

Every push to `main` that passes CI deploys `dist/` to Cloudflare Pages.
Shipping (`pnpm ship`), the hosting, the CI secrets and what to do when a
step breaks: [`docs/operations/`](docs/operations/README.md).

## License

AGPL-3.0.
