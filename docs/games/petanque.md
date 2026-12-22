# Pétanque

The rules the sheet counts by, where they are published, and what the sheet
decides where they are silent. Code: `src/features/petanque/`.

## Source

- **Règlement officiel du sport pétanque**, FIPJP, 2027 edition: approved by
  the FIPJP congress on 2026-11-21, applicable from 2027-01-01, 43 articles.
  French text published by the FFPJP:
  <https://www.ffpjp.org/portail/images/2026/reglements__texte/FIPJP_Reglement_officiel_petanque_2027.pdf>
  (index: <https://www.ffpjp.org/portail/reglements-textes/reglements-textes-officiels>).
- The edition it replaces (December 2020, 41 articles, in force until
  2026-12-31):
  <https://fipjp.org/images/pdf/reglements/REGLEMENT-OFFICIEL-SPORT-PETANQUE.pdf>,
  in English
  <https://fipjp.org/images/2021/reglements/Official_Rules_Petanque-En.pdf>.

Both read on 2026-12-22. Everything the sheet depends on says the same in the
two editions; the article numbers below are the 2027 ones.

## What the sheet takes from the rules

| Rule                                                                                                                                                                                                               | Article             | In the sheet                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------- |
| Two teams: three against three with two boules each, two against two or one against one with three boules each. No other formation.                                                                                | 1                   | Two sides, « A » and « B », up to three names each.                                                     |
| Each boule of a team closer to the jack than the other team's best boule scores one point. One team scores in an end.                                                                                              | 1 (2027 wording)    | An entry is an end: the team that scores, and its points.                                               |
| A team holds six boules at most.                                                                                                                                                                                   | 1                   | An end is worth 1 to 6 points (`MAX_POINTS_OF_AN_END`).                                                 |
| « Les parties se jouent en 13 points », and a competition may play its pool and play-off games to 11.                                                                                                              | 5                   | Two variants: `to-13`, offered first, and `to-11`.                                                      |
| An end is void when the jack is dead with boules left to both teams or to neither, when the two nearest boules are at the same distance with none left to play, or when no boule is left on the authorised ground. | 14, 30 (29 in 2020) | A void end is not written: the sheet counts the ends that score, and « Mène 10 » is the tenth of those. |
| The jack is dead and one team alone still holds boules: it scores as many points as boules it holds.                                                                                                               | 14                  | Written like any end.                                                                                   |

## What the rules do not say

These are the sheet's own decisions, not the federation's.

- **Past the target.** The text sets the game at 13 points and says nothing
  of a fourteenth. The sheet stops at the target: points that would pass it
  are not offered, and a team at 11 whose last end is worth four boules
  writes 2. The ruleset refuses the rest as `past_target`.
- **After the target.** Once a team has its 13 points, no end is written
  (`game_over`) until an earlier end is corrected or taken back.
- **One against one.** A player holds three boules, so an end there is worth
  3 points at most. The sheet does not ask for the formation and offers up to
  6.

## Left to the table

- Timed games, played under separate federation texts.
- Penalty points: a team late to the ground gives points to the other one
  (article 33). A sheet at a table has no control desk; such a point is not
  written.

## Worked example

The federation's text carries no numbered example. The game the tests hold
(`ruleset/petanque-ruleset.test.ts`) is the project's own, the one the design
pages show — Mamie Jo & Léa (A) against Marc & Hugo (B), to 13:

| End | Scores | Points | Score |
| --- | ------ | ------ | ----- |
| 1   | A      | 2      | 2–0   |
| 2   | B      | 1      | 2–1   |
| 3   | B      | 3      | 2–4   |
| 4   | A      | 1      | 3–4   |
| 5   | A      | 3      | 6–4   |
| 6   | B      | 2      | 6–6   |
| 7   | A      | 1      | 7–6   |
| 8   | B      | 1      | 7–7   |
| 9   | A      | 2      | 9–7   |
| 10  | B      | 2      | 9–9   |
| 11  | A      | 3      | 12–9  |
| 12  | B      | 1      | 12–10 |
| 13  | A      | 1      | 13–10 |

At 9–7 an end of five points for A is refused (`past_target`); after the
thirteenth end, any end is (`game_over`).
