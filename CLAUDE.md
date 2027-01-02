# Working on Elementography

An interactive periodic table in English and Hungarian, for school and university learners. Static files, no build step beyond copying (see Deploy).

## The person

- Zsolt Szekeres, a Hungarian chemist, directs the project; he checks the chemistry and often brings reviews from other models (GPT Astra/Codex, Gemini Neon). Weigh those reviews on the evidence; agree or disagree with reasons.
- Reply in the language of his latest message, usually Hungarian. Keep replies short. Say a change is "frissült" / "updated", not "published".
- Before deciding a factual question, check a primary or authoritative source and say which.

## Branches and deploy

- Work on `dev`. Push to `dev` deploys a preview at https://dev.elementography.pages.dev/ (Cloudflare Pages, noindex) and runs the GitHub tests.
- Live: `main` → https://elementography.pages.dev/. Move to live only when Zsolt says so: `git push origin dev:main` (fast-forward).
- Cloudflare builds with `sh tools/build.sh` into `dist/` (copies `index.html`, `*.js`, `sources.csv`, `img/`; adds `X-Robots-Tag: noindex` on any branch but `main`). Files such as this one are not deployed.
- The repository is public (since December 2026, so that the GitHub tests are free): commit nothing private. Feedback goes to elementography.feedback@gmail.com (in `about.js`).
- After a deploy, look at the live page in a browser to confirm.

## Before every commit

1. `python3 tools/stamp.py` (stamps `?v=hash` on the script links).
2. `node --check` every changed `.js` file; for the inline scripts in `index.html` check them too.
3. Tests: `pytest tests -q` (Playwright, about 10 minutes for the whole set). Read the result before committing; never chain the commit after `pytest … | tail`, which hides a failure. Where a tool limits one command to 10 minutes, run the test files in two groups.
4. Commit as `git -c user.name=Claude -c user.email=noreply@anthropic.com commit`, ending the message with `Co-Authored-By: Claude <noreply@anthropic.com>`.

## Code

