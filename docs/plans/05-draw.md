# 05 — The draw

Goal: the table draws who starts, who deals, the teams or the playing order
— with fingers on the screen or from the players' names, on its own or from
a sheet.

Adrien, 2026-12-22: « On devrait pouvoir faire ce qu'on veut avoir, mais
pouvoir aussi le faire autrement (que l'app décide si y a les noms des
joueurs par exemple). »

## State — built 2026-12-24, not deployed, not seen on a phone

The five points below are built and described in `docs/architecture.md`
(_The draw_) and `DESIGN.md`; `pnpm validate` passes and the draw was walked
in Chromium with Playwright, by fingers and by names, reduced motion
included. Left to close the step: `pnpm ship`, then _Done when_ below on
Adrien's phone — five real fingers, a sixth one on the iPhone, and the teams
of a pétanque sheet drawn by names.

Point 4 holds for the teams only: no game built has a first player, a dealer
or an order to set.

## Read first

`docs/architecture.md` (_The draw_, with step 02's numbers); the draw page
of the chosen direction; `toolkit/conventions/motion.md`. Load `impeccable`.

## Do

1. The pure module: from a count of participants and a source of randomness
   to one of them, to teams of a given number, to an order. Unbiased picks;
   randomness handed in.
2. The finger surface: a ring under each finger, a short wait once the
   fingers hold still, the result shown on the fingers themselves. Never
   more fingers asked for than step 02 measured; a finger lifted or added
   starts the wait again.
3. The names surface: the same four results over the names of a sheet's
   players, or over names typed for the draw. It is the way in for whoever
   cannot rest a finger on the screen.
4. From a sheet: the result sets what the game uses — the first player, the
   dealer, the teams, the order — when the game has such a thing.
5. Reduced motion: the result appears without the build-up.

## Tests

- Each result over a fixed source of randomness; over many draws, every
  participant comes out about as often.
- Teams of unequal size when the count does not divide.

## Done when

Five people draw who starts with their fingers on Adrien's phone, then the
teams of a pétanque game from its sheet by names — on the deployed app.
