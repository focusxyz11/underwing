# Underwing: notes for Claude and for people

*Same trick, many lives.* A book of laws that many living things share, named after the moth that hides blue under wings like bark: paper above, blueprint beneath. Main thread: the naturalist's sheet (ink: outside, alive, in its place) and the engineer's sheet (blue: cut open, measured). A city made this way, and a view in only colour, are side tracks for later.

## One home for each thing

| What | Where |
| --- | --- |
| The moth, on the cover and in the tab | `tools/moth.mjs` draws `src/moth.svg` and `src/icon.svg` |
| The page: contents, a law, a life, a join, the proofs | `src/app.js`, `src/page.css` |
| The first 67 lives and their papers | `src/lives.js` |
| Their steps, laws and handles; how two are joined | `src/chains/` |
| The left sheet: how large it is drawn, the line of sizes, the map, what was noted | `src/field.js`; coasts in `src/data/land.json` |
| The water lily and the fig, which reach wide | `src/laws/reach.js`, `src/draw/reach.js` |
| Laws with thousands of lives | `src/laws/trees.js`, `bones.js`, `birds.js` |
| One question through all of them: what happens when it gets bigger, and how does it escape? | `src/laws/bigger.js`; a new law with many lives is one more entry in `GROUPS` |
| Things people make, under the same laws. `KINDS` holds the laws and the `ways` out, `MADE` one row for each thing | `src/laws/made.js`; `#made`, `#made/<id>`, together at `#bigger/made` |
| Somebody's own thing: a start, a name, the numbers that were changed | its address, `#made/<id>~<name>~<k=v,…>`; kept in that browser only |
| Every drawing, made from numbers | `src/draw/`; the two pens in `press.js` |
| What Lean checks | `proofs/`; tables of numbers in `proofs/numbers/` |
| How raw data became `trees`, `bones` and `birds.json` | `data/make/` |

Never edit by hand: `src/data/` and the tables in `proofs/`. The scripts in `data/make/` write `trees.json`, `bones.json` and `birds.json`; `npm run make` writes the rest. `assets/` holds pictures drawn once by the same pens.

## A chain

`k` handles (each with the law `l` it feeds) · `d` steps (picture, label, how to print it, how wide it is) · `l` laws (`eq`, `w` in plain words, `now` today's sum, `lean` the theorem, `proves`, `assume`, `src`) · `lim` where it stops · `f` the sum itself.

## Rules

- **Each step follows from the one before it,** and every handle sits under the law it changes.
- **A ✓ needs a theorem in `proofs/`.** Say what it proves and no more. A fitted rule is not a proof.
- **Unknown is an answer.** Never guess a limit. A guess, a typical value or a choice is marked ≈.
- **Every number has a paper or a calculation,** and every drawing is made from its numbers.
- **It must hold for millions.** Nothing is picked by hand that a rule can pick; a new life is data, not a new page.
- **Two sheets, two pictures.** Ink is the thing whole, from outside, shaded. Blue is the same thing cut open: the cut hatched, what was taken away dashed. Never the same picture in two colours.
- **Picture first.** Words are few and plain, in the middle, never in a small side window. No tour, no score, nothing cartoonish.
- **Replace, never add beside.** No new document when an old one can be changed.
- **A new rule is a new test.** Otherwise the owner judges it. The owner decides concepts and merges.

Check with `npm test`, `npm run build && npm run hands`, `npm run prove`; then look: `npm run look`.
