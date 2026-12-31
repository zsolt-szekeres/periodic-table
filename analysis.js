// Analysis views: a scatter plot of any two properties, and a map of bond types (van Arkel-Ketelaar).
// Used by index.html: const AN=window.ANALYSIS({...helpers})
window.ANALYSIS=A=>{
const{E,tr,dec,esc,chem}=A,$=id=>document.getElementById(id),hu=()=>A.lang()==='hu';
const L2=(en,h)=>hu()?h:en;
/* ---------- scatter plot ---------- */
const pos=v=>v!=null&&v>0?v:null,cell=e=>e.d!=null&&e.d>.02?e.d:null,mass=e=>parseFloat(String(e.mass).replace('[',''));
// key: [name, unit, value, logarithmic by default, estimated?, built from]
// normal boiling points of the simple hydrides, K (CRC Handbook values via Wikipedia's infoboxes)
const HBP={C:111.7,Si:161,Ge:185,Sn:221,N:239.8,P:185.4,As:210.7,Sb:256,O:373.15,S:213.6,Se:231.9,Te:271,F:292.7,Cl:188.1,Br:206.4,I:237.6};
const PR={
 z:['Atomic number','',e=>e.z],
 per:['Period','',e=>e.per],
 en:['Electronegativity','√eV',e=>e.en,0,e=>A.est('en',e)],
 enm:['Electronegativity (Mulliken)','eV',e=>e.enM,0,e=>A.enEst(e,'mulliken'),['ie','ea']],
 enar:['Electronegativity (Allred–Rochow)','',e=>e.enAR,0,e=>A.enEst(e,'allred')],
 enal:['Electronegativity (Allen)','',e=>e.enAL,0],
 enra:['Electronegativity (Rahm–Zeng–Hoffmann)','eV',e=>e.enRA,0,e=>A.enEst(e,'rahm')],
 ento:['Electronegativity (Tantardini–Oganov)','',e=>e.enTO,0,e=>A.enEst(e,'oganov')],
 ie:['Ionisation energy','kJ/mol',e=>e.ie],
 ea:['Electron affinity, negatives as 0','kJ/mol',e=>e.ea==null?null:Math.max(0,e.ea),0,e=>e.eaEst],
 eta:['Chemical hardness','eV',e=>A.eta(e),0,e=>e.eaEst,['ie','ea']],
 redox:['Redox potential','V',e=>e.E0,0,e=>A.est('redox',e)],
 rad:['Covalent radius','pm',e=>e.rad],
 met:['Metallic radius','pm',e=>e.met],
 ion:['Ionic radius','pm',e=>e.ion],
 vdw:['Van der Waals radius','pm',e=>e.vdw,0,e=>e.vdwF],
 pol:['Polarisability','a.u.',e=>A.pol(e),1],
 exc:['Excitation energy','eV',e=>A.gap(e),1],
 mass:['Relative atomic mass','',mass],
 dens:['Density','g/cm³',e=>e.d,1],
 vol:['Atomic volume','cm³/mol',e=>cell(e)?mass(e)/cell(e):null,0,null,['dens','mass']],
 xvol:['Atomic volume from the crystal','cm³/mol',e=>e.xvol,0,e=>e.s==='P'],
 mp:['Melting point','K',e=>e.mp,0,e=>A.est('mp',e)],
 bp:['Boiling point','K',e=>e.bp,0,e=>A.est('bp',e)],
 cp:['Specific heat','J/(g·K)',e=>e.cp,1],
 cm:['Molar heat capacity','J/(mol·K)',e=>e.cp?e.cp*mass(e):null,0,null,['cp','mass']],
 cond:['Electrical conductivity','MS/m',e=>e.rho?1000/e.rho:null,1,e=>e.rhoF==='~'],
 tc:['Thermal conductivity','W/(m·K)',e=>e.tc,1,e=>!!e.tcF],
 mohs:['Mohs hardness','',e=>e.mohs],
 crust:['Abundance','mg/kg',e=>pos(e.crust),1,e=>A.est('crust',e)],
 price:['Price, Dec 2026','USD/kg',e=>A.price(e),1,e=>A.priceOld(e)],
 year:['Year of discovery','',e=>e.yr||null],
 out:['Outer-shell electrons','',e=>{const s=A.shells(e.z);return s[s.length-1]}],
 val:['Valence electrons (by group)','',e=>e.block==='f'||e.grp==null?null:e.z===2?2:e.grp<=12?e.grp:e.grp-10],
 hbp:['Boiling point of the hydride','K',e=>HBP[e.s]??null],
 bea:['Binding energy per nucleon','MeV',e=>A.bea(e)],
 oxmax:['Highest positive oxidation state in the compounds shown here','',e=>{const p=e.oxA.filter(v=>v>0);return p.length?Math.max(...p):null}]};
const KEYS=Object.keys(PR),canLog=k=>!['z','per','redox','year','ea','mohs','en','enm','enar','enal','enra','ento','out','val','oxmax'].includes(k),STEP=['out','val','oxmax','per'];
const PAL=['#ff8a7a','#ffbd6b','#ffe07a','#a9e3a0','#7fd6c8','#8ec5ff','#c3b1ff','#e7a8f2','#f9b4cb','#c9ccd3'];
const CB={
 type:['Metal or nonmetal',e=>'aetplc'.includes(e.cat)?0:e.cat==='m'?1:2,()=>[['Metals',PAL[2]],['Metalloids',PAL[4]],['Nonmetals',PAL[5]]]],
 cat:['Category',e=>'aetpmnhglc'.indexOf(e.cat),()=>[...'aetpmnhglc'].map(c=>[A.CATS[c],`var(--${c})`])],
 grp:['Main group',e=>e.block==='f'?9:(g=>g<=2?g-1:g>=13?g-11:8)(e.grp??3),()=>[1,2,13,14,15,16,17,18].map((g,i)=>[tr('Group {0}',g),PAL[i]]).concat([['Groups 3 to 12','#b7bcc6'],['Lanthanides and actinides','#e3d3bd']])],
 per:['Period',e=>e.per-1,()=>[1,2,3,4,5,6,7].map(p=>[tr('Period {0}',p),PAL[p-1]])],
 blk:['Block',e=>'spdf'.indexOf(e.block),()=>[['s',PAL[0]],['p',PAL[5]],['d',PAL[2]],['f',PAL[8]]]],
 state:['State at 25 °C',e=>['solid','liquid','gas','unknown'].indexOf(A.state(e,298)),()=>[['solid','#9fb6ff'],['liquid','#5fd3c2'],['gas','#ffd36b'],['unknown','#c9ccd3']]],
 org:['Cosmic origin',e=>Object.keys(A.ORG).indexOf(e.org[0]),()=>Object.values(A.ORG)],
 odd:['Odd or even atomic number',e=>e.z%2,()=>[['Even',PAL[5]],['Odd',PAL[1]]]]};
// what the elements can be filtered by (from the Advanced level): the groupings above and a few more; [name, the numbers of an element's groups, their names]
const FD={},fdim=()=>{if(!FD.cat){for(const k in CB)FD[k]=[CB[k][0],e=>[CB[k][1](e)],()=>CB[k][2]().map(l=>l[0].length===1?l[0]:tr(l[0]))];Object.assign(FD,A.dims())}return FD};
const pass=e=>!S.fv.length||fdim()[S.fd][1](e).some(i=>S.fv.includes(i)),fText=()=>S.fv.length?`${tr(fdim()[S.fd][0])}: ${S.fv.map(i=>fdim()[S.fd][2]()[i]).join(', ')}`:'';
// the questions: lv = the level they open at, x, y, colour, English, Hungarian, what to notice in both (n2e, n2h: a shorter text for the core level); line = join the dots. Links use their number, so new ones go to the end
const QS=[
 {lv:3,x:'crust',y:'price',c:'type',en:'Is what is rare expensive?',hu:'Drága, ami ritka?',ne:'Mostly yes, but the exceptions tell the story. Rubidium and caesium are not rare, yet hardly anyone buys them, so they are sold by the gram. Cadmium and tellurium are rare but cheap: they come as by-products of other metals.',nh:'Többnyire igen, de a kivételek az érdekesek. A rubídium és a cézium nem ritka, mégis alig veszi valaki, ezért grammonként árulják. A kadmium és a tellúr ritka, mégis olcsó, mert más fémek melléktermékei.'},
 {lv:2,x:'z',y:'vol',c:'grp',line:1,en:'How do the elements repeat themselves?',hu:'Hogyan ismétlik önmagukat az elemek?',ne:'Lothar Meyer drew this curve in 1870, a year after Mendeleev published his periodic table. It did not reveal the system, it made the repetition visible. The alkali metals stand on the peaks: each one starts a new electron shell, so its atoms suddenly take up much more room. He worked out the atomic volume by dividing the atomic mass of each element by the density of its solid: grams per mole divided by grams per cubic centimetre gives the cubic centimetres that one mole of atoms fills. For sodium that is 22.99 ÷ 0.968 ≈ 23.8 cm³/mol, for caesium 132.9 ÷ 1.88 ≈ 70.7. Meyer plotted it against atomic weight; here the axis is the atomic number, which puts the elements in nearly the same order.',nh:'Lothar Meyer 1870-ben rajzolta meg ezt a görbét, egy évvel azután, hogy Mengyelejev közölte a periódusos rendszerét. Nem ebből derült ki a rendszer, de ezen látszik szépen az ismétlődés. A csúcsokon az alkálifémek állnak: mindegyik új elektronhéjat kezd, ezért az atomjai hirtelen sokkal több helyet foglalnak. Az atomtérfogatot úgy számolta ki, hogy minden elem atomtömegét elosztotta a szilárd elem sűrűségével: a gramm per mól osztva a gramm per köbcentiméterrel megadja, hány köbcentimétert tölt ki egy mól atom. A nátriumnál ez 22,99 ÷ 0,968 ≈ 23,8 cm³/mol, a céziumnál 132,9 ÷ 1,88 ≈ 70,7. Meyer az atomtömeg függvényében ábrázolta; itt a vízszintes tengely a rendszám, amely majdnem ugyanabba a sorrendbe teszi az elemeket.'},
 {lv:3,x:'en',y:'redox',c:'type',en:'Does what pulls electrons also take them?',hu:'El is veszi az elektront, ami vonzza?',ne:'Yes, and closely: electronegativity describes a bond, the redox potential a reaction in water, yet they rank the elements almost alike.',nh:'Igen, és szorosan: az elektronegativitás a kötésről szól, a redoxpotenciál egy vízben zajló reakcióról, mégis szinte ugyanúgy rangsorolják az elemeket.'},
 {lv:2,x:'rad',y:'ie',c:'blk',en:'Do large atoms let go of electrons more easily?',hu:'A nagy atom könnyebben enged el elektront?',ne:'Yes. In a large atom the outermost electron is far from the nucleus and well shielded. The noble gases stand above the rest: their shells are full.',nh:'Igen. A nagy atomban a legkülső elektron messze van a magtól, és jól le van árnyékolva. A nemesgázok kilógnak felfelé: az ő héjaik telítettek.'},
 {lv:2,x:'mp',y:'mohs',c:'cat',en:'Is what melts late also hard?',hu:'Kemény, ami nehezen olvad?',ne:'Usually: strong bonds resist both heat and scratching. Graphite is the great exception. Its sheets hold together superbly, but they slide off one another.',nh:'Általában: az erős kötés a hőnek és a karcolásnak is ellenáll. A nagy kivétel a grafit. A rétegei remekül összetartanak, de könnyen lecsúsznak egymásról.'},
 {lv:2,x:'mp',y:'cond',c:'type',en:'Does what melts late conduct better?',hu:'Jobban vezet, ami nehezen olvad?',ne:'No steady link among these elements. Melting depends on how strongly the atoms hold together, conduction on how freely the electrons move. Silver, copper and gold lead with middling melting points.',nh:'Ezeknél az elemeknél nincs számottevő, egyirányú kapcsolat. Az olvadás azon múlik, milyen erősen tartanak össze az atomok, a vezetés azon, milyen szabadon mozognak az elektronok. Az ezüst, a réz és az arany közepes olvadásponttal vezet a legjobban.'},
 {lv:3,x:'mass',y:'cm',c:'state',ref:24.94,en:'Does every atom store the same heat?',hu:'Minden atom ugyanannyi hőt tárol?',ne:'Nearly, in most solids. The dashed line is 3R, about 25 J/(mol·K): the rule of Dulong and Petit from 1819. Light atoms with stiff bonds, such as carbon and boron, fall below it: at room temperature they are still too "cold" to vibrate fully.',nh:'A legtöbb szilárd elemben majdnem. A szaggatott vonal a 3R, nagyjából 25 J/(mol·K): Dulong és Petit 1819-es szabálya. A könnyű, merev kötésű atomok, például a szén és a bór, alatta maradnak: szobahőmérsékleten még túl „hidegek” a teljes rezgéshez.'},
 {lv:3,x:'z',y:'crust',c:'odd',line:1,min:1e-6,en:'Are even-numbered elements more common?',hu:'Gyakoribbak a páros rendszámú elemek?',ne:'Often, and among the lanthanides shown here in every neighbouring pair: the line zigzags. In the nucleus protons arrange themselves two by two, spinning in opposite directions, and so do neutrons: a pair is bound more tightly than two loners, so a nucleus with an even number of protons is more stable. Stars also build many elements out of helium nuclei, which bring two protons at a time. This is the Oddo–Harkins rule. Radioactive elements that exist only in traces are left out.',nh:'Sokszor, az itt látható lantanoidáknál pedig minden szomszédos párban: a vonal cikcakkban halad. Az atommagban a protonok kettesével, ellentétes spinnel rendeződnek, és külön a neutronok is: egy ilyen pár erősebben kötődik, mint két magányos részecske, ezért a páros protonszámú mag stabilabb. A csillagok ráadásul sok elemet héliummagokból építenek, és ezek egyszerre két protont hoznak. Ez az Oddo–Harkins-szabály. A csak nyomokban létező radioaktív elemek kimaradtak.'},
 {lv:2,x:'rad',y:'ion',c:'type',eq:1,en:'Does an atom shrink when it becomes an ion?',hu:'Összemegy az atom, ha ion lesz belőle?',ne:'Below the dashed line the ionic radius is smaller than the covalent radius, above it larger. The two are measured differently, so this shows a tendency: metals usually shrink, because they give away their outermost electrons, often with the whole shell (thallium in Tl⁺ is an exception). Many nonmetals swell, because their extra electrons repel one another. Fluorine grows from 57 to 133 pm, while sodium shrinks from 166 to 102.',nh:'A szaggatott vonal alatt az ionsugár kisebb a kovalens sugárnál, fölötte nagyobb. A kettőt másképp mérik, ezért ez irányzatot mutat: a fémek általában összemennek, mert leadják a legkülső elektronjaikat, gyakran az egész héjjal együtt (kivétel a Tl⁺). A nemfémek közül sok megnő, mert a többletelektronok taszítják egymást. A fluor 57-ről 133 pm-re nő, a nátrium 166-ról 102-re zsugorodik.'},
 {lv:2,x:'mp',y:'bp',c:'type',eq:1,eqL:['no liquid','nincs folyadék'],en:'Does what melts late also boil late?',hu:'Későn forr, ami későn olvad?',ne:'Yes, closely: both measure how strongly the atoms hold together. The gap above the dashed line is the range in which the element is liquid. Gallium would melt in your hand (handle it with gloves) but boils only at about 2230 °C. Carbon and arsenic sit on the line: at normal pressure they skip the liquid and turn straight into gas.',nh:'Igen, szorosan: mindkettő azt méri, mennyire erősen tartják egymást az atomok. A szaggatott vonal fölötti rés az a tartomány, amelyben az elem folyékony. A gallium elolvadna a kezedben (kesztyűvel fogd meg), de csak nagyjából 2230 °C-on forr. A szén és az arzén a vonalon ül: normál nyomáson kihagyják a folyadékot, és egyenesen gázzá válnak.'},
 {lv:2,x:'z',y:'ie',c:'blk',line:1,en:'Where does ionisation energy peak?',hu:'Hol csúcsosodik az ionizációs energia?',ne:'At the noble gases, whose outer shell is full. Right after each peak comes the deepest valley: an alkali metal, whose single electron in a new shell leaves easily. Each period climbs and then drops, and this sawtooth is periodicity itself. The small dips inside a period show the subshells.',nh:'A nemesgázoknál, amelyeknek a külső héja telített. Minden csúcs után jön a legmélyebb völgy: egy alkálifém, amelynek az új héjon lévő egyetlen elektronja könnyen távozik. Minden periódus felfelé kapaszkodik, aztán leesik, és ez a fűrészfog maga a periodicitás. A perióduson belüli kis bemélyedések az alhéjakat mutatják.'},
 {lv:2,x:'out',y:'ie',c:'per',blk:'sp',en:'Does a fuller outer shell hold on harder?',hu:'Jobban tart, ha teltebb a külső héj?',ne:'Yes, within each period: periods 2 to 6 climb from 1 to 8 outer electrons (period 1 stops at 2, and period 7 shows only francium and radium). Later periods mostly sit lower, because their outer shell lies farther from the nucleus. The small steps back, as at boron (a new p subshell starts) and oxygen (two electrons first share a p orbital), come from subshells. Only the main groups are shown: transition metals fill an inner shell, so their outermost shell usually holds 1 or 2 electrons.',nh:'Igen, egy perióduson belül: a 2–6. periódus 1-től 8 külső elektronig emelkedik (az 1. periódus 2-nél megáll, a 7.-ből pedig csak a francium és a rádium látszik). A későbbi periódusok többnyire lejjebb vannak, mert a külső héjuk messzebb van az atommagtól. A kis visszalépések, például a bórnál (új p-alhéj kezdődik) és az oxigénnél (két elektron először osztozik egy p-pályán), az alhéjakból adódnak. Csak a főcsoportok szerepelnek: az átmenetifémek egy belső héjat töltenek, ezért a legkülső héjukon többnyire 1 vagy 2 elektron van.'},
 {lv:2,x:'val',y:'oxmax',c:'blk',eq:1,eqL:['equal counts','azonos szám'],en:'Can an element give away all its valence electrons?',hu:'Odaadhatja-e egy elem az összes vegyértékelektronját?',ne:'Formally often, up to group 8 or 9 (an oxidation state is a bookkeeping number, so the electrons need not really leave): the dots on the dashed line run from sodium at +1 to osmium and xenon at +8, and iridium even reaches +9. Further right the d electrons hold on, and the highest state falls back, to +2 at zinc. Oxygen stops at +2, and fluorine, which pulls electrons hardest, has no positive state at all. Valence electrons are counted here from the group; the lanthanides and actinides are left out.',nh:'Formálisan a 8. vagy 9. csoportig gyakran (az oxidációs szám könyvelés, az elektronoknak nem kell ténylegesen távozniuk): a szaggatott vonalon ülő pontok a +1-es nátriumtól a +8-as ozmiumig és xenonig tartanak, az irídium pedig még +9-et is elér. Jobbra haladva a d-elektronok már ragaszkodnak a helyükhöz, és a legmagasabb oxidációs szám visszaesik, a cinknél +2-ig. Az oxigén +2-nél megáll, a fluornak pedig, amely a legerősebben vonzza az elektronokat, egyáltalán nincs pozitív oxidációs száma. A vegyértékelektronokat itt a csoport alapján számoljuk; a lantanoidák és az aktinoidák kimaradnak.',n2e:'Often, on paper: the dots on the dashed line, from sodium at +1 to osmium and xenon at +8, reach the number of their valence electrons. (An oxidation state is a bookkeeping number, so the electrons need not really leave.) After group 8 or 9 the inner electrons hold on, and the highest state falls back, to +2 at zinc. Fluorine, which pulls electrons hardest, has no positive state at all.',n2h:'Papíron gyakran: a szaggatott vonalon ülő pontok, a +1-es nátriumtól a +8-as ozmiumig és xenonig, elérik a vegyértékelektronjaik számát. (Az oxidációs szám könyvelés, az elektronoknak nem kell ténylegesen távozniuk.) A 8. vagy 9. csoport után a belső elektronok már ragaszkodnak a helyükhöz, és a legmagasabb szám visszaesik, a cinknél +2-ig. A fluornak, amely a legerősebben vonzza az elektronokat, egyáltalán nincs pozitív oxidációs száma.'},
 {lv:3,x:'per',y:'hbp',c:'grp',line:'grp',en:'Why is water\'s boiling point so high?',hu:'Miért ilyen magas a víz forráspontja?',ne:'Going down a group, the hydrides usually boil at higher temperatures: larger electron clouds are easier to distort, so the dispersion forces between the molecules grow stronger. Methane, CH₄, starts the lowest line, at 112 K. Three first members break the rule: ammonia (NH₃), water (H₂O) and hydrogen fluoride (HF) boil far higher than the trend would suggest. Their small, strongly electronegative atom forms hydrogen bonds with the hydrogens of neighbouring molecules. Extrapolating the trend of its group, water without them would be a gas at room temperature, boiling well below −60 °C, the boiling point of H₂S.',nh:'Egy csoportban lefelé haladva a hidridek forráspontja általában nő: a nagyobb elektronfelhő könnyebben torzul, ezért erősödnek a molekulák közötti diszperziós kölcsönhatások. A metán, CH₄, a legalsó vonal elején áll, 112 K-en. Három első tag megszegi a szabályt: az ammónia (NH₃), a víz (H₂O) és a hidrogén-fluorid (HF) forráspontja sokkal magasabb, mint a trend mutatná. Kicsi, erősen elektronegatív atomjuk hidrogénkötést létesít a szomszéd molekulák hidrogénjeivel. A csoport trendjét meghosszabbítva ezek nélkül a víz szobahőmérsékleten gáz lenne, és jóval −60 °C (a H₂S forráspontja) alatt forrna.'},
 {lv:2,x:'z',y:'oxmax',c:'blk',line:1,en:'How does the highest oxidation state rise and fall?',hu:'Hogyan emelkedik és esik a legmagasabb oxidációs szám?',ne:'In waves that follow the periods: in period 4 it climbs to +7 at manganese, falls to +2 at zinc and climbs again to +7 at bromine. In periods 5 and 6 it reaches +8 at ruthenium, osmium and xenon, and +9 for iridium in one ion. In the actinides the wave rises once more, to +7 at neptunium and plutonium in the compounds shown here; +7 has also been reported for americium and a disputed +8 for plutonium, but the chart uses only states with an example compound on this page. The lanthanides mostly stay at +3 or +4. Fluorine is missing: it has no positive state.',nh:'Hullámokban, amelyek a periódusokat követik: a 4. periódusban a mangánnál +7-ig emelkedik, a cinknél +2-re esik, majd a brómnál ismét +7-ig nő. Az 5. és 6. periódusban a ruténiumnál, az ozmiumnál és a xenonnál +8-at, az irídium egyik ionjában +9-et ér el. Az aktinoidáknál a hullám még egyszer felfut, az itt bemutatott vegyületekben a neptúniumnál és a plutóniumnál +7-ig; az ameríciumra is közöltek +7-et, a plutóniumra pedig vitatott +8-at, de az ábra csak azokat az oxidációs számokat mutatja, amelyekhez az oldalon van példavegyület. A fluor hiányzik: nincs pozitív oxidációs száma. A lantanoidák többnyire +3-on vagy +4-en maradnak.',n2e:'In waves that follow the periods. In period 3 it climbs from +1 at sodium to +7 at chlorine. In period 4 it reaches +7 at manganese, falls to +2 at zinc and climbs again to +7 at bromine. Fluorine is missing: it has no positive state.',n2h:'Hullámokban, amelyek a periódusokat követik. A 3. periódusban a nátrium +1-étől a klór +7-éig emelkedik. A 4. periódusban a mangánnál eléri a +7-et, a cinknél +2-re esik, majd a brómnál ismét +7-ig nő. A fluor hiányzik: nincs pozitív oxidációs száma.'},
 {lv:3,x:'vol',y:'ie',c:'grp',en:'Do atoms with a larger molar volume lose an electron more easily?',hu:'Könnyebben adnak le elektront a nagyobb moláris térfogatú elemek atomjai?',ne:'Often yes. The alkali metals take up the most room per mole and give up their outer electron most easily; caesium leads both ways. Atomic volume also depends on how the atoms are packed in the solid, so the link is looser than with the covalent radius. Gases are left out: at 0 °C and 1 atm a mole of any ideal gas occupies about 22.4 litres, whatever the size of its particles.',nh:'Gyakran igen. Az alkálifémek foglalják el a legtöbb helyet egy mólra, és ezek adják le a legkönnyebben a külső elektronjukat; mindkettőben a cézium vezet. Az atomtérfogat attól is függ, hogyan illeszkednek az atomok a szilárd anyagban, ezért a kapcsolat lazább, mint a kovalens sugárnál. A gázok kimaradnak: 0 °C-on, 1 atm nyomáson egy mól ideális gáz térfogata a részecskék méretétől függetlenül körülbelül 22,4 liter.'},
 {lv:3,x:'z',y:'bea',c:'org',line:1,en:'Where does nuclear energy come from?',hu:'Honnan jön a nukleáris energia?',ne:'Each dot is the binding energy per nucleon of the element\'s most abundant isotope, or of its longest-lived listed isotope if it has no natural abundance: how tightly its nucleus holds together. It rises steeply from hydrogen, with a bump at helium-4, peaks near iron and nickel at about 8.8 MeV, then slowly falls; iron-56 leads this plot, while the less abundant nickel-62 binds slightly more tightly still. Fusing light nuclei moves up the curve and releases energy, which is how stars shine; splitting uranium moves up from the right, which is how reactors work. Energy-producing fusion in stars generally ends near iron; many heavier nuclei form by neutron capture in dying stars, supernovae and neutron-star mergers.',nh:'Minden pont az elem leggyakoribb izotópjának, vagy ha nincs természetes gyakorisága, a leghosszabb életű felsorolt izotópjának egy nukleonra jutó kötési energiája: mennyire erősen tartja össze az atommagját. A hidrogéntől meredeken emelkedik, a hélium-4-nél kiugrik, a vas és a nikkel táján kb. 8,8 MeV-nál tetőzik, aztán lassan csökken; a grafikonon a vas-56 áll az élen, a ritkább nikkel-62 egy nukleonra jutó kötési energiája még kissé nagyobb. Ha könnyű atommagok egyesülnek, felfelé lépnek a görbén, és energia szabadul fel: így ragyognak a csillagok; az urán hasadása jobbról lép felfelé: így működnek a reaktorok. A csillagok energiatermelő fúziója általában a vas környékén ér véget; sok nehezebb atommag neutronbefogással keletkezik haldokló csillagokban, szupernóvákban és neutroncsillagok ütközésében.'},
 {lv:3,x:'cond',y:'tc',c:'type',pro:7.32,proL:['theory, 300 K','elmélet, 300 K'],en:'Does what conducts electricity well also conduct heat well?',hu:'A hőt is jól vezeti, ami az áramot?',ne:'Yes, closely, among the metals: the same freely moving electrons carry the charge and most of the heat. Gustav Wiedemann and Rudolph Franz noticed in 1853 that at a given temperature the ratio of the two is nearly the same for all metals. The dashed line is what theory gives at 300 K, about 7.3 W/(m·K) for every MS/m. Silver, copper and gold lead in both. Many metals lie a little above the line, because the vibrating lattice carries some heat as well. Graphite stands far above it: its heat travels almost entirely as vibrations along the strong bonds of its layers. Diamond, an insulator and so missing here, conducts heat even better than silver.',nh:'A fémeknél igen, és szorosan: ugyanazok a szabadon mozgó elektronok szállítják a töltést és a hő nagy részét. Gustav Wiedemann és Rudolph Franz 1853-ban vette észre, hogy adott hőmérsékleten a kettő aránya szinte minden fémnél egyforma. A szaggatott vonal az, amit az elmélet 300 K-re megad: minden MS/m-re kb. 7,3 W/(m·K). Mindkettőben az ezüst, a réz és az arany vezet. Sok fém kicsivel a vonal fölött van, mert a rezgő rács is szállít valamennyi hőt. A grafit messze fölötte áll: benne a hő szinte teljes egészében rezgésként terjed, a rétegek erős kötései mentén. A gyémánt szigetelő, ezért itt nem szerepel, a hőt viszont az ezüstnél is jobban vezeti.'},
 {lv:3,x:'vol',y:'xvol',c:'state',eq:1,eqL:['the two agree','a kettő egyezik'],en:'Do the density and the crystal give the same atomic volume?',hu:'Ugyanakkora atomtérfogatot ad a sűrűség és a kristály?',ne:"Every dot was measured in two ways. Across: the atomic mass divided by the density, so by weighing a piece and measuring its size. Up: the cell of the crystal, measured mostly with X-rays, divided among the atoms in it. The second way needs no density, so the two can check each other. On the dashed line they agree, and for nine elements out of ten they do so within 2%. The room that a piece takes up is the room of its atoms, down to the smallest cell. The exceptions compare different things. Bromine and mercury are liquid at room temperature, but their crystals were measured frozen: solid bromine takes up a fifth less room. For boron the crystal is the α form, while the density belongs to the ordinary form. For some rare radioactive metals the check is worthless: the density of einsteinium, for example, was most likely worked out from the crystal itself. Gases are left out, because their atomic volume from the density would be that of the gas; the panel of each shows the value for the frozen crystal.",nh:"Minden pontot kétféleképpen mértek meg. Vízszintesen: az atomtömeg osztva a sűrűséggel, vagyis lemértük egy darab tömegét és méretét. Függőlegesen: a kristály cellája, többnyire röntgennel mérve, elosztva a benne lévő atomok között. A második úthoz nem kell a sűrűség, ezért a kettő ellenőrizheti egymást. A szaggatott vonalon egyeznek, és tíz elemből kilencnél 2%-on belül így is van. Amekkora helyet egy darab elfoglal, az az atomjainak a helye, egészen a legkisebb celláig. A kivételeknél nem ugyanazt hasonlítjuk össze. A bróm és a higany szobahőmérsékleten folyékony, a kristályukat viszont fagyott állapotban mérték: a szilárd bróm egyötöddel kevesebb helyet foglal el. A bórnál a kristály az α-módosulat, a sűrűség viszont a szokásos formáé. Néhány ritka radioaktív fémnél az ellenőrzés semmit sem ér: az einsteinium sűrűségét például valószínűleg magából a kristályból számolták. A gázok kimaradtak, mert náluk a sűrűségből a gáz térfogata jönne ki; a paneljük a fagyott kristályra vonatkozó értéket mutatja."},
 {lv:3,x:'en',y:'enal',c:'blk',eq:1,eqL:['the two agree','a kettő egyezik'],en:"Do two scales of electronegativity agree?",hu:"Egyetért két elektronegativitási skála?",ne:"Mostly, but not everywhere. Electronegativity cannot be read off an instrument: each scale defines it by a calculation of its own. Across: Pauling's scale, from the energies of bonds. Up: Allen's scale, from the energies of the valence electrons in free atoms. The two have no measurement in common, yet half of the 69 elements that have both values differ by no more than 0.1, and three out of four by no more than 0.2. The large exceptions lie below the dashed line: tungsten, rhodium, molybdenum, ruthenium, gold, palladium, platinum, osmium and iridium. Pauling's scale puts them level with hydrogen and boron or above them, Allen's below both. A study of 2021 also argues for the lower place: in compounds of these metals with boron, calculations find the negative charge on the boron atoms. So a small difference between two numbers says little; look at the scale before you compare. At the Expert level you can set any two of the six scales against each other.",nh:"Többnyire igen, de nem mindenhol. Az elektronegativitást nem lehet műszerről leolvasni: mindegyik skála a maga számításával határozza meg. Vízszintesen: Pauling skálája, a kötések energiájából. Függőlegesen: Allené, a szabad atomok vegyértékelektronjainak energiájából. A kettőnek nincs közös mérése, mégis a mindkét értékkel rendelkező 69 elem felénél legfeljebb 0,1 az eltérés, négyből háromnál pedig legfeljebb 0,2. A nagy kivételek a szaggatott vonal alatt vannak: volfrám, ródium, molibdén, ruténium, arany, palládium, platina, ozmium és irídium. Pauling skálája a hidrogénnel és a bórral egy szintre vagy föléjük teszi őket, Allené mindkettő alá. Egy 2021-es tanulmány is az alacsonyabb hely mellett érvel: e fémek bórral alkotott vegyületeiben a számítások szerint a bóratomokon van a negatív töltés. Két szám kis különbsége tehát keveset mond; összehasonlítás előtt nézd meg, melyik skáláról valók. Profi szinten a hat skála közül bármelyik kettőt összevetheted."}];
window.ANALYSIS_QS=QS;
let S={q:1,x:'z',y:'vol',c:'grp',s:'',lx:0,ly:0,fit:0,fd:'',fv:[]},pickSet=null,cls=null,brush=false,fopen=false;
const setQ=i=>{const q=QS[i];S={...S,q:i,x:q.x,y:q.y,c:q.c,s:'',lx:+!!PR[q.x][3],ly:+!!PR[q.y][3]};pickSet=cls=null};
const val=(k,e)=>{const v=PR[k][2](e);return v==null||Number.isNaN(v)?null:v};
const ok=e=>{const x=val(S.x,e),y=val(S.y,e);return x!=null&&y!=null&&pass(e)&&(!S.lx||x>0)&&(!S.ly||y>0)&&!(S.q!=null&&(y<QS[S.q].min||QS[S.q].blk&&!QS[S.q].blk.includes(e.block)))};
const nm=k=>tr(PR[k][0]),show=(k,e)=>{const v=val(k,e);if(v==null)return'—';const n=k==='year'||k==='z'?String(v):Math.abs(v)>=1000?Math.round(v).toLocaleString(A.lang()):dec(+v.toPrecision(3)).replace('-','−').replace(/e.(\d+)$/,(m,n)=>'·'+A.pow10(-n));return n+(PR[k][1]?' '+PR[k][1]:'')+(PR[k][4]&&PR[k][4](e)?` (${tr('estimate')})`:'')};
const rank=v=>{const i=v.map((x,k)=>[x,k]).sort((a,b)=>a[0]-b[0]),r=[];for(let a=0;a<i.length;){let b=a;while(b+1<i.length&&i[b+1][0]===i[a][0])b++;for(let k=a;k<=b;k++)r[i[k][1]]=(a+b)/2;a=b+1}return r};
const corr=(a,b)=>{const n=a.length,m=v=>v.reduce((s,x)=>s+x,0)/n,p=m(a),q=m(b);let u=0,v=0,w=0;a.forEach((x,i)=>{u+=(x-p)*(b[i]-q);v+=(x-p)**2;w+=(b[i]-q)**2});return u/Math.sqrt(v*w)};
function ticks(lo,hi,log){
  if(log){const o=[],s=Math.ceil((hi-lo)/7);for(let k=Math.ceil(lo);k<=hi;k+=s)o.push([k,k<-2||k>3?A.pow10(k):dec(10**k>=1?10**k:+(10**k).toFixed(3))]);
    if(o.length<3)for(let k=Math.floor(lo);k<=hi;k++)for(const m of[2,5]){const t=k+Math.log10(m);if(t>=lo&&t<=hi)o.push([t,k<-2||k>3?`${m}·${A.pow10(k)}`:dec(+(m*10**k).toPrecision(1))])}
    return o}
  const raw=(hi-lo)/6,m=10**Math.floor(Math.log10(raw)),s=[1,2,2.5,5,10].map(k=>k*m).find(k=>k>=raw),o=[];
  for(let k=Math.ceil(lo/s);k*s<=hi;k++)o.push([k*s,dec(+(k*s).toPrecision(6)).replace('-','−')]);return o}
const colOf=e=>{const c=CB[S.c],i=c[1](e);return(c[2]()[i]||['','#c9ccd3'])[1]};
const off=e=>!ok(e)||(pickSet&&!pickSet.has(e.z))||(cls!=null&&CB[S.c][1](e)!==cls);
function built(){const p=k=>PR[k][5]||[];return S.x!==S.y&&(p(S.x).includes(S.y)||p(S.y).includes(S.x)||p(S.x).some(k=>p(S.y).includes(k)))}
// what the calculated properties are made of, for the warning under the chart
const FORM={eta:['chemical hardness = (ionisation energy − electron affinity) / 2','kémiai keménység = (ionizációs energia − elektronaffinitás) / 2'],vol:['atomic volume = atomic mass / density','atomtérfogat = atomtömeg / sűrűség'],cm:['molar heat capacity = specific heat × atomic mass','moláris hőkapacitás = fajhő × atomtömeg']};
function builtNote(){
  if(!built())return'';
  if(S.q!=null&&QS[S.q].y==='cm')return L2('The vertical axis shows how much heat warms one mole, always the same number of atoms, by one degree. We calculated it from the specific heat and the atomic mass.','A függőleges tengely azt mutatja, mennyi hő melegít fel egy fokkal 1 mol anyagot, vagyis mindig ugyanannyi atomot. Ezt a fajhőből és az atomtömegből számoltuk.');
  const f=[S.x,S.y].filter(k=>FORM[k]).map(k=>L2(...FORM[k])).join(L2(' and ',' és '));
  return'<b>'+L2(`Careful: the two axes are not independent, because ${f}. Part of the link comes from the calculation itself.`,`Vigyázat: a két tengely nem független egymástól, mert ${f}. A kapcsolat egy része magából a számításból adódik.`)+'</b>'}
function strength(r){const a=Math.abs(r);return a<.2?tr('no steady trend'):tr(a<.5?'a weak trend':a<.8?'a moderate trend':'a strong trend')+(r>0?tr(', they rise together'):tr(', one falls as the other rises'))}
let geo=null;
function scat(box){
  const P=E.filter(ok),fx=v=>S.lx?Math.log10(v):v,fy=v=>S.ly?Math.log10(v):v;
  const W=Math.max(320,box.clientWidth),Hh=Math.round(Math.max(340,Math.min(520,W*.58))),l=62,r=14,t=14,b=46,R=W<520?8:10;
  const X=P.map(e=>fx(val(S.x,e))),Y=P.map(e=>fy(val(S.y,e)));
  const rng=(v,extra)=>{let a=Math.min(...v,...extra),z=Math.max(...v,...extra);const p=(z-a)*.045||1;return[a-p,z+p]};
  const q=S.q!=null&&QS[S.q],ref=q&&q.ref;
  const[x0,x1]=rng(X,[]),[y0,y1]=rng(Y,ref?[...(S.ly?[]:[0]),fy(ref)]:[]),px=v=>l+(v-x0)/(x1-x0)*(W-l-r),py=v=>t+(y1-v)/(y1-y0)*(Hh-t-b);
  if(!P.length){geo={W,Hh,l,r,t,b,P,pts:[]};box.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${esc(tr('No element fits this filter.'))}"><rect x="${l}" y="${t}" width="${W-l-r}" height="${Hh-t-b}" class="bgr"/><text x="${(l+W-r)/2}" y="${Hh/2}" text-anchor="middle" class="at">${tr('No element fits this filter.')}</text><rect id="anr" class="br" hidden/></svg>`;return{P,rho:NaN,ns:0}}
  let rad=()=>R,nos=()=>false;if(S.s){const g=e=>{const v=val(S.s,e);return v==null?null:PR[S.s][3]&&v>0?Math.log10(v):v},V=P.map(g).filter(v=>v!=null&&isFinite(v)),a=Math.min(...V),z=Math.max(...V);rad=e=>{const v=g(e);return v==null||!isFinite(v)?4.5:R*.75+R*1.35*Math.sqrt((v-a)/(z-a||1))};nos=e=>{const v=g(e);return v==null||!isFinite(v)}}
  geo={W,Hh,l,r,t,b,P,pts:P.map((e,i)=>[px(X[i]),py(Y[i])])};
  // whole-number axes put many elements on one spot: spread them side by side
  if(STEP.includes(S.x)||STEP.includes(S.y)){const G={};geo.pts.forEach((p,i)=>(G[p.join()]??=[]).push(i));for(const g of Object.values(G)){const c=Math.ceil(Math.sqrt(g.length)),rw=Math.ceil(g.length/c),D=R*1.85;g.forEach((i,k)=>{geo.pts[i][0]+=(k%c-(c-1)/2)*D;geo.pts[i][1]+=(Math.floor(k/c)-(rw-1)/2)*D})}}
  const xy=i=>geo.pts[i].map(v=>v.toFixed(1)),ord=P.map((e,i)=>i).sort((a,b)=>(P[a].z===A.sel())-(P[b].z===A.sel())||off(P[b])-off(P[a])||rad(P[b])-rad(P[a]));
  let line='';if(q&&q.line==='grp'){const G={};P.forEach((e,i)=>(G[e.grp]??=[]).push(i));line=Object.values(G).map(g=>`<path d="${g.map((i,k)=>(k?'L':'M')+xy(i).join(' ')).join('')}" class="ln" style="stroke:${colOf(P[g[0]])};stroke-width:2.5;opacity:.9"/>`).join('')}else if(q&&q.line){let d='',last=-1;P.forEach((e,i)=>{d+=(e.z===last+1?'L':'M')+xy(i).join(' ');last=e.z});line=`<path d="${d}" class="ln"/>`}
  if(S.fit&&P.length>2){const n=P.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let u=0,v=0;X.forEach((x,i)=>{u+=(x-mx)*(Y[i]-my);v+=(x-mx)**2});const k=u/v,f=x=>my+k*(x-mx);line+=`<path d="M${px(x0)} ${py(f(x0))}L${px(x1)} ${py(f(x1))}" class="fit" clip-path="url(#anc)"/>`}
  if(ref)line+=`<path d="M${l} ${py(fy(ref))}H${W-r}" class="fit"/><text x="${W-r-4}" y="${py(fy(ref))-6}" text-anchor="end" class="rf">3R</text>`;
  // y = pro·x, a straight line on two logarithmic axes too
  if(q&&q.pro){const f=x=>S.lx?10**x:x,A=[x0,x1].map(x=>[x,fy(q.pro*f(x))]);line+=`<path d="M${A.map(([x,y])=>`${px(x)} ${py(y)}`).join('L')}" class="fit" clip-path="url(#anc)"/><text x="${px(x0+(x1-x0)*.5)}" y="${py(fy(q.pro*f(x0+(x1-x0)*.5)))+26}" class="rf">${L2(...q.proL)}</text>`}
  if(q&&q.eq&&!S.lx===!S.ly)line+=`<path d="M${px(Math.max(x0,y0))} ${py(Math.max(x0,y0))}L${px(Math.min(x1,y1))} ${py(Math.min(x1,y1))}" class="fit"/><text x="${px(Math.min(x1,y1))-36}" y="${py(Math.min(x1,y1))+14}" text-anchor="end" class="rf">${L2(...(q.eqL||['same size','egyforma']))}</text>`;
  const lb=new Set(),got=[];[...ord].reverse().forEach(i=>{if(off(P[i])||nos(P[i]))return;const[x,y]=geo.pts[i];if(got.some(g=>Math.abs(g[0]-x)<R*1.75&&Math.abs(g[1]-y)<R*1.75))return;got.push([x,y]);lb.add(i)});
  ord.sort((a,b)=>lb.has(a)-lb.has(b));
  const dots=ord.map(i=>{const e=P[i],h=PR[S.x][4]&&PR[S.x][4](e)||PR[S.y][4]&&PR[S.y][4](e),c=colOf(e),k=rad(e),s=e.z===A.sel(),[x,y]=xy(i);const st=h?`fill:var(--bg);stroke:${c};stroke-width:2.2`:`fill:${c}`,d=s?7:5.5;return`<g data-z="${e.z}" class="${off(e)?'dim':''}${s?' sel':''}${lb.has(i)?'':' nl'}${nos(e)?' ns':''}">${nos(e)?`<path d="M${x} ${y-d}L${+x+d} ${y}L${x} ${+y+d}L${x-d} ${y}Z" style="${st}"/>`:`<circle cx="${x}" cy="${y}" r="${(s?k+2:k).toFixed(1)}" style="${st}"/>`}<text x="${x}" y="${(+y+3.6).toFixed(1)}" class="${h?'h':''}">${e.s}</text></g>`}).join('');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${esc(tr('Scatter plot: {0} across, {1} up, {2} elements',nm(S.x),nm(S.y),P.length))}"><clipPath id="anc"><rect x="${l}" y="${t}" width="${W-l-r}" height="${Hh-t-b}"/></clipPath><rect x="${l}" y="${t}" width="${W-l-r}" height="${Hh-t-b}" class="bgr"/>
  ${ticks(x0,x1,S.lx).map(([k,n])=>`<path d="M${px(k).toFixed(1)} ${t}V${Hh-b}" class="g"/><text x="${px(k).toFixed(1)}" y="${Hh-b+16}" text-anchor="middle">${n}</text>`).join('')}
  ${ticks(y0,y1,S.ly).map(([k,n])=>`<path d="M${l} ${py(k).toFixed(1)}H${W-r}" class="g"/><text x="${l-7}" y="${(py(k)+4).toFixed(1)}" text-anchor="end">${n}</text>`).join('')}
  <text x="${(l+W-r)/2}" y="${Hh-8}" text-anchor="middle" class="at">${axT(S.x,S.lx)}</text><text transform="translate(14 ${(t+Hh-b)/2}) rotate(-90)" text-anchor="middle" class="at">${axT(S.y,S.ly)}</text>
  ${line}${dots}<rect id="anr" class="br" hidden/></svg>`;
  const rho=P.length>3?corr(rank(X),rank(Y)):NaN;return{P,rho,ns:P.filter(nos).length};
}
const axT=(k,lg)=>`${nm(k)}${PR[k][1]?', '+PR[k][1]:''}${lg?` (${tr('log scale')})`:''}`;
const opt=(v,t,s)=>`<option value="${v}"${v===s?' selected':''}>${t}</option>`;
const field=(id,lab,o)=>`<label class="af"><span>${tr(lab)}</span><select id="${id}">${o}</select></label>`;
// two choices: what to filter by, then which groups to keep
function fBox(){
  const F=fdim(),n=S.fv.length,L=S.fd?F[S.fd][2]():[];
  return field('anf','Filter',opt('',tr('all elements'),S.fd)+Object.keys(F).map(k=>opt(k,tr(F[k][0]),S.fd)).join(''))
   +(S.fd?`<div class="af"><span>${tr('Show only')}</span><details class="xp xf"${fopen?' open':''}><summary class="sm" id="anfs">${n?n<3?S.fv.map(i=>esc(L[i])).join(', '):tr('{0} selected',n):tr('choose…')} ▾</summary><div role="group" aria-label="${esc(tr(F[S.fd][0]))}">${L.map((t,i)=>{const c=E.filter(e=>F[S.fd][1](e).includes(i)).length;return c?`<label><input type="checkbox" id="anv${i}" value="${i}"${S.fv.includes(i)?' checked':''}>${esc(t)} <small>${c}</small></label>`:''}).join('')}${n?`<button class="sm" data-a="fclear">${tr('Clear the filter')}</button>`:''}</div></details></div>`:'')}
function scatCtl(){
  const adv=A.level()>2,own=A.level()>3,props=(s,no)=>KEYS.map(k=>k===no?opt(k,nm(k),s).replace('<option','<option disabled'):opt(k,nm(k),s)).join('');
  return field('anq','Question',(S.q==null?opt('',tr('Your own axes'),''):'')+(adv?[2,3]:[2]).map(v=>{const o=QS.map((q,i)=>q.lv===v?opt(String(i),L2(q.en,q.hu),String(S.q)):'').join('');return adv?`<optgroup label="${tr(v===2?'Core':'Advanced')}">${o}</optgroup>`:o}).join(''))
   +(own?field('anx','Across',props(S.x,S.y))+field('any','Up',props(S.y,S.x)):'')
   +field('anc2','Colour',Object.keys(CB).map(k=>opt(k,tr(CB[k][0]),S.c)).join(''))
   +(own?field('ans','Size',opt('',tr('all the same'),S.s)+props(S.s)):'')
   +(adv?fBox():'')
   +`<div class="row">${own?`<button class="sm" data-a="swap">${tr('Swap axes')}</button><button class="sm" data-a="lx" aria-pressed="${!!S.lx}"${canLog(S.x)?'':' disabled'}>${tr('Log scale across')}</button><button class="sm" data-a="ly" aria-pressed="${!!S.ly}"${canLog(S.y)?'':' disabled'}>${tr('Log scale up')}</button><button class="sm" data-a="fit" aria-pressed="${!!S.fit}">${tr('Trend line')}</button>`:''}<button class="sm" data-a="brush" aria-pressed="${brush}">${tr('Select an area')}</button>${xBox()}</div>`;
}
function scatInfo(R){
  const q=S.q!=null&&QS[S.q],adv=A.level()>2,leg=CB[S.c][2](),cnt=leg.map((_,i)=>R.P.filter(e=>CB[S.c][1](e)===i).length);
  // count separately what the question leaves out by design, what a definition excludes, what has no known value and what falls outside the scale
  const inQ=e=>pass(e)&&!(q&&q.blk&&!q.blk.includes(e.block)),noDef=(k,e)=>k==='val'?e.block==='f'||e.grp==null:k==='oxmax'?e.oxA.length>0&&!e.oxA.some(v=>v>0):false,
   defd=E.filter(e=>inQ(e)&&(noDef(S.x,e)||noDef(S.y,e))),miss=E.filter(e=>inQ(e)&&!defd.includes(e)&&(val(S.x,e)==null||val(S.y,e)==null)),cut=E.filter(e=>inQ(e)&&val(S.x,e)!=null&&val(S.y,e)!=null&&!ok(e)),S1=pickSet?E.filter(e=>pickSet.has(e.z)):[];
  const est=R.P.some(e=>PR[S.x][4]&&PR[S.x][4](e)||PR[S.y][4]&&PR[S.y][4](e));
  return`<div class="chips">${leg.map(([n,c],i)=>cnt[i]?`<button class="chip" data-cl="${i}" aria-pressed="${cls===i}" style="background:${c}">${n.length===1?n:tr(n)} ${cnt[i]}</button>`:'').join('')}</div>
  ${S.fv.length?`<p class="note">${tr('Filtered. {0}. The trend is worked out from the elements shown.',esc(fText()))}</p>`:''}
  ${S1.length?`<p class="as"><b>${tr('Selected: {0}',S1.length)}</b> ${S1.map(e=>`<button class="lk" data-z="${e.z}">${e.name}</button>`).join(', ')} <button class="sm" data-a="clear">${tr('Clear')}</button></p>`:''}
  ${q?`<p>${!adv&&q.n2e?L2(q.n2e,q.n2h):L2(q.ne,q.nh)}</p>`:''}
  ${q&&!adv?`<p class="note">${tr(q.line?'How to read it: every dot is one element, in the order of atomic number, and its height gives the value named on the upright axis. The line joins neighbours, so you can follow the ups and downs.':'How to read it: every dot is one element. Its place across and its height give the two values named on the axes. If the dots run along a slope, the two belong together; a dot far from the others is an exception worth a closer look.')}</p>`:''}
  <p class="note">${q&&(q.line||q.ref)?'':Number.isNaN(R.rho)?tr('Too few elements to compare.'):`${tr('Overall: {0} (rank correlation {1}, {2} elements).',strength(R.rho),dec(R.rho.toFixed(2)).replace('-','−'),R.P.length)}`+(Math.abs(R.rho)<.5?' '+tr('This number only measures a steady rise or fall: a repeating pattern can hide behind a value near zero.'):'')} ${builtNote()} ${[S.x,S.y].includes('dens')?tr('Density: solids and liquids at room temperature, gases at 0 °C, all at 1 atm.')+' ':''}${[S.x,S.y].some(k=>k==='mp'||k==='bp')?tr('Carbon and arsenic sublime at normal pressure: their point is the sublimation temperature.')+' ':''}${[S.x,S.y].some(k=>k==='mass'||k==='vol'||k==='cm')?tr('For elements with no standard atomic weight the mass number of the longest-lived isotope stands in for the atomic mass.')+' ':''}${[S.x,S.y].includes('cm')?tr('The rule of Dulong and Petit is for solids well above very low temperatures; liquids and gases are shown too.')+' ':''}${est?tr('Hollow circles are estimates or older prices.')+' ':''}${R.ns?tr('Small diamonds: {0} elements with no value for the chosen size.',R.ns)+' ':''}${adv&&!(q&&q.ref)?tr('A link alone does not show which one causes the other.')+' ':''}${q&&q.y==='hbp'?tr('Only the simple hydrides of groups 14 to 17 are shown; period 6 is left out, because those hydrides are too unstable to measure well.'):[miss.length?tr('{0} elements are missing because a value is not known.',miss.length)+(adv&&miss.length<45?' ('+miss.map(e=>e.s).join(', ')+')':''):'',defd.length?tr('{0} are left out because the quantity is not defined for them here.',defd.length)+(adv&&defd.length<45?' ('+defd.map(e=>e.s).join(', ')+')':''):'',cut.length?tr('{0} fall outside the range shown.',cut.length)+(adv?' ('+cut.map(e=>e.s).join(', ')+')':''):''].filter(Boolean).join(' ')}</p>`;
}
/* ---------- export of the scatter plot ---------- */
// data as csv or xlsx, the picture as svg, png or pdf; written here so that no library is needed
const XF={xlsx:'Data for Excel (.xlsx)',csv:'Data as text (.csv)',png:'Picture (.png)',svg:'Drawing that can be edited (.svg)',pdf:'One page (.pdf)'},xe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const xTitle=()=>(S.q!=null?L2(QS[S.q].en,QS[S.q].hu):`${nm(S.x)} – ${nm(S.y)}`)+(S.fv.length?` (${fText()})`:'');
function xRows(){
  const K=[...new Set([S.x,S.y,S.s].filter(k=>k&&k!=='z'))],leg=CB[S.c][2](),n=v=>+(+v).toPrecision(7),est=e=>K.filter(k=>PR[k][4]&&PR[k][4](e)).map(nm).join(', '),any=E.some(e=>ok(e)&&est(e));
  const head=[tr('Atomic number'),tr('Symbol'),tr('Name'),...K.map(k=>nm(k)+(PR[k][1]?` (${PR[k][1]})`:'')),tr(CB[S.c][0]),...(any?[tr('Estimate')]:[])];
  return[head,...E.filter(e=>!off(e)).map(e=>{const l=leg[CB[S.c][1](e)];return[e.z,e.s,e.name,...K.map(k=>{const v=val(k,e);return v==null?'':n(v)}),l?(l[0].length===1?l[0]:tr(l[0])):'',...(any?[est(e)]:[])]})]}
const xInfo=()=>[[xTitle()],[tr('Source of each value')+': https://elementography.pages.dev/sources.csv'],[A.url()],['Elementography, '+new Date().toISOString().slice(0,10)]];
function xCsv(){const h=hu(),d=h?';':',',c=v=>typeof v==='number'?String(v).replace('.',h?',':'.'):/[";,\n]/.test(v)?`"${v.replace(/"/g,'""')}"`:v;return'\ufeff'+xRows().map(r=>r.map(c).join(d)).join('\r\n')+'\r\n'}
const CRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;t[n]=c>>>0}return b=>{let c=~0;for(const x of b)c=t[(c^x)&255]^c>>>8;return~c>>>0}})();
// a zip archive without compression
function zip(F){
  const T=new TextEncoder(),out=[],dir=[];let at=0,dl=0;const put=(L,...p)=>{const b=new Uint8Array(p.reduce((s,[w])=>s+w,0)),v=new DataView(b.buffer);let o=0;for(const[w,x]of p){w===2?v.setUint16(o,x,true):v.setUint32(o,x,true);o+=w}L.push(b);return b.length};
  for(const[name,text]of F){const n=T.encode(name),b=T.encode(text),c=CRC(b),m=[[2,20],[2,0x800],[2,0],[2,0],[2,33],[4,c],[4,b.length],[4,b.length],[2,n.length],[2,0]];
    dl+=put(dir,[4,0x02014b50],[2,20],...m,[2,0],[2,0],[2,0],[4,0],[4,at])+n.length;dir.push(n);at+=put(out,[4,0x04034b50],...m)+n.length+b.length;out.push(n,b)}
  put(dir,[4,0x06054b50],[2,0],[2,0],[2,F.length],[2,F.length],[4,dl],[4,at],[2,0]);return[...out,...dir]}
