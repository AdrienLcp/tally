# 02 — Finger draw proof

Goal: numbers, measured on a real iPhone and a real Android phone, that say
what the finger draw can count on — before a screen is designed or a game is
built around it.

Multi-touch has failed here once: on Parallax's first phone pad, Adrien could
not touch two things at once (`C:/git/parallax/.handoff/vaisseaux.md`).

## Do

1. A bare page at a route no screen links to, deployed: a full-screen surface
   that draws one ring under every finger resting on it and prints the count
   now and the highest count seen. Pointer Events, `touch-action: none`.
2. Adrien opens it on both phones, in the browser and installed, and rests
   two, then four, then as many fingers as the table has hands. Noted for
   each: the highest count, what happens one finger past it, and which system
   gestures take the touches away (iOS three-finger gestures, Android's
   screenshot swipe, the edges).
3. Write the numbers and the gestures to avoid in `docs/architecture.md`
   (_The draw_).

## Done when

The table in `docs/architecture.md` gives, per phone and per way of opening
the app, how many fingers the draw may ask for, and step 03's draw page is
briefed with that number.
