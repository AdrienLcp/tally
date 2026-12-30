# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Adrien's toolkit conventions (`C:/git/toolkit`) — Vite, React,
indented sass, react-router, static files on Cloudflare Workers, no server.

## Users

A family or a group of friends around a table, every age from a child to a
grandparent, with a game already under way and one phone between them. One of
them keeps the score; the others look at the phone when it is passed around
or lies on the table. Adrien's own family tables are the first.

## Product Purpose

Tally is the score sheet of a game played around a table: pétanque, Finnish
skittles, darts, yams, belote, coinche, tarot, and a free sheet for any other
game counted in points. One phone keeps the score of one game, does the
counting the rules ask for, and takes a wrong entry back. It also draws one person, the teams or the playing order, with fingers on the
screen or from the players' names. Success is a family table
that reaches for Tally instead of paper and a pen, and a tarot deal counted
without an argument.

## Positioning

Each game is scored by its own rules, written from the text its federation or
its maker publishes and tested on that text's worked examples: the sheet
knows a tarot contract, a coinche, a skittles score that falls back to 25. A
counter adds numbers; Tally counts the game, and the free sheet is there for
the games it does not know. And the score is a log of what
happened, so any entry, however old, is corrected or taken back.

## Operating Context

- One phone, portrait, 360 px wide and up, lying on the table or passed from
  hand to hand; also usable on a tablet or a computer.
- Pétanque and skittles are played outdoors, in daylight; card games and yams
  indoors, often in the evening.
- Entries are made between two deals or two throws by someone whose attention
  is on the game. A wrong entry is the common case: taking a point back was
  the first thing asked of Scoreboard after its first real use.
- A game lasts from twenty minutes to a whole evening. The screen locks, the
  phone is used for something else, the page reloads: the sheet is exactly
  where it was.
- Offline is ordinary: a garden, a campsite, a holiday house.
- Installed on the home screen as a PWA, or opened from a link with nothing
  to install.

## Capabilities and Constraints

- Static files, no server, no account: every sheet, name and setting lives on
  the device, carried elsewhere by a JSON backup.
- One game at one table. A day of matches — who meets whom, pools, a
  bracket, a second screen — is Scoreboard (`C:/git/scoreboard`), never here.
- The first version holds, in build order: pétanque, Finnish skittles
  (Mölkky's scoring), yams (the single 13-line column), belote, coinche,
  tarot at three, four and five players. Darts (501) and the free sheet were
  added on 2026-12-26.
- A score is derived from the ordered log of a sheet's entries, never stored.
- The draw gives one of three results — one person (who starts, who deals:
  the table knows), the teams, the playing order — from fingers resting on
  the screen or from the names of the sheet's players. It runs on its own or
  from a sheet.
- French is the reference language, English must fit.
- Vocabulary: a **sheet** is one game being scored; a **side** is what holds
  a score, a player or a team; an **entry** is one thing that happened — an
  end, a throw, a cell, a deal.
- Each game's options are the choices its published rules leave open
  (`docs/games/`). Adrien has no house rule to add (2026-12-26): the
  published rules decide.
- Undecided: whether finished sheets stay as a history. A yams grid with
  several columns is not planned.

## Brand Commitments

- Name: **Tally**, at `tally.adrienlcp.com` (settled 2026-12-22).
- No ads, no account, no dark patterns, no gamified pressure.
- Mölkky and Yahtzee are trademarks: such a name says, in a sentence, which
  game's score is kept; it is never the app's name or a screen's title.
- The finger draw is a mechanic other apps made known (Chwazi). Tally takes
  the mechanic alone: its name, its look and its words are its own.

## Evidence on Hand

No users, reviews or statistics yet: none may be invented. The one
observation is the request quoted above. Each game's rules and their source
are in `docs/games/<game>.md`, written at that game's step.

## Product Principles

1. The table comes first: the phone is glanced at, the game is watched. An
   entry takes a few touches.
2. The sheet counts as the rules do, so the table trusts the total.
3. A mistake costs one step: any entry is corrected or taken back.
4. Interruptible: a locked screen or a closed tab loses nothing.
5. Everyone at the table is in: every age, and a way into the draw for
   whoever cannot rest a finger on the screen.

## Accessibility & Inclusion

WCAG AA in light and dark, legible outdoors in daylight; figures large
enough to be read at arm's length; a word, a shape or a position beside every
colour that tells sides apart; touch targets of 44 px and more; reduced
motion honoured; the draw has an entry that needs no finger on the screen.
