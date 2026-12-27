# Underwing: notes for Claude and for people

_Same trick, many lives._ A book of laws that many living things share, named after the moth that hides blue under wings like bark: paper above, blueprint beneath. Main thread: the naturalist's sheet (ink: outside, alive, in its place) and the engineer's sheet (blue: how it works, drawn to size). A city made this way, and a view in only colour, are side tracks for later.

## One home for each thing

| What                                                                                                                                                                           | Where                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| The moth, on the cover and in the tab                                                                                                                                          | `tools/moth.mjs` draws `src/moth.svg` and `src/icon.svg`                                                            |
| The first page: the tree of life, the laws, the threads between them; which branch each life is on                                                                             | `src/cover.js`; `src/laws/kin.js`, and `kin` in `data/homes.json`                                                   |
| The page: a law, a life, a join, the proofs; `MANY` holds every large group: its lives, chain, page, cloud, and which numbers Lean worked out again                            | `src/app.js`, `src/page.css`                                                                                        |
| The first 104 lives and their papers                                                                                                                                           | `src/lives.js`                                                                                                      |
| Their steps, laws and handles; how two are joined                                                                                                                              | `src/chains/`                                                                                                       |
| The left sheet: how large it is drawn, the line of sizes, the map, what was noted                                                                                              | `src/field.js`; coasts in `src/data/land.json`                                                                      |
| The water lily and the fig, which reach wide                                                                                                                                   | `src/laws/reach.js`, `src/draw/reach.js`                                                                            |
| Laws with thousands of lives                                                                                                                                                   | `src/laws/trees.js`, `bones.js`, `birds.js`, `fish.js`, `small.js`; what they share in `pack.js`                    |
| One question through all of them: what happens when it gets bigger, and how does it escape?                                                                                    | `src/laws/bigger.js`; a new law with many lives is one more entry in `GROUPS`                                       |
| Things people make, under the same laws. `KINDS` holds the laws and the `ways` out (the living tricks a thing can take), `MADE` one row for each thing; their working drawings | `src/laws/made.js`, `src/plan/built.js`; `#made`, `#made/<id>`, together at `#bigger/made`                          |
| Somebody's own thing: a start, a name, the numbers that were changed                                                                                                           | its address, `#made/<id>~<name>~<k=v,…>`; kept in that browser only                                                 |
| The two sheets as one system: the rows, the chosen step                                                                                                                        | `src/spread.js`                                                                                                     |
| Two lives joined on the two sheets, and what passes across the fold                                                                                                            | `src/joined.js`                                                                                                     |
| The working drawings, one for each kind of step; a life gets the spread when all its steps have one                                                                            | `src/plan/`: `index.js` says which belongs to what, `kit.js` holds the pen and the sizes, `same.js` what many share |
| What is proved, as four pictures                                                                                                                                               | `src/proved.js`; their shapes in `src/laws/claims.js`, worked out by `tools/make/claims.mjs`                        |
| Whose work this is, and on what terms: one list, which the page `#credits` reads                                                                                               | `CREDITS.md`, `src/credits.js`                                                                                      |
| Where the first lives live and what they eat                                                                                                                                   | `data/homes.json`, by hand, one row each; `data/make/homes.py` adds the maps                                        |
| How width really grows with size, with relatives counted as relatives                                                                                                          | `src/data/kin.json`, by `data/make/kin.py`; again when the points in `bigger.js` change                             |
| Every drawing, made from numbers                                                                                                                                               | `src/draw/`; the two pens in `press.js`                                                                             |
| What Lean checks                                                                                                                                                               | `proofs/`; tables of numbers in `proofs/numbers/`                                                                   |
| How raw data became `trees`, `bones`, `birds`, `fish` and `small.json`; the English names of the last two                                                                      | `data/make/`; `more-names.json`                                                                                     |
| The letters, the picture for shared links, every licence                                                                                                                       | `assets/`, `licenses/`                                                                                              |

Never edit by hand: `src/data/` and the tables in `proofs/`. The scripts in `data/make/` write `trees.json`, `bones.json`, `birds.json`, `fish.json`, `small.json`, `homes.json` and `kin.json`; `npm run make` writes the rest. `assets/` holds pictures drawn once by the same pens.

## A chain

`k` handles (each with the law `l` it feeds) · `d` steps (picture, label, how to print it, how wide it is) · `l` laws (`eq`, `w` in plain words, `now` today's sum, `lean` the theorem, `proves`, `assume`, `src`) · `lim` where it stops · `f` the sum itself.

## Rules

- **Each step follows from the one before it,** and every handle sits under the law it changes.
- **A ✓ needs a theorem in `proofs/`.** Say what it proves and no more. A fitted rule is not a proof.
- **Unknown is an answer.** Never guess a limit. A guess, a typical value or a choice is marked ≈.
- **Only what anybody may use for anything goes in.** No source that forbids earning money, and the page asks no other site for anything.
- **Every number has a paper or a calculation,** and every drawing is made from its numbers.
- **A life brings its own numbers:** `q`, `real` and `body` in its row in `src/lives.js`. The chain reads them; no chain names a new life.
- **It must hold for millions.** Nothing is picked by hand that a rule can pick; a new life is data, not a new page.
- **Two sheets, one system.** Row by row they speak of the same thing at the same height, and one step is chosen for both. Ink is what you would see. Blue is a working drawing, built from the numbers, with its sizes on it: blue for a size you can pull, yellow for what the law gives, dashed for where it was, hatched for a cut. Never a filter over a picture. If something is drawn larger than it is, the drawing says how many times. When two lives are joined, the giver is ink and the taker is blue. On a phone it is the same page: paper above, blueprint beneath, a fold to pull; the words on a narrow drawing are moved apart by a rule (`settle` in `kit.js`), never by hand.
- **Picture first.** Words are few and plain, in the middle, never in a small side window. No tour, no score, nothing cartoonish.
- **Replace, never add beside.** No new document when an old one can be changed.
- **A new rule is a new test.** Otherwise the owner judges it. The owner decides concepts and merges.

Check with `npm test`, `npm run build && npm run hands`, `npm run prove`; then look: `npm run look`.
