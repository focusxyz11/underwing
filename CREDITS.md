# Credits

The people below did the measuring. Every page of the book also names the papers behind its own laws.

| Used for | From | Terms |
| --- | --- | --- |
| Trees: height, trunk, crown (`src/data/trees.json`) | [BAAD](https://doi.org/10.1890/14-1889.1), Falster and others 2015, and the studies in it, named on each page | CC0 |
| Birds: weight, wing, beak, leg, tail, home, food, seasons, range (`src/data/birds.json`) | [AVONET](https://doi.org/10.1111/ele.13898), Tobias and others 2022 | CC BY 4.0 |
| Birds: wingspans | [Fox and others 2026](https://doi.org/10.6084/m9.figshare.32089083) | CC BY 4.0 |
| Birds: English names | [AviList](https://www.avilist.org) v2025b | CC BY 4.0 |
| Animals and dinosaurs: leg bones and weights (`src/data/bones.json`) | Campione & Evans [2012](https://doi.org/10.1186/1741-7007-10-60) and [2020](https://doi.org/10.1111/brv.12638), from the R package [MASSTIMATE](https://cran.r-project.org/package=MASSTIMATE) | the package is GPL (2 or later) |
| Coastlines on the small maps (`src/data/land.json`) | [Natural Earth](https://www.naturalearthdata.com), 1:110m, through [world-atlas](https://github.com/topojson/world-atlas) | public domain; ISC for the package |
| The water lily: how stiff, how wide, how hard it pushes back | [Box and others 2022](https://doi.org/10.1126/sciadv.abg3790) | cited |
| The fig and its hanging roots | [Moles and others 2019](https://doi.org/10.1371/journal.pone.0226845) | cited |

**The page as a whole:** `src/data/bones.json` comes from tables under the GPL, and the built page carries it. So the code on its own is under the MIT licence, and the built page, with that file inside, is under the GPL, version 3. Its whole source is here.

**What was changed:** units made the same, kinds without a full name left out, missing spans worked out from the wing and marked ≈, 41 birds marked as odd because their weight does not fit the rest of them, and which birds cannot fly marked by hand. The coastlines were made simpler, rounded to half a degree, and Antarctica left out. The scripts are in `data/make/`.

The idea of chaining mechanisms and checking the joins in Lean came from [FormalGen](https://arxiv.org/abs/2611.41809), Marom & Buehler 2026. None of its code or data is here.

Letters: Instrument Serif and IBM Plex Mono, from Google Fonts.
