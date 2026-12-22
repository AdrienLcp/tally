# 01 — Bootstrap

Goal: an installable empty PWA, `pnpm validate` green, CI green, served from
`https://tally.adrienlcp.com`. No game code.

## Read first

`toolkit/conventions/README.md`, `tooling.md`, `architecture.md`, `pwa.md`,
`privacy.md`; `toolkit/templates/base/` and `web-app/`. Pastime as the working
reference: `C:/git/pastime/vite.config.ts`, `src/infrastructure/pwa/`,
`src/service-worker/`, its `package.json` scripts and `.github/workflows/`.

## Do

1. `templates/base/` then `templates/web-app/` copied over it (name `tally`),
   port **5540**, `strictPort`, the preview on 5541; `LICENSE` (AGPL-3.0, as
   Pastime); `git config user.email` set to the personal address.
2. The dictionaries: French as the reference, English typed against it.
3. PWA as `pwa.md` says: the typed manifest (name "Tally", standalone),
   placeholder icons until step 03, the service worker precaching the build,
   the update prompt.
4. The GitHub repository `AdrienLcp/tally`; CI validates every push and
   deploys `main` to a Pages project `tally` (skill `cloudflare-pages` creates
   it and the secrets), custom domain `tally.adrienlcp.com`, `noindex` on the
   `pages.dev` hosts.
5. The project's line in `C:/git/toolkit/projects.md` (_Active_) and its site
   in `C:/git/analytics` (README, _Add it to a site_).

## Done when

- `pnpm validate` passes locally and in CI.
- `pnpm dev` serves on `http://localhost:5540`, seen in a browser.
- The deployed site shows Chrome's install prompt and opens offline after a
  first visit.
