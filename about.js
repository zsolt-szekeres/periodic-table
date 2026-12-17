// The About section, in both languages.
window.ABOUT={en:`
<h3>What this is</h3>
<p>An interactive periodic table for anyone curious about the elements, in English and Hungarian. It has three levels of detail: beginner, intermediate and advanced. It is free, and its code and data are public on <a href="https://github.com/zsolt-szekeres/periodic-table" target="_blank" rel="noopener">GitHub</a>.</p>
<h3>Who made it</h3>
<p>Zsolt Szekeres directed the project. Claude Opus 5.5, an AI model, wrote the code and the texts and compiled the data. Two other AI models reviewed it: GPT Astra 6.3 tested the live page and its data for consistency; Gemini Neon could only read the page's text, not run it. No chemist or physicist has checked it as a whole, so please do not use it as your only source for anything that matters.</p>
<h3>Where the data come from</h3>
<p>In December 2026 every number was compared with a published table, element by element. <a href="https://github.com/zsolt-szekeres/periodic-table/blob/main/sources.csv" target="_blank" rel="noopener">The full list</a> gives value, unit, source and remarks for more than 1,100 figures.</p>
<dl>
<dt>Atomic mass</dt><dd><a href="https://ciaaw.org/abridged-atomic-weights.htm" target="_blank" rel="noopener">IUPAC commission CIAAW, abridged standard atomic weights 2024</a>.</dd>
<dt>Isotopes and half-lives</dt><dd><a href="https://doi.org/10.1088/1674-1137/abddae" target="_blank" rel="noopener">NUBASE2020</a>, through the Python library <a href="https://mendeleev.readthedocs.io/" target="_blank" rel="noopener">mendeleev</a>. The longest-lived isotopes of radioactive elements follow NUBASE2026, as listed by <a href="https://ciaaw.org/radioactive-elements.htm" target="_blank" rel="noopener">CIAAW</a>.</dd>
<dt>Melting and boiling points</dt><dd>CRC Handbook of Chemistry and Physics, 97th edition, through mendeleev. For 15 elements (Li, B, Al, Ni, Ga, Y, Zr, Sb, Pr, Sm, Tb, Ho, W, Ir, Au) the boiling point is the corrected value of <a href="https://doi.org/10.1021/je1011086" target="_blank" rel="noopener">Zhang, Evans and Yang, 2011</a>. The boiling points of Pm, Ra, Np, Am and Cm come from WebElements, through <a href="https://en.wikipedia.org/wiki/Boiling_points_of_the_elements_(data_page)" target="_blank" rel="noopener">Wikipedia</a>. Those of Pa, Bk, Cf, At and Fr are estimates.</dd>
<dt>Density</dt><dd>CRC Handbook, 95th edition, through mendeleev. For 20 metals and graphite the CRC figure is rounded or older; there the page uses <a href="https://www.webelements.com/" target="_blank" rel="noopener">WebElements</a> or the Python library <a href="https://periodictable.readthedocs.io/" target="_blank" rel="noopener">periodictable</a>, whichever fits the X-ray unit cell. Gases: at 0 °C and 101.325 kPa.</dd>
<dt>Electronegativity</dt><dd>Pauling scale, as revised by <a href="https://doi.org/10.1016/0022-1902(61)80142-5" target="_blank" rel="noopener">Allred, 1961</a>; most values as in <a href="https://en.wikipedia.org/wiki/Electronegativities_of_the_elements_(data_page)" target="_blank" rel="noopener">WebElements and Wikipedia</a>. Lead is given for +2 (1.87); for +4 it is 2.33. The values of Pm, Eu, Tb, Yb, Po to Ac and everything from Am on are estimates.</dd>
<dt>Ionisation energy</dt><dd><a href="https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html" target="_blank" rel="noopener">NIST Atomic Spectra Database</a>.</dd>
<dt>Electron affinity</dt><dd>Compared with <a href="https://en.wikipedia.org/wiki/Electron_affinity_(data_page)" target="_blank" rel="noopener">Wikipedia’s data page</a>; the standard review is <a href="https://doi.org/10.1063/5.0080243" target="_blank" rel="noopener">Ning and Lu, 2022</a>. Calculated and estimated values are marked.</dd>
<dt>Covalent radius</dt><dd><a href="https://doi.org/10.1039/b801115j" target="_blank" rel="noopener">Cordero and others, 2008</a>. Carbon: sp³; Mn, Fe and Co: low spin.</dd>
<dt>Abundance in the crust</dt><dd>CRC Handbook, through mendeleev. The trace amounts of At, Fr, Np and Pu are rough estimates.</dd>
<dt>Redox potentials</dt><dd>CRC Handbook, Electrochemical Series (P. Vanýsek), compared with <a href="https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)" target="_blank" rel="noopener">Wikipedia’s data page</a>. The CO₂/C potential is calculated from energies of formation.</dd>
<dt>Oxidation states</dt><dd>Wikipedia’s <a href="https://en.wikipedia.org/wiki/Oxidation_state" target="_blank" rel="noopener">list of oxidation states</a>, based on Greenwood and Earnshaw. Claude chose the example compounds.</dd>
<dt>Discovery dates</dt><dd><a href="https://en.wikipedia.org/wiki/Discovery_of_chemical_elements" target="_blank" rel="noopener">Wikipedia</a> and mendeleev. Historians disagree about several elements: the year can mean the first report or the first isolation.</dd>
<dt>Specific heat, electrical resistivity</dt><dd>Mostly CRC Handbook values, from Wikipedia's data pages on <a href="https://en.wikipedia.org/wiki/Heat_capacities_of_the_elements_(data_page)" target="_blank" rel="noopener">heat capacity</a> and <a href="https://en.wikipedia.org/wiki/Electrical_resistivities_of_the_elements_(data_page)" target="_blank" rel="noopener">resistivity</a>; checked against mendeleev and WebElements.</dd>
<dt>Prices and economy</dt><dd>Prices were read from public pages on 17 December 2026; each one names and links its source. Minor metals have no exchange, so sources can differ by a factor of two. Some SMM values were read on <a href="https://rare-earth-mining.com/rare-earth-market-outlook-december-2026/" target="_blank" rel="noopener">Rare Earth Mining News</a>. Prices per pound, ounce, tonne or cubic metre were converted to kilograms. They are not updated automatically and are not investment advice. The economy texts rest on <a href="https://doi.org/10.3133/mcs2026" target="_blank" rel="noopener">USGS Mineral Commodity Summaries 2026</a>, the IEA Global Critical Minerals Outlook 2026 and the World Nuclear Association.</dd>
<dt>Mohs hardness</dt><dd>Wikipedia's <a href="https://en.wikipedia.org/wiki/Hardnesses_of_the_elements_(data_page)" target="_blank" rel="noopener">data page</a>, compared with the Python library <a href="https://pymatgen.org/" target="_blank" rel="noopener">pymatgen</a>. Values found in only one of the two are left out, except for thorium and uranium. Chemical hardness is calculated from ionisation energy and electron affinity.</dd>
<dt>Magnetism</dt><dd>CRC Handbook, <a href="http://www.fizika.si/magnetism/MagSusceptibilities.pdf" target="_blank" rel="noopener">Magnetic Susceptibility of the Elements (PDF)</a>: the sign agrees for all 81 elements compared. F, Rn, Pm and Am to Es are not in that table; In and white Sn could not be read from it. Temperatures of magnetic ordering are general knowledge.</dd>
<dt>Crystal lattices</dt><dd>The larger cells follow the <a href="https://doi.org/10.1016/j.commatsci.2017.01.017" target="_blank" rel="noopener">AFLOW Library of Crystallographic Prototypes</a>. The simple cells were checked through the density they imply and against mendeleev.</dd>
<dt>Quantum section</dt><dd>Term symbols, energy levels and spectral lines: <a href="https://physics.nist.gov/asd" target="_blank" rel="noopener">NIST Atomic Spectra Database</a> and NIST Handbook of Basic Atomic Spectroscopic Data, partly through a public copy on GitHub. Orbitals, their energies and relativistic effects: calculated for this page (LDA, Dirac equation); for 18 elements from helium to uranium the energies were compared with NIST's reference values and agree within 0.0005 hartree. Successive ionisation energies (NIST), polarisabilities and Clementi screening: mendeleev. Basis set sizes: <a href="https://www.basissetexchange.org/" target="_blank" rel="noopener">Basis Set Exchange</a>.</dd>
<dt>Cosmic origins</dt><dd>Simplified from <a href="https://doi.org/10.1126/science.aau9540" target="_blank" rel="noopener">J. A. Johnson, Science 363, 474 (2019)</a>.</dd>
<dt>Photos</dt><dd>Wikimedia Commons. Each is credited beside it and in the list below.</dd>
<dt>Stories and descriptions</dt><dd>The stories, the uses, and the look and colour of the elements were written by Claude from general knowledge. They have no references and were not checked sentence by sentence.</dd>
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
<p>A projektet Szekeres Zsolt irányította. A kódot és a szövegeket a Claude Opus 5.5 nevű mesterséges intelligencia írta, és az adatokat is az gyűjtötte össze. Két másik MI-modell nézte át: a GPT Astra 6.3 az élő oldalt és az adatok összhangját vizsgálta, a Gemini Neon csak a szövegét tudta elolvasni, futtatni nem. Egészében sem kémikus, sem fizikus nem ellenőrizte, ezért fontos dologban ne ez legyen az egyetlen forrásod.</p>
<h3>Honnan vannak az adatok?</h3>
<p>2026 decemberében minden számot elemenként összevetettünk egy közzétett táblázattal. <a href="https://github.com/zsolt-szekeres/periodic-table/blob/main/sources.csv" target="_blank" rel="noopener">A teljes lista</a> több mint 1100 adathoz adja meg az értéket, a mértékegységet, a forrást és a megjegyzéseket (angolul).</p>
<dl>
<dt>Atomtömeg</dt><dd><a href="https://ciaaw.org/abridged-atomic-weights.htm" target="_blank" rel="noopener">Az IUPAC CIAAW bizottsága, rövidített standard atomtömegek, 2024</a>.</dd>
<dt>Izotópok és felezési idők</dt><dd><a href="https://doi.org/10.1088/1674-1137/abddae" target="_blank" rel="noopener">NUBASE2020</a>, a <a href="https://mendeleev.readthedocs.io/" target="_blank" rel="noopener">mendeleev</a> nevű Python-könyvtárból. A radioaktív elemek leghosszabb életű izotópjainál a NUBASE2026, a <a href="https://ciaaw.org/radioactive-elements.htm" target="_blank" rel="noopener">CIAAW</a> listája szerint.</dd>
<dt>Olvadás- és forráspont</dt><dd>CRC Handbook of Chemistry and Physics, 97. kiadás, a mendeleev könyvtárból. 15 elem (Li, B, Al, Ni, Ga, Y, Zr, Sb, Pr, Sm, Tb, Ho, W, Ir, Au) forráspontja <a href="https://doi.org/10.1021/je1011086" target="_blank" rel="noopener">Zhang, Evans és Yang 2011-es</a> javított értéke. A Pm, Ra, Np, Am és Cm forráspontja a WebElementsből való, a <a href="https://en.wikipedia.org/wiki/Boiling_points_of_the_elements_(data_page)" target="_blank" rel="noopener">Wikipédián</a> keresztül. A Pa, Bk, Cf, At és Fr forráspontja becslés.</dd>
<dt>Sűrűség</dt><dd>CRC-kézikönyv, 95. kiadás, a mendeleev könyvtárból. 20 fémnél és a grafitnál a CRC-érték kerekített vagy régebbi; ott a <a href="https://www.webelements.com/" target="_blank" rel="noopener">WebElements</a> vagy a <a href="https://periodictable.readthedocs.io/" target="_blank" rel="noopener">periodictable</a> könyvtár értéke szerepel, amelyik jobban illik a röntgennel mért elemi cellához. Gázok: 0 °C-on, 101,325 kPa nyomáson.</dd>
<dt>Elektronegativitás</dt><dd>Pauling-skála, <a href="https://doi.org/10.1016/0022-1902(61)80142-5" target="_blank" rel="noopener">Allred 1961-es</a> átdolgozásában; a legtöbb érték a <a href="https://en.wikipedia.org/wiki/Electronegativities_of_the_elements_(data_page)" target="_blank" rel="noopener">WebElements és a Wikipédia</a> szerint. Az ólomnál a +2-es érték szerepel (1,87); a +4-es 2,33. A Pm, Eu, Tb, Yb, a Po-tól az Ac-ig, és az Am-tól minden elem értéke becslés.</dd>
<dt>Ionizációs energia</dt><dd><a href="https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html" target="_blank" rel="noopener">NIST atomi színképadatbázis</a>.</dd>
<dt>Elektronaffinitás</dt><dd>A <a href="https://en.wikipedia.org/wiki/Electron_affinity_(data_page)" target="_blank" rel="noopener">Wikipédia adatoldalával</a> összevetve; az alapvető összefoglaló mű <a href="https://doi.org/10.1063/5.0080243" target="_blank" rel="noopener">Ning és Lu, 2022</a>. A számított és becsült értékeket jelöljük.</dd>
<dt>Kovalens sugár</dt><dd><a href="https://doi.org/10.1039/b801115j" target="_blank" rel="noopener">Cordero és munkatársai, 2008</a>. Szén: sp³; Mn, Fe és Co: kis spinű.</dd>
<dt>Gyakoriság a földkéregben</dt><dd>CRC-kézikönyv, a mendeleev könyvtárból. Az At, Fr, Np és Pu nyomnyi mennyisége durva becslés.</dd>
<dt>Redoxpotenciálok</dt><dd>CRC-kézikönyv, Electrochemical Series (P. Vanýsek), a <a href="https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)" target="_blank" rel="noopener">Wikipédia adatoldalával</a> összevetve. A CO₂/C potenciál képződési energiákból számított érték.</dd>
<dt>Oxidációs számok</dt><dd>A Wikipédia <a href="https://en.wikipedia.org/wiki/Oxidation_state" target="_blank" rel="noopener">listája</a>, Greenwood és Earnshaw könyve nyomán. A példavegyületeket Claude választotta.</dd>
<dt>Felfedezési évek</dt><dd><a href="https://en.wikipedia.org/wiki/Discovery_of_chemical_elements" target="_blank" rel="noopener">Wikipédia</a> és a mendeleev könyvtár. Több elemnél a történészek sem értenek egyet: az év jelentheti az első leírást vagy az első előállítást.</dd>
<dt>Fajhő, fajlagos ellenállás</dt><dd>Többnyire a CRC-kézikönyv értékei, a Wikipédia <a href="https://en.wikipedia.org/wiki/Heat_capacities_of_the_elements_(data_page)" target="_blank" rel="noopener">hőkapacitás-</a> és <a href="https://en.wikipedia.org/wiki/Electrical_resistivities_of_the_elements_(data_page)" target="_blank" rel="noopener">ellenállás-táblázatából</a>; a mendeleev könyvtárral és a WebElementsszel ellenőrizve.</dd>
<dt>Árak és gazdaság</dt><dd>Az árakat 2026. december 17-én olvastuk le nyilvános oldalakról; mindegyiknél ott a forrás neve és linkje. A ritkább fémeknek nincs tőzsdéje, ezért a források között akár kétszeres eltérés is lehet. Néhány SMM-értéket a <a href="https://rare-earth-mining.com/rare-earth-market-outlook-december-2026/" target="_blank" rel="noopener">Rare Earth Mining News</a> oldalán olvastunk. A fontban, unciában, tonnában vagy köbméterben megadott árakat kilogrammra számoltuk át. Nem frissülnek maguktól, és nem befektetési tanácsok. A gazdasági szövegek forrása: <a href="https://doi.org/10.3133/mcs2026" target="_blank" rel="noopener">USGS Mineral Commodity Summaries 2026</a>, IEA Global Critical Minerals Outlook 2026, World Nuclear Association.</dd>
<dt>Mohs-keménység</dt><dd>A Wikipédia <a href="https://en.wikipedia.org/wiki/Hardnesses_of_the_elements_(data_page)" target="_blank" rel="noopener">adatoldala</a>, a <a href="https://pymatgen.org/" target="_blank" rel="noopener">pymatgen</a> nevű Python-könyvtárral összevetve. Ami csak az egyikben szerepelt, az kimaradt, a tórium és az urán kivételével. A kémiai keménység az ionizációs energiából és az elektronaffinitásból számított érték.</dd>
<dt>Mágnesesség</dt><dd>CRC-kézikönyv, <a href="http://www.fizika.si/magnetism/MagSusceptibilities.pdf" target="_blank" rel="noopener">az elemek mágneses szuszceptibilitása (PDF)</a>: az előjel mind a 81 összevetett elemnél egyezik. Az F, Rn, Pm és az Am-tól az Es-ig nincs benne a táblázatban; az In és a fehér Sn értékét nem tudtuk kiolvasni. A mágneses rendeződés hőmérsékletei általános ismeretek.</dd>
<dt>Kristályrácsok</dt><dd>A nagyobb cellák az <a href="https://doi.org/10.1016/j.commatsci.2017.01.017" target="_blank" rel="noopener">AFLOW kristályprototípus-gyűjteményét</a> követik. Az egyszerű cellákat a belőlük adódó sűrűséggel és a mendeleev könyvtárral ellenőriztük.</dd>
<dt>Kvantum rész</dt><dd>Termszimbólumok, energiaszintek és színképvonalak: <a href="https://physics.nist.gov/asd" target="_blank" rel="noopener">NIST atomi színképadatbázisa</a> és spektroszkópiai kézikönyve, részben egy nyilvános GitHub-másolatból. A pályák, az energiájuk és a relativisztikus hatások: ehhez az oldalhoz számolva (LDA, Dirac-egyenlet); 18 elemnél a héliumtól az uránig összevetettük az energiákat a NIST referenciaértékeivel, az eltérés 0,0005 hartree-n belül van. Egymás utáni ionizációs energiák (NIST), polarizálhatóság és Clementi-féle árnyékolás: mendeleev. Bázisméretek: <a href="https://www.basissetexchange.org/" target="_blank" rel="noopener">Basis Set Exchange</a>.</dd>
<dt>Kozmikus eredet</dt><dd><a href="https://doi.org/10.1126/science.aau9540" target="_blank" rel="noopener">J. A. Johnson, Science 363, 474 (2019)</a> ábrájának egyszerűsített változata.</dd>
<dt>Fényképek</dt><dd>Wikimedia Commons. A szerző a kép mellett és a lenti listában is szerepel.</dd>
<dt>Történetek és leírások</dt><dd>A sztorikat, a felhasználást, az elemek kinézetét és színét Claude írta általános ismeretek alapján. Ezekhez nincs hivatkozás, és nem ellenőriztük őket mondatonként.</dd>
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
