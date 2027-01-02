// What an element is like at room temperature (25 °C) and ordinary pressure, in one sentence for someone who meets it for the first time.
// One line per element: symbol | English | Hungarian. An element with several forms has one line per form: symbol | English | Hungarian | name of the form | its Hungarian name; the first is the stable or usual one.
// Sources: about.js, "Appearance". Poisonous, corrosive and flammable follow hazard.js; soft, hard, light and heavy follow the hardness and density of the page.
window.ROOM=(()=>{
const D=`H|A colourless, odourless gas that burns easily, the lightest gas of all.|Színtelen, szagtalan, éghető gáz, a legkönnyebb az összes közül.
He|A colourless, odourless gas, much lighter than air. It does not burn.|Színtelen, szagtalan gáz, sokkal könnyebb a levegőnél. Nem ég.
Li|A soft, silvery metal, so light that it floats on water, with which it reacts. It darkens in air.|Puha, ezüstös fém, olyan könnyű, hogy úszik a vízen, és közben reagál vele. Levegőn besötétedik.
Be|A steel-grey, hard and light but brittle metal. Its dust is very poisonous.|Acélszürke, kemény és könnyű, de rideg fém. A pora erősen mérgező.
B|Black, shiny, very hard crystals.|Fekete, fénylő, nagyon kemény kristályok.|crystalline boron|kristályos bór
B|A brown powder.|Barna por.|amorphous boron|amorf bór
C|Black, soft and slippery; it leaves a mark on paper and conducts electricity.|Fekete, puha és síkos; nyomot hagy a papíron, és vezeti az áramot.|graphite|grafit
C|Transparent, sparkling crystals, the hardest natural material.|Átlátszó, csillogó kristályok, a legkeményebb természetes anyag.|diamond|gyémánt
C|A black powder of football-shaped molecules.|Fekete por, futball-labda alakú molekulákból.|fullerene (C₆₀)|fullerén (C₆₀)
C|A man-made carbon, black, shiny and hard; it breaks like glass. Electrodes and crucibles are made of it.|Mesterséges szén, fekete, fényes és kemény; úgy törik, mint az üveg. Elektródokat és tégelyeket készítenek belőle.|glassy carbon|üvegszén
N|A colourless, odourless gas that does not burn. Most of the air is nitrogen.|Színtelen, szagtalan gáz, amely nem ég. A levegő nagy része nitrogén.
O|A colourless, odourless gas. We breathe it, and it keeps fires burning.|Színtelen, szagtalan gáz. Ezt lélegezzük be, és ez táplálja a tüzet.|oxygen (O₂)|oxigén (O₂)
O|A poisonous gas with a sharp smell, pale blue when there is much of it.|Szúrós szagú, mérgező gáz, nagy mennyiségben halványkék.|ozone (O₃)|ózon (O₃)
F|A very pale yellow, very poisonous gas that attacks almost everything.|Nagyon halvány sárga, erősen mérgező gáz, amely szinte mindent megtámad.
Ne|A colourless, odourless gas that does not burn. In a lamp tube it glows red-orange.|Színtelen, szagtalan gáz, amely nem ég. Fénycsőben vörösesnarancs fénnyel világít.
Na|A soft, silvery metal that a knife can cut. It reacts violently with water.|Puha, ezüstös fém, késsel vágható. Vízzel hevesen reagál.
Mg|A light, silvery-grey metal. Once lit, it burns with a blinding white flame.|Könnyű, ezüstszürke fém. Meggyújtva vakító fehér lánggal ég.
Al|A light, silvery metal that is easy to shape and does not rust.|Könnyű, ezüstös, jól alakítható fém, amely nem rozsdásodik.
Si|Hard, brittle, blue-grey crystals that shine like a metal.|Kemény, rideg, kékesszürke kristályok, amelyek fémesen csillognak.
P|A waxy white to yellowish solid, very poisonous. It can catch fire by itself in air and is kept under water.|Viaszszerű, fehér vagy sárgás, erősen mérgező anyag. Levegőn magától meggyulladhat, ezért víz alatt tartják.|white phosphorus|fehérfoszfor
P|A dark red powder, far less reactive and poisonous than the white form.|Sötétvörös por, sokkal kevésbé reakcióképes és mérgező, mint a fehér.|red phosphorus|vörösfoszfor
P|Dark violet crystals.|Sötét ibolyaszínű kristályok.|violet phosphorus|ibolyafoszfor
P|Black, shiny, flaky crystals, the least reactive form.|Fekete, fénylő, lemezes kristályok, a legkevésbé reakcióképes forma.|black phosphorus|feketefoszfor
S|Bright yellow, brittle crystals or powder.|Élénksárga, rideg kristályok vagy por.|rhombic sulfur|rombos kén
S|Pale yellow needles that slowly turn into the rhombic form.|Halványsárga tűk, amelyek lassan rombos kénné alakulnak.|monoclinic sulfur|monoklin kén
Cl|A yellow-green, poisonous gas with a choking smell, heavier than air.|Sárgászöld, fojtó szagú, mérgező gáz, nehezebb a levegőnél.
Ar|A colourless, odourless gas that does not burn, a little heavier than air.|Színtelen, szagtalan gáz, amely nem ég, és kissé nehezebb a levegőnél.
K|A very soft, silvery metal that loses its shine at once in air. It catches fire on water.|Nagyon puha, ezüstös fém, amely levegőn azonnal elveszti a fényét. A vízen meggyullad.
Ca|A light, silvery metal that turns dull in air. It fizzes in water.|Könnyű, ezüstös fém, amely levegőn megfakul. Vízben pezseg.
Sc|A light, silvery metal that turns slightly yellow in air.|Könnyű, ezüstös fém, amely levegőn enyhén megsárgul.
Ti|A silver-grey metal, light and strong, that does not rust.|Ezüstszürke, könnyű és erős fém, amely nem rozsdásodik.
V|A hard, blue-grey metal.|Kemény, kékesszürke fém.
Cr|A very hard, silvery metal that shines like a mirror.|Nagyon kemény, ezüstös fém, amely tükörként csillog.
Mn|A hard, brittle, grey-white metal.|Kemény, rideg, szürkésfehér fém.
Fe|A shiny grey metal that a magnet attracts. In damp air it rusts.|Fényes szürke fém, a mágnes vonzza. Nedves levegőn rozsdásodik.
Co|A hard, bluish-silver metal that a magnet attracts.|Kemény, kékesezüst fém, a mágnes vonzza.
Ni|A silvery metal with a faint golden tinge that a magnet attracts.|Ezüstös fém halvány aranyos árnyalattal, a mágnes vonzza.
Cu|A reddish-orange metal, easy to shape, that conducts electricity very well.|Vörösesnarancs, jól alakítható fém, amely nagyon jól vezeti az áramot.
Zn|A bluish-silver metal that turns dull in air.|Kékesezüst fém, amely levegőn megfakul.
Ga|A soft, silvery metal that melts in a warm hand.|Puha, ezüstös fém, amely a kéz melegétől megolvad.
Ge|A brittle, shiny, grey-white solid that looks like a metal.|Rideg, fényes, szürkésfehér anyag, amely fémnek látszik.
As|Brittle, poisonous crystals with a metallic grey shine.|Rideg, mérgező kristályok fémesszürke fénnyel.|grey arsenic|szürke arzén
As|A yellow solid that does not last: it soon turns grey, especially in light.|Sárga, nem tartós anyag: hamar megszürkül, főleg fényben.|yellow arsenic|sárga arzén
Se|Grey crystals with a metallic shine, poisonous.|Fémes fényű, szürke, mérgező kristályok.|grey selenium|szürke szelén
Se|A brick-red powder or crystals, poisonous.|Téglavörös, mérgező por vagy kristályok.|red selenium|vörös szelén
Se|Black, shiny and brittle like glass, poisonous.|Fekete, fényes, az üveghez hasonlóan rideg, mérgező anyag.|glassy selenium|üveges szelén
Br|A dark red-brown liquid that gives off a brown, poisonous vapour with a sharp smell.|Sötét vörösbarna folyadék, amelyből szúrós szagú, barna, mérgező gőz száll fel.
Kr|A colourless, odourless gas that does not burn, about three times as heavy as air.|Színtelen, szagtalan gáz, amely nem ég, és nagyjából háromszor olyan nehéz, mint a levegő.
Rb|A very soft, silvery metal that can catch fire in air. It reacts violently with water.|Nagyon puha, ezüstös fém, amely levegőn meggyulladhat. Vízzel hevesen reagál.
Sr|A soft, silvery metal that turns yellowish in air and reacts with water.|Puha, ezüstös fém, amely levegőn megsárgul, és vízzel reagál.
Y|A silvery metal.|Ezüstös fém.
Zr|A shiny, grey-white metal that resists corrosion very well.|Fényes, szürkésfehér fém, amely nagyon jól ellenáll a korróziónak.
Nb|A shiny grey metal.|Fényes szürke fém.
Mo|A hard, silvery-grey metal that melts only at a very high temperature.|Kemény, ezüstszürke fém, amely csak nagyon magas hőmérsékleten olvad meg.
Tc|A silvery-grey, radioactive metal. Nearly all of it is made by people.|Ezüstszürke, radioaktív fém. Szinte az egészet mesterségesen állítják elő.
Ru|A hard, silvery-white, heavy metal.|Kemény, ezüstfehér, nehéz fém.
Rh|A hard, silvery metal that reflects light very well.|Kemény, ezüstös fém, amely nagyon jól tükrözi a fényt.
Pd|A silvery-white metal that soaks up hydrogen like a sponge.|Ezüstfehér fém, amely szivacsként szívja magába a hidrogént.
Ag|A brilliant white, soft metal. In air it slowly darkens.|Ragyogó fehér, puha fém. Levegőn lassan megfeketedik.
Cd|A soft, bluish-white, poisonous metal.|Puha, kékesfehér, mérgező fém.
In|A silvery metal so soft that a fingernail can scratch it.|Ezüstös fém, olyan puha, hogy körömmel is megkarcolható.
Sn|A soft, silvery metal that hardly changes in air.|Puha, ezüstös fém, amely levegőn alig változik.|white tin (β)|fehér ón (β)
Sn|A dull grey powder. It is stable only below 13 °C; at room temperature it slowly turns back into white tin.|Fakó szürke por. Csak 13 °C alatt stabil, szobahőmérsékleten lassan visszaalakul fehér ónná.|grey tin (α)|szürke ón (α)
Sb|A brittle, shiny, bluish-silver solid.|Rideg, fényes, kékesezüst anyag.
Te|A brittle, shiny, silvery-white solid.|Rideg, fényes, ezüstfehér anyag.
I|Shiny, violet-black crystals that slowly give off a violet vapour.|Fénylő, ibolyásfekete kristályok, amelyekből lassan ibolyaszínű gőz száll fel.
Xe|A colourless, odourless gas that does not burn, more than four times as heavy as air.|Színtelen, szagtalan gáz, amely nem ég, és több mint négyszer olyan nehéz, mint a levegő.
Cs|A very soft, pale gold metal that melts on a warm day. It explodes in water.|Nagyon puha, halványarany fém, amely egy meleg napon megolvad. Vízben felrobban.
Ba|A soft, silvery metal that darkens in air and reacts with water.|Puha, ezüstös fém, amely levegőn besötétedik, és vízzel reagál.
La|A soft, silvery-white metal that soon turns dull in air.|Puha, ezüstfehér fém, amely levegőn hamar megfakul.
Ce|A soft, iron-grey metal that throws sparks when scratched.|Puha, vasszürke fém, amely karcoláskor szikrázik.
Pr|A silvery metal on which a green coat forms in air.|Ezüstös fém, amelyen levegőn zöld réteg képződik.
Nd|A silvery metal that soon loses its shine in air.|Ezüstös fém, amely levegőn hamar elveszti a fényét.
Pm|A radioactive metal. Hardly any of it exists on Earth, so it is made by people.|Radioaktív fém. A Földön alig van belőle, ezért mesterségesen állítják elő.
Sm|A silvery metal.|Ezüstös fém.
Eu|A soft, silvery metal that quickly loses its shine in air and reacts with water.|Puha, ezüstös fém, amely levegőn gyorsan elveszti a fényét, és vízzel reagál.
Gd|A silvery-white metal that a magnet strongly attracts in a cool room.|Ezüstfehér fém, amelyet hűvös szobában a mágnes erősen vonz.
Tb|A soft, silvery-white metal.|Puha, ezüstfehér fém.
Dy|A bright, silvery metal.|Fényes, ezüstös fém.
Ho|A silvery metal.|Ezüstös fém.
Er|A silvery metal.|Ezüstös fém.
Tm|A silvery-grey metal.|Ezüstszürke fém.
Yb|A soft, silvery metal.|Puha, ezüstös fém.
Lu|A silvery-white metal, the heaviest of the lanthanides for its size.|Ezüstfehér fém, a lantanoidák közül a legnagyobb sűrűségű.
Hf|A shiny, silvery-grey, heavy metal.|Fényes, ezüstszürke, nehéz fém.
Ta|A hard, blue-grey, very heavy metal that almost no acid attacks.|Kemény, kékesszürke, nagyon nehéz fém, amelynek szinte egyetlen sav sem árt.
W|A hard, steel-grey metal, as heavy as gold. No other metal melts at a higher temperature.|Kemény, acélszürke fém, olyan nehéz, mint az arany. Nincs nála magasabb hőmérsékleten olvadó fém.
Re|A hard, silvery-grey metal, heavier than gold.|Kemény, ezüstszürke fém, nehezebb az aranynál.
Os|A hard, bluish-white metal, twice as heavy as lead. In air its powder forms a poisonous vapour with a sharp smell.|Kemény, kékesfehér fém, kétszer olyan nehéz, mint az ólom. A porából levegőn szúrós szagú, mérgező gőz képződik.
Ir|A hard, brittle, silvery metal, twice as heavy as lead, that hardly anything attacks.|Kemény, rideg, ezüstös fém, kétszer olyan nehéz, mint az ólom, és szinte semmi sem támadja meg.
Pt|A greyish-white metal, heavier than gold, that keeps its shine.|Szürkésfehér fém, nehezebb az aranynál, és megőrzi a fényét.
Au|A soft, bright yellow, very heavy metal that never loses its shine.|Puha, élénksárga, nagyon nehéz fém, amely soha nem veszti el a fényét.
Hg|A heavy, silvery liquid metal. Its vapour cannot be seen or smelt, but it is poisonous.|Nehéz, ezüstös, folyékony fém. A gőze nem látszik és nincs szaga, de mérgező.
Tl|A soft, bluish-grey, very poisonous metal.|Puha, kékesszürke, erősen mérgező fém.
Pb|A soft, dull blue-grey, heavy metal, harmful to health.|Puha, fakó kékesszürke, nehéz fém, árt az egészségnek.
Bi|A brittle, silvery metal with a pink tinge.|Rideg, ezüstös fém rózsaszínes árnyalattal.
Po|A silvery, strongly radioactive metal, extremely dangerous even in tiny amounts.|Ezüstös, erősen radioaktív fém, parányi mennyiségben is rendkívül veszélyes.
At|Strongly radioactive. No one has seen it: its own heat would probably turn any visible piece into vapour.|Erősen radioaktív. Még senki sem látta: a saját hője valószínűleg minden látható darabját elpárologtatná.
Rn|A colourless, odourless, radioactive gas, far heavier than air.|Színtelen, szagtalan, radioaktív gáz, sokkal nehezebb a levegőnél.
Fr|Strongly radioactive. No one has seen a piece of it, because it decays within minutes.|Erősen radioaktív. Még senki sem látott belőle egy darabkát sem, mert percek alatt elbomlik.
Ra|A white, strongly radioactive metal that blackens in air.|Fehér, erősen radioaktív fém, amely levegőn megfeketedik.
Ac|A soft, silvery-white, strongly radioactive metal that glows pale blue in the dark.|Puha, ezüstfehér, erősen radioaktív fém, amely sötétben halványkéken világít.
Th|A silvery, heavy, weakly radioactive metal that slowly blackens in air.|Ezüstös, nehéz, gyengén radioaktív fém, amely levegőn lassan megfeketedik.
Pa|A bright, silvery, radioactive and heavy metal.|Fényes, ezüstös, radioaktív, nehéz fém.
U|A silvery-grey, weakly radioactive and poisonous metal, much heavier than lead. It darkens in air.|Ezüstszürke, gyengén radioaktív, mérgező fém, sokkal nehezebb az ólomnál. Levegőn besötétedik.
Np|A silvery, radioactive, very heavy metal.|Ezüstös, radioaktív, nagyon nehéz fém.
Pu|A silvery, radioactive, very heavy metal that turns yellowish in air. A larger piece feels warm.|Ezüstös, radioaktív, nagyon nehéz fém, amely levegőn megsárgul. Nagyobb darabja meleg tapintású.
Am|A soft, silvery-white, radioactive metal.|Puha, ezüstfehér, radioaktív fém.
Cm|A silvery, strongly radioactive metal that glows purple-red in the dark.|Ezüstös, erősen radioaktív fém, amely sötétben bíborvörösen világít.
Bk|A silvery, radioactive metal. Only a few milligrams are made at a time.|Ezüstös, radioaktív fém. Egyszerre csak néhány milligramm készül belőle.
Cf|A silvery, strongly radioactive metal. Only tiny amounts of it are made.|Ezüstös, erősen radioaktív fém. Csak parányi mennyiségben állítják elő.
Es|A silvery, strongly radioactive metal that glows blue. Only invisible or barely visible amounts exist.|Ezüstös, erősen radioaktív fém, amely kéken világít. Csak láthatatlan vagy alig látható mennyiség van belőle.`;
const M={};D.split('\n').forEach(l=>{const[s,en,hu,f,g]=l.split('|');(M[s]??=[]).push({en,hu,f:f&&{en:f,hu:g}})});
const NO=[{en:'Radioactive. No one has ever seen it: only amounts too small to see have been made.',hu:'Radioaktív. Még senki sem látta: eddig csak szemmel láthatatlan mennyiségben állították elő.'}];
return e=>M[e.s]||NO})();
