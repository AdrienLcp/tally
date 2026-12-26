# Build plan — index

**Reading a step.** This table is enough to choose; then open only the file of
the step taken. A delivered step keeps its line here (with the date) and loses
its file; what it taught goes into `docs/architecture.md` or the game's
`docs/games/<game>.md`.

Steps run in order: each one ends deployed and walked on the deployed app by
the session that built it, at a phone's size, in Chromium and in WebKit.
Where a step says « on a phone », that walk is what it asks for; Adrien's
phone is asked for one named thing no browser can show.

| #   | Step               | In one line                                                                                     | State           |
| --- | ------------------ | ----------------------------------------------------------------------------------------------- | --------------- |
| 01  | Bootstrap          | Root app from toolkit's templates, PWA, CI, Pages on `tally.adrienlcp.com`                      | done 2026-12-22 |
| 02  | Finger draw proof  | A bare touch page online: how many fingers a real iPhone and a real Android report              | done 2026-12-22 |
| 03  | Design direction   | Full example pages per direction (hub, sheets, the draw), Adrien picks, the pick enters the app | done 2026-12-23 |
| 04  | Frame and pétanque | Registry, hub, sides, the log and its corrections, save and resume, backup — on pétanque        | done 2026-12-23 |
| 05  | The draw           | One person, teams, order — by fingers or by names, alone or from a sheet                        | done 2026-12-24 |
| 06  | Finnish skittles   | Exactly 50, back to 25 beyond, three misses in a row                                            | done 2026-12-26 |
| 07  | Yams               | The single 13-line column, cells filled in any order, the upper bonus                           | done 2026-12-26 |
| 08  | Belote             | Deals between two teams: the taker, the belote, the capot, a failed take                        | done 2026-12-26 |
| 09  | Coinche            | Contracts, coinche and surcoinche, the scoring a table chooses                                  | done 2026-12-26 |
| 10  | Tarot              | Three, four and five players: contract, bouts, petit au bout, handfuls, slam, a zero sum        | done 2026-12-26 |
| 11  | Launch             | Offline and install pass on real phones, share card and crawl files, README, portfolio page     | phones left     |
| 12  | Darts, free sheet  | 501 counted dart by dart; points given to anyone, for a game Tally does not know                | done 2026-12-26 |
