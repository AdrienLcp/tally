# 11 — Launch

Goal: a family table uses Tally without Adrien explaining it, and the
portfolio shows it.

## Read first

`toolkit/conventions/seo.md` (the checklist this step ends on), `privacy.md`,
`testing.md` (the Lighthouse gate). Reference for a single-page PWA:
`C:/git/pastime` commit `4c81103`.

## Do

1. Offline and install pass on a real iPhone and a real Android phone:
   install, aeroplane mode, one sheet per game, the draw, a backup restored
   on the other phone, the update prompt after a new deploy.
2. The checklist of `seo.md`: head, structured data, icons, the share image
   (`impeccable`, from `DESIGN.md`), `robots.txt`, `sitemap.xml`, `noindex`
   on every host but the custom domain, and the test that guards it.
3. `pnpm lighthouse` on the hub, one sheet per game and the draw.
4. README: what it is, screenshots, how a score is derived and where each
   game's rules come from, develop and deploy.
5. Portfolio (`C:/git/portfolio`): a project page for Tally, following the
   existing project pages.

## Done when

Every line of the `seo.md` checklist holds, the PWA is installed on Adrien's
phone, and the portfolio page is online.
