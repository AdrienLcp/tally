# Example content — shared by every direction

The same table, the same games and the same words in every direction, so the
pages are compared on their design alone. Every figure below was counted by
the game's rules; a direction changes none of them. The data is synthetic.

The table: **Mamie Jo**, **Léa**, **Marc**, **Hugo**, **Inès**.

UI copy is French (the reference language). Screen titles use the common
name of a game: « Quilles finlandaises », « Yams ».

**A screen speaks through its controls.** A button is a verb of one or two
words, with an icon when one is recognised; a repeated or secondary action
(correct, take back, back) may be an icon alone, with its `aria-label` and
`title`. A label names and never explains: no tagline under a title, no line
of description under a game, no sentence saying what a control does, no
introduction above a form. Text earns its place for a rule, a consequence or
a result the screen cannot show otherwise. The copy below is all the copy:
add none.

## Pages of a direction

| File                | Screen                                                        |
| ------------------- | ------------------------------------------------------------- |
| `hub.html`          | The hub: a sheet to resume, the six games, the draw            |
| `petanque.html`     | A pétanque sheet mid-game, 9–7 — the one **live** page         |
| `tarot-entry.html`  | Entering deal 4 of a five-player tarot game                    |
| `tarot-sheet.html`  | The tarot sheet that deal lands on                             |
| `yams.html`         | A yams grid for four players, half filled, a cell being filled |
| `draw.html`         | The draw with five fingers down                                |
| `draw-result.html`  | The draw's result                                              |
| `end.html`          | The end of the pétanque game, 13–10                            |
| `icon.html`         | The app icon (`icon.svg`) at its sizes, on light and dark      |

Pages link to each other the way the app would: the hub's « Reprendre » opens
`petanque.html`, « Tarot » opens `tarot-entry.html`, « Yams » opens
`yams.html`, « Tirage au sort » opens `draw.html`; « Inscrire » opens
`tarot-sheet.html`; a sheet's back link opens `hub.html`; the draw's fingers
lead to `draw-result.html`; `petanque.html` links to `end.html` (a quiet
« Fin de partie » link is enough) and the hub's footer to `icon.html`.

## Hub

- App name: **Tally**, alone: no tagline.
- « Reprendre » — the sheet in progress: « Pétanque », « Mamie Jo & Léa 9 —
  Marc & Hugo 7 », « 9 mènes ».
- « Nouvelle feuille » — the six games by their names alone, each one a
  mark or pictogram the direction draws: Pétanque, Quilles finlandaises,
  Yams, Belote, Coinche, Tarot.
- « Tirage au sort » — its name alone.
- Footer: the theme (« Système », « Clair », « Sombre » — three buttons with
  `data-theme-set="system|light|dark"`, wired by `../theme.js`), « Français /
  English », « Sauvegarde », « Mentions légales », « Icône ».

## Pétanque, mid-game (`petanque.html`)

« Pétanque », « en 13 points ». Two teams: **Mamie Jo & Léa** (A) 9, **Marc &
Hugo** (B) 7. The next end is the tenth.

| Mène | Marque | Points | Score |
| ---- | ------ | ------ | ----- |
| 1    | A      | 2      | 2–0   |
| 2    | B      | 1      | 2–1   |
| 3    | B      | 3      | 2–4   |
| 4    | A      | 1      | 3–4   |
| 5    | A      | 3      | 6–4   |
| 6    | B      | 2      | 6–6   |
| 7    | A      | 1      | 7–6   |
| 8    | B      | 1      | 7–7   |
| 9    | A      | 2      | 9–7   |

- The entry: « Mène 10 » — the scoring team and its points, 1 to 6, in as
  few touches as the design allows. A team can never pass 13: the points
  that would are not offered.
- The log, « Mènes », newest first, each end with a way to correct it or take
  it back (icons); « Annuler » (the last end) is one touch away.
- This page is live: an entry lands (totals, log and the direction's
  signature move all follow, each change a transition), « Annuler » takes
  the last end back, and at 13 the page links to `end.html`.

## Pétanque, the end (`end.html`)

« Mamie Jo & Léa gagnent 13 à 10 », « 13 mènes, 48 minutes ». Ends 10 to 13:
B 2 (9–9), A 3 (12–9), B 1 (12–10), A 1 (13–10); the thirteen ends are
listed. Actions: « Revanche » (the same teams again), « Nouvelle feuille »,
« Corriger », and the back link to the hub.

## Tarot at five, the entry (`tarot-entry.html`)

