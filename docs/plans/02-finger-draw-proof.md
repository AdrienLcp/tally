# 02 — Finger draw proof

Goal: numbers, measured on a real iPhone and a real Android phone, that say
what the finger draw can count on — before a screen is designed or a game is
built around it.

Multi-touch has failed here once: on Parallax's first phone pad, Adrien could
not touch two things at once (`C:/git/parallax/.handoff/vaisseaux.md`).

## Done

The instrument is online at `https://tally.adrienlcp.com/lab/touch`
(`src/features/touch-lab/`), `noindex`, linked from the placeholder home page
alone: an installed app opens on the home page, with no address bar. It draws a
ring under every finger and prints four figures: the fingers down now, the
most seen in this try, how many the system took back (`pointercancel`), and
how many touches the browser announces (`navigator.maxTouchPoints`). A try
runs from the first finger down to the last one gone, and its figures stay on
screen until the next first finger. A line says whether the page is opened
installed or in a browser tab. Checked in Chromium with three simulated
touches, a move and a cancel.

## Do

1. Adrien opens it on an iPhone and on an Android phone, in the browser then
   installed, and rests two, then four, then as many fingers as the table has
   hands. Noted for each of the four cases: the highest count, what happens
   one finger past it, and which system gestures take the touches away (iOS
   three-finger gestures, Android's screenshot swipe, the edges).
2. Write the numbers and the gestures to avoid in `docs/architecture.md`
   (_The draw_).
3. Remove the page: `src/features/touch-lab/`, its link on the home page, its
   route in `navigation.ts` and `routes.tsx`, its `touchLab` keys in both dictionaries, and
   `isStandaloneDisplay` and `announcedTouchPoints` in
   `infrastructure/browser.ts` if nothing else reads them by then.

## Done when

The table in `docs/architecture.md` gives, per phone and per way of opening
the app, how many fingers the draw may ask for, and step 03's draw page is
briefed with that number.