- `index.html` holds the page, styles and most code; other features live in their own files (`analysis.js`, `quantum.js`, `nuclides.js`, `similar.js`, `tours.js`, …). Most code sits inside closures: top-level `let`/`const` are not on `window`. `window.PZ_` exposes the puzzle generators to tests.
- Texts are written in English and passed through `tr()`. Every new English string needs its Hungarian in `hu.js` (`window.HU_UI`); the translation test fails on a missing key. Insert new keys right after `'Hide text':'Szöveg elrejtése',`, written with `json.dumps(…, ensure_ascii=False)`. Changing an English string makes a new key: add the Hungarian for the whole new string.
- Tours are JSON in `tours.js` (`window.TOURS`: `lv`, `en`, `hu`, `steps`, `qs`); each step has `h` (the view it opens), `en`, `hu`, optionally `side` (1: on a wide screen the card floats over the table, so that its figure and the panel are seen together), `fig` (a figure of `tourfigs.js`, with `fe` for the element a flame figure starts from; an option of a figure may name a view of the table as its fifth item, and then the table follows the button; a sixth item is the temperature it sets there) `on` (symbols of the elements that stay lit in that view; the first step of a family tour lights its whole family, with `on` or with `only=` in `h`) and `src` (a list of links) with `[1]` or `[1,2]` in both texts, shown as numbered sources. Give a number only to a claim that the linked page supports. Where a text names another tour, `go` makes those words a link: a list of `[id, English words, Hungarian words]`, the words exactly as they stand in the text; a test looks for mentions without one. `vid` lists films of real experiments (YouTube `id`, `en`, `hu`, `by`, `y`, `no:1` for "not for home"), shown under the text: only real footage by a known maker, approved by Zsolt, and never as the source of a claim.
- Links hold the whole view, and a reload keeps it; only the title goes back to the start. `tour=redox&step=3` opens a tour (its `id`) at a step (the last one is the questions), `puzzle=iej` a kind of puzzle (a key of `PZT`); the small link buttons on the two cards copy them. The puzzle score lasts until the tab is closed (`sessionStorage`).
- Ion builder (`ionPart` in `quantum.js`): any ion up to krypton; beyond it only the usual ions of `CION`, in one step, because the configurations in between are irregular.
- Study card (`prCard`): reactions and preparation come from `reactdata.js` in their short wording; “Where it is found” stays empty for the student. It has to fit on one page.
- Map of the tours: `tourmap.js`. Each tour of `tours.js` has an `id`; its `pre` (English titles) are the strong links: only tours without which it is hard to follow, none that is already behind another. `TOURMAP` holds the places (thread, row, column), the weak links (`rel`), the family box (the families are siblings and never build on each other: a reader may start with any of them, so a text that mentions another family states the fact in full and never “as we saw”) and the planned tours (`plan`, shown on the preview and locally, not live). What a tour recommends at its end is worked out from this map. A strong line that would run behind another tour goes round it in the gap between the rows (`way`). A new tour needs a place in `at`; a planned one that is ready leaves `plan`.
- Typical reactions (`rx`) and Preparation (`make`): code in `reactions.js`, texts in `reactdata.js` (loaded when one of the two views opens; `tools/stamp.py` stamps its address too). One medium at a time (water without a parameter, `in=air|acid`, from Core `nitric-dilute|nitric-conc|sulfuric-cold|sulfuric-hot`), `group=` for the legend's filter. All 118 elements; `lv` of a row is the level it appears at. The button on the panel compares two elements (`with=copper`). `tests/test_reactions.py` checks that every equation balances.
- Phase diagrams: `phases.js` (curves and code; panel of the State view, 76 elements at the Expert level, the eleven simple ones of `EASY` from the Advanced level: twelve with curves in `PHASED`, 64 metals with the vapour pressure equations of Alcock 1984 in `PHASEM`, whose curves `build()` makes, dashed where interpolated up to the boiling point; `dot=77:101325` in links is the temperature and the pressure of the dot). `at()` answers null where the curves do not settle the phase, and the figure stripes that area: never fill a gap by guessing. Iron has its four crystal forms and its melting up to 355 GPa (`FE`, `iron()`, three windows); between α and ε stands a band (hysteresis), not a line. Superfluid helium is explained under the diagram of helium. The tour `phases` walks through the diagrams; its steps have `sec: phx`, which on a phone brings the diagram above the card.
- Search among the tours, above their map: `toursearch.js`, in the browser only, no server. `TOURKW` holds hidden search phrases for each tour in both languages (what a student types and the title does not say); a new tour needs its own. `tests/toursearch.json` lists real searches with the tours that may come first: add a search here when one leads to a wrong place.
- Electronegativity: `e.en` is the Pauling scale and the only one that the bond map, the puzzles and the tours use, except the tour `electroneg`, which compares the scales. Five more scales (`enscales.js`, `ENK` in `index.html`; Mulliken is calculated there) appear from the Advanced level: `scale=allen` and so on in links.
- The Pauling scale has no unit (IUPAC Gold Book, E01990); do not write √eV.
- Radioactivity: an element with stable isotopes may hold a natural radioactive one (`natRad` in `index.html`); never say simply “no” or “stable” for those.
- Patterns view (`analysis.js`): from the Advanced level a filter, `filter=blk:0.2` in links (a grouping of `FD` and the numbers of the groups kept). The groupings of `CB` colour and filter, those of `dims` in `index.html` only filter.
- What an element is like at 25 °C, one sentence per form (panel and box of the Appearance view): `room.js`, both languages.
- Element data: `data.js`; every number's source: `sources.csv`; the About text with all sources: `about.js` (English and Hungarian). When data or a method changes, update the source note there too.
- Four levels: Starter, Core, Advanced, Expert, in Hungarian Alap, Közép, Haladó, Profi (`level=starter|core|higher|expert` in links; the older `beginner`, `intermediate`, `advanced` and `university` still open 1, 3, 4 and 4). Keep each level's text at its level.
- Captions: every view explains itself at every level (`byLv`, `pre`/`post` in `H`: definition first, more from the Advanced level on), says what its value belongs to (`LENS`: atom, substance, nucleus, reaction) and names the tour that fits it best (`TOURV`, one id per level). A new view needs all three; `tests/test_captions.py` checks them.
- The sample tile beside the legend (`drawSmp` in `index.html`) is copied from a real tile, so it shows what the tiles of the view show; a view whose third line is not the property named in the menu gets its label in `smpLabel`.
- `tests/test_science.py` holds the rules that the numbers obey among themselves (electrons, isotopes and atomic weights, spins, decay branches, selection rules of light, electrode reactions, oxidation states, the same numbers in both languages). When an error is found that a rule could have caught, add the rule.
- Mark estimates as estimates (hatching, "?", hollow dots) and say which source a value comes from.

## Waiting for Zsolt's check (he will come back to these; do not settle them without him)

