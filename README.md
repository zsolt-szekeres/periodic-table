# Interactive periodic table · Interaktív periódusos rendszer

An interactive periodic table of all 118 elements, in English and Hungarian.

Live page: https://zsolt-szekeres.github.io/periodic-table/

- Colour the table by category, state, redox potential, electronegativity, density, specific heat, electrical conductivity, magnetism, half-life, cosmic origin and more.
- Click an element for photos, a Bohr diagram, a galvanic cell builder and its properties.
- Plain static files with no build step: open `index.html` or serve the folder.

## Files

- `index.html`: page, styles and code
- `data.js`: element data
- `hu.js`: Hungarian texts
- `isotopes.js`: isotopes with half-life, decay and natural share (NUBASE2020, with NUBASE2026 values from CIAAW for the longest-lived isotopes of radioactive elements)
- `compounds.js`: example compounds for each oxidation state
- `structures.js`: structural drawings of the example compounds
- `stories-en.js`, `stories-hu.js`: the story of each element in English and Hungarian
- `lattice.js`: crystal lattices and the 3D viewer
- `cells.js`: atom positions of the larger cells, after the AFLOW Library of Crystallographic Prototypes
- `photos.js`: photo list with author, licence and source
- `img/`: photos, with cropped thumbnails in `img/t/` (elements) and `img/a/` (allotropes)

## Photo credits

The photos come from Wikimedia Commons and keep their own licences, which differ from photo to photo. Author, licence and source are listed for each one in `photos.js` and on the page itself.