function xXlsx(){
  const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',M='http://schemas.openxmlformats.org/',O=M+'officeDocument/2006/relationships',ss=M+'spreadsheetml/2006/main',col=i=>String.fromCharCode(65+i);
  const sheet=(R,W,h)=>`${X}<worksheet xmlns="${ss}">${h?'<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>':''}<cols>${W.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${R.map((r,i)=>`<row r="${i+1}">${r.map((v,k)=>v===''?'':typeof v==='number'?`<c r="${col(k)}${i+1}"><v>${v}</v></c>`:`<c r="${col(k)}${i+1}" t="inlineStr"${h&&!i?' s="1"':''}><is><t xml:space="preserve">${xe(v)}</t></is></c>`).join('')}</row>`).join('')}</sheetData>${h?`<autoFilter ref="A1:${col(R[0].length-1)}${R.length}"/>`:''}</worksheet>`;
  const R=xRows(),rel=(i,t,u)=>`<Relationship Id="rId${i}" Type="${O}/${t}" Target="${u}"/>`,rels=r=>`${X}<Relationships xmlns="${M}package/2006/relationships">${r}</Relationships>`,ct='application/vnd.openxmlformats-officedocument.spreadsheetml.';
  return zip([['[Content_Types].xml',`${X}<Types xmlns="${M}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${ct}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${ct}worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="${ct}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${ct}styles+xml"/></Types>`],
   ['_rels/.rels',rels(rel(1,'officeDocument','xl/workbook.xml'))],
   ['xl/workbook.xml',`${X}<workbook xmlns="${ss}" xmlns:r="${O}"><sheets><sheet name="${xe(tr('Data'))}" sheetId="1" r:id="rId1"/><sheet name="Info" sheetId="2" r:id="rId2"/></sheets></workbook>`],
   ['xl/_rels/workbook.xml.rels',rels(rel(1,'worksheet','worksheets/sheet1.xml')+rel(2,'worksheet','worksheets/sheet2.xml')+rel(3,'styles','styles.xml'))],
   ['xl/styles.xml',`${X}<styleSheet xmlns="${ss}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
   ['xl/worksheets/sheet1.xml',sheet(R,R[0].map(h=>Math.min(46,Math.max(12,h.length+4))),1)],['xl/worksheets/sheet2.xml',sheet(xInfo(),[100],0)]])}
// the chart drawn anew, always in the same size and in light colours, with title, legend and address; every style is written into the elements
function xSvg(){
  const h=document.createElement('div'),keep=geo,W=1000;h.className='av';h.style.cssText='position:absolute;left:-9999px;top:0;width:1000px;--bg:#fff;--ink:#16181d;--mute:#5b6270;--line:#dfe2e8;--panel:#f2f4f7;--tink:#16181d';document.body.append(h);
  scat({clientWidth:W,set innerHTML(v){h.innerHTML=v}});geo=keep;
  const s=h.querySelector('svg'),Hh=+s.getAttribute('height'),A1=['fill','stroke','stroke-width','stroke-dasharray','opacity','font-size','font-weight','text-anchor'];s.querySelectorAll('#anr').forEach(n=>n.remove());
  s.querySelectorAll('rect,path,circle,text,g').forEach(n=>{const c=getComputedStyle(n);if(c.display==='none')return void n.remove();if(n.closest('clipPath'))return;
    for(const a of n.tagName==='g'?['opacity']:n.tagName==='text'?A1:A1.slice(0,5)){const v=c.getPropertyValue(a);if(v&&v!=='none'||a==='fill'||a==='stroke')n.setAttribute(a,a==='font-size'?parseFloat(v):v.replace(/px/g,''))}});
  s.querySelectorAll('*').forEach(n=>{n.removeAttribute('class');n.removeAttribute('style');n.removeAttribute('data-z')});
  const m=document.createElement('canvas').getContext('2d'),tw=(t,f)=>{m.font=f+' Arial';return m.measureText(t).width},cv=c=>{const n=document.createElement('i');n.style.color=c;h.append(n);return getComputedStyle(n).color};
  let y=30,o='';const words=xTitle().split(' ');let l='';const L=[];for(const w of words){if(l&&tw(l+' '+w,'700 22px')>W-40){L.push(l);l=w}else l+=(l?' ':'')+w}L.push(l);
  L.forEach(t=>{o+=`<text x="20" y="${y}" font-size="22" font-weight="700" fill="#16181d">${xe(t)}</text>`;y+=28});
  const top=y-14;let x=20;y=top+Hh+26;const leg=CB[S.c][2](),sh=E.filter(e=>!off(e));
  leg.forEach(([n,c],i)=>{const k=sh.filter(e=>CB[S.c][1](e)===i).length;if(!k)return;const t=`${n.length===1?n:tr(n)} ${k}`,w=tw(t,'600 13px')+34;if(x+w>W-20){x=20;y+=24}o+=`<circle cx="${x+7}" cy="${y-4}" r="7" fill="${cv(c)}"/><text x="${x+19}" y="${y}" font-size="13" fill="#16181d">${xe(t)}</text>`;x+=w});
  if(sh.some(e=>[S.x,S.y].some(k=>PR[k][4]&&PR[k][4](e)))){const t=tr('Hollow: estimate');if(x+tw(t,'600 13px')+34>W-20){x=20;y+=24}o+=`<circle cx="${x+7}" cy="${y-4}" r="6" fill="#fff" stroke="#8a909c" stroke-width="2"/><text x="${x+19}" y="${y}" font-size="13" fill="#16181d">${xe(t)}</text>`}
  y+=28;const f=`Elementography · elementography.pages.dev · ${new Date().toISOString().slice(0,10)}`;o+=`<text x="20" y="${y}" font-size="12" fill="#5b6270">${f}</text>`;
  const H=y+16,out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Figtree, Arial, Helvetica, sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>${o}<g transform="translate(0 ${top})">${s.innerHTML}</g></svg>`;
  h.remove();return[out,W,H]}
async function xBmp(type,q){const[s,W,H]=xSvg(),i=new Image(),u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));try{await new Promise((a,b)=>{i.onload=a;i.onerror=b;i.src=u});const c=document.createElement('canvas');c.width=W*3;c.height=H*3;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return[await new Promise(r=>c.toBlob(r,type,q)),c.width,c.height]}finally{URL.revokeObjectURL(u)}}
// one A4 page, landscape, with the picture of the chart
async function xPdf(){
  const[b,w,h]=await xBmp('image/jpeg',.94),J=new Uint8Array(await b.arrayBuffer()),T=new TextEncoder(),PW=842,PH=595,k=Math.min((PW-56)/w,(PH-56)/h),x=(PW-w*k)/2,y=PH-28-h*k,hex=s=>'<FEFF'+[...Array(s.length)].map((_,i)=>s.charCodeAt(i).toString(16).padStart(4,'0')).join('')+'>',c=`q ${(w*k).toFixed(2)} 0 0 ${(h*k).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /I Do Q`;
  const out=[],pos=[];let n=0;const add=p=>{const d=typeof p==='string'?T.encode(p):p;out.push(d);n+=d.length},obj=(...p)=>{pos.push(n);add(`${pos.length} 0 obj\n`);p.forEach(add);add('\nendobj\n')};
  add('%PDF-1.4\n');obj(`<</Type/Catalog/Pages 2 0 R/Lang(${A.lang()})>>`);obj('<</Type/Pages/Kids[3 0 R]/Count 1>>');obj(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R>>`);obj(`<</Length ${c.length}>>stream\n${c}\nendstream`);
  obj(`<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${J.length}>>stream\n`,J,'\nendstream');obj(`<</Title ${hex(xTitle())}/Creator(Elementography)>>`);
  const at=n;add(`xref\n0 ${pos.length+1}\n0000000000 65535 f \n${pos.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${pos.length+1}/Root 1 0 R/Info 6 0 R>>\nstartxref\n${at}\n%%EOF\n`);return out}
async function xSave(k){
  const MT={csv:'text/csv;charset=utf-8',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',svg:'image/svg+xml',png:'image/png',pdf:'application/pdf'}[k];
  const d=k==='csv'?xCsv():k==='xlsx'?xXlsx():k==='svg'?xSvg()[0]:k==='png'?(await xBmp('image/png'))[0]:await xPdf();
  A.save(`elementography-${S.x}-${S.y}.${k}`,typeof d==='string'?d:new Blob(Array.isArray(d)?d:[d],{type:MT}),MT)}
const xBox=()=>`<details class="xp"><summary class="sm">${tr('Export')} ▾</summary><div>${Object.entries(XF).map(([k,n])=>`<button class="sm" data-xp="${k}">${tr(n)}</button>`).join('')}<span class="note">${tr('If you have picked out elements, only those are in the data.')}</span></div></details>`;
/* ---------- bond map ---------- */
// formula | two elements | kind (i ionic, m molecules, n covalent network, a metal or alloy, b in between) | English | Hungarian | remark EN | remark HU
const BD=`Cs|Cs Cs|a|caesium|cézium
Na|Na Na|a|sodium|nátrium
LiH|Li H|i|lithium hydride|lítium-hidrid|The rule of thumb predicts a metallic bond, but solid lithium hydride is a salt of Li⁺ and H⁻ ions.|A hüvelykujjszabály fémes kötést jósol, a szilárd lítium-hidrid azonban Li⁺- és H⁻-ionokból álló só.
CaH2|Ca H|i|calcium hydride|kalcium-hidrid|A salt-like hydride with H⁻ ions.|Sószerű hidrid, H⁻-ionokkal.
Mg|Mg Mg|a|magnesium|magnézium
Al|Al Al|a|aluminium|alumínium
Fe|Fe Fe|a|iron|vas
Cu|Cu Cu|a|copper|réz
Au|Au Au|a|gold|arany|Gold pulls electrons as hard as carbon does, yet it is a metal. The map works best for elements outside the d-block.|Az arany olyan erősen vonzza az elektronokat, mint a szén, mégis fém. A térkép a d-mezőn kívüli elemekre működik a legjobban.
Si|Si Si|n|silicon|szilícium
Ge|Ge Ge|n|germanium|germánium
C|C C|n|diamond|gyémánt
P4|P P|m|white phosphorus|fehérfoszfor
S8|S S|m|sulfur|kén
I2|I I|m|iodine|jód
Cl2|Cl Cl|m|chlorine|klór
F2|F F|m|fluorine|fluor
CsF|Cs F|i|caesium fluoride|cézium-fluorid|The most ionic corner of the map.|A térkép legionosabb sarka.
NaF|Na F|i|sodium fluoride|nátrium-fluorid
LiF|Li F|i|lithium fluoride|lítium-fluorid
KCl|K Cl|i|potassium chloride|kálium-klorid
NaCl|Na Cl|i|table salt|konyhasó
LiCl|Li Cl|i|lithium chloride|lítium-klorid
KBr|K Br|i|potassium bromide|kálium-bromid
NaI|Na I|i|sodium iodide|nátrium-jodid
CsI|Cs I|i|caesium iodide|cézium-jodid
KH|K H|i|potassium hydride|kálium-hidrid|Here hydrogen is the negative partner: H⁻ ions.|Itt a hidrogén a negatív fél: H⁻-ionokat alkot.
CaF2|Ca F|i|fluorite|folypát
MgF2|Mg F|i|magnesium fluoride|magnézium-fluorid
CaO|Ca O|i|quicklime|égetett mész
MgO|Mg O|i|magnesia|magnézia
Na2O|Na O|i|sodium oxide|nátrium-oxid
Al2O3|Al O|i|corundum|korund|Close to the border: hard and firmly bonded, with a clear covalent share.|A határ közelében van: kemény, erős kötésű, jókora kovalens résszel.
Li3N|Li N|i|lithium nitride|lítium-nitrid
CsAu|Cs Au|i|caesium auride|cézium-aurid|Two metals make a salt: gold takes the electron and becomes Au⁻.|Két fémből lesz só: az arany elveszi az elektront, és Au⁻-ionná válik.
H2O|H O|m|water|víz
NH3|N H|m|ammonia|ammónia
CH4|C H|m|methane|metán
HF|H F|m|hydrogen fluoride|hidrogén-fluorid|A large difference, yet separate molecules: a hydrogen atom can hold only one bond.|Nagy a különbség, mégis különálló molekulák: a hidrogénatom csak egy kötést tart.
HCl|H Cl|m|hydrogen chloride|hidrogén-klorid
H2S|H S|m|hydrogen sulfide|kén-hidrogén
CO2|C O|m|carbon dioxide|szén-dioxid
CCl4|C Cl|m|carbon tetrachloride|szén-tetraklorid
CF4|C F|m|carbon tetrafluoride|szén-tetrafluorid
CS2|C S|m|carbon disulfide|szén-diszulfid
SO2|S O|m|sulfur dioxide|kén-dioxid
SF6|S F|m|sulfur hexafluoride|kén-hexafluorid
NF3|N F|m|nitrogen trifluoride|nitrogén-trifluorid
PCl3|P Cl|m|phosphorus trichloride|foszfor-triklorid
ClF|Cl F|m|chlorine fluoride|klór-fluorid
BF3|B F|m|boron trifluoride|bór-trifluorid|A gas, although its difference is larger than that of sodium iodide, a salt. The small boron atom is wrapped by three fluorines, so no lattice forms.|Gáz, pedig nagyobb a különbsége, mint a nátrium-jodidé, amely só. A kis bóratomot három fluor öleli körbe, ezért nem alakul ki rács.
SiF4|Si F|m|silicon tetrafluoride|szilícium-tetrafluorid|The map says ionic, but it is a gas of separate molecules.|A térkép szerint ionos, pedig különálló molekulákból álló gáz.
SiCl4|Si Cl|m|silicon tetrachloride|szilícium-tetraklorid
TiCl4|Ti Cl|m|titanium tetrachloride|titán-tetraklorid|A metal chloride, yet a liquid: titanium in the +4 state shares its electrons.|Fém-klorid, mégis folyadék: a +4-es titán megosztja az elektronjait.
UF6|U F|m|uranium hexafluoride|urán-hexafluorid|The biggest surprise: a metal fluoride deep in the ionic region that turns to gas at 57 °C. This is how uranium is enriched.|A legnagyobb meglepetés: fém-fluorid mélyen az ionos részen, mégis gázzá alakul 57 °C-on. Így dúsítják az uránt.
SiO2|Si O|n|quartz|kvarc
SiC|Si C|n|silicon carbide|szilícium-karbid
BN|B N|n|boron nitride|bór-nitrid
Si3N4|Si N|n|silicon nitride|szilícium-nitrid
AlN|Al N|n|aluminium nitride|alumínium-nitrid
GaN|Ga N|n|gallium nitride|gallium-nitrid
GaAs|Ga As|n|gallium arsenide|gallium-arzenid
InSb|In Sb|n|indium antimonide|indium-antimonid
ZnS|Zn S|n|zinc blende|szfalerit
CdTe|Cd Te|n|cadmium telluride|kadmium-tellurid
ZnO|Zn O|b|zinc oxide|cink-oxid
AgCl|Ag Cl|b|silver chloride|ezüst-klorid
PbS|Pb S|b|galena|galenit
Mg2Si|Mg Si|b|magnesium silicide|magnézium-szilicid
TiC|Ti C|b|titanium carbide|titán-karbid|Hard like a ceramic, but it conducts electricity like a metal.|Kemény, mint egy kerámia, de úgy vezeti az áramot, mint egy fém.
TiN|Ti N|b|titanium nitride|titán-nitrid|The golden coating of drill bits: ceramic hardness with metallic shine.|A fúrószárak aranyszínű bevonata: kerámiakeménység fémes fénnyel.
CuZn|Cu Zn|a|brass|sárgaréz
Cu3Sn|Cu Sn|a|a phase of bronze|a bronz egyik fázisa
NiTi|Ni Ti|a|nitinol, shape-memory alloy|nitinol, emlékező fém
Ni3Al|Ni Al|a|nickel aluminide, in turbine blades|nikkel-aluminid, turbinalapátokban
Nb3Sn|Nb Sn|a|superconductor in magnets|mágnesek szupravezetője
SmCo5|Sm Co|a|samarium–cobalt magnet|szamárium-kobalt mágnes
LaNi5|La Ni|a|hydrogen-storing alloy|hidrogéntároló ötvözet
CuAu|Cu Au|a|red gold|vörösarany
NaK|Na K|a|liquid at room temperature|szobahőmérsékleten folyékony ötvözet`.split('\n').map(l=>{const[f,p,k,en,h,ne,nh]=l.split('|'),[a,b]=p.split(' ').map(s=>E.find(e=>e.s===s));return{f,a,b,k,en,hu:h,ne,nh,x:(a.en+b.en)/2,y:Math.abs(a.en-b.en)}});
const KD={i:['Ionic solid','#ff9d8f'],m:['Separate molecules','#8ec5ff'],n:['Covalent network','#a9e3a0'],a:['Metal or alloy','#ffe07a'],b:['In between','#d3c4f7']};
const VD={met:['metallic','#ffe07a'],bor:['on the metal–covalent border','#d7e6a4'],cov:['covalent','#8ec5ff'],pol:['polar covalent','#b9c4fb'],ion:['ionic','#ff9d8f']};
const lim=a=>1.5+.6*(a-2),isM=e=>'aetplc'.includes(e.cat),verdict=(a,d,mm)=>mm&&d<1.7?(a<1.85||d<1?'met':'bor'):d>lim(a)?'ion':a<1.85?'met':a<2.1&&d<.6?'bor':d<.5?'cov':'pol';
const agree=c=>({i:['ion'],m:['cov','pol'],n:['cov','pol','bor'],a:['met'],b:['bor','pol']})[c.k].includes(verdict(c.x,c.y,isM(c.a)&&isM(c.b)));
let pb=17,kind=null; // the second element of the pair; the first one is the element chosen in the table
const pair=()=>{const a=E[A.sel()-1],b=E[pb-1];return a.en!=null&&b.en!=null?{a,b,x:(a.en+b.en)/2,y:Math.abs(a.en-b.en)}:{a,b}};
function bond(box){
  const W=Math.max(320,box.clientWidth),Hh=Math.round(Math.max(340,Math.min(540,W*.6))),l=46,r=14,t=48,b=46,x0=.6,x1=4.15,y0=-.16,y1=3.4;
  const px=v=>l+(v-x0)/(x1-x0)*(W-l-r),py=v=>t+(y1-v)/(y1-y0)*(Hh-t-b),M=[px(.79),py(0)],C=[px(3.98),py(0)],I=[px(2.385),py(3.19)],tri=`M${M}L${C}L${I}Z`;
  geo={W,Hh,l,r,t,b,P:BD,pts:BD.map(c=>[px(c.x),py(c.y)])};
  const R=W<520?6:7.5,p=pair(),used=[];
  const hitB=(x,y,w)=>used.some(u=>Math.abs(u[0]-x)<(u[2]+w)/2&&Math.abs(u[1]-y)<12.5);
  geo.pts.forEach(q=>used.push([q[0],q[1],R*1.6]));
  const inPair=c=>p.x!=null&&(c.a===p.a&&c.b===p.b||c.a===p.b&&c.b===p.a);
  const lab=BD.map((c,i)=>i).sort((i,j)=>inPair(BD[j])-inPair(BD[i])||!!BD[j].ne-!!BD[i].ne).map(i=>{const c=BD[i],[x,y]=geo.pts[i],w=c.f.length*7+2;for(const[dx,dy]of[[0,-R-5],[0,R+12],[w/2+R+2,4],[-w/2-R-2,4]]){const X=x+dx,Y=y+dy;if(X-w/2<l||X+w/2>W-2||hitB(X,Y-4,w))continue;used.push([X,Y-4,w]);return`<text x="${X.toFixed(1)}" y="${Y.toFixed(1)}" text-anchor="middle" class="fl${kind&&c.k!==kind?' dim':''}">${svgF(c.f)}</text>`}return''}).join('');
  const gr=(id,[x,y],c)=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${(W-l-r)*.62}"><stop offset="0" stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const bl=[(.3+1.58)/1.4,(7.96-.3)/2.6].map(a=>[a,lim(a)]); // where it meets the sides y=2(x−0.79) and y=2(3.98−x)
  box.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${esc(tr('Map of bond types: average electronegativity across, difference up'))}"><defs>${gr('gm',M,'#ffd24a')}${gr('gc',C,'#5aa7ff')}${gr('gi',I,'#ff6f5e')}</defs>
  ${[0,1,2,3].map(k=>`<path d="M${l} ${py(k)}H${W-r}" class="g"/><text x="${l-7}" y="${py(k)+4}" text-anchor="end">${k}</text>`).join('')}${[1,2,3,4].map(k=>`<text x="${px(k)}" y="${Hh-b+16}" text-anchor="middle">${k}</text>`).join('')}
  <path d="${tri}" fill="url(#gm)"/><path d="${tri}" fill="url(#gc)"/><path d="${tri}" fill="url(#gi)"/><path d="${tri}" class="tri"/>
  <path d="M${px(bl[0][0])} ${py(bl[0][1])}L${px(bl[1][0])} ${py(bl[1][1])}" class="fit"/>
  <text x="${I[0]}" y="${I[1]-26}" text-anchor="middle" class="cn">${tr('IONIC')}</text><text x="${l+4}" y="${py(.66)}" class="cn">${tr('METALLIC')}</text><text x="${W-r}" y="${py(.66)}" text-anchor="end" class="cn">${tr('COVALENT')}</text>
  <text x="${(l+W-r)/2}" y="${Hh-8}" text-anchor="middle" class="at">${tr('Average of the two electronegativities')}</text><text transform="translate(13 ${(t+Hh-b)/2}) rotate(-90)" text-anchor="middle" class="at">${tr('Difference')}</text>
  ${BD.map((c,i)=>`<g data-b="${i}" class="${kind&&c.k!==kind?'dim':''}"><circle cx="${geo.pts[i][0].toFixed(1)}" cy="${geo.pts[i][1].toFixed(1)}" r="${R}" style="fill:${KD[c.k][1]}"/></g>`).join('')}${lab}
  ${p.x!=null?`<g class="pm"><path d="M${px(p.x)} ${py(p.y)}V${py(0)}" /><circle cx="${px(p.x)}" cy="${py(p.y)}" r="${R+5}"/></g>`:''}</svg>`;
}
const svgF=f=>esc(f).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]);
function bondCtl(){
  const o=s=>E.filter(e=>e.en!=null||e.z===s).slice().sort((a,b)=>a.name.localeCompare(b.name,A.lang())).map(e=>opt(String(e.z),`${e.name} (${e.s})`,String(s))).join('');
  return field('ana1','First element',o(A.sel()))+field('ana2','Second element',o(pb));
}
function bondInfo(){
  const p=pair(),n=BD.filter(agree).length;let h='';
  if(p.x==null)h=`<p>${tr('{0} has no electronegativity value, so it cannot be placed on the map.',(p.a.en==null?p.a:p.b).name)}</p>`;
  else{const v=verdict(p.x,p.y,isM(p.a)&&isM(p.b)),real=BD.filter(c=>c.a===p.a&&c.b===p.b||c.a===p.b&&c.b===p.a),f=x=>dec(x.toFixed(2));
    h=`<p><b>${p.a===p.b?p.a.name:`${p.a.name} + ${p.b.name}`}:</b> ${tr('average {0}, difference {1}. By its place on the map the bond is {2}; the ionic share is roughly {3}% (Pauling’s estimate).',f(p.x),f(p.y),`<b>${tr(VD[v][0])}</b>`,Math.round(100*(1-Math.exp(-p.y*p.y/4))))}</p>`
     +real.map(c=>`<p>${tr('In reality:')} <b>${chem(c.f)}</b>, ${L2(c.en,c.hu)}: ${tr(KD[c.k][0]).toLowerCase()}. ${c.ne?L2(c.ne,c.nh):''}</p>`).join('')}
  return`<div class="chips">${Object.keys(KD).map(k=>`<button class="chip" data-kd="${k}" aria-pressed="${kind===k}" style="background:${KD[k][1]}">${tr(KD[k][0])} ${BD.filter(c=>c.k===k).length}</button>`).join('')}</div>${h}
  <p class="note">${tr('Dots are real substances, coloured by how they really behave. The dashed line and the colours of the background are a rule of thumb, which is right for {0} of these {1}. For two metals the map says metallic when they differ by less than 1.7 and either average below 1.85 or differ by less than 1.0; otherwise it calls them borderline. There is no sharp border, and the map ignores how many atoms of each element take part.',n,BD.length)} ${p.a.en==null?'':tr('In the table below, each element shows the bond it would form with {0}.',p.a.name)}</p>`;
}
/* ---------- shared ---------- */
const SM=window.SIMILAR({...A,show:(k,e)=>show(k,e),name:k=>nm(k)});
const ON={scat:1,bond:1,sim:1,nuc:1},NC=A.NC;let sig='',m0='';
function draw(m){
  const box=$('ana');box.hidden=!ON[m];A.pt.classList.toggle('mini',!!ON[m]);if(!ON[m]){sig='';m0='';return void(box.innerHTML='')}
  if(m==='sim'){m0=m;sig='';return SM.draw(box)}
  if(m==='nuc'){m0=m;sig='';return NC.draw(box)}
  if(m!==m0){box.innerHTML='<div class="ac"></div><div class="av"></div><div class="ai" aria-live="polite"></div>';m0=m;sig=''}
  const g=[m,A.level(),A.lang(),JSON.stringify(S),brush,pb,m==='bond'?A.sel():''].join();
  if(g!==sig){const f=document.activeElement,id=f&&box.contains(f)?f.id||(f.dataset.a&&`[data-a="${f.dataset.a}"]`):null;box.querySelector('.ac').innerHTML=m==='scat'?scatCtl():bondCtl();sig=g;if(id){const n=id[0]==='['?box.querySelector(id):$(id);if(n)n.focus({preventScroll:true})}wire(m)}
  const v=box.querySelector('.av');v.classList.toggle('on',brush&&m==='scat');
  if(m==='scat')box.querySelector('.ai').innerHTML=scatInfo(scat(v));else{bond(v);box.querySelector('.ai').innerHTML=bondInfo()}
  wireChart(m,box,v);
}
function wire(m){
  const on=(id,f)=>{const n=$(id);if(n)n.onchange=()=>{f(n.value);A.redraw()}};
  on('anq',v=>{if(v!=='')setQ(+v)});
  on('anx',v=>{S.x=v;S.lx=+!!PR[v][3];S.q=pickSet=null});on('any',v=>{S.y=v;S.ly=+!!PR[v][3];S.q=pickSet=null});
  on('anc2',v=>{S.c=v;cls=null});on('ans',v=>{S.s=v});
  on('anf',v=>{S.fd=v;S.fv=[];pickSet=null;fopen=!!v});
  $('ana').querySelectorAll('.xf').forEach(d=>{const p=d.lastElementChild,fit=()=>{p.style.left='0';const r=p.getBoundingClientRect();p.style.left=Math.min(0,innerWidth-12-r.right)+'px'};d.ontoggle=()=>{fopen=d.open;if(d.open)fit()};if(d.open)fit();
    d.querySelectorAll('input').forEach(n=>n.onchange=()=>{const i=+n.value;S.fv=n.checked?[...S.fv,i].sort((a,b)=>a-b):S.fv.filter(v=>v!==i);pickSet=null;fopen=true;A.redraw()})});
  on('ana1',v=>A.pick(+v));on('ana2',v=>{pb=+v});
  $('ana').querySelectorAll('[data-xp]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{await xSave(b.dataset.xp)}finally{b.disabled=false;const d=b.closest('details');d.open=false;d.querySelector('summary').focus()}});
  $('ana').querySelectorAll('.xp').forEach(d=>{d.onkeydown=e=>{if(e.key==='Escape'&&d.open){e.stopPropagation();d.open=false;d.querySelector('summary').focus()}};d.onfocusout=e=>{if(e.relatedTarget&&!d.contains(e.relatedTarget))d.open=false}});
  $('ana').querySelectorAll('.ac [data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='swap'){[S.x,S.y,S.lx,S.ly]=[S.y,S.x,S.ly,S.lx];S.q=null}else if(a==='fclear'){S.fv=[];pickSet=null}else if(a==='brush'){brush=!brush}else if(a==='lx'||a==='ly'||a==='fit'){S[a]=+!S[a]}A.redraw()});
}
function near(v,svg){const r=svg.getBoundingClientRect(),x=(v.clientX-r.left)*geo.W/r.width,y=(v.clientY-r.top)*geo.Hh/r.height;let b=null,d=22;geo.pts.forEach((p,i)=>{const k=Math.hypot(p[0]-x,p[1]-y);if(k<d){d=k;b=i}});return{i:b,x,y}}
function wireChart(m,box,v){
  const svg=v.querySelector('svg'),tip=$('tip');let st=null,dragged=false;
  const hi=i=>{svg.querySelectorAll('.hv').forEach(n=>n.classList.remove('hv'));if(i==null)return void(tip.hidden=true);
    const n=svg.querySelector(m==='scat'?`[data-z="${geo.P[i].z}"]`:`[data-b="${i}"]`);if(!n)return;n.classList.add('hv');if(m==='scat')n.parentNode.append(n);
    if(m==='scat'){const e=geo.P[i];tip.innerHTML=`<strong>${e.name}</strong><span>${nm(S.x)}: ${show(S.x,e)}</span><span>${nm(S.y)}: ${show(S.y,e)}</span>${S.s?`<span>${nm(S.s)}: ${show(S.s,e)}</span>`:''}`}
    else{const c=geo.P[i];tip.innerHTML=`<strong>${chem(c.f)}</strong><span>${L2(c.en,c.hu)}</span><span>${tr(KD[c.k][0])}</span>`}
    A.place(n)};
  svg.onpointerdown=e=>{dragged=false;if(m==='scat'&&(e.pointerType==='mouse'||brush)){const p=near(e,svg);st=[p.x,p.y];try{svg.setPointerCapture(e.pointerId)}catch(x){}}};
  svg.onpointermove=e=>{const p=near(e,svg);
    if(st&&Math.hypot(p.x-st[0],p.y-st[1])>6){dragged=true;tip.hidden=true;const r=svg.querySelector('#anr');r.removeAttribute('hidden');r.setAttribute('x',Math.min(p.x,st[0]));r.setAttribute('y',Math.min(p.y,st[1]));r.setAttribute('width',Math.abs(p.x-st[0]));r.setAttribute('height',Math.abs(p.y-st[1]));return}
    if(e.pointerType==='mouse'&&!st)hi(p.i)};
  svg.onpointerup=e=>{if(st&&dragged){const p=near(e,svg),[a,b]=[Math.min(p.x,st[0]),Math.max(p.x,st[0])],[c,d]=[Math.min(p.y,st[1]),Math.max(p.y,st[1])];const s=geo.P.filter((x,i)=>geo.pts[i][0]>=a&&geo.pts[i][0]<=b&&geo.pts[i][1]>=c&&geo.pts[i][1]<=d).map(x=>x.z);st=null;pickSet=s.length?new Set(s):null;A.redraw()}st=null};
  svg.onpointercancel=()=>{st=null;dragged=false;const r=svg.querySelector('#anr');if(r)r.setAttribute('hidden','')};
  svg.onpointerleave=e=>{if(e.pointerType==='mouse'&&!st)hi(null)};
  svg.onclick=e=>{if(dragged){dragged=false;return}const i=near(e,svg).i;tip.hidden=true;if(i==null){if(pickSet){pickSet=null;A.redraw()}return}if(m==='scat')A.pick(geo.P[i].z);else{const c=geo.P[i];pb=c.b.z;A.pick(c.a.z)}};
  box.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>{cls=cls===+b.dataset.cl?null:+b.dataset.cl;A.redraw()});
  box.querySelectorAll('[data-kd]').forEach(b=>b.onclick=()=>{kind=kind===b.dataset.kd?null:b.dataset.kd;A.redraw()});
  box.querySelectorAll('.ai [data-z]').forEach(b=>b.onclick=()=>A.pick(+b.dataset.z));
  box.querySelectorAll('[data-a=clear]').forEach(b=>b.onclick=()=>{pickSet=null;A.redraw()});
}
addEventListener('pointerdown',e=>{const d=document.querySelector('#ana .xf[open]');if(d&&!d.contains(e.target))fopen=d.open=false});
addEventListener('resize',()=>{clearTimeout(draw.t);draw.t=setTimeout(()=>{if(ON[A.mode()])draw(A.mode())},150)});
const bv=e=>{const a=E[A.sel()-1];return a.en==null||e.en==null?null:verdict((a.en+e.en)/2,Math.abs(a.en-e.en),isM(a)&&isM(e))};
return{draw,BD,agree,QS,KEYS,
  key:m=>m==='nuc'?NC.key():m==='sim'?SM.key():`<p class="note">${tr(m==='scat'?'The same elements in the table. Tap one to find it above.':'The colour shows the bond with {0}. Tap another element to change it.',(E[A.sel()-1]||{}).name)}</p>`,
  tile:(m,e)=>{if(m==='nuc')return NC.tile(e);if(m==='sim')return SM.tile(e);if(m==='scat')return{bg:colOf(e),cls:''};const v=bv(e);return{bg:v?VD[v][1]:'var(--u)',cls:''}},
  val:(m,e)=>m==='nuc'?NC.val(e):m==='sim'?SM.val(e):'',
  text:(m,e)=>{if(m==='nuc')return NC.text(e);if(m==='sim')return SM.text(e);if(m==='scat')return ok(e)?`${show(S.x,e)}; ${nm(S.y)}: ${show(S.y,e)}`:'';const v=bv(e);return v?tr(VD[v][0]):''},
  dim:(m,e)=>m==='sim'||m==='nuc'?false:m==='scat'?off(e):bv(e)==null,
  hash:m=>m==='nuc'?NC.hash():m==='sim'?SM.hash():m==='scat'?(S.q!=null?['question='+(S.q+1)]:['x='+S.x,'y='+S.y]).concat(S.q==null||S.c!==QS[S.q].c?['colour='+S.c]:[],S.s?['size='+S.s]:[],S.fit?['line=1']:[],S.fv.length?['filter='+S.fd+':'+S.fv.join('.')]:[],(S.lx!==+!!PR[S.x][3]||S.ly!==+!!PR[S.y][3])?['log='+(S.lx?'x':'')+(S.ly?'y':'')]:[]):m==='bond'?['with='+E[pb-1].nameEn.toLowerCase()]:[],
  from:(m,P)=>{if(m==='nuc')return NC.from(P);if(m==='sim')return SM.from(P);if(m==='scat'){const has=k=>Object.hasOwn(PR,k||''),setL=()=>{if(P.log!=null){S.lx=+(P.log.includes('x')&&canLog(S.x));S.ly=+(P.log.includes('y')&&canLog(S.y))}};if(/^[1-9]\d?$/.test(P.question||'')&&+P.question<=QS.length){setQ(P.question-1);setL()}else if(has(P.x)&&has(P.y)&&P.x!==P.y){S={...S,q:null,x:P.x,y:P.y,lx:+!!PR[P.x][3],ly:+!!PR[P.y][3]};setL();pickSet=cls=null}
     if(Object.hasOwn(CB,P.colour||''))S.c=P.colour;S.s=has(P.size)?P.size:'';S.fit=+(P.line==='1');{const[k,v='']=(P.filter||'').split(':'),F=fdim();S.fd='';S.fv=[];if(Object.hasOwn(F,k)&&/^\d+(\.\d+)*$/.test(v)){const L=F[k][2]();S.fv=[...new Set(v.split('.').map(Number))].filter(i=>i<L.length).sort((a,b)=>a-b);if(S.fv.length)S.fd=k}}if(!P.question&&A.level()<4&&(S.q==null||QS[S.q].lv>A.level())&&!(has(P.x)&&has(P.y)))setQ(1);return S.q==null||S.s||S.fit?4:Math.max(S.fv.length?3:0,P.question?QS[S.q].lv:2)} // a link without a question starts with one of the reader's own level (fitLevel)
     if(m==='bond'){const e=A.find(P.with);if(e&&e.en!=null)pb=e.z;return 2}return 1},
  // axes, sizes and lines of one's own come at the expert level; below it there are only the questions
  fitLevel:l=>{if(l<4){if(S.q==null||QS[S.q].lv>l)setQ(1);else{S.lx=+!!PR[S.x][3];S.ly=+!!PR[S.y][3]}S.s='';S.fit=0}if(l<3){S.fd='';S.fv=[]}}};
};