- Tour `outliers`, step 7: that the low boiling point of manganese does not come from its 58-atom crystal cell (the liquid has no crystal) is our own inference. The poor heat conduction of technetium and rhenium is stated as a fact, with no cause.
- Tour `outliers`, step 5: the low melting points of zinc and cadmium are explained by the weak bonds of full d and s subshells, without a source of its own.
- Data: the boiling point of GeCl₄ (sources give 83–87 °C), the chromium oxides, the densities of C₆₀ and glassy carbon, the sentences on gallium and on what a transition element is.
- Data: the electron affinity of thulium (two measurements, 0.032 and 1.029 eV; the page follows the review of 2023 with the smaller one) and the boiling point of americium (2284 K instead of 2880 K).
- Data: redox potentials of 13 elements that follow Bratsch 1989 against the CRC Handbook (Be, Si, P, V, Nb, Tc, Se, Te, Th, U, Np, Pu, dichromate); niobium and technetium now show the oxide couple, because Bratsch only estimates Nb³⁺ and calls Tc²⁺ a doubtful species.
- Data: the electrical resistivity of 21 metals follows Kittel at 295 K (before: mixed tables, some at 0 °C); niobium and uranium there are lower than the CRC values at 0 °C, technetium is uncertain, radium is an extrapolation (±80%).
- Data: oxidation states. Seven less common ones have no source yet (`no source yet` in `sources.csv`): Al −1, Cl +6, Fe +7, Br +2, At +5 and +7, Cn +2.
- Tours: electrolysis step 4, the NO₂ step of the rates tour and its step 6, the σ/π order in the molecular orbital tour, the reason given for Hund's rule, the "2" of t₂g, Δ against the pairing energy, the energy steps of MgO, the iron–pH figure, the numbers of the Nernst tour, the conflicting sources on the colour of copper.
- Tour `border` (Molecule or metal?): the ratio of the second to the first neighbour distance as a measure is our own way of putting it (the paper on polonium uses the same ratio for Se, Te, Po and gives 1.50 for selenium; our cell gives 1.45); that bismuth is more metallic than antimony has no source of its own; the sources on solid metallic hydrogen disagree.
- Typical reactions: the three rows on lead (water, air, oxygen) rest mainly on the WebElements page, which could not be opened at the review.
- Typical reactions: that hot concentrated sulfuric acid attacks iron and aluminium rests on a general sentence of an Austrian school book (öbv, Elemente, p. 177); the equation of aluminium is the usual one, without a source of its own. Most equations are molecular, about a quarter ionic, none has state symbols: a decision for Zsolt.
- Redox potentials of Bk to Lr (CRC Handbook, all marked as estimates): that of berkelium (−2.00 V) is worked out by us from two steps; Bratsch and others give −1.98 to −2.01 V.
- Solid oxygen: diffraction on the crystal gives about 130 pm between the two atoms (Meier and Helmholdt 1984: 129 pm), the gas 121 pm; both are named in the note, without a reason for the difference.
- Flame of lead: the sources differ (pale green after Brush and Penfield, pale blue, greyish white); the page keeps pale green and says so.
- Appearance: the temperatures at which diamond (1200 °C), amorphous boron (1000 °C), red selenium (100 °C) and yellow arsenic (0 °C) leave the corner of the tile are our choice from studies of the change, which has no sharp temperature.
- Phase diagrams of Cr, Nb, Mo, Tm, Yb, Ta, W, Re, Os, Ir: the triple point is an estimate (heat of melting after Richard's rule); for tungsten it gives 2.8 Pa, while the equation measured by Szwarc 1965 gives about 5 Pa.
- Stories, left alone on purpose: zirconium (“over 90%” holds for the metal only), bismuth (English “fire extinguishers”, better sprinklers), osmium (the English sentence on the oxide can be misread).
- Hazard: barium follows one supplier (Merck); others give milder classes.
- Phase diagrams: the λ line of helium is continued by us from 1.770 K and 3.0 MPa to the melting curve (1.763 K, 3.01 MPa); the constants of hydrogen, xenon and mercury in NBS Technical Note 183 were read from its machine-read text, and agree with other curves where they meet.
- Phase diagram of iron: the sources disagree on its triple points (α–γ–ε 7.3–12 GPa and 678–820 K; γ–ε–liquid 82–110 GPa), shown as dotted frames; the lines of α, γ and δ are straight ones by us, and so is the shape of the band of α and ε.
- The breakdown of iron(III) bromide above 200 °C (Typical reactions of iron and bromine) rests on Wikipedia.
- Wikipedia is still a source of these data (see `about.js` and `sources.csv`): some densities (S, As, Se), Mohs hardness, Curie temperature, oxide character, ions in water, parts of the Appearance view.

## Style of the texts

- Plain, exact sentences a school student can follow; no exaggeration. Prefer "usually" over "always" unless it is always.
- Glassy carbon is “üvegszén” in Hungarian (the word of the universities); never “amorf szén”, which is another material (IUPAC Gold Book, G02639).
- Say what a model or rule of thumb is, and where it fails.
- Do not write as if this page were the reader's primary source (“taken from this page”): say how a value was measured or worked out.
- Safety: describe what is seen, not steps to try at home; name poisonous or dangerous materials.
