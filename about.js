// The About section, in both languages.
window.ABOUT={en:`
<h3>What this is</h3>
<p>An interactive periodic table for anyone curious about the elements, in English and Hungarian. It has three levels of detail: beginner, intermediate and advanced. It is free, and its code and data are public on <a href="https://github.com/zsolt-szekeres/periodic-table" target="_blank" rel="noopener">GitHub</a>.</p>
<h3>Who made it</h3>
<p>Zsolt Szekeres directed the project. Claude Opus 5.5, an AI model, wrote the code, the texts and most of the data. Two other AI models reviewed it: GPT Astra 6.3 tested the live page and its data for consistency; Gemini Neon could only read the page's text, not run it. No chemist or physicist has checked it as a whole, so please do not use it as your only source for anything that matters.</p>
<h3>Where the data come from</h3>
<dl>
<dt>Isotopes and half-lives</dt><dd>NUBASE2020, through the Python library mendeleev. The longest-lived isotopes of radioactive elements follow NUBASE2026, as listed by the <a href="https://ciaaw.org/radioactive-elements.htm" target="_blank" rel="noopener">IUPAC commission CIAAW</a>.</dd>
<dt>Specific heat, electrical resistivity</dt><dd>Mostly CRC Handbook values, from Wikipedia's data pages on <a href="https://en.wikipedia.org/wiki/Heat_capacities_of_the_elements_(data_page)" target="_blank" rel="noopener">heat capacity</a> and <a href="https://en.wikipedia.org/wiki/Electrical_resistivities_of_the_elements_(data_page)" target="_blank" rel="noopener">resistivity</a>.</dd>
<dt>Prices and economy</dt><dd>Prices were read from public pages on 17 December 2026: LME, Johnson Matthey, USAGOLD, Shanghai Metals Market (SMM) and SP Angel for December; mineralprices.com, Stockatomics, Fastmarkets, ECHEMI, ChemAnalyst, ADNOC, IMARC and others for earlier in 2026; USGS for 2025 averages. Minor metals have no exchange, so sources can differ by a factor of two. Prices per pound, ounce, tonne or cubic metre were converted to kilograms. They are not updated automatically and are not investment advice. The economy texts rest on USGS Mineral Commodity Summaries 2026, IEA Global Critical Minerals Outlook 2026, World Nuclear Association.</dd>
<dt>Mohs hardness</dt><dd>Wikipedia's <a href="https://en.wikipedia.org/wiki/Hardnesses_of_the_elements_(data_page)" target="_blank" rel="noopener">data page</a>, compared with the Python library pymatgen. Values found in only one of the two are left out, except for thorium and uranium. Chemical hardness is calculated from ionisation energy and electron affinity.</dd>
<dt>Magnetism</dt><dd>An online table, completed and in places corrected by Claude.</dd>
<dt>Crystal lattices</dt><dd>The larger cells follow the AFLOW Library of Crystallographic Prototypes; the rest is general knowledge.</dd>
<dt>Quantum section</dt><dd>Term symbols, energy levels and spectral lines: <a href="https://physics.nist.gov/asd" target="_blank" rel="noopener">NIST Atomic Spectra Database</a> and NIST Handbook of Basic Atomic Spectroscopic Data, partly through a public copy on GitHub. Orbitals, their energies and relativistic effects: calculated for this page (LDA, Dirac equation); for 18 elements from helium to uranium the energies were compared with NIST's reference values and agree within 0.0005 hartree. Successive ionisation energies (NIST), polarisabilities and Clementi screening: the Python library mendeleev. Basis set sizes: Basis Set Exchange.</dd>
<dt>Cosmic origins</dt><dd>Simplified from J. A. Johnson's chart of 2019.</dd>
<dt>Photos</dt><dd>Wikimedia Commons. Each is credited beside it and in the list below.</dd>
<dt>Everything else</dt><dd>Masses, melting and boiling points, density, electronegativity, ionisation energy, electron affinity, radii, abundance, redox potentials, oxidation states, example compounds, discovery dates and the stories: compiled by Claude from general knowledge. These values were not checked one by one against a reference.</dd>
</dl>
<h3>How to read the values</h3>
<ul>
<li>Masses are in u; a number in brackets is the mass number of the longest-lived isotope.</li>
<li>Reduction potentials are standard values at 25 °C for one representative couple per element, against the hydrogen electrode.</li>
<li>Radii are covalent radii. Abundance is by mass in the continental crust.</li>
<li>Where an element has several forms, the panel says which one a value belongs to.</li>
<li>Oxidation states are shown only with an example compound in which an atom really has that state. The numbers in the drawings were calculated from the bonds, or from the charges of the ligands.</li>
<li>Colours are illustrative. Hot solids and liquids are tinted by the glow of a black body.</li>
</ul>
<h3>Known limits</h3>
<ul>
<li>From about fermium on, most values are estimates or unknown, and electron configurations from rutherfordium on are predicted. Striped tiles and question marks point out estimates.</li>
<li>If a boiling point is not known, the state counts as unknown from 10% above the melting point.</li>
<li>The isotope list does not include discoveries made after 2020.</li>
<li>The calculated orbitals use an average field: they ignore how electrons dodge each other one by one. NIST lists no excited states for astatine or beyond einsteinium.</li>
<li>Structural drawings show which atom is bonded to which, not the true shape.</li>
<li>The health chapters are general information, not medical advice.</li>
</ul>
<h3>Privacy</h3>
<p>The page sets no cookies and collects nothing. It remembers your language and last view in your own browser. Its typeface is loaded from Google Fonts.</p>
<h3>Found a mistake?</h3>
<p>Please <a href="https://github.com/zsolt-szekeres/periodic-table/issues" target="_blank" rel="noopener">report it on GitHub</a>. Data last revised in December 2026.</p>`,
hu:`
<h3>Mi ez?</h3>
<p>Interaktív periódusos rendszer mindenkinek, akit érdekelnek az elemek, magyarul és angolul. Három részletességi szintje van: kezdő, középhaladó és haladó. Ingyenes, a kódja és az adatai nyilvánosak a <a href="https://github.com/zsolt-szekeres/periodic-table" target="_blank" rel="noopener">GitHubon</a>.</p>
<h3>Ki készítette?</h3>
<p>A projektet Szekeres Zsolt irányította. A kódot, a szövegeket és az adatok zömét a Claude Opus 5.5 nevű mesterséges intelligencia írta. Két másik MI-modell nézte át: a GPT Astra 6.3 az élő oldalt és az adatok összhangját vizsgálta, a Gemini Neon csak a szövegét tudta elolvasni, futtatni nem. Egészében sem kémikus, sem fizikus nem ellenőrizte, ezért fontos dologban ne ez legyen az egyetlen forrásod.</p>
<h3>Honnan vannak az adatok?</h3>
<dl>
<dt>Izotópok és felezési idők</dt><dd>NUBASE2020, a mendeleev nevű Python-könyvtárból. A radioaktív elemek leghosszabb életű izotópjainál a NUBASE2026, az <a href="https://ciaaw.org/radioactive-elements.htm" target="_blank" rel="noopener">IUPAC CIAAW bizottságának</a> listája szerint.</dd>
<dt>Fajhő, fajlagos ellenállás</dt><dd>Többnyire a CRC-kézikönyv értékei, a Wikipédia <a href="https://en.wikipedia.org/wiki/Heat_capacities_of_the_elements_(data_page)" target="_blank" rel="noopener">hőkapacitás-</a> és <a href="https://en.wikipedia.org/wiki/Electrical_resistivities_of_the_elements_(data_page)" target="_blank" rel="noopener">ellenállás-táblázatából</a>.</dd>
<dt>Árak és gazdaság</dt><dd>Az árakat 2026. december 17-én olvastuk le nyilvános oldalakról. Decemberi: LME, Johnson Matthey, USAGOLD, Shanghai Metals Market (SMM) és SP Angel; korábbi 2026-os: mineralprices.com, Stockatomics, Fastmarkets, ECHEMI, ChemAnalyst, ADNOC, IMARC és mások; 2025-ös átlag: USGS. A ritkább fémeknek nincs tőzsdéje, ezért a források között akár kétszeres eltérés is lehet. A fontban, unciában, tonnában vagy köbméterben megadott árakat kilogrammra számoltuk át. Nem frissülnek maguktól, és nem befektetési tanácsok. A gazdasági szövegek forrása: USGS Mineral Commodity Summaries 2026, IEA Global Critical Minerals Outlook 2026, World Nuclear Association.</dd>
<dt>Mohs-keménység</dt><dd>A Wikipédia <a href="https://en.wikipedia.org/wiki/Hardnesses_of_the_elements_(data_page)" target="_blank" rel="noopener">adatoldala</a>, a pymatgen nevű Python-könyvtárral összevetve. Ami csak az egyikben szerepelt, az kimaradt, a tórium és az urán kivételével. A kémiai keménység az ionizációs energiából és az elektronaffinitásból számított érték.</dd>
<dt>Mágnesesség</dt><dd>Egy online táblázat, amelyet Claude kiegészített és helyenként javított.</dd>
<dt>Kristályrácsok</dt><dd>A nagyobb cellák az AFLOW kristályprototípus-gyűjteményét követik, a többi általános ismeret.</dd>
<dt>Kvantum rész</dt><dd>Termszimbólumok, energiaszintek és színképvonalak: <a href="https://physics.nist.gov/asd" target="_blank" rel="noopener">NIST atomi színképadatbázisa</a> és spektroszkópiai kézikönyve, részben egy nyilvános GitHub-másolatból. A pályák, az energiájuk és a relativisztikus hatások: ehhez az oldalhoz számolva (LDA, Dirac-egyenlet); 18 elemnél a héliumtól az uránig összevetettük az energiákat a NIST referenciaértékeivel, az eltérés 0,0005 hartree-n belül van. Egymás utáni ionizációs energiák (NIST), polarizálhatóság és Clementi-féle árnyékolás: a mendeleev Python-könyvtár. Bázisméretek: Basis Set Exchange.</dd>
<dt>Kozmikus eredet</dt><dd>J. A. Johnson 2019-es ábrájának egyszerűsített változata.</dd>
<dt>Fényképek</dt><dd>Wikimedia Commons. A szerző a kép mellett és a lenti listában is szerepel.</dd>
<dt>Minden más</dt><dd>Tömeg, olvadás- és forráspont, sűrűség, elektronegativitás, ionizációs energia, elektronaffinitás, sugár, gyakoriság, redoxpotenciál, oxidációs számok, példavegyületek, felfedezési évek és a történetek: Claude állította össze általános ismeretek alapján. Ezeket az értékeket senki sem vetette össze egyenként referenciával.</dd>
</dl>
<h3>Hogyan olvasd az értékeket?</h3>
<ul>
<li>A tömegek u-ban értendők; a szögletes zárójelben lévő szám a leghosszabb életű izotóp tömegszáma.</li>
<li>A redoxpotenciálok 25 °C-os standard értékek, elemenként egy jellemző párra, a hidrogénelektródhoz képest.</li>
<li>A sugarak kovalens sugarak. A gyakoriság a kontinentális kéregben mért tömegarány.</li>
<li>Ha egy elemnek több módosulata van, a panel megmondja, melyikre vonatkozik az érték.</li>
<li>Oxidációs szám csak olyan példavegyülettel szerepel, amelyben egy atom tényleg abban az állapotban van. A rajzokon lévő számokat a kötésekből vagy a ligandumok töltéséből számoltuk.</li>
<li>A színek szemléltetők. A forró szilárd anyagokat és folyadékokat a feketetest-sugárzás színezi.</li>
</ul>
<h3>Ismert korlátok</h3>
<ul>
<li>Nagyjából a fermiumtól a legtöbb érték becslés vagy ismeretlen, a rutherfordiumtól pedig az elektronszerkezet is csak jóslat. A becslést csíkos csempe és kérdőjel jelzi.</li>
<li>Ha a forráspont nem ismert, a halmazállapot az olvadáspont felett 10%-kal már ismeretlennek számít.</li>
<li>Az izotópok listájából hiányoznak a 2020 utáni felfedezések.</li>
<li>A számított pályák átlagos térrel dolgoznak: nem veszik figyelembe, ahogy az elektronok egyenként kitérnek egymás elől. Az asztáciumhoz és az einsteiniumon túli elemekhez a NIST nem közöl gerjesztett állapotot.</li>
<li>A szerkezeti rajzok azt mutatják, melyik atom melyikhez kötődik, nem a valódi térbeli alakot.</li>
<li>Az egészségről szóló részek általános tájékoztatást adnak, nem orvosi tanácsot.</li>
</ul>
<h3>Adatvédelem</h3>
<p>Az oldal nem használ sütiket, és semmit sem gyűjt. A nyelvet és az utolsó nézetet a saját böngésződ jegyzi meg. A betűtípust a Google Fontsról tölti be.</p>
<h3>Hibát találtál?</h3>
<p>Kérlek, <a href="https://github.com/zsolt-szekeres/periodic-table/issues" target="_blank" rel="noopener">jelezd a GitHubon</a>. Az adatok utolsó átnézése: 2026. december.</p>`};
