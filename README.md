# Interactive periodic table · Interaktív periódusos rendszer

An interactive periodic table of all 118 elements, in English and Hungarian.

Live page: https://elementography.pages.dev/

- Colour the table by category, state, redox potential, electronegativity, density, specific heat, electrical and thermal conductivity, magnetism, half-life, cosmic origin, excitation energy, relativistic effect, Mohs and chemical hardness and more.
- Four levels of detail: starter, core, advanced and expert.
- Click an element for photos, a Bohr diagram, a galvanic cell builder and its properties.
- The Quantum section shows orbital boxes, term symbols, 3D orbitals, excited states, spectra and notes for calculations.
- Plain static files with no build step: open `index.html` or serve the folder.

## Links

The address keeps the view, so any state can be shared: `#sulfur&view=state&t=1500`, `#carbon&view=iso&isotope=14`, `#zinc&view=redox&pair=silver`, `#iron&view=year&year=1869`, `#gold&view=blk&orbital=6s`, `#carbon&view=scat&x=en&y=ie`, `#sodium&view=bond&with=chlorine`. `level=starter`, `core`, `higher` or `expert` sets the level of detail, `view=story` opens the story.

`?lang=hu` or `?lang=en` before the `#` sets the language: `https://elementography.pages.dev/?lang=hu#iron`. Without it the page uses the language chosen earlier with the flags, otherwise the browser's language.

## Files

- `index.html`: page, styles and code
- `data.js`: element data
- `sources.csv`: value, unit, source and remarks for every number in the main table
- `about.js`: the About section in English and Hungarian
- `hu.js`: Hungarian texts
- `isotopes.js`: isotopes with half-life, decay and natural share (NUBASE2020, with NUBASE2026 values from CIAAW for the longest-lived isotopes of radioactive elements)
- `health.js`, `history.js`, `birth.js`, `bonds.js`, `today.js`: sources of the Health, Through history, Birth, First bonds and Today chapters, sentence by sentence
- `biology.js`: each element in the rest of the living world (plants, animals, fungi, microbes), with links for the claims that were checked
- `economy.js`: the economic role of each element today and prices of December 2026 (form, source and date for each)
- `quantum.js`, `quantum-data.js`, `orbitals.js`: the Quantum section, its levels and spectra (NIST ASD and Handbook; `tools/lines.py` holds the corrected line lists), and calculated radial functions (loaded when first needed)
- `tests/`: automated checks, run on GitHub after every change. Locally: `pip install -r tests/requirements.txt && playwright install chromium && pytest tests`
- `tourfigs.js`: figures inside the tour card; a step names one with `fig`
- `tools/stamp.py`: run before each commit; stamps the script links so browsers never mix old and new files
- `tools/`: the atomic LDA solver (Schrödinger and Dirac) that produced the orbitals
- `hazard.js`: hazard class of each element, after the harmonised EU classification (CLP, Annex VI)
- `radii.js`: van der Waals radii (Alvarez 2013) and ionic radii (Shannon 1976); metallic radii are calculated from `lattice.js`
- `similar.js`: the search for similar elements (measured properties only; group and period left out)
- `analysis.js`: the scatter plot and the bond map (van Arkel–Ketelaar)
- `compounds.js`: example compounds for each oxidation state
- `structures.js`: structural drawings of the example compounds
- `stories-en.js`, `stories-hu.js`: the story of each element in English and Hungarian
- `lattice.js`: crystal lattices and the 3D viewer
- `cells.js`: atom positions of the larger cells, after the AFLOW Library of Crystallographic Prototypes
- `photos.js`: photo list with author, licence and source
- `img/`: photos, with cropped thumbnails in `img/t/` (elements) and `img/a/` (allotropes)

## Photo credits

The photos come from Wikimedia Commons and keep their own licences, which differ from photo to photo. Author, licence and source are listed for each one in `photos.js` and on the page itself.