« Tarot à 5 », « Donne 4 ». The form, with these values chosen:

| Field              | Choices                                              | Chosen      |
| ------------------ | ---------------------------------------------------- | ----------- |
| Preneur            | Léa, Hugo, Mamie Jo, Marc, Inès                      | **Léa**     |
| Roi appelé chez    | Hugo, Mamie Jo, Marc, Inès, « Seule » (plays alone)  | **Hugo**    |
| Contrat            | Petite, Garde, Garde sans, Garde contre              | **Garde**   |
| Bouts de l'attaque | 0, 1, 2, 3                                           | **2**       |
| Points de l'attaque| 0 to 91                                              | **49**      |
| Petit au bout      | Non, Attaque, Défense                                | **Attaque** |
| Poignée            | Aucune, Simple, Double, Triple                       | Aucune      |
| Chelem             | Non, Annoncé, Réussi                                 | Non         |

What the sheet says back while the form is filled, as results beside their
fields: « 41 à faire », « Défense 42 », « Réussie de 8 ». Then the count:
« (25 + 8 + 10) × 2 = 86 » and what each player takes: **Léa +172**, **Hugo
+86**, Mamie Jo −86, Marc −86, Inès −86. The action: « Inscrire ».

## Tarot at five, the sheet (`tarot-sheet.html`)

Deal 4 has just landed (its row is the new one). Each cell is what the deal
gave; the totals are under them; « Somme : 0 » shows the zero sum.

| Donne                                          | Léa  | Hugo | Mamie Jo | Marc | Inès |
| ---------------------------------------------- | ---- | ---- | -------- | ---- | ---- |
| 1 · Marc, Petite, avec Inès — chutée de 4      | +29  | +29  | +29      | −58  | −29  |
| 2 · Mamie Jo, Garde, avec Léa — faite de 20    | +90  | −90  | +180     | −90  | −90  |
| 3 · Hugo seul, Petite — faite de 4             | −29  | +116 | −29      | −29  | −29  |
| 4 · Léa, Garde, avec Hugo — faite de 8, petit au bout | +172 | +86  | −86      | −86  | −86  |
| **Total**                                      | 262  | 141  | 94       | −263 | −234 |

Actions: « Nouvelle donne » (opens `tarot-entry.html`), and on a deal the
icons to correct it and to take it back.

## Yams, four players (`yams.html`)

« Yams », « Tour 8 sur 13 », « À Léa de jouer ». A dash is an empty cell; a
0 is a cell struck with nothing.

| Ligne          | Léa | Hugo | Mamie Jo | Marc |
| -------------- | --- | ---- | -------- | ---- |
| As             | 3   | —    | 2        | 1    |
| Deux           | —   | 6    | 8        | —    |
| Trois          | 9   | 6    | —        | 12   |
| Quatre         | 12  | —    | 16       | —    |
| Cinq           | —   | 15   | 20       | 10   |
| Six            | 18  | —    | —        | 24   |
| Bonus (63 et plus : 35) | 42 / 63 | 27 / 63 | 46 / 63 | 47 / 63 |
| Brelan         | 22  | —    | 17       | —    |
| Carré          | —   | 0    | —        | 26   |
| Full           | 25  | 25   | —        | —    |
| Petite suite   | 30  | —    | 30       | 0    |
| Grande suite   | —   | 40   | —        | —    |
| Yams           | —   | —    | 50       | —    |
| Chance         | —   | 21   | —        | 19   |
| **Total**      | 119 | 113  | 143      | 92   |

The cell being filled: Léa's « Cinq ». The sheet offers the values the rules
allow and no other: 0, 5, 10, 15, 20, 25.

## The draw (`draw.html`, `draw-result.html`)

« Tirage au sort ». What is drawn, four choices, the first chosen: « Qui
commence », « Qui donne », « Les équipes », « L'ordre de jeu ».

- Before the fingers: « Posez un doigt chacun. » With the five down: « 5
  doigts. Ne bougez plus… ».
- The way in that needs no finger: « Par les noms ».
- The five fingers, in percent of the touch surface (x, y): (22, 24),
  (70, 18), (84, 55), (48, 78), (16, 62).
- The result: the finger at (70, 18) is drawn. « Ce doigt commence. »
  Actions: « Relancer », « Terminer ».

## The icon (`icon.html`, `icon.svg`)

`icon.svg` is square, 512 units, and holds inside the 80 % safe zone a
maskable icon needs. The page shows it at 512, 192, 96 and 48 px, on a light
and on a dark ground, with « Tally » under the smallest as a home screen
would.
