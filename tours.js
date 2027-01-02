// Guided tours, grouped by level (lv 1 beginner, 2 intermediate, 3 advanced). Each step opens a view through the address
// (#element&view=...); its text introduces every idea it uses. sec: a panel section to scroll to; act: a button there to press.
// At the end come a few questions to check yourself. The facts quoted here match the data shown on the page.
// src: the sources of a step, numbered from 1; [1] or [1,2] in its text points to them and must stand in both languages.
// vid: films of real experiments (YouTube id, title en/hu, maker, year; no:1 = not to be tried at home), shown under the text.
window.TOURS=[
 {
  "id": "read",
  "lv": 1,
  "en": "How to read the table",
  "hu": "Hogyan olvasd a táblázatot?",
  "pre": [],
  "steps": [
   {
    "h": "#view=cat",
    "en": "Every square is one element, a substance made of only one kind of atom. The large letters in the middle are its chemical symbol, and the small number at the top is its atomic number: how many protons there are in the nucleus, the tiny core in the middle of each of its atoms.[1] The table lists the elements in the order of this number, from hydrogen (1) to oganesson (118).[2]",
    "hu": "Minden négyzet egy elem, vagyis olyan anyag, amely csak egyféle atomból áll. A középen álló nagy jel a vegyjele, a felső kis szám a rendszáma: azt mutatja, hány proton van az atommagjában, vagyis az atom közepén lévő parányi magban.[1] A táblázat e szám szerint sorolja fel az elemeket, a hidrogéntől (1) az oganeszonig (118).[2]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism",
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"
    ]
   },
   {
    "h": "#view=cat&families=1",
    "en": "The rows are called periods and the columns groups. Elements in the same group behave alike.[1] Lithium, sodium and potassium in the first column are all soft, shiny metals that react with water, more and more violently down the column;[2] the noble gases in the last column hardly react with anything. The colours here show these families.",
    "hu": "A sorokat periódusoknak, az oszlopokat csoportoknak hívjuk. Az egy csoportba tartozó elemek hasonlóan viselkednek.[1] Az első oszlop lítiuma, nátriuma és káliuma mind puha, fényes fém, amely reagál a vízzel, lefelé haladva egyre hevesebben;[2] az utolsó oszlop nemesgázai szinte semmivel sem lépnek reakcióba. A színek itt ezeket a családokat mutatják.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table",
     "https://chemguide.co.uk/14to16/pt/group1.html"
    ]
   },
   {
    "h": "#view=look&t=298",
    "en": "The Appearance view shows roughly what the elements look like at room temperature. A dotted tile is a gas. Nobody has ever seen a visible piece of the hatched ones: the heaviest elements have only ever been made a few atoms at a time, far too few to see.[1]",
    "hu": "A Megjelenés nézet nagyjából azt mutatja, milyenek az elemek szobahőmérsékleten. A pöttyös mező gáz. A csíkos elemekből még senki sem látott szemmel látható darabot: a legnehezebbekből egyszerre csak néhány atomot állítottak elő, ennyit nem lehet látni.[1]",
    "src": [
     "https://chemistryworld.com/3010921.article"
    ]
   },
   {
    "h": "#iron&view=look&t=298",
    "en": "Click any element to open its own panel: photos, a drawing of its atom, the most important data and its story. Here it is iron. The arrows at the bottom of the panel step to the next element.",
    "hu": "Kattints bármelyik elemre, és megnyílik a saját panelje: fotók, az atomja rajza, a legfontosabb adatai és a sztorija. Itt most a vasé. A panel alján lévő nyilakkal a következő elemre léphetsz."
   },
   {
    "h": "#view=state&t=298",
    "en": "The buttons above the table recolour it. This view shows which elements are solid, liquid or gas at room temperature. Drag the slider to heat or cool the whole table, and watch the colours change.",
    "hu": "A táblázat fölötti gombok átszínezik. Ez a nézet azt mutatja, mely elemek szilárdak, folyékonyak vagy légneműek szobahőmérsékleten. Húzd el a csúszkát, melegítsd vagy hűtsd az egész táblázatot, és figyeld, hogyan változnak a színek."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What does the atomic number tell you?",
     "hu": "Mit árul el a rendszám?"
    },
    "a": {
     "en": "How many protons there are in the nucleus of each atom of the element. It also fixes where the element stands in the table.",
     "hu": "Azt, hogy hány proton van az elem atomjainak magjában. Ez határozza meg azt is, hol áll az elem a táblázatban."
    }
   },
   {
    "q": {
     "en": "Sodium and potassium stand in the same column. What does that tell you about them?",
     "hu": "A nátrium és a kálium ugyanabban az oszlopban áll. Mit árul el ez róluk?"
    },
    "a": {
     "en": "That they behave alike: both are soft metals that react violently with water.",
     "hu": "Azt, hogy hasonlóan viselkednek: mindkettő puha fém, amely hevesen reagál a vízzel."
    }
   }
  ]
 },
 {
  "id": "states",
  "lv": 1,
  "en": "Solid, liquid or gas",
  "hu": "Szilárd, folyékony vagy gáz?",
  "pre": [
   "How to read the table"
  ],
  "steps": [
   {
    "h": "#view=state&t=298",
    "en": "In a solid the atoms hold their places and only vibrate about them, in a liquid they slide past one another, and in a gas they fly apart.[1] At room temperature, 25 °C, and ordinary pressure most elements are solid and eleven are gases. Only two are known to be liquid: mercury and bromine.[2]",
    "hu": "Szilárd anyagban az atomok a helyükön maradnak, és csak rezegnek körülötte, folyadékban elcsúsznak egymás mellett, gázban pedig szétrepülnek.[1] Szobahőmérsékleten, 25 °C-on és normál nyomáson az elemek többsége szilárd, tizenegy gáz. Csak kettőről tudjuk biztosan, hogy folyékony: a higanyról és a brómról.[2]",
    "src": [
     "https://edu.rsc.org/download?ac=542882",
     "https://web.chemteam.info/Matter/StandardStates-Elements.html"
    ],
    "fig": "states"
   },
   {
    "h": "#view=state&t=303",
    "en": "Warm the table by just five degrees, to 30 °C, and caesium and gallium melt too,[1,2] and francium perhaps does: half of it decays in 22 minutes,[3] so nobody has ever had enough to measure. On a hot summer day these metals would be liquid.",
    "hu": "Melegítsd a táblázatot mindössze öt fokkal, 30 °C-ra, és a cézium meg a gallium is megolvad,[1,2] talán a francium is: a fele 22 perc alatt elbomlik,[3] ezért még senkinek nem volt annyi, hogy megmérhette volna. Egy forró nyári napon ezek a fémek folyékonyak lennének.",
    "src": [
     "https://periodic-table.rsc.org/element/55/caesium",
     "https://periodic-table.rsc.org/element/31/gallium",
     "https://periodic-table.rsc.org/element/87/francium"
    ]
   },
   {
    "h": "#view=state&t=1500",
    "en": "At the temperature of lava, about 1200 °C,[1] many metals have melted. Iron, titanium and platinum are still solid. The number in brackets is the same temperature in kelvin, a scale that counts from absolute zero, −273 °C, the coldest anything can be.[2]",
    "hu": "A láva hőmérsékletén, nagyjából 1200 °C-on[1] sok fém már megolvadt. A vas, a titán és a platina még szilárd. A zárójelben álló szám ugyanez a hőmérséklet kelvinben: ez a skála az abszolút nullától, −273 °C-tól számol, ennél semmi sem lehet hidegebb.[2]",
    "src": [
     "https://www.usgs.gov/media/images/hot-basalt-lava-flowing-over-surface-a-cooled-basalt-lava-flow",
     "https://www.nist.gov/pml/weights-and-measures/si-units-temperature"
    ]
   },
   {
    "h": "#view=state&t=5772",
    "en": "Now try about 5500 °C, the temperature of the Sun's visible surface.[1] At ordinary pressure nothing would be solid: only tungsten and rhenium would still be liquid, because they boil at even higher temperatures; every other element whose boiling point we know would have boiled. On the Sun itself the conditions are different, so this is a thought experiment.",
    "hu": "Most próbáld ki a nagyjából 5500 °C-ot, a Nap látható felszínének hőmérsékletét.[1] Normál nyomáson semmi sem maradna szilárd: csak a volfrám és a rénium lenne még folyékony, mert még ennél is magasabb hőmérsékleten forrnak; minden más elem, amelynek ismerjük a forráspontját, elforrt volna. Magán a Napon mások a körülmények, ez tehát gondolatkísérlet.",
    "src": [
     "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"
    ]
   },
   {
    "h": "#view=mp",
    "en": "The melting point is the temperature at which a solid turns into a liquid. Tungsten, in the middle of the table, has the highest of all metals: its atoms hold together most strongly. Carbon does not melt at all at ordinary pressure; it turns straight from solid into gas, which is called sublimation.[1] The lowest melting point belongs to hydrogen at the top left, just −259 °C; the gases on the right follow.",
    "hu": "Az olvadáspont az a hőmérséklet, amelyen a szilárd anyag folyadékká válik. A fémek közül a táblázat közepén álló volfrámé a legmagasabb: az atomjai tartják egymást a legerősebben. A szén normál nyomáson nem is olvad meg: szilárdból egyenesen gázzá válik, ezt szublimációnak hívjuk.[1] A legalacsonyabb olvadáspont a bal felső sarokban álló hidrogéné, mindössze −259 °C; utána a jobb oldali gázok következnek.",
    "src": [
     "https://periodic-table.rsc.org/element/6/carbon"
    ]
   },
   {
    "h": "#view=bp",
    "en": "The boiling point, where a liquid turns into a gas, is usually high where the melting point is high, but not always: gallium melts at 30 °C and boils only above 2200 °C.[1] Helium boils at −269 °C,[2] just above absolute zero, and at normal pressure it never freezes at all.[3]",
    "hu": "A forráspont, ahol a folyadék gázzá válik, többnyire ott magas, ahol az olvadáspont is, de nem mindig: a gallium 30 °C-on megolvad, de csak 2200 °C fölött forr.[1] A hélium már −269 °C-on forr,[2] alig az abszolút nulla fölött, és normál nyomáson egyáltalán nem fagy meg.[3]",
    "src": [
     "https://periodic-table.rsc.org/element/31/gallium",
     "https://periodic-table.rsc.org/element/2/helium",
     "https://openstax.org/books/chemistry-2e/pages/18-12-occurrence-preparation-and-properties-of-the-noble-gases"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "A piece of gallium warms up to 32 °C. What happens?",
     "hu": "Egy darab gallium 32 °C-ra melegszik. Mi történik?"
    },
    "a": {
     "en": "It melts: gallium melts at about 30 °C. A warm hand can be enough, but wear a glove: liquid gallium sticks to the skin and can leave a grey mark.",
     "hu": "Megolvad: a gallium nagyjából 30 °C-on olvad. Ehhez egy meleg kéz is elég lehet, de viselj kesztyűt: a folyékony gallium rátapad a bőrre, és szürke nyomot hagyhat."
    }
   },
   {
    "q": {
     "en": "Which two elements are liquid at room temperature?",
     "hu": "Melyik két elem folyékony szobahőmérsékleten?"
    },
    "a": {
     "en": "Mercury, a metal, and bromine, a nonmetal.",
     "hu": "A higany, amely fém, és a bróm, amely nemfém."
    }
   },
   {
    "q": {
     "en": "How many degrees Celsius is 0 K?",
     "hu": "Hány Celsius-fok 0 K?"
    },
    "a": {
     "en": "About −273 °C: absolute zero.",
     "hu": "Nagyjából −273 °C: ez az abszolút nulla."
    }
   }
  ]
 },
 {
  "id": "atom",
  "lv": 1,
  "en": "What is an atom like?",
  "hu": "Milyen az atom?",
  "pre": [
   "How to read the table"
  ],
  "steps": [
   {
    "h": "#view=cat",
    "en": "Everything around you is made of atoms. They are tiny: a few hundred thousand of them side by side would span the width of a hair.[1] Every element has its own kind of atom, and one atom is the smallest piece of an element that is still that element.[2]",
    "hu": "Minden, ami körülvesz, atomokból áll. Parányiak: egy hajszál szélességében néhány százezer fér el egymás mellett.[1] Minden elemnek saját fajta atomja van, és egyetlen atom az elem legkisebb darabja, amely még az az elem.[2]",
    "src": [
     "https://www.open.edu/openlearn/mod/oucontent/view.php?id=20665&section=9",
     "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"
    ]
   },
   {
    "h": "#helium&view=cat",
    "en": "In the middle of every atom sits a tiny nucleus, and electrons move around it. If the atom were as big as a football stadium, the nucleus would be a speck of a few millimetres at its centre. Yet almost all the weight of the atom is in the nucleus.[1] The panel shows a helium atom: nucleus in the middle, two electrons outside.",
    "hu": "Minden atom közepén parányi atommag ül, körülötte elektronok mozognak. Ha az atom akkora lenne, mint egy futballstadion, a mag csak néhány milliméteres szem volna a közepén. Mégis szinte az atom teljes tömege a magban van.[1] A panel egy héliumatomot mutat: középen a mag, kívül két elektron.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
    ]
   },
   {
    "h": "#helium&view=cat",
    "en": "Most nuclei hold two kinds of particles of almost equal weight: protons with a positive electric charge and neutrons with none. The nucleus of ordinary hydrogen is a single proton. Electrons are nearly two thousand times lighter and have a negative charge.[1] Opposite charges attract; this keeps the electrons near. A whole atom has as many electrons as protons, so the charges balance.",
    "hu": "A legtöbb atommagban kétféle, csaknem egyforma tömegű részecske van: a proton, amelynek pozitív elektromos töltése van, és a neutron, amelynek nincs töltése. A közönséges hidrogén magja egyetlen proton. Az elektron majdnem kétezerszer könnyebb, és negatív töltésű.[1] Az ellentétes töltések vonzzák egymást, ez tartja a közelben az elektronokat. Az atomban ugyanannyi elektron van, mint proton, ezért a töltések kiegyenlítik egymást.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
    ]
   },
   {
    "h": "#carbon&view=mass",
    "en": "The number of protons decides which element it is: six protons always mean carbon, seven always nitrogen. The number of neutrons can differ. Most carbon atoms have six, a few have seven or eight; these versions are called isotopes.[1] Some isotopes fall apart by themselves and give off radiation: they are radioactive. This view shows how heavy the atoms are.",
    "hu": "A protonok száma dönti el, melyik elemről van szó: hat proton mindig szén, hét mindig nitrogén. A neutronok száma eltérhet. A legtöbb szénatomban hat van, néhányban hét vagy nyolc: ezeket a változatokat izotópoknak hívjuk.[1] Egyes izotópok maguktól elbomlanak, és sugárzást bocsátanak ki: ezek radioaktívak. Ez a nézet azt mutatja, milyen nehezek az atomok.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
    ],
    "fig": "isotopes"
   },
   {
    "h": "#sodium&view=cat",
    "en": "The electrons are arranged in shells around the nucleus. The first shell has room for 2, the second for 8.[1] Sodium has 11 electrons, so 2, 8 and 1 from the inside out. Use the arrows in the panel to step through the elements and watch the shells fill. The rings are only a drawing: electrons do not really circle on them.",
    "hu": "Az elektronok héjakban helyezkednek el a mag körül. Az első héjon 2, a másodikon 8 fér el.[1] A nátriumnak 11 elektronja van, belülről kifelé 2, 8 és 1. A panel nyilaival lépkedj az elemeken, és figyeld, hogyan telnek meg a héjak. A gyűrűk csak rajzok: az elektronok valójában nem köröznek rajtuk.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-1-elements-and-atoms-the-building-blocks-of-matter"
    ]
   },
   {
    "h": "#potassium&view=cat",
    "en": "The electrons of the outermost shell matter most, because they meet other atoms first. Lithium, sodium and potassium each have a single outer electron, and they stand in the same column. That is why they behave alike.[1] In the outer columns of the table, elements below each other usually have the same number of outer electrons.",
    "hu": "A legkülső héj elektronjai a legfontosabbak, mert először ezek találkoznak más atomokkal. A lítiumnak, a nátriumnak és a káliumnak is egyetlen külső elektronja van, és ugyanabban az oszlopban állnak. Ezért viselkednek hasonlóan.[1] A táblázat szélső oszlopaiban az egymás alatti elemeknek többnyire ugyanannyi külső elektronjuk van.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ]
   },
   {
    "h": "#gold&view=look",
    "en": "One gold atom has 79 protons and 79 electrons, but it is neither yellow nor shiny, and it has no melting point. Being yellow and shiny, conducting electricity and melting at 1064 °C are properties of gold as a substance, in which a huge number of atoms sit together.[1] That is why the legend of many views says whether it shows a property of one atom or of the element as a substance.",
    "hu": "Egy aranyatomban 79 proton és 79 elektron van, de se nem sárga, se nem fényes, és nincs olvadáspontja. A sárga szín, a fémes fény, az elektromos vezetés és az, hogy 1064 °C-on olvad, az aranynak mint anyagnak a tulajdonságai, amelyben rengeteg atom van együtt.[1] Ezért írja ki sok nézet jelmagyarázata, hogy egy atom tulajdonságát mutatja, vagy az elemét mint anyagét.",
    "src": [
     "https://periodic-table.rsc.org/element/79/gold"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "An atom has 8 protons. Which element is it, and how many electrons does it have?",
     "hu": "Egy atomban 8 proton van. Melyik elemé, és hány elektronja van?"
    },
    "a": {
     "en": "Oxygen, number 8 in the table. It has 8 electrons, so its charges balance.",
     "hu": "Az oxigéné, amely a táblázat 8. eleme. 8 elektronja van, így a töltései kiegyenlítik egymást."
    }
   },
   {
    "q": {
     "en": "Why do lithium, sodium and potassium behave alike?",
     "hu": "Miért viselkedik hasonlóan a lítium, a nátrium és a kálium?"
    },
    "a": {
     "en": "Each has a single electron on its outermost shell.",
     "hu": "Mindegyiknek egyetlen elektron van a legkülső héján."
    }
   },
   {
    "q": {
     "en": "Two carbon atoms have different numbers of neutrons. Are both carbon?",
     "hu": "Két szénatomban eltér a neutronok száma. Mindkettő szén?"
    },
    "a": {
     "en": "Yes: both have six protons. They are two isotopes of carbon.",
     "hu": "Igen: mindkettőben hat proton van. A szén két izotópja."
    }
   },
   {
    "q": {
     "en": "Is a single gold atom yellow and shiny?",
     "hu": "Sárga és fényes egyetlen aranyatom?"
    },
    "a": {
     "en": "No. Being yellow and shiny is a property of gold as a substance, of very many atoms together.",
     "hu": "Nem. A sárga szín és a fény az arany mint anyag tulajdonsága: rengeteg atomé együtt."
    }
   }
  ]
 },
 {
  "id": "join",
  "lv": 1,
  "en": "Why do atoms join together?",
  "hu": "Miért kapcsolódnak össze az atomok?",
  "pre": [
   "What is an atom like?"
  ],
  "steps": [
   {
    "h": "#neon&view=cat",
    "en": "Neon atoms stay alone. Their outermost shell holds eight electrons, a very stable arrangement, so neon hardly reacts with anything. For helium two are enough, because the first shell has no room for more.[1] Most other atoms do join up with neighbours, and their outer electrons decide how. There are three main ways: giving and taking, sharing, and pooling.",
    "hu": "A neonatomok magányosak. A legkülső héjukon nyolc elektron van, ez nagyon stabil elrendeződés, ezért a neon szinte semmivel sem reagál. A héliumnak kettő is elég, mert az első héjon több nem fér el.[1] A legtöbb más atom viszont összekapcsolódik a szomszédaival, és hogy hogyan, azt a külső elektronjai döntik el. Három fő módja van: adni és venni, osztozni, vagy közössé tenni az elektronokat.",
    "sec": "atom",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.6:_The_Elements_of_Group_18_(The_Noble_Gases)"
    ]
   },
   {
    "h": "#sodium&view=cat",
    "en": "Giving and taking. Sodium has one outer electron and gives it away easily. Chlorine has seven and readily takes one more. When they meet, the electron moves from sodium to chlorine. Sodium now has one electron too few, so it is positive; chlorine has one too many, so it is negative.[1] A charged atom like this is called an ion.",
    "hu": "Adni és venni. A nátriumnak egy külső elektronja van, és könnyen leadja. A klórnak hét van, és szívesen felvesz még egyet. Ha találkoznak, az elektron a nátriumtól a klórhoz kerül. A nátriumnak így eggyel kevesebb elektronja van, ezért pozitív; a klórnak eggyel több, ezért negatív.[1] Az ilyen töltött atom neve ion.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
    ],
    "fig": "giving"
   },
   {
    "h": "#chlorine&view=look&t=298",
    "en": "Positive and negative attract, so the two kinds line up by turns in every direction and build a crystal: table salt. This attraction is what makes the exchange pay off. A metal that reacts violently with water and a poisonous gas have become something you eat.[1] A substance made of the joined atoms of different elements is a compound, and it can be quite unlike the elements it is made of.",
    "hu": "A pozitív és a negatív vonzza egymást, ezért a kétféle atom minden irányban felváltva sorakozik, és kristályt épít: ez a konyhasó. Ettől a vonzástól éri meg a csere. Egy vízzel hevesen reagáló fémből és egy mérgező gázból olyasmi lett, amit megeszünk.[1] Az olyan anyag, amelyben különböző elemek atomjai kapcsolódnak össze, vegyület, és egészen más lehet, mint az elemek, amelyekből áll.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
    ]
   },
   {
    "h": "#oxygen&view=cat",
    "en": "Sharing. Oxygen has six outer electrons and is two short of eight. Hydrogen has one and is one short of two. Neither gives its electrons away easily, so they share: the oxygen shares a pair of electrons with each of two hydrogen atoms.[1] A group of atoms held together like this is a molecule. This one is a water molecule.",
    "hu": "Osztozni. Az oxigénnek hat külső elektronja van, kettő hiányzik a nyolchoz. A hidrogénnek egy van, és egy hiányzik a kettőhöz. Egyik sem adja oda könnyen a magáét, ezért osztoznak: az oxigén két hidrogénatommal is közösen használ egy-egy elektronpárt.[1] Az így összetartott atomcsoport neve molekula. Ez itt a vízmolekula.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ],
    "fig": "sharing"
   },
   {
    "h": "#hydrogen&view=cat",
    "en": "Chemists write water as H₂O. This is its formula: the symbols name the elements, and the small number after a symbol counts the atoms. One is not written. Atoms of the same element can form molecules too: hydrogen gas is H₂, and the oxygen in the air is O₂.[1] In salt, NaCl, there are no separate molecules, so the formula gives the ratio: one sodium for every chlorine.[2]",
    "hu": "A vegyészek a vizet így írják: H₂O. Ez a képlete: a vegyjelek az elemeket nevezik meg, a vegyjel utáni kis szám az atomok számát adja meg. Az egyet nem írjuk ki. Egyetlen elem atomjai is alkothatnak molekulát: a hidrogéngáz H₂, a levegő oxigénje O₂.[1] A konyhasóban, a NaCl-ban nincsenek külön molekulák, ott a képlet az arányt mutatja: minden klórra egy nátrium jut.[2]",
    "sec": "props",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas",
     "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
    ]
   },
   {
    "h": "#copper&view=cond",
    "en": "Pooling. In a piece of metal every atom lets go of its outer electrons a little. These move freely through the whole piece and belong to all the atoms together, and this holds the metal together.[1] That is why metals conduct electricity, and why many can be bent without breaking: the atoms can slide past each other and still share the same electrons.",
    "hu": "Közössé tenni. Egy darab fémben minden atom kissé elengedi a külső elektronjait. Ezek az egész darabban szabadon mozognak, minden atomhoz tartoznak, és ez tartja össze a fémet.[1] Ezért vezetik a fémek az áramot, és ezért hajlítható sok közülük törés nélkül: az atomok elcsúszhatnak egymáson, és az elektronjaik közösek maradnak.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
    ],
    "fig": "pooling"
   },
   {
    "h": "#view=en",
    "en": "Which of the three happens? As a rule of thumb: a metal and a nonmetal give and take, two nonmetals share, and metals pool their electrons. This view shows how strongly an atom pulls shared electrons to itself: pale ones let go easily, dark ones pull hard. Nature is not so tidy, and many bonds lie in between.[1] The core level goes on from here.",
    "hu": "Melyik történik a három közül? Ökölszabály: a fém és a nemfém ad és vesz, két nemfém osztozik, a fémek pedig közössé teszik az elektronjaikat. Ez a nézet azt mutatja, milyen erősen húzza magához az atom a közös elektronokat: a világosak könnyen elengedik, a sötétek erősen húzzák. A természet nem ilyen rendes: sok kötés a kettő között van.[1] Innen a középszint folytatja.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
    ],
    "go": [
     [
      "bonds",
      "core level",
      "középszint"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Magnesium has two outer electrons, oxygen has six. What happens when they meet?",
     "hu": "A magnéziumnak két külső elektronja van, az oxigénnek hat. Mi történik, ha találkoznak?"
    },
    "a": {
     "en": "Magnesium gives both to oxygen, which then has eight. The compound is magnesium oxide, MgO, the white powder left when magnesium burns.",
     "hu": "A magnézium mindkettőt átadja az oxigénnek, amelynek így nyolc lesz. A vegyület a magnézium-oxid, MgO: ez a fehér por marad, amikor a magnézium elég."
    }
   },
   {
    "q": {
     "en": "What does the formula CO₂ tell you?",
     "hu": "Mit árul el a CO₂ képlet?"
    },
    "a": {
     "en": "That each molecule has one carbon atom and two oxygen atoms.",
     "hu": "Azt, hogy minden molekulában egy szénatom és két oxigénatom van."
    }
   },
   {
    "q": {
     "en": "Hydrogen gas is made of H₂ molecules. Is it a compound?",
     "hu": "A hidrogéngáz H₂-molekulákból áll. Vegyület?"
    },
    "a": {
     "en": "No. A compound needs at least two different elements; hydrogen gas is an element whose atoms go in pairs.",
     "hu": "Nem. A vegyülethez legalább két különböző elem kell; a hidrogéngáz elem, amelynek atomjai párosával járnak."
    }
   },
   {
    "q": {
     "en": "What holds a grain of table salt together?",
     "hu": "Mi tart össze egy szem konyhasót?"
    },
    "a": {
     "en": "The attraction between positive sodium and negative chlorine ions.",
     "hu": "A pozitív nátrium- és a negatív kloridionok vonzása."
    }
   }
  ]
 },
 {
  "id": "mix",
  "lv": 1,
  "en": "Elements, compounds and mixtures",
  "hu": "Elemek, vegyületek és keverékek",
  "pre": [
   "Why do atoms join together?"
  ],
  "steps": [
   {
    "h": "#view=cat",
    "en": "Two clear drops sit on two clean glass dishes. One is pure water, the other is water with a little salt dissolved in it. By eye you cannot tell which is which, and in a laboratory nobody tastes anything. So let them dry while we look around. First question: is there a square for water in the table?",
    "hu": "Két átlátszó csepp ül két tiszta üvegtálkán. Az egyik tiszta víz, a másikban egy kevés só van feloldva. Szemre nem lehet megmondani, melyik melyik, és laboratóriumban semmit sem kóstolunk meg. Hagyjuk hát őket megszáradni, és közben nézzünk körül. Az első kérdés: van a táblázatban négyzete a víznek?",
    "fig": "dropswet"
   },
   {
    "h": "#oxygen&view=cat",
    "en": "No, there is not. Each square is an element, a substance made of only one kind of atom, and water contains two kinds. Oxygen has a square. In the air its atoms go in pairs, O₂.[1] In ozone, O₃, they go in threes.[2] Ozone is a different substance, but it is still the same element.",
    "hu": "Nincs. Minden négyzet egy elem, vagyis olyan anyag, amely csak egyféle atomból áll, a vízben pedig kétféle van. Az oxigénnek van négyzete. A levegőben az atomjai párosával járnak, O₂.[1] Az ózonban hármasával, O₃.[2] Az ózon másik anyag, de ugyanaz az elem.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas",
     "https://webarchive.library.unt.edu/eot2008/20081102145842/http://www.nasa.gov/worldbook/ozone_worldbook.html"
    ]
   },
   {
    "h": "#hydrogen&view=cat",
    "en": "Water is a compound: atoms of different elements joined in a fixed ratio, always two hydrogens to one oxygen, H₂O. One more oxygen atom would make it another substance, hydrogen peroxide, H₂O₂.[1] Pure water is a single substance, though it is made of two elements.[2] That is what pure means in chemistry: only one substance is there.",
    "hu": "A víz vegyület: különböző elemek atomjai kapcsolódnak benne össze állandó arányban, mindig két hidrogén és egy oxigén, H₂O. Még egy oxigénatommal már más anyag lenne: hidrogén-peroxid, H₂O₂.[1] A tiszta víz egyetlen anyag, pedig két elemből áll.[2] A kémiában a tiszta szó ezt jelenti: csak egyféle anyag van ott.",
    "sec": "props",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations",
     "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"
    ]
   },
   {
    "h": "#nitrogen&view=state&t=298",
    "en": "Air is a mixture: several substances side by side, each still itself. Nitrogen, N₂, and oxygen, O₂, fly about without joining.[1] A compound has a fixed ratio, a mixture does not:[2] damp air holds more water vapour than dry air. Look at the four boxes. How many substances are in each, and how many kinds of atom?",
    "hu": "A levegő keverék: többféle anyag van benne egymás mellett, és mindegyik önmaga marad. A nitrogén, N₂, és az oxigén, O₂, külön röpköd, nem kapcsolódik össze.[1] A vegyületben az arány állandó, a keverékben nem:[2] a párás levegőben több a vízgőz, mint a szárazban. Nézd meg a négy dobozt: hányféle anyag és hányféle atom van bennük?",
    "fig": "particles",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process",
     "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter"
    ]
   },
   {
    "h": "#sodium&view=cat",
    "en": "Stir a pinch of salt into water, and it seems to vanish. It is still there: the water molecules pull the ions out of the crystal and surround them.[1] The ions spread evenly, so every spoonful is equally salty. Such an even mixture is a solution, and water is the solvent.[2] Sand in water is an uneven mixture: it sinks.",
    "hu": "Keverj egy csipet sót a vízbe, és mintha eltűnne. Pedig ott van: a vízmolekulák kihúzzák az ionokat a kristályból, és körülveszik őket.[1] Az ionok egyenletesen oszlanak el, ezért minden kanálnyi egyformán sós. Az ilyen egyenletes keverék az oldat, a víz benne az oldószer.[2] A vízbe szórt homok is keverék, de nem egyenletes: leülepszik.",
    "sec": "props",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes",
     "https://openstax.org/books/chemistry-2e/pages/11-1-the-dissolution-process"
    ]
   },
   {
    "h": "#chlorine&view=cat",
    "en": "The drops have dried. Dish A is empty; on dish B tiny crystals glitter. So B was the salty one. The water left as whole H₂O molecules, and the salt stayed behind.[1] Drying can separate a mixture. To split water itself into hydrogen and oxygen takes a chemical reaction.[2] The next tour is about those.",
    "hu": "A cseppek megszáradtak. Az A tálka üres, a B tálkán apró kristályok csillognak. Tehát a B volt a sós. A víz ép H₂O-molekulák formájában távozott, a só pedig ott maradt.[1] A keveréket a szárítás is szétválaszthatja. Magát a vizet csak kémiai reakció bontja hidrogénre és oxigénre.[2] A következő túra a reakciókról szól.",
    "fig": "drops",
    "src": [
     "https://manoa.hawaii.edu/exploringourfluidearth/chemical/chemistry-and-seawater/salty-sea/weird-science-pure-water-and-water-mixtures",
     "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations"
    ],
    "go": [
     [
      "react",
      "next tour",
      "következő túra"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "A jar holds O₂ and O₃ together. How many elements are in it? Is it a pure substance?",
     "hu": "Egy edényben O₂ és O₃ van együtt. Hányféle elem van benne? Tiszta anyag?"
    },
    "a": {
     "en": "One element, oxygen. But there are two substances, ordinary oxygen and ozone, so it is a mixture.",
     "hu": "Egyféle elem: oxigén. De kétféle anyag van ott, közönséges oxigén és ózon, ezért keverék."
    }
   },
   {
    "q": {
     "en": "A drop of tap water dries on a glass and leaves a faint white ring. What does this tell you?",
     "hu": "Egy csepp csapvíz rászárad az üvegre, és halvány fehér gyűrűt hagy. Mit árul ez el?"
    },
    "a": {
     "en": "That tap water is a mixture, a solution. It contains a little of several minerals, and they stay behind when the water leaves.",
     "hu": "Azt, hogy a csapvíz keverék, méghozzá oldat. Kevés ásványi anyag van benne, és ez ott marad, amikor a víz eltávozik."
    }
   },
   {
    "q": {
     "en": "You pour more pure water into salt water and stir. Is there less salt in the glass now? And in one spoonful?",
     "hu": "Tiszta vizet öntesz a sós vízhez, és elkevered. Kevesebb só van most a pohárban? És egy kanálnyiban?"
    },
    "a": {
     "en": "In the glass there is as much salt as before. In one spoonful there is less, because the same salt is spread through more water: the solution is more dilute.",
     "hu": "A pohárban ugyanannyi só van, mint előbb. Egy kanálnyiban kevesebb, mert ugyanaz a só több vízben oszlik el: az oldat hígabb lett."
    }
   },
   {
    "q": {
     "en": "Element, compound or mixture: gold, carbon dioxide, sea water?",
     "hu": "Elem, vegyület vagy keverék: az arany, a szén-dioxid, a tengervíz?"
    },
    "a": {
     "en": "Pure gold is an element and carbon dioxide, CO₂, a compound. Sea water is a mixture: water with many dissolved salts.",
     "hu": "A tiszta arany elem, a szén-dioxid, CO₂, vegyület. A tengervíz keverék: víz, sokféle oldott sóval."
    }
   }
  ]
 },
 {
  "id": "react",
  "lv": 1,
  "en": "What happens in a chemical reaction?",
  "hu": "Mi történik egy kémiai reakcióban?",
  "pre": [
   "Elements, compounds and mixtures"
  ],
  "steps": [
   {
    "h": "#magnesium&view=look&t=298",
    "en": "A riddle from the laboratory. Someone burns 2.4 grams of magnesium, a light silvery metal, in oxygen and weighs the white powder that is left: 4.0 grams. It has got heavier! Someone else heats 10.0 grams of limestone very strongly, and only 5.6 grams remain. It has got lighter! Both scales work well. What is going on?",
    "hu": "Rejtvény a laboratóriumból. Valaki oxigénben eléget 2,4 gramm magnéziumot, egy könnyű, ezüstös fémet, és megméri a visszamaradó fehér port: 4,0 gramm. Nehezebb lett! Valaki más 10,0 gramm mészkövet nagyon erősen hevít, és csak 5,6 gramm marad belőle. Könnyebb lett! Mindkét mérleg jó. Mi történt?"
   },
   {
    "h": "#hydrogen&view=cat",
    "en": "First, what counts as a reaction? Ice melts and water boils, yet ice, water and steam are all H₂O. Only the movement of the molecules differs. That is a physical change. In a chemical reaction new substances form:[1] bonds break, and the atoms join up in a new way. The atoms themselves stay what they were.",
    "hu": "Először is: mi számít reakciónak? A jég megolvad, a víz felforr, de a jég, a víz és a gőz is H₂O. Csak a molekulák mozgása más. Ez fizikai változás. A kémiai reakcióban új anyagok keletkeznek:[1] kötések bomlanak fel, és az atomok másképp kapcsolódnak össze. Maguk az atomok ugyanazok maradnak.",
    "sec": "props",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/1-3-physical-and-chemical-properties"
    ]
   },
   {
    "h": "#magnesium&view=cat",
    "en": "Magnesium burns with a dazzling white light. Never look into it: it can damage the eyes for good.[1] The metal gives electrons to the oxygen, and the ions form a new substance. Magnesium and oxygen are the starting substances; magnesium oxide, MgO, a white powder, is the product.[1] It is nothing like the shiny metal or the invisible gas.",
    "hu": "A magnézium vakító fehér fénnyel ég. Sose nézz bele: maradandóan károsíthatja a szemet![1] A fém elektronokat ad át az oxigénnek, és az ionokból új anyag lesz. A magnézium és az oxigén a kiindulási anyag, a magnézium-oxid, MgO, egy fehér por, a termék.[1] Semmiben sem hasonlít a fényes fémre vagy a láthatatlan gázra.",
    "sec": "props",
    "src": [
     "https://chem.libretexts.org/Ancillary_Materials/Demos_Techniques_and_Experiments/Lecture_Demonstrations/Burning_Magnesium"
    ]
   },
   {
    "h": "#oxygen&view=cat",
    "en": "Now write it down: Mg + O₂ → MgO. Count the oxygen atoms: two on the left, one on the right. That cannot be, because atoms do not get lost.[1] The cure: two magnesium atoms and two MgO. 2 Mg + O₂ → 2 MgO is a balanced equation. Only the large numbers may change: MgO₂ would be a different substance.[1]",
    "hu": "Írjuk le: Mg + O₂ → MgO. Számold meg az oxigénatomokat: balra kettő, jobbra egy. Ez nem lehet, mert atomok nem vesznek el.[1] A megoldás: két magnéziumatom és két MgO. A 2 Mg + O₂ → 2 MgO már rendezett egyenlet. Csak a nagy számokat szabad átírni: a MgO₂ egy másik anyag lenne.[1]",
    "fig": "balance",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations"
    ]
   },
   {
    "h": "#magnesium&view=mass",
    "en": "So the powder is heavier because the oxygen is in it too.[1] This view shows how heavy the atoms are: magnesium about 24, oxygen about 16. MgO has one oxygen atom for each magnesium atom, so 2.4 grams of magnesium bind 1.6 grams of oxygen. Together 4.0 grams, the powder. Before burning, only the metal was on the scales, not the oxygen.",
    "hu": "A por tehát azért nehezebb, mert az oxigén is benne van.[1] Ez a nézet az atomok tömegét mutatja: a magnézium kb. 24, az oxigén kb. 16. A MgO-ban minden magnéziumatomra egy oxigénatom jut, ezért 2,4 gramm magnézium 1,6 gramm oxigént köt meg. Együtt 4,0 gramm: ennyi a por. Égés előtt csak a fém volt a mérlegen, az oxigén nem.",
    "src": [
     "https://www.sciencehistory.org/education/scientific-biographies/antoine-laurent-lavoisier"
    ]
   },
   {
    "h": "#calcium&view=cat",
    "en": "And the limestone? It is calcium carbonate, CaCO₃. Strongly heated, it falls apart, and quicklime, CaO, is left.[1] Which atoms are missing? One carbon and two oxygens. They fly off as a gas, carbon dioxide: CaCO₃ → CaO + CO₂. This equation is balanced as it stands. The gas carried off the missing 4.4 grams.",
    "hu": "És a mészkő? Az kalcium-karbonát, CaCO₃. Erősen hevítve szétesik, és égetett mész marad belőle, CaO.[1] Mely atomok hiányoznak? Egy szén és két oxigén. Gázként szállnak el, ez a szén-dioxid: CaCO₃ → CaO + CO₂. Ez az egyenlet így is rendezett. A hiányzó 4,4 grammot a gáz vitte magával.",
    "sec": "props",
    "src": [
     "https://periodic-table.rsc.org/element/20/calcium"
    ]
   },
   {
    "h": "#carbon&view=cat",
    "en": "Now weigh the gases too, and both sums come out. In a chemical reaction the total mass does not change, because the atoms are only rearranged. This is the law of conservation of mass. In the late 1700s Antoine Lavoisier convinced chemists of it by weighing everything with great care, even the gases.[1]",
    "hu": "Mérjük meg a gázokat is, és mindkét számítás kijön. Kémiai reakcióban az össztömeg nem változik, mert az atomok csak átrendeződnek. Ez a tömegmegmaradás törvénye. Az 1700-as évek végén Antoine Lavoisier győzte meg róla a vegyészeket: mindent nagy gonddal megmért, még a gázokat is.[1]",
    "fig": "masses",
    "src": [
     "https://www.sciencehistory.org/education/scientific-biographies/antoine-laurent-lavoisier"
    ]
   },
   {
    "h": "#view=cat",
    "en": "Reactions move heat as well. Magnesium needs a flame to start, but then it gives off heat by itself:[1] the reaction is exothermic. Limestone takes up heat as it falls apart: that is endothermic.[2] Breaking bonds costs energy, and making new ones gives energy back.[2] What we feel is the difference.",
    "hu": "A reakciók hőt is mozgatnak. A magnéziumot láng gyújtja meg, de utána már magától ad le hőt:[1] a reakció exoterm. A mészkő hőt vesz fel, miközben szétesik: ez endoterm.[2] A kötések felbontása energiába kerül, az újak létrejötte energiát ad vissza.[2] Amit érzünk, az a különbség.",
    "src": [
     "https://chem.libretexts.org/Ancillary_Materials/Demos_Techniques_and_Experiments/Lecture_Demonstrations/Burning_Magnesium",
     "https://www.thenational.academy/teachers/programmes/chemistry-secondary-ks4-foundation-edexcel/units/energy-changes-in-reactions/lessons/breaking-and-making-bonds"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "A candle gets shorter as it burns. Where does the wax go?",
     "hu": "A gyertya égés közben egyre rövidebb. Hová lesz a viasz?"
    },
    "a": {
     "en": "It joins with oxygen from the air and turns into carbon dioxide and water vapour, two gases we do not see. If we could weigh them, they would be heavier than the wax that burned, because the oxygen is in them too.",
     "hu": "A levegő oxigénjével szén-dioxiddá és vízgőzzé alakul, két gázzá, amelyet nem látunk. Ha megmérnénk őket, többet nyomnának, mint az elégett viasz, mert az oxigén is bennük van."
    }
   },
   {
    "q": {
     "en": "Water boils and bubbles. Is this a chemical reaction?",
     "hu": "A víz forr és bugyog. Kémiai reakció ez?"
    },
    "a": {
     "en": "No. The bubbles are water vapour, still H₂O. No new substance has formed.",
     "hu": "Nem. A buborékokban vízgőz van, az is H₂O. Nem keletkezett új anyag."
    }
   },
   {
    "q": {
     "en": "Balance this one: H₂ + O₂ → H₂O.",
     "hu": "Rendezd ezt: H₂ + O₂ → H₂O."
    },
    "a": {
     "en": "2 H₂ + O₂ → 2 H₂O. Four hydrogen and two oxygen atoms stand on each side.",
     "hu": "2 H₂ + O₂ → 2 H₂O. Mindkét oldalon négy hidrogén- és két oxigénatom áll."
    }
   },
   {
    "q": {
     "en": "In a tightly closed bag a reaction makes 3 grams of gas, and the bag swells. Before, it weighed 80 grams with everything in it. And now?",
     "hu": "Egy jól lezárt zacskóban egy reakcióból 3 gramm gáz keletkezik, és a zacskó felfúvódik. Előtte mindennel együtt 80 gramm volt. És most?"
    },
    "a": {
     "en": "Still 80 grams. The atoms of the gas were in the bag from the start.",
     "hu": "Most is 80 gramm. A gáz atomjai kezdettől fogva a zacskóban voltak."
    }
   }
  ]
 },
 {
  "id": "activity",
  "lv": 1,
  "en": "Who gives, who takes: the activity series",
  "hu": "Ki ad, ki kap: az aktivitási sor",
  "pre": [
   "Why do atoms join together?"
  ],
  "steps": [
   {
    "h": "#zinc&view=redox",
    "en": "A strip of zinc stands in blue copper sulfate solution. Red-brown copper settles on it, and the blue fades.[1] Electrons have changed hands: each zinc atom gives two away and goes into the water as an ion. We write it Zn²⁺, because two electrons are missing. A copper ion, Cu²⁺, takes up the two and becomes a copper atom.[2]",
    "hu": "Egy cinklemez kék réz-szulfát-oldatban áll. Vörösbarna réz válik ki rajta, és a kék szín elhalványul.[1] Elektronok cseréltek gazdát: minden cinkatom kettőt lead, és ionként a vízbe kerül. A jele Zn²⁺, mert két elektronja hiányzik. A rézion, a Cu²⁺ felveszi a két elektront, és rézatom lesz belőle.[2]",
    "sec": "redox",
    "fig": "zincstrip",
    "src": [
     "https://edu.rsc.org/download?ac=513971",
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#copper&view=redox",
    "en": "The other way round nothing happens: copper in zinc sulfate solution stays as it is. Comparing pairs like this lines the metals up by how easily they give electrons away: this is the activity series, shown in the panel. A metal can push those after it out of their dissolved salts, if it does not react with the water first.",
    "hu": "Fordítva nem történik semmi: a réz a cink-szulfát oldatában változatlan marad. Hasonlítsd össze így páronként a fémeket, és sorba állíthatod őket aszerint, milyen könnyen adják le az elektronjaikat. Ez az aktivitási sor, a panel is mutatja. Egy fém kiszoríthatja az utána állókat az oldott sóikból, ha nem reagál előbb a vízzel.",
    "sec": "redox"
   },
   {
    "h": "#sodium&view=rx&in=acid",
    "en": "Hydrogen is in the series too, though it is not a metal. Potassium, calcium and sodium, at the beginning, react even with cold water, potassium and sodium violently.[1] Zinc and iron stand before hydrogen: in dilute hydrochloric acid they give off hydrogen gas. Copper, silver and gold stand after it, and this acid does not dissolve them.[2] The table shows this acid.",
    "hu": "A hidrogén is benne van a sorban, pedig nem fém. A sor elején álló kálium, kalcium és nátrium már hideg vízzel is reagál, a kálium és a nátrium hevesen.[1] A cink és a vas a hidrogén előtt áll: híg sósavból hidrogéngázt fejleszt. A réz, az ezüst és az arany mögötte áll, ez nem oldja őket.[2] A táblázat ezt mutatja.",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group1.html",
     "https://edu.rsc.org/practical/reactivity-of-metals-practical-videos-14-16-years/4012974.article"
    ]
   },
   {
    "h": "#aluminium&view=make",
    "en": "The series also hints at how hard it is to win a metal from its ore. Gold, at the end, is found as metal. Iron is won in the blast furnace with the help of carbon.[1] Aluminium holds oxygen so tightly that it takes a great deal of electricity instead.[2] People have worked iron since antiquity; aluminium was first made in 1825.",
    "hu": "A sor arról is árulkodik, milyen nehéz egy fémet kinyerni az ércéből. A sor végén álló arany fémként is előfordul. A vasat nagyolvasztóban, szén segítségével nyerik ki.[1] Az alumínium olyan erősen köti az oxigént, hogy ahhoz rengeteg elektromos áram kell.[2] A vasat már az ókorban megmunkálták, alumíniumot viszont először csak 1825-ben állítottak elő.",
    "src": [
     "https://chemguide.co.uk/inorganic/extraction/iron.html",
     "https://chemguide.co.uk/inorganic/extraction/aluminium.html"
    ]
   },
   {
    "h": "#iron&view=redox",
    "en": "Iron rusts in damp air. Galvanised iron is coated with zinc, which stands before iron. Where the coating is scratched and wet, zinc gives its electrons away first, and the iron stays intact.[1] Food cans are coated with tin, which stands after iron. A whole layer protects the can, but at a scratch the iron can rust even faster.[2]",
    "hu": "A vas nedves levegőn rozsdásodik. A horganyzott vasat cink borítja, amely a vas előtt áll. Ahol a bevonat megsérül és nedves lesz, a cink adja le előbb az elektronjait, a vas pedig ép marad.[1] A konzervdobozt ón borítja, amely a vas után áll. Az ép réteg véd, de egy karcolásnál a vas még gyorsabban rozsdásodhat.[2]",
    "sec": "redox",
    "fig": "scratch",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion",
     "https://www.princeton.edu/~maelabs/mae324/12/corro_30.htm"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Zinc stands in copper sulfate solution. Which of the two metals gives electrons away, and which one settles as metal?",
     "hu": "Cink áll réz-szulfát-oldatban. A két fém közül melyik ad le elektront, és melyik válik ki fémként?"
    },
    "a": {
     "en": "Zinc gives electrons away and dissolves; copper settles.",
     "hu": "A cink ad le elektront, és feloldódik; a réz kiválik."
    }
   },
   {
    "q": {
     "en": "Why does zinc dissolve in dilute hydrochloric acid, and why does copper not?",
     "hu": "Miért oldódik a cink híg sósavban, és miért nem oldódik a réz?"
    },
    "a": {
     "en": "Zinc stands before hydrogen in the series and gives electrons to the hydrogen ions of the acid; copper stands after it.",
     "hu": "A cink a hidrogén előtt áll a sorban, és elektront ad a sav hidrogénionjainak; a réz mögötte áll."
    }
   },
   {
    "q": {
     "en": "Which of these release hydrogen from dilute hydrochloric acid: magnesium, iron, copper, silver?",
     "hu": "Melyek fejlesztenek hidrogént híg sósavból: magnézium, vas, réz, ezüst?"
    },
    "a": {
     "en": "Magnesium and iron: they stand before hydrogen.",
     "hu": "A magnézium és a vas: ők a hidrogén előtt állnak."
    }
   },
   {
    "q": {
     "en": "Why is gold found as metal, while iron and aluminium are not mined as metal?",
     "hu": "Miért fordul elő az arany fémként, miközben a vasat és az alumíniumot ércből kell kinyerni?"
    },
    "a": {
     "en": "Gold stands at the end of the series: it hardly gives its electrons away, so it seldom forms compounds in nature.",
     "hu": "Az arany a sor végén áll: alig adja le az elektronjait, ezért a természetben ritkán alkot vegyületet."
    }
   },
   {
    "q": {
     "en": "Does a scratched tin coating protect iron? And a scratched zinc coating?",
     "hu": "Megvédi-e a vasat a megkarcolt ónbevonat? És a megkarcolt cinkbevonat?"
    },
    "a": {
     "en": "Zinc does: it stands before iron and gives up its electrons in its place. Tin does not: it stands after iron, so at a scratch the iron corrodes where it meets air and moisture.",
     "hu": "A cink igen: a vas előtt áll, és helyette adja le az elektronjait. Az ón nem: a vas után áll, így a karcolásnál, ahol levegő és nedvesség éri, a vas korrodál."
    }
   }
  ]
 },
 {
  "id": "metals",
  "lv": 1,
  "en": "Metals and nonmetals",
  "hu": "Fémek és nemfémek",
  "pre": [
   "How to read the table"
  ],
  "steps": [
   {
    "h": "#view=cat",
    "en": "Most elements are metals: everything to the left of the staircase that runs from boron down to tellurium, apart from hydrogen. Nonmetals sit to the right of it, and the metalloids, which are a little of both, sit along the staircase itself.[1] Silicon is a metalloid: shiny like a metal but brittle.[2] It conducts electricity poorly, yet better when it is warmed or lit.[3,4] Chips are made from it.[5]",
    "hu": "Az elemek többsége fém: minden, ami a bórtól a tellúrig lefutó lépcsőtől balra áll, a hidrogént kivéve. A nemfémek tőle jobbra vannak, a félfémek pedig, amelyek egy kicsit mindkettőre hasonlítanak, magán a lépcsőn ülnek.[1] A szilícium félfém: fémesen csillog, de rideg.[2] Az áramot rosszul vezeti, melegítve vagy megvilágítva viszont jobban.[3,4] Ebből készülnek a csipek.[5]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table",
     "https://chem.libretexts.org/Courses/Madera_Community_College/Concepts_of_Physical_Science/10%3A_Elements_Are_Made_of_Atoms/10.05%3A_Understanding_the_Periodic_Table/10.5.01%3A_Metals_Nonmetals_and_Metalloids.",
     "https://www.ebsco.com/research-starters/geology/metalloids/",
     "https://www.pveducation.org/pvcdrom/pn-junctions/absorption-of-light",
     "https://periodic-table.rsc.org/element/14/silicon"
    ]
   },
   {
    "h": "#view=look&t=298",
    "en": "Appearance at room temperature: metals are shiny and mostly grey or silvery; only a few, such as copper and gold, have a colour of their own.[1] Nonmetals vary: many are gases or dull solids, often coloured, like yellow sulfur[2] or yellow-green chlorine; bromine is a red-brown liquid,[3] and solid iodine even has a dark shine.[4]",
    "hu": "Kinézet szobahőmérsékleten: a fémek fényesek, többnyire szürkék vagy ezüstösek; saját színe csak keveseknek van, például a réznek és az aranynak.[1] A nemfémek sokfélék: sok közülük gáz vagy fénytelen szilárd anyag, gyakran színes, mint a sárga kén[2] vagy a sárgászöld klór; a bróm vörösbarna folyadék,[3] a szilárd jódnak pedig még sötét fénye is van.[4]",
    "src": [
     "https://www.webexhibits.org/causesofcolor/9.html",
     "https://www.chm.bris.ac.uk/motm/S8/s8h.htm",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_17%3A_The_Halogens/0Group_17%3A_Physical_Properties_of_the_Halogens",
     "https://winter.group.shef.ac.uk/webelements/iodine/"
    ]
   },
   {
    "h": "#copper&view=cond",
    "en": "Most metals conduct electricity and heat well, and many can be hammered into sheets or drawn into wires:[1] copper wires carry the electricity in your home.",
    "hu": "A legtöbb fém jól vezeti az áramot és a hőt, és sok lemezzé kalapálható vagy dróttá húzható:[1] a lakásban rézdrótok vezetik az áramot.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"
    ]
   },
   {
    "h": "#sulfur&view=cond",
    "en": "Nonmetals, apart from graphite, hardly conduct electricity (diamond, though, conducts heat superbly)[1], and the solid ones are brittle.[2] In reactions metals tend to give away electrons and nonmetals to take them:[3] in table salt, sodium gave one to chlorine. The tour “Why do atoms join together?” shows how.",
    "hu": "A nemfémek a grafit kivételével alig vezetik az áramot (a gyémánt viszont kiválóan vezeti a hőt)[1], a szilárdak pedig ridegek.[2] Kémiai reakcióban a fémek inkább leadják, a nemfémek inkább felveszik az elektronokat:[3] a konyhasóban a nátrium egy elektront adott át a klórnak. Hogy hogyan, azt a „Miért kapcsolódnak össze az atomok?” túra mutatja meg.",
    "src": [
     "https://hyperphysics.gsu.edu/hbase/Tables/thrcn.html",
     "https://chem.libretexts.org/Courses/Madera_Community_College/Concepts_of_Physical_Science/10%3A_Elements_Are_Made_of_Atoms/10.05%3A_Understanding_the_Periodic_Table/10.5.01%3A_Metals_Nonmetals_and_Metalloids.",
     "https://openstax.org/books/chemistry-2e/pages/18-1-periodicity"
    ],
    "go": [
     [
      "join",
      "Why do atoms join together?",
      "Miért kapcsolódnak össze az atomok?"
     ]
    ]
   },
   {
    "h": "#view=dens",
    "en": "Density is mass per volume. Metals are usually dense: osmium and iridium are the densest elements, at about 22.6 g/cm³, twice as heavy as a piece of lead of the same size.[1] Yet lithium, the lightest metal, would float on water,[2] while reacting with it.",
    "hu": "A sűrűség a térfogategységre jutó tömeg. A fémek többnyire sűrűk: az ozmium és az irídium a legsűrűbb elem, nagyjából 22,6 g/cm³, kétszer olyan nehéz, mint egy ugyanakkora ólomdarab.[1] A lítium, a legkönnyebb fém, viszont úszna a vízen,[2] és közben reagálna vele.",
    "src": [
     "https://periodic-table.rsc.org/element/76/osmium",
     "https://periodic-table.rsc.org/element/3/lithium"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Silicon sits on the staircase, shines like a metal but is brittle, and conducts electricity poorly, yet better when it is warmed. What is such an element called?",
     "hu": "A szilícium a lépcsőn ül, fémesen csillog, de rideg, és rosszul vezeti az áramot, melegítve viszont jobban. Hogy hívják az ilyen elemet?"
    },
    "a": {
     "en": "A metalloid; as a material, silicon is a semiconductor: unlike a metal, it conducts better when warmer.",
     "hu": "Félfém; anyagként a szilícium félvezető: a fémekkel ellentétben melegebben jobban vezet."
    }
   },
   {
    "q": {
     "en": "Name two metals that are not grey or silvery.",
     "hu": "Nevezz meg két fémet, amely nem szürke vagy ezüstös!"
    },
    "a": {
     "en": "Copper, which is reddish, and gold, which is yellow.",
     "hu": "A réz, amely vöröses, és az arany, amely sárga."
    }
   },
   {
    "q": {
     "en": "In table salt, which gives away an electron, sodium or chlorine?",
     "hu": "A konyhasóban melyik ad le elektront, a nátrium vagy a klór?"
    },
    "a": {
     "en": "Sodium, the metal; chlorine, the nonmetal, takes it.",
     "hu": "A nátrium, a fém; a klór, a nemfém, felveszi."
    }
   }
  ]
 },
 {
  "id": "ident",
  "lv": 1,
  "en": "How do we recognise an element?",
  "hu": "Miről ismerünk fel egy elemet?",
  "pre": [
   "How to read the table"
  ],
  "steps": [
   {
    "h": "#view=look&t=298",
    "en": "A teacher has hidden the labels of a few pure metals. Which is which? The tests are done; you read the results. Never touch, smell or test an unknown substance yourself. First, the look: yellow suggests gold, reddish suggests copper.[1] But most metals are silvery or grey. One property is rarely enough, so we collect several, like a detective.",
    "hu": "Egy tanár letakarta néhány tiszta fém címkéjét. Melyik melyik? A vizsgálatok készen vannak, te az eredményeket olvasod. Ismeretlen anyagot soha ne fogj meg, ne szagolj, és ne vizsgálj egyedül! Az első nyom a kinézet: ha sárga, arany lehet, ha vöröses, réz.[1] De a legtöbb fém ezüstös vagy szürke. Egyetlen tulajdonság ritkán elég, ezért többet gyűjtünk, ahogy a nyomozó a nyomokat.",
    "src": [
     "https://www.webexhibits.org/causesofcolor/9.html"
    ]
   },
   {
    "h": "#aluminium&view=dens",
    "en": "The second clue is the weight. Pieces of the same size can have very different weights. A cube of aluminium 1 cm wide weighs 2.7 grams, one of iron almost 8, one of lead 11, one of gold 19. This is the density. Divide the measured mass by the volume, and look for the number in this view.",
    "hu": "A második nyom a súly. Az egyforma méretű darabok nagyon különböző súlyúak lehetnek. Egy 1 cm élű alumíniumkocka 2,7 gramm, a vasból készült majdnem 8, az ólom 11, az arany 19. Ez a sűrűség. Oszd el a megmért tömeget a térfogattal, és keresd meg a számot ebben a nézetben."
   },
   {
    "h": "#carbon&view=mohs",
    "en": "The third clue is the hardness: the harder material scratches the softer. The Mohs scale runs from 1, talc, to 10, diamond.[1] Some elements are even softer, such as potassium, 0.4. Graphite lies between 1 and 2;[2] diamond, made of the same atoms, scratches everything here. A steel knife, about 5.5,[1] scratches copper and iron, not chromium. You need not try it.",
    "hu": "A harmadik nyom a keménység: a keményebb anyag megkarcolja a puhábbat. A Mohs-skála az 1-estől, a zsírkőtől a 10-esig, a gyémántig tart.[1] A kálium ennél is puhább, 0,4-es. A grafit 1 és 2 közé esik,[2] az ugyanilyen atomokból álló gyémánt itt mindent megkarcol. Az acélkés, kb. 5,5-del,[1] megkarcolja a rezet és a vasat, a krómot nem. Nem kell kipróbálnod.",
    "src": [
     "https://www.open.edu/openlearn/mod/oucontent/view.php?id=20276&section=3.6",
     "https://commonminerals.esci.umn.edu/minerals-g-m/graphite"
    ]
   },
   {
    "h": "#iron&view=mag",
    "en": "The fourth clue comes from a magnet. At room temperature it strongly attracts only three pure elements: iron, cobalt and nickel.[1] That is how recycling plants pull steel cans out of the rubbish, while aluminium cans stay behind.[2] A magnet does not tell you which of the three you have, but it rules out all the others.",
    "hu": "A negyedik nyomot a mágnes adja. Szobahőmérsékleten csak három tiszta elemet vonz erősen: a vasat, a kobaltot és a nikkelt.[1] Így válogatják ki a hulladékból az acéldobozokat, az alumíniumdobozok pedig ott maradnak.[2] A mágnes nem mondja meg, melyik a három közül, de az összes többit kizárja.",
    "src": [
     "https://www.mdpi.com/2073-4352/11/2/82",
     "https://doitpoms.ac.uk/tlplib/recycling-metals/eddy_current.php"
    ]
   },
   {
    "h": "#view=flame",
    "en": "Some elements give themselves away in a flame. A trace of a sodium salt colours it bright yellow, copper green, lithium red, potassium pale violet. Fireworks get their colours in the same way.[1] Chemists look at such light through a prism: every element shows its own set of lines, like a fingerprint.",
    "hu": "Néhány elemet elárul a láng. Egy kevés nátriumsó élénksárgára festi, a réz zöldre, a lítium pirosra, a kálium halványibolyára. A tűzijáték is ettől színes.[1] A vegyészek prizmán át nézik az ilyen fényt: minden elem a saját vonalait mutatja, mint egy ujjlenyomat.",
    "src": [
     "https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article"
    ]
   },
   {
    "h": "#mercury&view=haz",
    "en": "Remember the rule for every detective: never taste, sniff or touch an unknown substance. This view shows why. Mercury looks beautiful, but its vapour is poisonous and has no smell.[1] Today instruments do the work: they shine light or X-rays on the sample and read off which elements are in it.[2]",
    "hu": "Ne feledd a nyomozók szabályát: ismeretlen anyagot soha ne kóstolj, ne szagolj, ne fogj meg. Ez a nézet mutatja, miért. A higany szép, de a gőze mérgező, és nincs szaga.[1] Ma műszerek végzik a munkát: fénnyel vagy röntgensugárral világítják meg a mintát, és leolvassák, milyen elemek vannak benne.[2]",
    "src": [
     "https://www.cdc.gov/niosh/ershdb/EmergencyResponseCard_29750021.html",
     "https://serc.carleton.edu/research_education/geochemsheets/techniques/XRF.html"
    ]
   },
   {
    "h": "#view=dens",
    "en": "Now put the clues together. A pure, silvery metal, a magnet does not attract it, and a 10 cm³ piece weighs 27 grams. So 1 cm³ weighs 2.7 grams. Which one is it? Find the number in the table. Then try the puzzle “Mystery element”.",
    "hu": "Most rakd össze a nyomokat. Tiszta, ezüstös fém, a mágnes nem vonzza, és egy 10 cm³-es darabja 27 gramm. Tehát 1 cm³ belőle 2,7 gramm. Melyik ez? Keresd meg a számot a táblázatban. Aztán próbáld ki a „Rejtélyes elem” feladványt."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What was the metal in the last step?",
     "hu": "Melyik fém volt az utolsó lépésben?"
    },
    "a": {
     "en": "Aluminium: silvery, not attracted by a magnet, density 2.7 g/cm³.",
     "hu": "Az alumínium: ezüstös, a mágnes nem vonzza, a sűrűsége 2,7 g/cm³."
    }
   },
   {
    "q": {
     "en": "You find a shiny yellow stone. A cube of it 1 cm wide weighs 5 grams. Is it gold?",
     "hu": "Találsz egy fényes, sárga követ. Egy 1 cm élű kockája 5 gramm. Arany ez?"
    },
    "a": {
     "en": "No. The same cube of gold would weigh 19 grams. It may be pyrite, a compound of iron and sulfur, also called fool's gold.",
     "hu": "Nem. Ugyanekkora aranykocka 19 gramm volna. Talán pirit, a vas és a kén vegyülete, amelyet bolondok aranyának is hívnak."
    }
   },
   {
    "q": {
     "en": "At room temperature a magnet strongly attracts a piece of a pure element. Which three elements can it be?",
     "hu": "Szobahőmérsékleten a mágnes erősen vonz egy tiszta elemből álló darabot. Melyik három elem lehet?"
    },
    "a": {
     "en": "Iron, cobalt or nickel.",
     "hu": "Vas, kobalt vagy nikkel."
    }
   },
   {
    "q": {
     "en": "Why do we usually need more than one property?",
     "hu": "Miért kell többnyire több tulajdonság?"
    },
    "a": {
     "en": "Because many elements share a property: most metals are silvery, for example. Each further property rules out more of them, until often only one is left. An alloy or a coating can still mislead you.",
     "hu": "Mert sok elemnek közös egy-egy tulajdonsága: a legtöbb fém például ezüstös. Minden további tulajdonság kizár közülük néhányat, míg gyakran csak egy marad. Egy ötvözet vagy egy bevonat azért így is megtéveszthet."
    }
   }
  ]
 },
 {
  "id": "body",
  "lv": 1,
  "en": "What are you made of, and what is the Earth?",
  "hu": "Miből van a tested, és miből a Föld?",
  "pre": [
   "Why do atoms join together?"
  ],
  "steps": [
   {
    "h": "#oxygen&view=life",
    "en": "Most of you is four elements: oxygen, carbon, hydrogen and nitrogen make up about 96% of your body mass. Oxygen alone is about 65%, because more than half of you is water, H₂O.[1] Carbon, about 18%, is the backbone of the rest: proteins, fats, sugars.",
    "hu": "A tested nagy része négy elem: az oxigén, a szén, a hidrogén és a nitrogén a tömeged kb. 96%-a. Az oxigén egymaga nagyjából 65%, mert több mint a feled víz, H₂O.[1] A szén, nagyjából 18%, a többi anyag váza: a fehérjéké, a zsíroké, a cukroké.",
    "src": [
     "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-1-elements-and-atoms-the-building-blocks-of-matter"
    ]
   },
   {
    "h": "#hydrogen&view=life",
    "en": "Count atoms instead of weighing them, and the order changes. Now hydrogen leads: about 63 of every 100 atoms in you are hydrogen,[1] although it is only about a tenth of your mass.[2] Hydrogen atoms are the lightest of all. A share by mass and a share by number are two different things.",
    "hu": "Ha az atomokat nem mérjük, hanem megszámoljuk, más lesz a sorrend. Most a hidrogén vezet: minden 100 atomodból nagyjából 63 hidrogén,[1] pedig a tömegednek csak kb. a tizede.[2] A hidrogénatom a legkönnyebb. A tömeg szerinti és a darabszám szerinti arány két különböző dolog.",
    "src": [
     "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=105403",
     "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-1-elements-and-atoms-the-building-blocks-of-matter"
    ],
    "fig": "hundred"
   },
   {
    "h": "#calcium&view=life",
    "en": "Next come the minerals. An adult carries about one kilogram of calcium,[1] nearly all of it in the bones and teeth,[2] together with phosphorus. Sodium, potassium and chlorine are in the body as ions, charged atoms. They help to carry the signals of your nerves.[3]",
    "hu": "Ezután jönnek az ásványi anyagok. Egy felnőttben nagyjából egy kilogramm kalcium van,[1] szinte mind a csontokban és a fogakban,[2] a foszforral együtt. A nátrium, a kálium és a klór ionként, vagyis töltéssel rendelkező atomként van a testben. Segítenek továbbítani az idegek jeleit.[3]",
    "src": [
     "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-1-elements-and-atoms-the-building-blocks-of-matter",
     "https://lpi.oregonstate.edu/mic/minerals/calcium",
     "https://www.ncbi.nlm.nih.gov/books/NBK10857/"
    ]
   },
   {
    "h": "#iron&view=life",
    "en": "Some elements are needed only in traces, but without them you would be ill. An adult has three to four grams of iron, as much as a small nail. Most of it sits in the red part of the blood and carries the oxygen you breathe in.[1] The thyroid gland needs iodine; that is why it is often added to salt.[2]",
    "hu": "Van, amiből csak nyomnyi kell, de nélküle megbetegednél. Egy felnőttben három-négy gramm vas van, annyi, mint egy kis szög. Nagy része a vér vörös részében ül, és a belélegzett oxigént szállítja.[1] A jód a pajzsmirigynek kell; ezért adják gyakran a konyhasóhoz.[2]",
    "src": [
     "https://www.ncbi.nlm.nih.gov/books/NBK540969/",
     "https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/"
    ]
   },
   {
    "h": "#silicon&view=crust",
    "en": "Now look under your feet. In the Earth's crust oxygen leads again, with 46%, but its partner is silicon, 28%. Joined together they make up quartz, sand and most rocks. Aluminium (8%) and iron (almost 6%) follow.[1] So the oxygen in a stone is not a gas: it is bound in a compound.",
    "hu": "Most nézz a lábad alá. A földkéregben is az oxigén vezet, 46%-kal, de a társa a szilícium, 28%-kal. Együtt adják a kvarcot, a homokot és a legtöbb kőzetet. Az alumínium (8%) és a vas (majdnem 6%) következik.[1] A kőben tehát az oxigén nem gáz: vegyületben van megkötve.",
    "src": [
     "https://education.jlab.org/glossary/abund_ele.html"
    ]
   },
   {
    "h": "#carbon&view=crust",
    "en": "Compare the two. Carbon is about 18% of you, but only 200 grams in every tonne of the crust.[1] Living things collect it: plants take carbon dioxide from the air and build it in, and animals eat the plants.[2] Nearly all the carbon in you was once carbon dioxide in the air or in water.",
    "hu": "Hasonlítsd össze a kettőt. A szén a tömeged nagyjából 18%-a, a földkéregnek viszont minden tonnájában csak 200 gramm van belőle.[1] Az élőlények összegyűjtik: a növények a levegő szén-dioxidjából veszik fel, és beépítik magukba, az állatok pedig megeszik a növényeket.[2] A benned lévő szén szinte mind szén-dioxid volt egykor, a levegőben vagy a vízben.",
    "src": [
     "https://www.worldatlas.com/science/the-most-abundant-elements-in-the-earth-s-crust.html",
     "https://science.nasa.gov/earth/earth-observatory/the-carbon-cycle/"
    ]
   },
   {
    "h": "#iron&view=crust",
    "en": "The crust is only the Earth's thin skin. For the whole Earth the leader is iron, about a third of its mass.[1] When the young Earth was molten, much of the heavy iron sank to the middle and formed the core.[2] Nobody has been there: we know it from earthquake waves, from the Earth's mass and from meteorites.[3]",
    "hu": "A kéreg csak a Föld vékony héja. Az egész Földben a vas vezet, a tömegének nagyjából harmada.[1] Amikor a fiatal Föld olvadt volt, a nehéz vas nagy része középre süllyedt, és létrejött a mag.[2] Oda még senki nem jutott el: a földrengéshullámokból, a Föld tömegéből és a meteoritokból tudjuk.[3]",
    "src": [
     "https://www.knowledgedoor.com/2/elements_handbook/element_abundances_in_the_bulk_earth.html",
     "https://www.usgs.gov/media/audio/what-do-we-know-about-interior-earth",
     "https://www.astronomy.com/science/how-do-we-know-whats-deep-inside-earth/"
    ]
   },
   {
    "h": "#gold&view=crust",
    "en": "Rare elements are worth a search. A tonne of average rock holds only about 4 milligrams of gold.[1] Mines work where nature has collected it, and even there a few grams in a tonne are often enough. A tonne of old mobile phones can hold more gold than a tonne of ore,[2] so recycling pays.",
    "hu": "A ritka elemeket érdemes keresni. Egy tonna átlagos kőzetben csak nagyjából 4 milligramm arany van.[1] Bányát ott nyitnak, ahol a természet összegyűjtötte, és sokszor ott is elég tonnánként néhány gramm. Egy tonna régi mobiltelefonban több arany lehet, mint egy tonna ércben,[2] ezért megéri újrahasznosítani.",
    "src": [
     "https://www.worldatlas.com/science/the-most-abundant-elements-in-the-earth-s-crust.html",
     "https://www.eurekalert.org/multimedia/803382"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Which element makes up the largest part of your body mass, and why?",
     "hu": "Melyik elem adja a tested tömegének legnagyobb részét, és miért?"
    },
    "a": {
     "en": "Oxygen, about 65%: more than half of the body is water, and most of the mass of water is oxygen.",
     "hu": "Az oxigén, nagyjából 65%-ot: a test több mint fele víz, a víz tömegének nagy része pedig oxigén."
    }
   },
   {
    "q": {
     "en": "Which atoms are the most numerous in you?",
     "hu": "Melyik atomból van benned a legtöbb?"
    },
    "a": {
     "en": "Hydrogen atoms. They are so light that they still make up only about a tenth of the mass.",
     "hu": "Hidrogénatomból. Ezek olyan könnyűek, hogy a tömegnek mégis csak kb. a tizedét adják."
    }
   },
   {
    "q": {
     "en": "Which two elements make up most of a grain of quartz, the most common kind of sand?",
     "hu": "Melyik két elemből áll főleg egy kvarcszem, a leggyakoribb homok?"
    },
    "a": {
     "en": "Silicon and oxygen.",
     "hu": "Szilíciumból és oxigénből."
    }
   },
   {
    "q": {
     "en": "Iron is under 6% of the crust but about a third of the whole Earth. Where is the rest?",
     "hu": "A vas a kéregnek kevesebb mint 6%-a, az egész Földnek viszont nagyjából harmada. Hol van a többi?"
    },
    "a": {
     "en": "Mostly in the core, in the middle of the Earth.",
     "hu": "Főleg a magban, a Föld közepén."
    }
   }
  ]
 },
 {
  "id": "origin",
  "lv": 1,
  "en": "Where the elements come from",
  "hu": "Honnan származnak az elemek?",
  "pre": [
   "What is an atom like?"
  ],
  "steps": [
   {
    "h": "#view=org",
    "en": "Coloured by where the elements of our Solar System came from. Nearly all the hydrogen, most of the helium and a little lithium date from the Big Bang, the birth of the universe 13.8 billion years ago. Most other elements up to iron were made later in stars, by joining light atomic nuclei into heavier ones.[1] This is called fusion. The elements heavier than iron mostly came about in another way, as you will see.",
    "hu": "A színek azt mutatják, honnan származnak a Naprendszer elemei. Szinte az összes hidrogén, a hélium nagy része és egy kevés lítium az ősrobbanásból, a világegyetem 13,8 milliárd évvel ezelőtti születéséből való. A vasig terjedő többi elem nagy része később, csillagokban készült, könnyű atommagok egyesítésével nehezebbekké.[1] Ezt magfúziónak hívjuk. A vasnál nehezebb elemek többnyire másképp jöttek létre, erről is lesz szó.",
    "src": [
     "https://astronomy.com/science/cosmic-ingredients-how-the-universe-forges-elements"
    ]
   },
   {
    "h": "#hydrogen&view=story",
    "en": "Every element has a story. Its first chapter, Birth, tells where it was made. The timeline at the top shows when each source got going after the Big Bang, and the little mark shows when the Sun and the Earth were born.",
    "hu": "Minden elemnek van sztorija. Az első fejezet, a Születés, azt mondja el, hol készült. A felső idővonal azt mutatja, mikor indult be az ősrobbanás után az egyes források működése, a kis jel pedig azt, mikor született a Nap és a Föld."
   },
   {
    "h": "#iron&view=story",
    "en": "Iron is the end of the line: fusing it gives a star no more energy. Most elements up to iron are made inside stars and spread through space when the stars shed their outer layers or explode. Our Solar System formed from such scattered gas and dust, so the iron in your blood is older than the Sun.[1]",
    "hu": "A vas a végállomás: egyesítése már nem ad energiát a csillagnak. A vasig terjedő elemek többsége csillagok belsejében készül, és akkor szóródik szét az űrben, amikor a csillagok ledobják külső rétegeiket vagy felrobbannak. A Naprendszer ilyen szétszórt gázból és porból jött létre, ezért a véredben lévő vas idősebb a Napnál.[1]",
    "src": [
     "https://www.pbs.org/wgbh/nova/article/star-in-you"
    ]
   },
   {
    "h": "#gold&view=story",
    "en": "Heavier elements are built by capturing neutrons, the particles without electric charge in atomic nuclei: slowly in ageing stars, or quickly in rare events such as neutron star mergers.[1] Most of our gold, by one estimate about 94%, comes from the quick kind.[2]",
    "hu": "A nehezebb elemek neutronok, az atommag elektromos töltés nélküli részecskéi befogásával épülnek fel: lassan öregedő csillagokban, vagy gyorsan ritka eseményekben, például neutroncsillagok összeolvadásakor.[1] Aranyunk nagy része, egy becslés szerint mintegy 94%-a a gyors fajtából származik.[2]",
    "src": [
     "https://www.astronomy.com/?p=167003",
     "https://arxiv.org/pdf/1911.02545"
    ]
   },
   {
    "h": "#view=org",
    "en": "Look at the right end of the bottom row and the end of row 7: there the colour for elements made by people takes over. They come from reactors and particle accelerators.[1]",
    "hu": "Nézd meg az alsó sor jobb végét és a 7. sor végét: ott az ember által előállított elemek színe veszi át a helyet. Ezek reaktorokból és részecskegyorsítókból származnak.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Is the iron in your blood older than the Sun?",
     "hu": "Idősebb a véredben lévő vas a Napnál?"
    },
    "a": {
     "en": "Yes. It was made in stars that died before the Solar System formed, about 4.6 billion years ago.",
     "hu": "Igen. Olyan csillagokban készült, amelyek még a Naprendszer kialakulása, nagyjából 4,6 milliárd éve előtt elpusztultak."
    }
   },
   {
    "q": {
     "en": "Which elements come straight from the Big Bang?",
     "hu": "Mely elemek származnak egyenesen az ősrobbanásból?"
    },
    "a": {
     "en": "Hydrogen, most of the helium and a little lithium.",
     "hu": "A hidrogén, a hélium nagy része és egy kevés lítium."
    }
   },
   {
    "q": {
     "en": "Why can stars not make gold by ordinary fusion?",
     "hu": "Miért nem tudnak a csillagok közönséges magfúzióval aranyat előállítani?"
    },
    "a": {
     "en": "Beyond the iron region, building much heavier nuclei by fusion gives the star no net energy, so its lasting, energy-giving fusion stops there. Heavier nuclei are mostly built by capturing neutrons.",
     "hu": "A vas tájékán túl a jóval nehezebb atommagok fúzióval való felépítése már nem ad nettó energiát a csillagnak, ezért tartós, energiatermelő fúziója ott véget ér. A nehezebb atommagok főként neutronbefogással épülnek fel."
    }
   }
  ]
 },
 {
  "id": "disc",
  "lv": 1,
  "en": "Discovering the elements",
  "hu": "Az elemek felfedezése",
  "pre": [
   "How to read the table"
  ],
  "steps": [
   {
    "h": "#view=year&year=1700",
    "en": "By 1700 only 12 elements were known. Most had been used since ancient times: gold, silver, copper, iron, lead, tin, mercury, carbon and sulfur. Drag the slider to move through the years.",
    "hu": "1700-ra csak 12 elemet ismertek. A legtöbbet már az ókor óta használták: aranyat, ezüstöt, rezet, vasat, ólmot, ónt, higanyt, szenet és ként. Húzd el a csúszkát, és haladj végig az éveken."
   },
   {
    "h": "#view=year&year=1800",
    "en": "By 1800 there were 33. Chemistry had become an experimental science: oxygen, hydrogen and nitrogen were found in the 1700s,[1,2,3] and many metals were separated from their ores.",
    "hu": "1800-ra már 33 volt. A kémia kísérleti tudománnyá vált: az oxigént, a hidrogént és a nitrogént az 1700-as években fedezték fel,[1,2,3] és sok fémet választottak le az ércéből.",
    "src": [
     "https://ciaaw.org/oxygen.htm",
     "https://ciaaw.org/hydrogen.htm",
     "https://ciaaw.org/nitrogen.htm"
    ]
   },
   {
    "h": "#view=year&year=1869",
    "en": "In 1869, when Dmitri Mendeleev arranged the known elements into a table, there were 63. He left gaps where the pattern said an element should be, and predicted its properties.[1] Gallium (1875) and germanium (1886) filled two of them.[1]",
    "hu": "1869-ben, amikor Dmitrij Mengyelejev táblázatba rendezte az ismert elemeket, 63 volt belőlük. Ahol a minta szerint egy elemnek kellett volna lennie, ott hézagot hagyott, és megjósolta a tulajdonságait.[1] Ezek közül kettőt a gallium (1875) és a germánium (1886) töltött ki.[1]",
    "src": [
     "https://periodic-table.rsc.org/about"
    ]
   },
   {
    "h": "#view=year&year=1950",
    "en": "By 1950 there were 98. Nuclear physics made it possible to create elements that hardly occur in nature, from technetium to californium.[1]",
    "hu": "1950-re 98 lett. A magfizika lehetővé tette olyan elemek előállítását, amelyek a természetben alig fordulnak elő, a technéciumtól a kaliforniumig.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy"
    ]
   },
   {
    "h": "#tellurium&view=story",
    "en": "Two elements have Hungarian links. Tellurium was found in 1782 by Franz-Joseph Müller von Reichenstein (Müller Ferenc) in an ore from Transylvania, and independently by Pál Kitaibel in 1789.[1] Hafnium was announced in 1923 by Dirk Coster and George de Hevesy (Hevesy György).[2] In the story, scroll to the chapter Through history.",
    "hu": "Két elemnek magyar vonatkozása van. A tellúrt 1782-ben Müller Ferenc (Franz-Joseph Müller von Reichenstein) találta meg egy erdélyi ércben, tőle függetlenül pedig Kitaibel Pál 1789-ben.[1] A hafnium felfedezését 1923-ban Dirk Coster és Hevesy György jelentette be.[2] A sztoriban görgess „A történelemben” fejezethez.",
    "src": [
     "https://ciaaw.org/tellurium.htm",
     "https://periodic-table.rsc.org/element/72/hafnium"
    ]
   },
   {
    "h": "#view=year&year=2026",
    "en": "Today all 118 places of the first seven rows are filled. The newest elements were made a few atoms at a time and named in 2016.[1]",
    "hu": "Ma az első hét sor mind a 118 helye betelt. A legújabb elemeket néhány atomonként állították elő, és 2016-ban kaptak nevet.[1]",
    "src": [
     "https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/"
    ]
   },
   {
    "h": "#oganesson&view=year&year=2026",
    "en": "Are people looking for more? Yes, but no new element has been found since 2010. Element 119 would open an eighth row. In Japan, RIKEN fired vanadium at curium to make it; in 2026 it ended this series for the time being and is planning the next step.[1] In Russia, the institute in Dubna began to fire titanium at berkelium in 2026.[2] In the USA, Berkeley Lab wants to make element 120 from titanium and californium.[3]",
    "hu": "Keresnek-e továbbiakat? Igen, de 2010 óta nem találtak új elemet. A 119-es elem nyitná a nyolcadik sort. Japánban a RIKEN vanádiumot lőtt kűriumra, hogy előállítsa; 2026-ban ezt a sorozatot egyelőre lezárta, és a folytatást tervezi.[1] Oroszországban a dubnai intézet 2026-ban kezdett titánt lőni berkéliumra.[2] Az Egyesült Államokban a Berkeley Lab titánból és kaliforniumból szeretné előállítani a 120-ast.[3]",
    "src": [
     "https://indico.gsi.de/event/23727/contributions/95308/attachments/54987/83923/TASCA26_abstract_Morimoto_v3.pdf",
     "https://jinrmag.jinr.ru/eng/2026/28/nb28.html",
     "https://newscenter.lbl.gov/2024/07/23/a-new-way-to-make-element-116-opens-the-door-to-heavier-atoms/"
    ]
   },
   {
    "h": "#oganesson&view=year&year=2026",
    "en": "Why is it so hard? The calcium beam that made the last elements would need targets heavier than californium, and those decay too quickly to be of use.[1] With heavier beams, two nuclei very rarely join and stay together, so one atom can take years.[1] Scientists also want to learn where the table ends: at some point a nucleus with too many protons can no longer hold together.",
    "hu": "Miért ilyen nehéz? A legutóbbi elemeket előállító kalciumnyalábhoz a kaliforniumnál nehezebb céltárgy kellene, az pedig túl gyorsan elbomlik.[1] Nehezebb nyalábokkal nagyon ritka, hogy a két atommag egyesül és együtt is marad, így egyetlen atomra évekig várhatnak.[1] A kutatók azt is szeretnék megtudni, hol ér véget a táblázat: egy ponton túl a túl sok protont tartalmazó atommag már nem tud egyben maradni.",
    "src": [
     "https://newscenter.lbl.gov/2024/07/23/a-new-way-to-make-element-116-opens-the-door-to-heavier-atoms/"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "How many elements did Mendeleev know in 1869?",
     "hu": "Hány elemet ismert Mengyelejev 1869-ben?"
    },
    "a": {
     "en": "63.",
     "hu": "63-at."
    }
   },
   {
    "q": {
     "en": "Why did Mendeleev leave gaps in his table?",
     "hu": "Miért hagyott hézagokat Mengyelejev a táblázatában?"
    },
    "a": {
     "en": "The pattern showed that some elements were still missing. He predicted their properties, and gallium and germanium later matched them.",
     "hu": "A minta megmutatta, hogy néhány elem még hiányzik. Megjósolta a tulajdonságaikat, és a gallium meg a germánium később meg is felelt nekik."
    }
   },
   {
    "q": {
     "en": "Why has no new element been found since 2010?",
     "hu": "Miért nem találtak 2010 óta új elemet?"
    },
    "a": {
     "en": "The calcium beam that made the heaviest elements would need targets heavier than any that can be made in usable amounts. Heavier beams, such as titanium on californium, fuse far less often, so experiments can run for years.",
     "hu": "A legnehezebb elemeket előállító kalciumnyalábhoz olyan nehéz céltárgy kellene, amilyet használható mennyiségben nem lehet előállítani. A nehezebb nyalábok, például a titán a kaliforniumon, sokkal ritkábban olvadnak össze, ezért a kísérletek évekig tarthatnak."
    }
   },
   {
    "q": {
     "en": "Which element was discovered with the help of a Hungarian chemist in 1923?",
     "hu": "Melyik elemet fedezték fel 1923-ban egy magyar vegyész közreműködésével?"
    },
    "a": {
     "en": "Hafnium, by George de Hevesy and Dirk Coster.",
     "hu": "A hafniumot, Hevesy György és Dirk Coster."
    }
   }
  ]
 },
 {
  "id": "atomhist",
  "lv": 2,
  "th": "Atom and bond",
  "en": "How we came to know the atom",
  "hu": "Hogyan ismertük meg az atomot?",
  "pre": [
   "What is an atom like?"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "en": "About 2,400 years ago the Greek thinkers Leucippus and Democritus argued that matter cannot be cut up for ever: in the end you reach tiny pieces that cannot be divided, which they called atoms, from the Greek for uncuttable.[1] It was a philosophical idea: more than two thousand years passed before chemists found ways to test ideas about atoms.",
    "hu": "Nagyjából 2400 éve a görög Leukipposz és Démokritosz úgy érvelt, hogy az anyagot nem lehet a végtelenségig darabolni: végül olyan parányi részekhez jutunk, amelyek tovább nem oszthatók. Ezeket atomnak nevezték, a görög „oszthatatlan” szóból.[1] Ez filozófiai elképzelés volt: több mint kétezer év telt el, mire a vegyészek kísérletekkel is vizsgálni tudták az atomokról alkotott elképzeléseket.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory"
    ]
   },
   {
    "h": "#view=mass&level=core",
    "en": "In the early 1800s John Dalton turned the idea into chemistry. He thought that every element is made of its own kind of atom, all alike, and that atoms join in simple whole-number ratios to make compounds.[1] He could not weigh a single atom, so he compared the masses in which elements combine and, with guessed formulas, worked out how heavy their atoms are compared with hydrogen.[2] Today we know that atoms of one element can differ in mass (these are isotopes),[3] and the scale is fixed by carbon-12 = 12. This view colours the elements by that relative atomic mass. How the right formulas were found is told in the tour “Atoms on the scales: how do we know water is H₂O?”.",
    "hu": "Az 1800-as évek elején John Dalton kémiai mérésekre alapozott atomelméletet alkotott ebből a gondolatból. Úgy vélte, hogy minden elem a saját fajta atomjaiból áll, ezek egyformák, és a vegyületekben egyszerű egész számú arányban kapcsolódnak.[1] Egyetlen atomot nem tudott lemérni, ezért összehasonlította, milyen tömegarányban egyesülnek az elemek, és feltételezett képletek segítségével megbecsülte, hányszor nehezebbek az atomjaik a hidrogénénél.[2] Ma már tudjuk, hogy egy elem atomjai eltérő tömegűek is lehetnek (ezek az izotópok),[3] a skálát pedig a szén-12 = 12 rögzíti. Ez a nézet a relatív atomtömeg szerint színezi az elemeket. Hogy a helyes képleteket hogyan találták meg, azt az „Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?” túra meséli el.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory",
     "https://web.lemoyne.edu/Giunta/classicalcs/daltonnote.html",
     "https://openstax.org/books/chemistry-2e/pages/2-2-evolution-of-atomic-theory"
    ],
    "go": [
     [
      "weights",
      "Atoms on the scales: how do we know water is H₂O?",
      "Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?"
     ]
    ]
   },
   {
    "h": "#view=cat&level=core",
    "en": "In 1897 J. J. Thomson found that atoms are not uncuttable after all: every kind of atom can give off the same tiny, negatively charged particle, the electron. Since atoms are neutral overall, he pictured the electrons sitting in a ball of spread-out positive charge, like raisins in a pudding.[1]",
    "hu": "1897-ben J. J. Thomson rájött, hogy az atom mégsem oszthatatlan: minden atomból ugyanaz a parányi, negatív töltésű részecske, az elektron léphet ki. Mivel az atom kifelé semleges, Thomson úgy képzelte, hogy az elektronok egy szétterülő pozitív töltésű gömbben ülnek, mint mazsolák a pudingban.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-2-evolution-of-atomic-theory"
    ]
   },
   {
    "h": "#gold&view=look&t=298&level=core",
    "en": "Around 1909, in Ernest Rutherford's laboratory, Hans Geiger and Ernest Marsden fired fast alpha particles, the positively charged nuclei of helium atoms, at a very thin gold foil. Almost all went straight through, but a few bounced back, as if they had hit something tiny and heavy.[1] In 1911 Rutherford explained it: nearly all the mass and all the positive charge sit in a tiny nucleus, and the electrons move in the empty space around it. Today we know that a nucleus is ten thousand to a hundred thousand times narrower than its atom.[2] Its positive particles are protons; in 1932 James Chadwick found the neutrons beside them.[1]",
    "hu": "1909 körül Ernest Rutherford laboratóriumában Hans Geiger és Ernest Marsden gyors alfa-részecskéket, vagyis pozitív töltésű héliumatommagokat lőtt egy nagyon vékony aranyfóliára. Majdnem mind egyenesen átment, de néhány visszapattant, mintha valami parányi és nehéz dologba ütközött volna.[1] Rutherford 1911-ben megadta a magyarázatot: szinte az egész tömeg és az összes pozitív töltés egy parányi atommagban van, az elektronok pedig a körülötte lévő üres térben mozognak. Ma már tudjuk, hogy az atommag tízezerszer–százezerszer kisebb átmérőjű az atomnál.[2] A mag pozitív részecskéi a protonok; mellettük a neutronokat 1932-ben James Chadwick fedezte fel.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-2-evolution-of-atomic-theory",
     "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_(OpenStax)/01%3A_Structure_and_Bonding/1.01%3A_Atomic_Structure_-_The_Nucleus"
    ],
    "fig": "foil"
   },
   {
    "h": "#hydrogen&view=cat&level=core",
    "en": "Why do the electrons not simply fall into the nucleus? In 1913 Niels Bohr proposed that an electron can only move on certain allowed paths, each with a fixed energy, and on them it loses no energy. Each path stands for a shell. When the electron jumps down to a lower path, it gives out light of exactly the energy difference;[1] to jump up, it needs that much energy, from light of the right energy or from a collision. That is why glowing hydrogen gives off only certain sharp colours; in visible light we see just four strong lines.[2] The drawing in the panel shows hydrogen's single electron on the first shell.",
    "hu": "Miért nem zuhannak bele egyszerűen az elektronok az atommagba? Niels Bohr 1913-ban azt javasolta, hogy az elektron csak bizonyos megengedett pályákon mozoghat, mindegyiken meghatározott energiával, és ezeken nem veszít energiát. Minden pálya egy-egy héjnak felel meg. Ha az elektron alacsonyabb pályára ugrik, pontosan az energiakülönbségnek megfelelő fényt bocsát ki;[1] magasabbra ugráshoz ennyi energia kell: az atom megfelelő energiájú fényt nyelhet el, vagy ütközéskor juthat hozzá. Ezért ad az izzó hidrogén csak bizonyos éles színeket; a látható tartományban mindössze négy erős vonalat látunk.[2] A panel rajza a hidrogén egyetlen elektronját mutatja az első héjon.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model",
     "https://chemed.chem.purdue.edu/genchem/history/balmer.html"
    ]
   },
   {
    "h": "#hydrogen&view=cat&level=core",
    "en": "Bohr's picture explains a lot, but not everything: it works well only for atoms and ions with a single electron,[1] and electrons are not little planets on fixed tracks. From 1925 quantum mechanics replaced the paths with orbitals. An orbital describes the electron's state; the cloud drawn from it shows where the electron is likely to be found. The tour “Shells and subshells: how do we know?” shows how the shells were found to split; the orbitals themselves come in “Orbitals: the quantum atom”, at the advanced level.",
    "hu": "Bohr képe sok mindent megmagyaráz, de nem mindent: csak az egyetlen elektront tartalmazó atomokat és ionokat írja le jól,[1] és az elektronok nem rögzített pályán keringő kis bolygók. 1925-től a kvantummechanika a rögzített pályák helyett atompályákkal (orbitálokkal) írja le az elektront. Az atompálya az elektron állapotát írja le; a belőle rajzolt felhő azt mutatja, hol találhatjuk meg nagyobb eséllyel. A „Héjak és alhéjak: honnan tudjuk?” túra mutatja meg, hogyan derült ki, hogy a héjak tovább tagolódnak; magukról az atompályákról a haladó szintű „Atompályák: a kvantumos atom” túra szól.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model"
    ],
    "go": [
     [
      "shells",
      "Shells and subshells: how do we know?",
      "Héjak és alhéjak: honnan tudjuk?"
     ],
     [
      "orbitals",
      "Orbitals: the quantum atom",
      "Atompályák: a kvantumos atom"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What did the gold foil experiment show?",
     "hu": "Mit mutatott ki az aranyfóliás kísérlet?"
    },
    "a": {
     "en": "That an atom is mostly empty: nearly all its mass and positive charge sit in a tiny nucleus.",
     "hu": "Hogy az atom nagyrészt üres: szinte az egész tömege és pozitív töltése egy parányi atommagban van."
    }
   },
   {
    "q": {
     "en": "Why does glowing hydrogen give off only certain colours?",
     "hu": "Miért csak bizonyos színeket bocsát ki az izzó hidrogén?"
    },
    "a": {
     "en": "Its electron can only have certain energies. When it drops to a lower one, the light it gives out carries exactly the energy difference, so only certain sharp lines appear; four strong ones are visible.",
     "hu": "Elektronjának csak bizonyos energiái lehetnek. Amikor alacsonyabb szintre ugrik, a kibocsátott fény energiája pontosan a két szint különbsége, ezért csak bizonyos éles vonalak jelennek meg; ebből négy erős vonal látható."
    }
   },
   {
    "q": {
     "en": "Why did physicists give up the idea of electrons circling like planets?",
     "hu": "Miért adták fel a fizikusok a bolygóként keringő elektronok képét?"
    },
    "a": {
     "en": "Bohr's picture works well only for a single electron. Quantum mechanics describes electrons with orbitals, which show where an electron is likely to be found.",
     "hu": "Bohr képe csak egyetlen elektronra működik jól. A kvantummechanika atompályákkal írja le az elektronokat, amelyek azt mutatják, hol találhatók meg nagyobb eséllyel."
    }
   }
  ]
 },
 {
  "id": "ions",
  "lv": 2,
  "th": "Atom and bond",
  "en": "Ions: atoms with a charge",
  "hu": "Ionok: töltéssel rendelkező atomok",
  "pre": [
   "Why do atoms join together?"
  ],
  "steps": [
   {
    "h": "#sodium&view=ion&level=core&charge=1",
    "en": "A sodium atom has 11 protons and 11 electrons. It gives up its single outer electron easily; 10 electrons then face 11 protons, so one positive charge is left over.[1] This is the sodium ion, written Na⁺. In the panel, press + e⁻ to give the electron back and − e⁻ to take it away again.",
    "hu": "A nátriumatomban 11 proton és 11 elektron van. Egyetlen külső elektronját könnyen leadja; ekkor 10 elektron áll szemben 11 protonnal, és marad egy pozitív töltés.[1] Ez a nátriumion, a jele Na⁺. A panelen a + e⁻ gombbal visszaadhatod az elektront, a − e⁻ gombbal újra elveheted.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds"
    ]
   },
   {
    "h": "#chlorine&view=ion&level=core&charge=-1",
    "en": "Chlorine goes the other way. It has seven outer electrons and takes up one more: 18 electrons against 17 protons make the chloride ion, Cl⁻. Metals usually form positive ions and nonmetals negative ones.[1] The names of simple negative ions change their ending: chlorine gives chloride, oxygen oxide, sulfur sulfide.[2]",
    "hu": "A klór fordítva viselkedik. Hét külső elektronja van, és felvesz még egyet: 17 protonra 18 elektron jut, ez a kloridion, Cl⁻. A fémekből többnyire pozitív, a nemfémekből negatív ion lesz.[1] Az egyszerű negatív ionok nevének más a végződése: a klórból klorid, az oxigénből oxid, a kénből szulfid lesz.[2]",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds",
     "https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature"
    ]
   },
   {
    "h": "#magnesium&view=ion&level=core&charge=2",
    "en": "How large is the charge? In the main groups the outer electrons usually tell. Magnesium gives up two and becomes Mg²⁺, aluminium three, Al³⁺. Oxygen is two short of eight and becomes O²⁻.[1] The next electron would have to come out of a full inner shell, and that takes several times more energy,[2] so Mg³⁺ does not form in chemistry.",
    "hu": "Mekkora a töltés? A főcsoportokban ezt többnyire a külső elektronok megmondják. A magnézium kettőt ad le, Mg²⁺ lesz belőle, az alumínium hármat, ebből lesz az Al³⁺. Az oxigénnek kettő hiányzik a nyolchoz, ezért O²⁻.[1] A következő elektront már egy betelt belső héjról kellene elvenni, ehhez többszörös energia kell,[2] ezért Mg³⁺ a kémiában nem képződik.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds",
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/01%3A_Atoms_and_Electronic_Structure/1.12%3A_Ionization_Energy"
    ]
   },
   {
    "h": "#calcium&view=ion&level=core&charge=2",
    "en": "The charges give the formula. A compound of ions is neutral as a whole, so the charges have to balance. One Na⁺ goes with one Cl⁻: NaCl. One Ca²⁺ needs two Cl⁻: CaCl₂. One O²⁻ needs two Na⁺: Na₂O. For Al³⁺ and O²⁻ the smallest match is two and three, because 2 × 3 = 3 × 2: Al₂O₃.[1]",
    "hu": "A töltésekből adódik a képlet. Az ionokból álló vegyület kifelé semleges, ezért a töltéseknek ki kell egyenlíteniük egymást. Egy Na⁺-hoz egy Cl⁻ tartozik: NaCl. Egy Ca²⁺-hoz két Cl⁻ kell: CaCl₂. Egy O²⁻-hoz két Na⁺: Na₂O. Az Al³⁺ és az O²⁻ esetében kettő és három a legkisebb egyezés, mert 2 × 3 = 3 × 2: Al₂O₃.[1]",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds"
    ],
    "fig": "neutral"
   },
   {
    "h": "#sodium&view=ion&level=core&charge=1",
    "en": "Na⁺ has ten electrons, exactly as many as neon. So do O²⁻, F⁻, Mg²⁺ and Al³⁺; the table marks such partners with a green frame. With the same electrons, the nucleus with more protons pulls harder, and the ion is smaller:[1] from O²⁻ (8 protons, 140 pm) through Na⁺ (11 protons, 102 pm) to Al³⁺ (13 protons, 54 pm). (1 pm, a picometre, is a billionth of a millimetre.)",
    "hu": "A Na⁺-nak tíz elektronja van, pontosan annyi, mint a neonnak. Ugyanennyi van az O²⁻-nak, az F⁻-nak, az Mg²⁺-nak és az Al³⁺-nak; a táblázat zöld kerettel jelöli az ilyen társakat. Azonos elektronszámnál a több protont tartalmazó mag erősebben húz, és az ion kisebb:[1] az O²⁻-tól (8 proton, 140 pm) a Na⁺-on át (11 proton, 102 pm) az Al³⁺-ig (13 proton, 54 pm). (1 pm, pikométer, a milliméter milliárdod része.)",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#view=scat&level=core&question=9",
    "en": "How does the size change when an atom becomes an ion? Metals give up their outer electrons, often the whole outer shell, and shrink a lot: they lie below the dashed line. In many nonmetals the extra electron pushes the others away, and the electron cloud swells:[1] they lie above it. The two radii are measured in different ways, so look at the direction, not at the exact difference.",
    "hu": "Hogyan változik a méret, ha az atomból ion lesz? A fémek leadják a külső elektronjaikat, gyakran az egész külső héjat, és jócskán összemennek: ezek a szaggatott vonal alatt vannak. Sok nemfémben a többletelektron taszítja a többit, és az elektronfelhő kitágul:[1] ezek a vonal fölött vannak. A kétféle sugarat másképp mérik, ezért az irányt figyeld, ne a pontos különbséget.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#iron&view=aq&level=core",
    "en": "Many transition metals form more than one ion. Iron forms Fe²⁺ and Fe³⁺, so their compounds are called iron(II) and iron(III).[1] Groups of atoms can carry a charge too: OH⁻ is hydroxide, NO₃⁻ nitrate, SO₄²⁻ sulfate, NH₄⁺ ammonium.[2] This view shows the colours of ions in water.",
    "hu": "Sok átmenetifém többféle iont is képez. A vasnak Fe²⁺ és Fe³⁺ ionja van, a vegyületeiket ezért hívjuk vas(II)- és vas(III)-vegyületnek.[1] Atomcsoportoknak is lehet töltésük: az OH⁻ a hidroxidion, a NO₃⁻ a nitrát-, az SO₄²⁻ a szulfát-, az NH₄⁺ az ammóniumion.[2] Ez a nézet az ionok színét mutatja vízben.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-7-chemical-nomenclature",
     "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What is the formula of the compound of magnesium and chlorine?",
     "hu": "Mi a magnézium és a klór vegyületének képlete?"
    },
    "a": {
     "en": "MgCl₂: one Mg²⁺ needs two Cl⁻.",
     "hu": "MgCl₂: egy Mg²⁺-hoz két Cl⁻ kell."
    }
   },
   {
    "q": {
     "en": "Which is larger, a sodium atom or a sodium ion?",
     "hu": "Melyik nagyobb, a nátriumatom vagy a nátriumion?"
    },
    "a": {
     "en": "The atom. The ion has lost its only outer-shell electron, and with it the whole outer shell.",
     "hu": "Az atom. Az ion elvesztette egyetlen külső elektronját, és vele együtt az egész külső héjat."
    }
   },
   {
    "q": {
     "en": "Which is larger, a chlorine atom or a chloride ion?",
     "hu": "Melyik nagyobb, a klóratom vagy a kloridion?"
    },
    "a": {
     "en": "The chloride ion: the extra electron makes the electrons push each other apart. The table gives 181 pm for the ion and 102 pm for the atom, but the two are measured in different ways, so the real growth is smaller than these numbers suggest.",
     "hu": "A kloridion: a plusz elektron miatt az elektronok jobban taszítják egymást. A táblázatban az ion 181 pm, az atom 102 pm, de a kettőt másképp mérik, ezért a valódi növekedés kisebb, mint amennyit ezek a számok sugallnak."
    }
   },
   {
    "q": {
     "en": "Which is larger, F⁻ or Na⁺? Both have 10 electrons.",
     "hu": "Melyik nagyobb, az F⁻ vagy a Na⁺? Mindkettőnek 10 elektronja van."
    },
    "a": {
     "en": "F⁻: its nucleus has only 9 protons, Na⁺ has 11, which pull the same electrons closer.",
     "hu": "Az F⁻: a magjában csak 9 proton van, a Na⁺-éban 11, amelyek közelebb húzzák ugyanazokat az elektronokat."
    }
   },
   {
    "q": {
     "en": "Argon has 18 electrons. Name two ions with that many.",
     "hu": "Az argonatomnak 18 elektronja van. Nevezz meg két ugyanennyi elektront tartalmazó iont!"
    },
    "a": {
     "en": "For example Cl⁻ (17 + 1) and Ca²⁺ (20 − 2); S²⁻ and K⁺ also work.",
     "hu": "Például a Cl⁻ (17 + 1) és a Ca²⁺ (20 − 2); az S²⁻ és a K⁺ is jó."
    }
   }
  ]
 },
 {
  "id": "octet",
  "lv": 2,
  "th": "Atom and bond",
  "en": "The octet rule and its limits",
  "hu": "Az oktettszabály és határai",
  "pre": [
   "Ions: atoms with a charge"
  ],
  "steps": [
   {
    "h": "#neon&view=lewis&level=core",
    "en": "The familiar noble gases hardly react, and all of them have eight electrons in their outer shell (helium has two, because its only shell holds no more). In 1916 Walther Kossel explained bonding by electron transfer and Gilbert N. Lewis by shared electron pairs: both ways, atoms reach such an arrangement.[1] Irving Langmuir called this the octet rule in 1919.[2] It is a rule of thumb, not a law. This view draws the outer electrons as dots around the symbol: these are Lewis symbols.",
    "hu": "A jól ismert nemesgázok alig reagálnak, és mindegyiknek nyolc elektron van a külső héján (a héliumnak kettő, mert az egyetlen héján több nem fér el). 1916-ban Walther Kossel elektronátadással, Gilbert N. Lewis közös elektronpárokkal magyarázta a kötést: az atomok mindkét úton ilyen elrendeződést érnek el.[1] Irving Langmuir 1919-ben ezt oktettszabálynak nevezte.[2] Ökölszabály, nem törvény. Ez a nézet a külső elektronokat pontokkal rajzolja a vegyjel köré: ezek a Lewis-jelek.",
    "src": [
     "https://www.chemistryworld.com/feature/the-bonds-that-bind/9277.article",
     "https://homepages.uc.edu/~jensenwb/reprints/025.%20Octet%20Rule.pdf"
    ]
   },
   {
    "h": "#sodium&view=lewis&level=core",
    "en": "Giving and taking you already know from the tour on ions. Sodium's single dot moves over to chlorine's seven. Na⁺ is left with a full shell of eight, like neon, and Cl⁻ now has eight too, like argon. In the same way calcium gives its two dots away, and oxygen takes two.[1]",
    "hu": "Az adást és a vételt már ismered az ionokról szóló túrából. A nátrium egyetlen pontja átkerül a klór hét pontja mellé. A Na⁺-nak így nyolcas, betelt héja marad, mint a neonnak, és a Cl⁻-nak is nyolc külső elektronja lesz, mint az argonnak. Ugyanígy a kalcium két pontot ad le, az oxigén kettőt vesz fel.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ],
    "go": [
     [
      "ions",
      "tour on ions",
      "ionokról szóló túrából"
     ]
    ]
   },
   {
    "h": "#nitrogen&view=lewis&level=core",
    "en": "Sharing: in a covalent bond two atoms share a pair of electrons, and each counts both. Nitrogen has five outer electrons and is three short of eight, so it forms three bonds; oxygen forms two, fluorine one, carbon four. For hydrogen two electrons are enough.[1] The panel draws ammonia, NH₃, in Lewis's way: lines are shared pairs, two dots an unshared (lone) pair.",
    "hu": "Osztozás: a kovalens kötésben két atom egy elektronpáron osztozik, és mindkettő beszámítja mindkét elektront. A nitrogénnek öt külső elektronja van, három hiányzik a nyolchoz, ezért három kötést létesít; az oxigén kettőt, a fluor egyet, a szén négyet. A hidrogénnek két elektron is elég.[1] A panel Lewis módján rajzolja le az ammóniát, NH₃: a vonal közös elektronpár, a két pont nemkötő elektronpár.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ]
   },
   {
    "h": "#oxygen&view=lewis&level=core",
    "en": "Two atoms can share more than one pair. In O₂ two oxygen atoms share two pairs: a double bond, O=O. In N₂ two nitrogen atoms share three: a triple bond, N≡N, one of the strongest there is, which is why the nitrogen in the air reacts so little. In carbon dioxide the carbon has a double bond to each oxygen, O=C=O.[1]",
    "hu": "Két atom több elektronpáron is osztozhat. Az O₂-ben két oxigénatom két páron osztozik: ez kettős kötés, O=O. A N₂-ben két nitrogénatom hármon: ez hármas kötés, N≡N, az egyik legerősebb kötés, ezért reagál olyan nehezen a levegő nitrogénje. A szén-dioxidban a szén mindkét oxigénhez kettős kötéssel kapcsolódik: O=C=O.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ],
    "fig": "multi"
   },
   {
    "h": "#boron&view=lewis&level=core",
    "en": "The first limit: too few electrons. In boron trifluoride, BF₃, boron has only six electrons around it. Such a molecule readily accepts an electron pair: when BF₃ meets ammonia, the ammonia supplies both electrons of a new B–N bond.[1] Molecules with an odd number of electrons, such as nitrogen monoxide (NO), cannot give every atom eight.[1] The panel shows BF₃; the drawing counts electrons and is not meant to show the shape.",
    "hu": "Az első határ: túl kevés elektron. A bór-trifluoridban, a BF₃-ban a bór körül csak hat elektron van. Az ilyen molekula szívesen befogad egy elektronpárt: ha a BF₃ ammóniával találkozik, az új B–N kötés mindkét elektronját az ammónia adja.[1] A páratlan elektronszámú molekulák, például a nitrogén-monoxid (NO), nem adhatnak minden atomnak nyolcat.[1] A panel a BF₃-at mutatja; a rajz az elektronok számolását segíti, nem a molekula alakját mutatja.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ]
   },
   {
    "h": "#sulfur&view=lewis&level=core",
    "en": "The second limit: more than eight. In the Lewis drawing of sulfur hexafluoride, SF₆, we count twelve electrons around sulfur, in phosphorus pentachloride, PCl₅, ten around phosphorus. Such molecules occur from period 3 on, where the atoms are larger and more neighbours fit around them. The atoms of the second period, from carbon to fluorine, do not go beyond eight.[1] The panel draws SF₆ beside H₂S.",
    "hu": "A második határ: nyolcnál több. A kén-hexafluorid, az SF₆ Lewis-képletében tizenkét elektront számolunk a kén körül, a foszfor-pentakloridéban, a PCl₅-ében tízet a foszfor körül. Ilyen molekulák a 3. periódustól fordulnak elő, ahol az atomok nagyobbak, és több szomszéd fér el körülöttük. A 2. periódus atomjai, a széntől a fluorig, nem lépik túl a nyolcat.[1] A panel a H₂S mellett az SF₆-ot is lerajzolja.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ]
   },
   {
    "h": "#iron&view=ox&level=core",
    "en": "The third limit: transition metals. Iron forms Fe²⁺ and Fe³⁺, and neither has the arrangement of a noble gas.[1] In these metals inner electrons take part in bonding as well, so counting to eight does not help. The octet rule works best for the main groups, above all for carbon, nitrogen, oxygen and fluorine.[2]",
    "hu": "A harmadik határ: az átmenetifémek. A vasnak Fe²⁺ és Fe³⁺ ionja van, és egyiknek sincs nemesgáz-elektronszerkezete.[1] Ezekben a fémekben belső elektronok is részt vesznek a kötésben, ezért a nyolcig számolás nem segít. Az oktettszabály a főcsoportokra működik a legjobban, mindenekelőtt a szénre, a nitrogénre, az oxigénre és a fluorra.[2]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding",
     "https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "How many covalent bonds does nitrogen form in ammonia, and why?",
     "hu": "Hány kovalens kötést létesít a nitrogén az ammóniában, és miért?"
    },
    "a": {
     "en": "Three: nitrogen has five outer electrons, so three shared pairs bring it to eight.",
     "hu": "Hármat: a nitrogénnek öt külső elektronja van, így három közös elektronpárral éri el a nyolcat."
    }
   },
   {
    "q": {
     "en": "Why does BF₃ break the octet rule, and what does it do about it?",
     "hu": "Miért szegi meg a BF₃ az oktettszabályt, és mit tesz ez ellen?"
    },
    "a": {
     "en": "Boron has only three outer electrons, so with three bonds it has six. It readily accepts an electron pair, for example from ammonia.",
     "hu": "A bórnak csak három külső elektronja van, így három kötéssel is csak hat elektron veszi körül. Szívesen befogad egy elektronpárt, például az ammóniától."
    }
   },
   {
    "q": {
     "en": "How many electrons do the six single bonds put around sulfur in the Lewis drawing of SF₆?",
     "hu": "Hány elektron veszi körül a ként az SF₆ Lewis-képletében a hat egyszeres kötés révén?"
    },
    "a": {
     "en": "Twelve. The same drawing for oxygen would go beyond its octet, which second-period atoms do not do.",
     "hu": "Tizenkettő. Ugyanez a rajz az oxigénnél túllépné az oktettet, a 2. periódus atomjai pedig ezt nem teszik."
    }
   },
   {
    "q": {
     "en": "How many electron pairs do the two atoms of N₂ share, and why?",
     "hu": "Hány elektronpáron osztozik a N₂ két atomja, és miért?"
    },
    "a": {
     "en": "Three: each nitrogen has five outer electrons and is three short of eight.",
     "hu": "Hármon: mindkét nitrogénnek öt külső elektronja van, és három hiányzik a nyolchoz."
    }
   }
  ]
 },
 {
  "id": "bonds",
  "lv": 2,
  "th": "Atom and bond",
  "en": "Chemical bonds",
  "hu": "Kémiai kötések",
  "pre": [
   "The octet rule and its limits"
  ],
  "steps": [
   {
    "h": "#view=en&level=core",
    "en": "Two atoms rarely pull equally on the electrons they share. Electronegativity measures how hard an atom pulls: fluorine pulls hardest (3.98), caesium among the least (0.79). What matters for a bond is the difference between the two atoms. As it grows, the bond passes gradually from equal sharing to giving and taking.[1]",
    "hu": "Két atom ritkán húzza egyformán a közös elektronokat. Azt, hogy milyen erősen húz egy atom, az elektronegativitás méri: a fluor húz a legerősebben (3,98), a cézium a leggyengébbek között (0,79). A kötés szempontjából a két atom közti különbség számít. Ahogy ez nő, a kötés fokozatosan megy át az egyenlő osztozásból az adásba és vételbe.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
    ]
   },
   {
    "h": "#carbon&view=bond&level=core&with=hydrogen",
    "en": "Equal or nearly equal pull: a nonpolar covalent bond. In Cl₂ both atoms are the same, so the shared pair belongs equally to both.[1] Carbon (2.55) and hydrogen (2.20) differ little too, so the bonds in methane, CH₄, are practically nonpolar. The bond map colours every element by the bond it would form with the chosen one, here with carbon.",
    "hu": "Egyforma vagy majdnem egyforma húzás: apoláris kovalens kötés. A Cl₂-ban a két atom azonos, ezért a közös elektronpár egyformán mindkettőé.[1] A szén (2,55) és a hidrogén (2,20) is alig különbözik, így a metán, a CH₄ kötései gyakorlatilag apolárisak. A kötéstérkép minden elemet aszerint színez, milyen kötést alkotna a kiválasztottal, itt a szénnel.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
    ]
   },
   {
    "h": "#oxygen&view=bond&level=core&with=hydrogen",
    "en": "Unequal sharing: a polar covalent bond. Oxygen (3.44) pulls harder than hydrogen (2.20), so the shared electrons spend more time near oxygen. That end of the bond becomes slightly negative, the hydrogen end slightly positive.[1] This is why water molecules attract each other strongly; the advanced tour “Forces between molecules” goes on from here.",
    "hu": "Egyenlőtlen osztozás: poláris kovalens kötés. Az oxigén (3,44) erősebben húz, mint a hidrogén (2,20), ezért a közös elektronok több időt töltenek az oxigén közelében. A kötésnek ez a vége kissé negatív, a hidrogén felőli kissé pozitív lesz.[1] Ezért vonzzák egymást erősen a vízmolekulák; innen a haladó szintű „Erők a molekulák között” túra folytatja.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding"
    ],
    "go": [
     [
      "forces",
      "Forces between molecules",
      "Erők a molekulák között"
     ]
    ]
   },
   {
    "h": "#sodium&view=bond&level=core&with=chlorine",
    "en": "A large difference: an ionic bond. Chlorine (3.16) practically takes over sodium's (0.93) electron, and the solid is a lattice of Na⁺ and Cl⁻ ions. Each ion is surrounded by opposite charges and held firmly, so salt melts only at about 800 °C, and it breaks rather than bends. The solid does not conduct electricity; molten or dissolved in water it does, because then the ions can move.[1]",
    "hu": "Nagy különbség: ionos kötés. A klór (3,16) gyakorlatilag átveszi a nátrium (0,93) elektronját, és a szilárd anyag Na⁺- és Cl⁻-ionok rácsa. Minden iont ellentétes töltések vesznek körül és tartanak erősen, ezért a só csak nagyjából 800 °C-on olvad meg, és inkább törik, mint hajlik. Szilárdan nem vezeti az áramot, megolvadva vagy vízben oldva viszont igen, mert akkor az ionok mozoghatnak.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
    ]
   },
   {
    "h": "#copper&view=cond&level=core",
    "en": "Between metals there is a third way: the metallic bond. The outer electrons belong to no single atom but move through the whole piece. That is why metals conduct electricity, and why many can be bent and hammered:[1] when the atoms slide past each other, the shared electrons still hold them together. Silver, copper and gold conduct best.[2]",
    "hu": "A fémek között harmadik út van: a fémes kötés. A külső elektronok nem tartoznak egyetlen atomhoz sem, hanem az egész darabban mozognak. Ezért vezetik a fémek az áramot, és ezért hajlítható és kalapálható sok közülük:[1] ha az atomok elcsúsznak egymáson, a közös elektronok továbbra is összetartják őket. A legjobban az ezüst, a réz és az arany vezet.[2]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter",
     "https://pressbooks.online.ucf.edu/phy2054jr/?p=3128"
    ],
    "fig": "slip"
   },
   {
    "h": "#view=ltype&level=core",
    "en": "These bonds decide what a solid is like. In a metallic lattice shared electrons hold the atoms together. In diamond or silicon covalent bonds run through the whole crystal, so these are hard and withstand great heat:[1] silicon melts only at 1414 °C, and carbon at ordinary pressure does not melt at all but turns into gas at an even higher temperature. In iodine (I₂) or sulfur (S₈) the bonds are strong inside each molecule but weak between molecules, so they melt easily.[1] The fourth type, the ionic lattice, needs two kinds of ions, so no pure element has one.",
    "hu": "Ezek a kötések döntik el, milyen a szilárd anyag. A fémrácsban közös elektronok tartják össze az atomokat. A gyémántban vagy a szilíciumban kovalens kötések futnak végig az egész kristályon, ezért kemények, és nagy hőt kibírnak:[1] a szilícium csak 1414 °C-on olvad meg, a szén pedig normál nyomáson meg sem olvad, hanem még magasabb hőmérsékleten gázzá alakul. A jódban (I₂) vagy a kénben (S₈) a molekulán belül erős a kötés, a molekulák között viszont gyenge az összetartás, ezért könnyen olvadnak.[1] A negyedik típushoz, az ionrácshoz kétféle ion kell, ezért egyetlen tiszta elem sem alkot ilyet.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
    ]
   },
   {
    "h": "#fluorine&view=bond&level=core&with=hydrogen",
    "en": "How far can you trust the map? It is a rule of thumb.[1] Hydrogen and fluorine differ by 1.78, more than sodium and iodine (1.73), which form a salt,[2] and yet hydrogen fluoride is made of separate HF molecules.[1] There is no sharp border between polar covalent and ionic: most bonds have a share of both. The dots are real substances, coloured by how they really behave.",
    "hu": "Mennyire bízhatsz a térképben? Ez ökölszabály.[1] A hidrogén és a fluor különbsége 1,78, nagyobb, mint a sót alkotó nátriumé és jódé (1,73),[2] a hidrogén-fluorid mégis különálló HF-molekulákból áll.[1] A poláris kovalens és az ionos kötés között nincs éles határ: a legtöbb kötésben mindkettőből van valamennyi. A pontok valódi anyagok, aszerint színezve, ahogyan valójában viselkednek.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding",
     "https://employees.csbsju.edu/cschaller/Principles%20Chem/molecules/ionicorcovalent.htm"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What kind of bond holds table salt together?",
     "hu": "Milyen kötés tartja össze a konyhasót?"
    },
    "a": {
     "en": "An ionic bond: sodium gives an electron to chlorine, and the ions attract each other.",
     "hu": "Ionos kötés: a nátrium átad egy elektront a klórnak, és az ionok vonzzák egymást."
    }
   },
   {
    "q": {
     "en": "Electronegativities: H 2.20, F 3.98, Cl 3.16. Which bond is more polar, H–F or H–Cl?",
     "hu": "Elektronegativitások: H 2,20, F 3,98, Cl 3,16. Melyik kötés polárisabb, a H–F vagy a H–Cl?"
    },
    "a": {
     "en": "H–F: the difference is 1.78, against 0.96 for H–Cl.",
     "hu": "A H–F: a különbség 1,78, a H–Cl-nél csak 0,96."
    }
   },
   {
    "q": {
     "en": "Why does copper conduct electricity but sulfur hardly at all?",
     "hu": "Miért vezeti a réz az áramot, a kén pedig alig?"
    },
    "a": {
     "en": "In copper the outer electrons move freely through the whole metal. Solid sulfur is made of separate S₈ rings whose electrons stay in the bonds inside each ring, so almost nothing can carry a current.",
     "hu": "A rézben a külső elektronok szabadon mozognak az egész fémben. A szilárd kén különálló S₈-gyűrűkből áll, amelyek elektronjai a gyűrűn belüli kötésekben maradnak, így szinte semmi sem tud áramot szállítani."
    }
   },
   {
    "q": {
     "en": "Why does silicon melt at a much higher temperature than iodine?",
     "hu": "Miért olvad a szilícium sokkal magasabb hőmérsékleten, mint a jód?"
    },
    "a": {
     "en": "Melting silicon means breaking a network of strong covalent bonds. In iodine only the weaker forces between I₂ molecules have to give way.",
     "hu": "A szilícium megolvasztásakor erős kovalens kötések hálózatát kell megbontani. A jódban elég az I₂-molekulák közötti gyengébb erőket legyőzni."
    }
   },
   {
    "q": {
     "en": "Why does solid salt not conduct electricity, although molten salt does?",
     "hu": "Miért nem vezeti az áramot a szilárd só, a megolvadt viszont igen?"
    },
    "a": {
     "en": "In the solid the ions are fixed in their places; in the melt they can move and carry the charge.",
     "hu": "A szilárd anyagban az ionok a helyükhöz vannak kötve; az olvadékban elmozdulhatnak, és szállítják a töltést."
    }
   }
  ]
 },
 {
  "id": "forms",
  "lv": 2,
  "th": "Atom and bond",
  "en": "One element, many forms",
  "hu": "Egy elem, több arc: a módosulatok",
  "pre": [
   "Chemical bonds"
  ],
  "steps": [
   {
    "h": "#carbon&view=ltype&level=core",
    "en": "Some elements come in several forms, called allotropes: the same atoms, arranged differently, with very different properties. Each carbon atom has four outer electrons. In diamond every carbon atom uses all four for covalent bonds to four neighbours in all directions, which makes it the hardest natural material. In graphite the atoms form flat layers of hexagons; each atom bonds to three neighbours, and its fourth outer electron can move along the layer. So graphite conducts electricity, and its layers slide over each other: when you write, tiny flakes rub off onto the paper.[1]",
    "hu": "Egyes elemek több formában, úgynevezett módosulatban léteznek: ugyanazok az atomok másképp rendeződnek, és egészen más tulajdonságokat mutatnak. Minden szénatomnak négy külső elektronja van. A gyémántban mind a néggyel kovalens kötést létesít négy szomszédjához, minden irányban, ezért ez a legkeményebb természetes anyag. A grafitban az atomok hatszögekből álló sík rétegeket alkotnak; minden atom három szomszédjához kötődik, negyedik külső elektronja pedig a réteg mentén mozoghat. Ezért vezeti a grafit az áramot, és rétegei elcsúsznak egymáson: íráskor apró grafitpikkelyek tapadnak a papírra.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
    ],
    "fig": "dgraph"
   },
   {
    "h": "#carbon&view=dens&level=core",
    "en": "The density tile of carbon is split: graphite in the large part, about 2.27 g/cm³, and diamond in the corner, 3.51 g/cm³,[1] because its atoms are packed more tightly. Point at a split tile to see what each part shows. Carbon has still more forms: fullerenes, hollow cages of carbon atoms, such as C₆₀ and C₇₀ (solid C₆₀: about 1.7 g/cm³);[2] graphene, a single layer of graphite;[3] nanotubes, graphene rolled into tubes; and glassy carbon, about 1.4–1.5 g/cm³, used for electrodes and crucibles.[4]",
    "hu": "A szén sűrűségcsempéje osztott: a nagy részen a grafit, nagyjából 2,27 g/cm³, a sarokban a gyémánt, 3,51 g/cm³,[1] mert abban szorosabban állnak az atomok. Vidd az egeret egy osztott csempére, és megmutatja, melyik rész mit jelent. A szénnek ennél is több formája van: a fullerének szénatomokból álló üreges kalitkák, például a C₆₀ és a C₇₀ (a szilárd C₆₀ sűrűsége nagyjából 1,7 g/cm³);[2] a grafén egyetlen grafitréteg;[3] a nanocsövek csővé tekert grafénből állnak; az üvegszén sűrűsége kb. 1,4–1,5 g/cm³, elektródokat és tégelyeket készítenek belőle.[4]",
    "src": [
     "https://hyperphysics.gsu.edu/hbase/pertab/C.html",
     "https://www.sesres.com/physical-properties/",
     "https://edu.rsc.org/download?ac=510375",
     "https://www.2spi.com/catalog/documents/Glassy-Vitreous-Carbon-Info.pdf"
    ]
   },
   {
    "h": "#oxygen&view=ltype&level=core",
    "en": "Oxygen has two forms too. The oxygen we breathe is O₂. Ozone, O₃, is a pale blue gas with a sharp smell that forms in lightning and around high-voltage equipment.[1] Near the ground it irritates the lungs, but high in the atmosphere the ozone layer absorbs much of the Sun's harmful ultraviolet light.[2]",
    "hu": "Az oxigénnek is két formája van. Amit belélegzünk, az az O₂. Az ózon, O₃, szúrós szagú, halványkék gáz, amely villámláskor és nagyfeszültségű berendezések körül keletkezik.[1] A talaj közelében izgatja a tüdőt, magasan a légkörben viszont az ózonréteg elnyeli a Nap káros ultraibolya sugárzásának nagy részét.[2]",
    "src": [
     "https://webarchive.library.unt.edu/eot2008/20081102145842/http://www.nasa.gov/worldbook/ozone_worldbook.html",
     "https://ww2.arb.ca.gov/node/9904"
    ]
   },
   {
    "h": "#phosphorus&view=ltype&level=core",
    "en": "Phosphorus shows how much the arrangement matters. White phosphorus is made of separate P₄ molecules: it is soft and waxy, glows in the dark and can catch fire in air at little above room temperature, so it is kept under water.[1,2] Red phosphorus is a network of linked atoms, far more stable.[1] In 1836 the Hungarian student János Irinyi made quiet matches with white phosphorus and lead dioxide;[3] safety matches today keep red phosphorus on the striking strip of the box.[4]",
    "hu": "A foszfor jól mutatja, mennyit számít az elrendeződés. A fehérfoszfor különálló P₄-molekulákból áll: puha, viaszszerű, sötétben világít, és levegőn már alig szobahőmérséklet fölött meggyulladhat, ezért víz alatt tárolják.[1,2] A vörösfoszfor egymáshoz kapcsolódó atomok hálózata, sokkal stabilabb.[1] 1836-ban a magyar Irinyi János, még diákként, fehérfoszforból és ólom-dioxidból zajtalan gyufát készített;[3] a mai biztonsági gyufáknál a vörösfoszfor a doboz oldalán, a dörzsfelületen van.[4]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/General_Chemistry/Map%3A_Chemistry_(Zumdahl_and_Decoste)/19%3A_The_Representative_Elements/18.09%3A_The_Chemistry_of_Phosphorus",
     "https://web.stanford.edu/dept/EHS/cgi-bin/lcst/lcss/lcss72.html",
     "https://hipo.gov.hu/hu/node/17950",
     "https://www.rsc.org/globalassets/14-campaigns/m/c19/iypt-elements/pdf/015-phosphorus.pdf"
    ]
   },
   {
    "h": "#sulfur&view=mp&level=core",
    "en": "Sulfur is made of crown-shaped S₈ rings. At room temperature they pack into rhombic crystals; above about 95 °C they rearrange into monoclinic crystals, which melt near 120 °C.[1] Tables usually give about 115 °C for sulfur, the value on the tile. The hatched corner marks the rhombic form, which usually changes before it melts: point at it to read the details.",
    "hu": "A kén korona alakú S₈-gyűrűkből áll. Szobahőmérsékleten rombos kristályokba rendeződnek, kb. 95 °C fölött monoklin kristályokká alakulnak, és ezek kb. 120 °C-on olvadnak meg.[1] A táblázatok a kénre általában kb. 115 °C-ot adnak meg, ez áll a csempén. A csíkos sarok a rombos ként jelöli, amely olvadás előtt általában átalakul: vidd rá az egeret a részletekért.",
    "src": [
     "https://www.chm.bris.ac.uk/motm/S8/s8h.htm"
    ]
   },
   {
    "h": "#tin&view=ltype&level=core",
    "en": "Tin is a metal, but below about 13 °C a second form, grey tin, is the stable one. Grey tin has the same crystal structure as diamond and is a brittle semiconductor, not a metal. As white tin turns grey it expands by about a quarter and can crumble to powder.[1] The change is very slow, but in long, hard cold tin objects can fall apart; this is called tin pest.",
    "hu": "Az ón fém, de kb. 13 °C alatt egy másik formája, a szürke ón a stabil. A szürke ón kristályszerkezete ugyanolyan, mint a gyémánté, és rideg félvezető, nem fém. Amikor a fehér ón szürke ónná alakul, térfogata nagyjából negyedével megnő, és porrá morzsolódhat.[1] Az átalakulás nagyon lassú, de tartós, kemény hidegben az óntárgyak szétmállhatnak; ezt nevezik ónpestisnek.",
    "src": [
     "https://calce.umd.edu/tin-pests"
    ],
    "vid": [
     {
      "id": "vVtCPw7RsW4",
      "en": "White tin turns grey",
      "hu": "A fehér ón szürkévé alakul",
      "by": "New Scientist",
      "y": 2008
     }
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does graphite conduct electricity but diamond does not?",
     "hu": "Miért vezeti a grafit az áramot, a gyémánt pedig nem?"
    },
    "a": {
     "en": "In diamond all four outer electrons of each carbon atom are tied up in fixed bonds. In graphite each atom bonds to three neighbours, and one electron per atom can move along the layer.",
     "hu": "A gyémántban minden szénatom mind a négy külső elektronját lekötik a szomszédos atomokkal alkotott kötések. A grafitban minden atom három szomszédjához kötődik, és atomonként egy elektron szabadon mozoghat a réteg mentén."
    }
   },
   {
    "q": {
     "en": "Why is white phosphorus kept under water?",
     "hu": "Miért tárolják víz alatt a fehérfoszfort?"
    },
    "a": {
     "en": "It can catch fire in air at little above room temperature; water keeps the air away.",
     "hu": "Levegőn már alig szobahőmérséklet fölött meggyulladhat; a víz elzárja a levegőtől."
    }
   },
   {
    "q": {
     "en": "Where does ozone protect us, and where does it harm us?",
     "hu": "Hol véd minket az ózon, és hol árt?"
    },
    "a": {
     "en": "High in the atmosphere it absorbs ultraviolet light; near the ground it irritates the lungs.",
     "hu": "Magasan a légkörben elnyeli az ultraibolya sugárzást; a talaj közelében izgatja a tüdőt."
    }
   },
   {
    "q": {
     "en": "What can happen to a tin object kept for a long time in hard cold?",
     "hu": "Mi történhet egy óntárggyal, amely sokáig kemény hidegben áll?"
    },
    "a": {
     "en": "It can slowly turn into grey tin, expand and crumble: this is tin pest.",
     "hu": "Lassan szürke ónná alakulhat, megnő a térfogata, és szétmorzsolódhat: ez az ónpestis."
    }
   }
  ]
 },
 {
  "id": "mole",
  "lv": 2,
  "th": "The order of the table",
  "en": "How much is a mole?",
  "hu": "Mennyi egy mól?",
  "pre": [
   "Why do atoms join together?"
  ],
  "steps": [
   {
    "h": "#carbon&view=mass&level=core",
    "en": "A single atom is far too light for any kitchen scale: a carbon atom weighs about 0.000 000 000 000 000 000 000 02 grams. So chemists compare. The relative atomic mass on the tiles tells how heavy an atom is on a scale where carbon-12 is exactly 12.[1] Hydrogen is about 1, oxygen about 16, iron about 56.",
    "hu": "Egyetlen atom túl könnyű bármilyen mérleghez: egy szénatom nagyjából 0,000 000 000 000 000 000 000 02 gramm. A vegyészek ezért összehasonlítanak. A csempéken álló relatív atomtömeg azt mutatja, milyen nehéz az atom egy olyan skálán, ahol a szén-12 pontosan 12.[1] A hidrogén nagyjából 1, az oxigén 16, a vas 56.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"
    ]
   },
   {
    "h": "#oxygen&view=mass&level=core",
    "en": "Now a trick: count by weighing, as a bank does with coins. An oxygen atom is 16 times as heavy as a hydrogen atom. So 16 grams of oxygen contain as many atoms as 1 gram of hydrogen, and as 12 grams of carbon. Take as many grams of any element as its relative atomic mass, and you always have the same number of atoms.[1]",
    "hu": "Most jön egy ügyes fogás: számolás méréssel, ahogy a bankban az érméket számolják. Egy oxigénatom 16-szor olyan nehéz, mint egy hidrogénatom. Ezért 16 gramm oxigénben ugyanannyi atom van, mint 1 gramm hidrogénben, vagy mint 12 gramm szénben. Vegyél bármelyik elemből annyi grammot, amennyi a relatív atomtömege, és mindig ugyanannyi atomod lesz.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept"
    ]
   },
   {
    "h": "#view=mass&level=core",
    "en": "This number is about 602 000 000 000 000 000 000 000, or 6.02 × 10²³, and that many particles are one mole (mol). It is a counting word, like a dozen, only enormous: counting one per second, you would need over a million times the age of the Universe. Since 2019 the mole has been defined by a fixed number, 6.022 140 76 × 10²³.[1,2] Another tour tells how the atoms were counted.",
    "hu": "Ez a szám nagyjából 602 000 000 000 000 000 000 000, vagyis 6,02 × 10²³, és ennyi részecske egy mól (jele: mol). Számnév, mint a tucat, csak óriási: ha másodpercenként egyet számolnál, a Világegyetem koránál több mint egymilliószor hosszabb időre volna szükséged. 2019 óta a mólt egy rögzített szám határozza meg: 6,022 140 76 × 10²³.[1,2] Arról, hogyan számolták meg az atomokat, egy másik túra mesél.",
    "src": [
     "https://www.bipm.org/en/si-base-units/mole",
     "https://www.bipm.org/documents/20126/52505189/SI-statement.pdf/a42e1340-2a8f-7cf4-e5c6-ee090d908200"
    ],
    "go": [
     [
      "avogadro",
      "how the atoms were counted",
      "hogyan számolták meg az atomokat"
     ]
    ]
   },
   {
    "h": "#iron&view=mass&level=core",
    "en": "The mass of one mole is the molar mass, in grams per mole.[1] For an element, read the number on the tile: iron, 55.85 g/mol. For a compound, add up the atoms of the formula: water, H₂O, 2 × 1.0 + 16.0 = 18 g/mol, one good gulp. The amount is the mass divided by the molar mass: 36 g of water is 36 ÷ 18 = 2 mol.",
    "hu": "Egy mól anyag tömege a moláris tömeg, gramm per mólban.[1] Elemnél olvasd le a csempéről: a vasé 55,85 g/mol. Vegyületnél add össze a képletben szereplő atomokat: a vízé, a H₂O-é 2 × 1,0 + 16,0 = 18 g/mol, egy jó korty. Az anyagmennyiség a tömeg osztva a moláris tömeggel: 36 g víz 36 ÷ 18 = 2 mol.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept"
    ]
   },
   {
    "h": "#sodium&view=vol&level=core",
    "en": "How much room does one mole take up? Divide the molar mass by the density. For sodium 22.99 g/mol ÷ 0.968 g/cm³ ≈ 23.8 cm³/mol: a cube with edges of almost 3 cm. This is the atomic volume shown on the tiles. Gases need far more room: one mole of the particles of a gas fills about 24 litres at room temperature and normal pressure, whichever gas it is.[1] The particles are molecules, such as O₂, or in a noble gas single atoms.",
    "hu": "Mennyi helyet foglal el egy mól? Oszd el a moláris tömeget a sűrűséggel. A nátriumnál 22,99 g/mol ÷ 0,968 g/cm³ ≈ 23,8 cm³/mol: ez egy majdnem 3 cm élű kocka. Ez a csempéken látható atomtérfogat. A gázok sokkal több helyet kérnek: egy mól gázrészecske szobahőmérsékleten, normál nyomáson nagyjából 24 litert tölt ki, bármelyik gáz legyen is.[1] A részecske itt molekula, például O₂, a nemesgázoknál pedig egyetlen atom.",
    "src": [
     "https://edu.rsc.org/cpd/how-to-teach-gases-at-14-16/4017514.article"
    ],
    "fig": "molvol"
   },
   {
    "h": "#sodium&view=mass&level=core",
    "fig": "dilute",
    "en": "And in a solution? There we ask how many moles are dissolved in each litre of it. This is the concentration; its unit is mol/dm³, because 1 dm³ is 1 litre.[1] Dissolve 5.8 g of table salt, 0.1 mol, and add water until the solution fills half a litre: 0.1 ÷ 0.5 = 0.2 mol/dm³. More water makes it dilute: the amount of salt stays the same, only the volume grows. In ten times the volume the concentration is a tenth, 0.02 mol/dm³.[1] A solution with a lot dissolved in each litre is called concentrated.",
    "hu": "És egy oldatban? Ott azt kérdezzük, hány mól van feloldva az oldat minden literében. Ez a koncentráció; az egysége mol/dm³, mert 1 dm³ éppen 1 liter.[1] Oldj fel 5,8 g konyhasót, ez 0,1 mol, és adj hozzá annyi vizet, hogy az oldat fél liter legyen: 0,1 ÷ 0,5 = 0,2 mol/dm³. Több víztől az oldat hígabb lesz: a só mennyisége ugyanaz marad, csak a térfogat nő. Tízszeres térfogatban a koncentráció tizedakkora, 0,02 mol/dm³.[1] Ha literenként sok anyag van feloldva, az oldat tömény.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/3-3-molarity"
    ]
   },
   {
    "h": "#sodium&view=ie&level=core",
    "en": "Energies are given per mole too. Pulling the outermost electron off a sodium atom takes a tiny energy; for one mole of atoms, 23 grams of sodium vapour, it adds up to 496 kilojoules, written 496 kJ/mol.[1] That would heat about one and a half litres of water from 20 °C to boiling. In this view every value is of this kind.",
    "hu": "Az energiát is egy mólra adjuk meg. Egyetlen nátriumatom legkülső elektronjának leszakításához parányi energia kell; egy mól atomnál, vagyis 23 gramm nátriumgőznél ez összesen 496 kilojoule, így írjuk: 496 kJ/mol.[1] Ennyi energia nagyjából másfél liter vizet melegítene fel 20 °C-ról forrásig. Ebben a nézetben minden érték ilyen.",
    "src": [
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/01%3A_Atoms_and_Electronic_Structure/1.12%3A_Ionization_Energy"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "How many moles are 24 grams of carbon?",
     "hu": "Hány mól 24 gramm szén?"
    },
    "a": {
     "en": "2: the molar mass of carbon is 12 g/mol, and 24 ÷ 12 = 2.",
     "hu": "2: a szén moláris tömege 12 g/mol, és 24 ÷ 12 = 2."
    }
   },
   {
    "q": {
     "en": "Which holds more atoms, 1 gram of iron or 1 gram of gold?",
     "hu": "Miben van több atom, 1 gramm vasban vagy 1 gramm aranyban?"
    },
    "a": {
     "en": "In the iron: an iron atom is lighter (56 against 197), so more of them make up a gram.",
     "hu": "A vasban: a vasatom könnyebb (56 a 197-tel szemben), ezért több kell belőle egy grammhoz."
    }
   },
   {
    "q": {
     "en": "What is the molar mass of carbon dioxide, CO₂?",
     "hu": "Mennyi a szén-dioxid, a CO₂ moláris tömege?"
    },
    "a": {
     "en": "12 + 2 × 16 = 44 g/mol.",
     "hu": "12 + 2 × 16 = 44 g/mol."
    }
   },
   {
    "q": {
     "en": "What does “900 kJ/mol” mean for beryllium in the view of ionisation energy?",
     "hu": "Mit jelent a berilliumnál a „900 kJ/mol” az Ionizációs energia nézetben?"
    },
    "a": {
     "en": "That it takes 900 kilojoules to pull one electron off every atom in a mole of beryllium atoms in the gas.",
     "hu": "Azt, hogy 900 kilojoule kell ahhoz, hogy egy mól gáz halmazállapotú berilliumatom mindegyikéről leszakítsunk egy-egy elektront."
    }
   },
   {
    "q": {
     "en": "How many moles of salt are in 100 cm³ of a 0.5 mol/dm³ solution? What is the concentration if you add water up to 500 cm³?",
     "hu": "Hány mól só van 100 cm³ 0,5 mol/dm³-es oldatban? Mekkora lesz a koncentráció, ha vízzel 500 cm³-re töltöd fel?"
    },
    "a": {
     "en": "0.1 dm³ × 0.5 mol/dm³ = 0.05 mol. In five times the volume the concentration is a fifth: 0.1 mol/dm³.",
     "hu": "0,1 dm³ × 0,5 mol/dm³ = 0,05 mol. Ötszörös térfogatban a koncentráció ötödakkora: 0,1 mol/dm³."
    }
   }
  ]
 },
 {
  "id": "shells",
  "lv": 2,
  "th": "The order of the table",
  "en": "Shells and subshells: how do we know?",
  "hu": "Héjak és alhéjak: honnan tudjuk?",
  "pre": [
   "How we came to know the atom",
   "How much is a mole?"
  ],
  "steps": [
   {
    "h": "#view=ie&level=core",
    "en": "The best clue comes from the energy needed to pull the outermost electron off an atom, the first ionisation energy, given for one mole of atoms. If each shell were a single energy level, it would rise smoothly along a period as the nuclear charge grows. It mostly does, but not everywhere: look at the steps from beryllium to boron and from nitrogen to oxygen.[1]",
    "hu": "A legjobb nyom abból jön, mennyi energia kell az atom legkülső elektronjának leszakításához: ez az első ionizációs energia, egy mól atomra megadva. Ha minden héj egyetlen energiaszint volna, a periódus mentén a magtöltés növekedésével egyenletesen nőne. Többnyire nő is, de nem mindenütt: nézd meg a lépést a berilliumtól a bórig és a nitrogéntől az oxigénig.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#boron&view=ie&level=core",
    "en": "Boron's outermost electron (801 kJ/mol) comes off more easily than beryllium's (900), although boron has one more proton. The same happens from magnesium to aluminium (738 to 578) and from zinc to gallium (906 to 579). After two electrons the next one has to go to a new, higher energy level within the same shell: a new subshell.[1] The first two of a shell are its s electrons, the next ones its p electrons.",
    "hu": "A bór legkülső elektronja (801 kJ/mol) könnyebben leszakad, mint a berilliumé (900), pedig a bórnak eggyel több protonja van. Ugyanez történik a magnéziumtól az alumíniumig (738 → 578) és a cinktől a galliumig (906 → 579). Két elektron után a következőnek ugyanazon a héjon belül egy új, magasabb energiaszintre kell kerülnie: ez egy új alhéj.[1] Egy héj első két elektronja az s-elektronja, a következők a p-elektronjai.",
    "src": [
     "https://chemguide.co.uk/atoms/properties/ies.html"
    ]
   },
   {
    "h": "#oxygen&view=ie&level=core",
    "en": "From nitrogen (1402) to oxygen (1314), and from phosphorus to sulfur, the energy dips again. A p subshell has three places, and each place holds two electrons. The first three p electrons each take a place of their own; the fourth has to share one, and the repulsion of its partner makes it easier to remove.[1] So the subshells hold 2 (s), 6 (p), 10 (d) and 14 (f) electrons:[2] one, three, five and seven places of two.",
    "hu": "A nitrogéntől (1402) az oxigénig (1314), és a foszfortól a kénig ismét visszaesik az energia. Egy p-alhéjon három hely van, és mindegyik két elektront fogad be. Az első három p-elektron külön-külön helyet foglal; a negyediknek már osztoznia kell egyen, és párja taszítása miatt könnyebb leszakítani.[1] Az alhéjak tehát 2 (s), 6 (p), 10 (d) és 14 (f) elektront fogadnak be:[2] egy, három, öt és hét kétszemélyes helyet.",
    "src": [
     "https://chemguide.co.uk/atoms/properties/ies.html",
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ],
    "fig": "hundp"
   },
   {
    "h": "#view=flame&level=core",
    "fig": "spectrum",
    "en": "A second clue comes from the light of glowing atoms. In a flame test the eye sees a single mixed colour. Through a hand-held spectroscope in a dark room the same flame looks different: a slit and a prism spread its light by colour. White light would give an unbroken rainbow. A flame coloured by table salt gives only a thin yellow line at 589 nm, an image of the slit in one colour: this is a spectral line (a sharper instrument shows two, very close together).[1] The place of a line tells the wavelength of the light, in nanometres (nm), millionths of a millimetre. Choose other coloured elements: each has a pattern of its own.[2]",
    "hu": "A második nyom az izzó atomok fénye. A lángfestésnél a szem egyetlen, kevert színt lát. Sötét helyiségben, kézi spektroszkópon át ugyanaz a láng másképp fest: egy rés és egy prizma színek szerint szétteríti a fényét. A fehér fény folytonos szivárványt adna. A konyhasóval festett láng csak egy vékony sárga vonalat ad 589 nm-nél, a rés képét egyetlen színben: ez egy színképvonal (élesebb műszerrel kettő látszik, egészen közel egymáshoz).[1] A vonal helye megadja a fény hullámhosszát nanométerben (nm), a milliméter milliomod részében. Válassz más színes elemet is: mindegyiknek saját mintázata van.[2]",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable3.htm",
     "https://openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy"
    ]
   },
   {
    "h": "#view=blk&level=core",
    "fig": "shell3",
    "en": "Each line comes from an electron falling from one energy level to a lower one; the light carries off the difference. So the levels can be worked out from the lines. In hydrogen, with its single electron, the levels of a shell practically coincide: the third shell looks like one level.[1] In sodium the same shell has three separate levels, 3s, 3p and 3d. These are its subshells, seen in light. The letters s, p, d and f come from the names of groups of spectral lines;[2] the tour “Where do s, p, d and f come from?”, at the advanced level, tells how.",
    "hu": "Minden vonal úgy keletkezik, hogy egy elektron magasabb energiaszintről alacsonyabbra esik, és a különbséget fény viszi el. A vonalakból ezért ki lehet számítani a szinteket. Az egyetlen elektront tartalmazó hidrogénben egy héj szintjei gyakorlatilag egybeesnek: a harmadik héj egyetlen szintnek látszik.[1] A nátriumban ugyanennek a héjnak három külön szintje van, a 3s, a 3p és a 3d. Ezek az alhéjai, a fényében meglátva. Az s, p, d és f betűk színképvonal-csoportok nevéből származnak;[2] hogy hogyan, azt a haladó szintű „Honnan jön az s, p, d és f?” túra meséli el.",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable5.htm",
     "https://homepages.uc.edu/~jensenwb/reprints/137.%20s,%20p,%20d,%20f.pdf"
    ],
    "go": [
     [
      "spdf",
      "Where do s, p, d and f come from?",
      "Honnan jön az s, p, d és f?"
     ]
    ]
   },
   {
    "h": "#potassium&view=blk&level=core",
    "en": "The blocks of the table are the subshells: two columns of s, six of p, ten of d and fourteen of f. In atoms with many electrons the subshells of neighbouring shells overlap in energy. At the start of the fourth period 4s lies below 3d, so potassium and calcium come before the ten transition metals fill 3d.[1] This is why the seven periods hold 2, 8, 8, 18, 18, 32 and 32 elements.",
    "hu": "A táblázat mezői az alhéjak: két s-oszlop, hat p, tíz d és tizennégy f. A sok elektront tartalmazó atomokban a szomszédos héjak alhéjai energiában átfednek. A negyedik periódus elején a 4s-alhéj a 3d alatt van, ezért a kálium és a kalcium megelőzi a 3d-t betöltő tíz átmenetifémet.[1] Ezért fér a hét periódusba 2, 8, 8, 18, 18, 32 és 32 elem.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ]
   },
   {
    "h": "#oxygen&view=blk&level=core",
    "fig": "econf",
    "en": "How the electrons of an atom are spread over the subshells is its electron configuration, and it has a short way of writing. Oxygen has 8 electrons: 1s² 2s² 2p⁴. The number in front is the shell, the letter the subshell, and the small raised number says how many electrons are in it. It is not a power: 2p⁴ is four electrons.[1] Sodium is 1s² 2s² 2p⁶ 3s¹. Its first ten electrons are arranged as in neon, so [Ne] 3s¹ is enough.[1] Iron is [Ar] 3d⁶ 4s²: 4s is filled first, but we write the shells in order. Try the buttons.",
    "hu": "Azt, hogy az atom elektronjai hogyan oszlanak el az alhéjakon, elektronszerkezetnek hívjuk, és rövid jelölése van. Az oxigénnek 8 elektronja van: 1s² 2s² 2p⁴. Az elöl álló szám a héj, a betű az alhéj, a kis felső szám pedig azt mondja meg, hány elektron van rajta. Ez nem hatvány: a 2p⁴ négy elektront jelent.[1] A nátriumé 1s² 2s² 2p⁶ 3s¹. Az első tíz elektronja úgy helyezkedik el, mint a neoné, ezért elég ennyi: [Ne] 3s¹.[1] A vasé [Ar] 3d⁶ 4s²: a 4s töltődik be előbb, de a héjakat sorrendben írjuk. Próbáld ki a gombokat.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ]
   },
   {
    "h": "#iron&view=blk&level=core",
    "en": "Subshells explain why the transition metals resemble each other: they differ in their inner d electrons, while their outermost s electrons stay alike. The lanthanides fill the 4f subshell, deeper still, which makes them so similar that separating them took chemists a century.[1] Why a subshell holds exactly 2, 6, 10 or 14 electrons, and what the places look like, is answered by quantum mechanics: the tour “Orbitals: the quantum atom”, at the advanced level, continues from here.",
    "hu": "Az alhéjak magyarázzák, miért hasonlítanak egymásra az átmenetifémek: belső d-elektronjaikban különböznek, a legkülső s-elektronjaik viszont hasonlóak. A lantanoidák a még mélyebben fekvő 4f-alhéjat töltik, ezért annyira hasonlók, hogy szétválasztásuk egy évszázadig tartott a kémikusoknak.[1] Hogy egy alhéjon miért pontosan 2, 6, 10 vagy 14 elektron fér el, és hogyan néznek ki a helyek, arra a kvantummechanika felel: a haladó szintű „Atompályák: a kvantumos atom” túra innen folytatja.",
    "src": [
     "https://arxiv.org/pdf/2402.17288"
    ],
    "go": [
     [
      "orbitals",
      "Orbitals: the quantum atom",
      "Atompályák: a kvantumos atom"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is boron's first ionisation energy lower than beryllium's?",
     "hu": "Miért kisebb a bór első ionizációs energiája, mint a berilliumé?"
    },
    "a": {
     "en": "Boron's outermost electron is the first in the 2p subshell, which is higher in energy than 2s.",
     "hu": "A bór legkülső elektronja az első a 2p-alhéjon, amely magasabb energiájú, mint a 2s."
    }
   },
   {
    "q": {
     "en": "Why is oxygen's first ionisation energy lower than nitrogen's?",
     "hu": "Miért kisebb az oxigén első ionizációs energiája, mint a nitrogéné?"
    },
    "a": {
     "en": "Oxygen's fourth p electron has to share a place with another electron, whose repulsion makes it easier to remove.",
     "hu": "Az oxigén negyedik p-elektronjának egy helyen kell osztoznia egy másik elektronnal, és ennek taszítása miatt könnyebb leszakítani."
    }
   },
   {
    "q": {
     "en": "How many electrons fit in the s, p, d and f subshells, and where does the table show it?",
     "hu": "Hány elektron fér az s-, p-, d- és f-alhéjra, és hol mutatja ezt a táblázat?"
    },
    "a": {
     "en": "2, 6, 10 and 14: the widths of the s, p, d and f blocks.",
     "hu": "2, 6, 10 és 14: az s-, p-, d- és f-mező szélessége."
    }
   },
   {
    "q": {
     "en": "How does sodium’s light show that the third shell has subshells?",
     "hu": "Miből látszik a nátrium fényén, hogy a harmadik héjnak alhéjai vannak?"
    },
    "a": {
     "en": "Its lines give three different energies for 3s, 3p and 3d. In hydrogen the three practically coincide.",
     "hu": "A vonalaiból három különböző energia adódik a 3s-re, a 3p-re és a 3d-re. A hidrogénben a három gyakorlatilag egybeesik."
    }
   },
   {
    "q": {
     "en": "Chlorine is [Ne] 3s² 3p⁵. How many electrons does it have, and how many of them are outer ones?",
     "hu": "A klór elektronszerkezete [Ne] 3s² 3p⁵. Hány elektronja van, és ebből hány külső?"
    },
    "a": {
     "en": "17: ten as in neon, two on 3s and five on 3p. Seven are outer ones, those of the third shell.",
     "hu": "17: tíz, mint a neonnak, kettő a 3s-en és öt a 3p-n. Hét külső van, a harmadik héjon lévők."
    }
   }
  ]
 },
 {
  "id": "shape",
  "lv": 2,
  "th": "The order of the table",
  "en": "Why the table has this shape",
  "hu": "Miért ilyen alakú a táblázat?",
  "pre": [
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "en": "Electrons sit around the nucleus in shells, one inside the other. Each row, or period, starts a new outer shell. In the main groups, the elements of a column have the same number of outer electrons (helium is the exception: its only shell is full with two), and those outer electrons decide how an element reacts.[1]",
    "hu": "Az elektronok héjakban helyezkednek el az atommag körül, egymásba ágyazva. Minden sor, vagyis periódus új külső héjat kezd. A főcsoportokban egy oszlop elemeinek ugyanannyi külső elektronjuk van (kivétel a hélium: egyetlen héja két elektronnal megtelik), és ezek a külső elektronok döntik el, hogyan reagál egy elem.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ]
   },
   {
    "h": "#view=blk&level=core",
    "en": "Each shell is made of subshells, called s, p, d and f, which hold 2, 6, 10 and 14 electrons;[1] the first shell has only s, the second s and p. Coloured by block, the table shows these widths: two columns of s, six of p, ten of d and fourteen of f. That is why it is wide in the middle. The two rows below are moved out to save space; in this layout each shows the 14 elements of the f block, lanthanum to ytterbium and actinium to nobelium, plus lutetium or lawrencium, which belong to group 3, where the d block starts. How these subshells were found, from spectra and ionisation energies, is told in the tour “Shells and subshells: how do we know?”.",
    "hu": "Minden héj alhéjakból áll, ezeket s-nek, p-nek, d-nek és f-nek hívjuk, és 2, 6, 10, illetve 14 elektron fér el bennük;[1] az első héjon csak s, a másodikon s és p alhéj van. Mezők szerint színezve a táblázat ezeket a szélességeket mutatja: két s-oszlop, hat p, tíz d és tizennégy f. Ezért széles a közepe. Az alsó két sort helytakarékosságból tettük külön; ebben az elrendezésben mindkettőben az f-mező 14 eleme áll, a lantántól az itterbiumig, illetve az aktíniumtól a nobéliumig, és mellettük a lutécium, illetve a laurencium, amelyek a 3. csoportba, a d-mező elejére tartoznak. Hogy ezeket az alhéjakat színképekből és ionizációs energiákból hogyan fedezték fel, arról a „Héjak és alhéjak: honnan tudjuk?” túra szól.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ],
    "go": [
     [
      "shells",
      "Shells and subshells: how do we know?",
      "Héjak és alhéjak: honnan tudjuk?"
     ]
    ]
   },
   {
    "h": "#view=ie&level=core",
    "en": "How do we know that each row really is a new shell? From the first ionisation energy, which you met in the tour “Shells and subshells: how do we know?”. The more tightly an atom holds its outermost electron, the higher it is: low at the left, at the alkali metals, and high at the top right, at the noble gases.[1] Helium holds on hardest of all.",
    "hu": "Honnan tudjuk, hogy minden sor valóban új héj? Az első ionizációs energiából, amelyet a „Héjak és alhéjak: honnan tudjuk?” túrában ismertél meg. Minél erősebben tartja az atom a legkülső elektronját, annál nagyobb: bal oldalon, az alkálifémeknél kicsi, jobbra fent, a nemesgázoknál nagy.[1] A hélium ragaszkodik a legjobban.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ],
    "go": [
     [
      "shells",
      "Shells and subshells: how do we know?",
      "Héjak és alhéjak: honnan tudjuk?"
     ]
    ]
   },
   {
    "h": "#view=scat&level=core&question=11",
    "en": "The same values in a chart, against atomic number. Each dot is an element. Every complete period climbs, with small dips along the way, to a noble gas and drops sharply at the next alkali metal, for example from neon to sodium.[1] These drops are the row boundaries: the next electron has to start a new shell, farther from the nucleus, where it is held loosely. So the big drops show where the rows of the table end.",
    "hu": "Ugyanezek az értékek grafikonon, a rendszám függvényében. Minden pont egy elem. Minden teljes periódus kisebb visszaesésekkel egy nemesgázig emelkedik, és a következő alkálifémnél hirtelen leesik, például a neontól a nátriumig.[1] Ezek az esések a sorok határai: a következő elektronnak új, az atommagtól távolabbi héjat kell kezdenie, ahol lazán kötődik. A nagy esések így megmutatják, hol érnek véget a táblázat sorai.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#view=scat&level=core&question=12",
    "en": "Within a row, the nucleus gains protons while the outer shell stays the same, so the outer electrons are usually held more tightly. Now compare lithium, sodium and potassium at 1 outer electron: further down a column the outer electron lies farther out and the inner electrons screen the nucleus, so the same group usually lets go more easily.[1]",
    "hu": "Egy soron belül az atommagban nő a protonok száma, a külső héj viszont ugyanaz marad, ezért a külső elektronok általában erősebben kötődnek. Most hasonlítsd össze a lítium, a nátrium és a kálium pontját az 1 külső elektronnál: egy oszlopban lefelé a külső elektron messzebb van, és a belső elektronok árnyékolják a mag vonzását, ezért ugyanaz a csoport általában könnyebben enged el elektront.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#view=blk&level=core&shape=32",
    "en": "Once the shells set the rows and the subshells set the blocks, the shape can still be drawn in different ways. Put the two lower rows back where they belong and the table becomes 32 columns wide: now the f block sits in the middle of periods 6 and 7, in order of atomic number. You can follow the atomic numbers across periods 6 and 7 without a jump, but the table is too wide for most pages, which is why the rows are usually moved out. Use the switch above the table to compare.",
    "hu": "Ha a héjak adják a sorokat, az alhéjak pedig a mezőket, az alakot még mindig többféleképpen lehet megrajzolni. Ha az alsó két sort visszatesszük a helyére, a táblázat 32 oszlop széles lesz: az f-mező a 6. és a 7. periódus közepére kerül, rendszám szerinti sorrendben. Így a 6. és a 7. periódusban megszakítás nélkül követheted a rendszámokat, de a táblázat a legtöbb oldalhoz túl széles, ezért szokás a két sort kiemelni. A táblázat fölötti kapcsolóval összehasonlíthatod."
   },
   {
    "h": "#view=blk&level=core&shape=janet",
    "en": "Charles Janet, a French engineer, drew another shape around 1928. His rows follow an idealised order in which the subshells fill, and the blocks go f, d, p, s from left to right, so every complete row ends with its two s elements. Helium's two electrons fill 1s just as beryllium's two outer electrons fill 2s, so helium, a noble gas, sits above beryllium among reactive metals:[1] that is the price. The last row ends early because the table stops at element 118. There are spiral tables too, such as Theodor Benfey's from 1964,[2] in which the elements wind outwards from hydrogen with no break at the end of a row. To go back to the usual layout, choose 18 columns above the table.",
    "hu": "Charles Janet francia mérnök 1928 körül másik alakot rajzolt. Nála a sorok az alhéjak idealizált feltöltődési sorrendjét követik, a mezők balról jobbra f, d, p, s sorrendben állnak, így minden teljes sor a két s-elemével zárul. A hélium két elektronja az 1s alhéjat tölti be, ahogy a berillium két külső elektronja a 2s-t, ezért a hélium, egy nemesgáz, a berillium fölé, reakcióképes fémek közé kerül:[1] ez az ára. Az utolsó sor csonka, mert a táblázat a 118. elemig tart. Spirál alakú táblázatok is vannak, például Theodor Benfey 1964-es spirálja,[2] amelyben az elemek a hidrogéntől kifelé tekerednek, sorvégi törés nélkül. A megszokott elrendezéshez válaszd a táblázat fölött a 18 oszlopos nézetet.",
    "src": [
     "https://link.springer.com/article/10.1007/s10698-017-9299-y",
     "https://www.ideals.illinois.edu/items/134826"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Sodium and potassium stand in the same column. Which one gives up its outer electron more easily, and why?",
     "hu": "A nátrium és a kálium ugyanabban az oszlopban áll. Melyik adja le könnyebben a külső elektronját, és miért?"
    },
    "a": {
     "en": "Potassium. Its outer electron sits in a shell farther from the nucleus, so it is held more loosely: its ionisation energy is 419 kJ/mol, against 496 for sodium.",
     "hu": "A kálium. A külső elektronja az atommagtól messzebb lévő héjon van, ezért lazábban kötődik: ionizációs energiája 419 kJ/mol, a nátriumé 496."
    }
   },
   {
    "q": {
     "en": "What does the sharp drop in ionisation energy, from a noble gas to an alkali metal, tell you about the rows of the table?",
     "hu": "Mit árul el a táblázat sorairól az ionizációs energia nagy esése a nemesgáztól az alkálifémig?"
    },
    "a": {
     "en": "Where it drops, at each alkali metal, a new row begins: the next electron starts a new shell, farther from the nucleus.",
     "hu": "Ahol leesik, minden alkálifémnél, új sor kezdődik: a következő elektron új, távolabbi külső héjat kezd."
    }
   },
   {
    "q": {
     "en": "Why does the table have two separate rows underneath?",
     "hu": "Miért van a táblázat alatt két külön sor?"
    },
    "a": {
     "en": "They hold the 14 elements of the f block (an f subshell takes 14 electrons) plus lutetium or lawrencium, 15 elements each. Printed in place, they would make the table very wide.",
     "hu": "Ezekben az f-mező 14 eleme áll (egy f-alhéjon 14 elektron fér el), mellettük a lutécium, illetve a laurencium, soronként 15 elem. A helyükre nyomtatva nagyon széles lenne a táblázat."
    }
   },
   {
    "q": {
     "en": "Which element has the highest ionisation energy?",
     "hu": "Melyik elemnek a legnagyobb az ionizációs energiája?"
    },
    "a": {
     "en": "Helium, 2372 kJ/mol: its two electrons sit very close to the nucleus in a full shell.",
     "hu": "A héliumnak, 2372 kJ/mol: két elektronja egy telített héjon, nagyon közel ül az atommaghoz."
    }
   },
   {
    "q": {
     "en": "Helium is 1s², and beryllium ends in 2s². Why do they stand in one column in Janet's table?",
     "hu": "A hélium elektronszerkezete 1s², a berilliumé 2s²-re végződik. Miért kerülnek egy oszlopba Janet táblázatában?"
    },
    "a": {
     "en": "Its two electrons fill an s subshell, like beryllium's outer pair, and Janet arranged the elements by the subshell being filled, not by how they react.",
     "hu": "Két elektronja egy s-alhéjat tölt be, mint a berillium két külső elektronja, Janet pedig a feltöltődő alhéj szerint rendezte az elemeket, nem a viselkedésük szerint."
    }
   }
  ]
 },
 {
  "id": "sizes",
  "lv": 2,
  "th": "The order of the table",
  "en": "Atoms large and small",
  "hu": "Nagy és kicsi atomok",
  "pre": [
   "Chemical bonds",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#view=rad&level=core",
    "en": "An atom has no sharp edge, so its size is measured from its neighbours. The covalent radius is half the distance between two atoms of the same element joined by a single bond. For different atoms, the two radii add up roughly to the length of the bond. Atoms shrink from left to right, because the nucleus gains protons and pulls the same shell closer, and they grow down a column, because each row adds a shell.[1]",
    "hu": "Az atomnak nincs éles széle, ezért a méretét a szomszédaihoz mérik. A kovalens sugár ugyanazon elem két, egyszeres kötéssel összekapcsolt atomja közötti távolság fele. Különböző atomoknál a két sugár összege nagyjából a kötés hossza. Az atomok balról jobbra zsugorodnak, mert az atommagban nő a protonok száma, és közelebb húzza ugyanazt a héjat, lefelé egy oszlopban pedig nőnek, mert minden sor egy héjjal többet ad.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#caesium&view=rad&level=core",
    "en": "So on this scale the largest atoms are at the bottom left: caesium (244 pm) and francium. The smallest is helium, at the top right, followed by hydrogen. One picometre (pm) is a billionth of a millimetre.",
    "hu": "Ezen a skálán ezért a legnagyobb atomok a bal alsó sarokban vannak: a cézium (244 pm) és a francium. A legkisebb a jobb felső sarokban álló hélium, utána a hidrogén. Egy pikométer (pm) a milliméter milliárdod része."
   },
   {
    "h": "#view=scat&level=core&question=2",
    "en": "The space one mole of atoms takes up in the solid, the atomic volume, tells about size too. Lothar Meyer worked it out in 1870 by dividing each atomic weight by the density,[1] as in the tour on the mole, and plotted it against atomic weight; here the axis is the atomic number. It rises and falls in waves, with an alkali metal on each peak: the repetition is visible at a glance.",
    "hu": "A méretről az is árulkodik, mekkora helyet foglal el egy mól atom a szilárd anyagban: ez az atomtérfogat. Lothar Meyer 1870-ben úgy számolta ki, hogy az atomtömeget elosztotta a sűrűséggel,[1] ahogy a mólról szóló túrában láttad, és az atomtömeg függvényében ábrázolta; itt a vízszintes tengelyen a rendszám van. Hullámzik, minden csúcson egy alkálifémmel: az ismétlődés egy pillantással látszik.",
    "src": [
     "https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s11-01-the-history-of-the-periodic-ta.html"
    ],
    "go": [
     [
      "mole",
      "tour on the mole",
      "mólról szóló túrában"
     ]
    ]
   },
   {
    "h": "#view=scat&level=core&question=4",
    "en": "Size matters for chemistry: in a large atom the outer electron is far from the nucleus and shielded by inner shells, so it leaves easily. Large atoms have a low ionisation energy.[1]",
    "hu": "A méret számít a kémiában: egy nagy atomban a külső elektron messze van az atommagtól, és a belső héjak árnyékolják, ezért könnyen távozik. A nagy atomok ionizációs energiája kicsi.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#beryllium&view=en&level=core",
    "en": "One step to the right makes atoms smaller and more electronegative, one step down larger and less so. Going diagonally, the two roughly cancel, so some diagonal neighbours resemble each other in some respects:[1] lithium and magnesium, beryllium and aluminium, boron and silicon. Their electronegativities are close (0.98 and 1.31, 1.57 and 1.61, 2.04 and 1.90). Lithium and magnesium both form nitrides when they burn in air; the oxides of beryllium and aluminium both react with acids and with strong bases, which is called amphoteric behaviour;[2] boron and silicon both form acidic oxides[1] and glassy networks, as in borosilicate glass.",
    "hu": "Egy lépés jobbra kisebbé és elektronegatívabbá teszi az atomokat, egy lépés lefelé nagyobbá és kevésbé elektronegatívvá. Átlósan haladva a kettő nagyjából kiegyenlíti egymást, ezért egyes átlós szomszédok bizonyos tekintetben hasonlítanak egymásra:[1] a lítium és a magnézium, a berillium és az alumínium, a bór és a szilícium. Elektronegativitásuk közeli (0,98 és 1,31; 1,57 és 1,61; 2,04 és 1,90). A lítium és a magnézium levegőn égve nitridet is képez; a berillium és az alumínium oxidja savakkal és erős bázisokkal is reagál, ezt nevezzük amfoter viselkedésnek;[2] a bór és a szilícium savas oxidot[1] és üvegszerű hálózatot alkot, például a boroszilikát üvegben.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/12%3A_Goup_2-_Alkaline_Earth_Metals/12.10%3A_Diagonal_Relationships_between_Li_and_Mg_and_between_Be_and_Al",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/07%3A_Acids_bases_and_ions_in_aqueous_solution/7.08%3A_Amphoteric_Oxides_and_Hydroxides/7.8A%3A_Amphoteric_Behavior"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why do atoms get smaller from left to right across a row?",
     "hu": "Miért lesznek kisebbek az atomok egy soron belül balról jobbra?"
    },
    "a": {
     "en": "The nucleus gains protons while the electrons stay in the same shell, so it pulls them closer.",
     "hu": "Az atommagban nő a protonok száma, az elektronok viszont ugyanazon a héjon maradnak, ezért közelebb húzza őket."
    }
   },
   {
    "q": {
     "en": "Where in the table are the largest atoms, and why?",
     "hu": "Hol vannak a táblázatban a legnagyobb atomok, és miért?"
    },
    "a": {
     "en": "At the bottom left: many shells, and few protons compared with the noble gas at the end of the row to pull the outer one in.",
     "hu": "A bal alsó sarokban: sok héjuk van, és a sor végén álló nemesgázhoz képest kevés protonjuk húzza a külsőt."
    }
   },
   {
    "q": {
     "en": "Beryllium and aluminium are diagonal neighbours. In what do they resemble each other?",
     "hu": "A berillium és az alumínium átlós szomszédok. Miben hasonlítanak?"
    },
    "a": {
     "en": "Their electronegativities are close (1.57 and 1.61), and the oxides of both react with acids and with strong bases.",
     "hu": "Az elektronegativitásuk közeli (1,57 és 1,61), és mindkettő oxidja reagál savakkal és erős bázisokkal is."
    }
   }
  ]
 },
 {
  "id": "oxstates",
  "lv": 2,
  "th": "Reactions",
  "en": "Oxidation states",
  "hu": "Oxidációs számok",
  "pre": [
   "Chemical bonds"
  ],
  "steps": [
   {
    "h": "#view=ox&level=core",
    "en": "When atoms bond, electrons shift towards the atom that pulls harder. The oxidation state is a bookkeeping number that counts this as if the shift were complete:[1] both electrons of a bond go to the atom that pulls harder (fluorine pulls hardest, oxygen next), and identical atoms share them equally. An atom that gives electrons away counts +, one that takes them −. The tiles show the common states of each element.",
    "hu": "Amikor az atomok kötést alkotnak, az elektronok az erősebben húzó atom felé tolódnak. Az oxidációs szám olyan könyvelés, amely ezt úgy számolja, mintha az eltolódás teljes lenne:[1] a kötés mindkét elektronja az erősebben húzó atomhoz kerül (a fluor húz a legerősebben, utána az oxigén), azonos atomok pedig egyenlően osztoznak. Az elektront leadó atom +, a felvevő − előjelet kap. A csempék az egyes elemek gyakori oxidációs számait mutatják.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#sulfur&view=ox&level=core",
    "en": "Four rules are enough for most formulas. 1. In a pure element every atom is 0. 2. In a simple ion it equals the charge: +2 in Fe²⁺. 3. In compounds hydrogen is usually +1, oxygen usually −2, fluorine always −1. 4. The sum equals the charge of the whole: 0 for a molecule.[1] So in SO₂ two oxygens count −4, and sulfur has to be +4. (Exceptions exist: in hydrogen peroxide, H₂O₂, oxygen is −1.)[1]",
    "hu": "A legtöbb képlethez elég négy szabály. 1. Tiszta elemben minden atomé 0. 2. Egyszerű ionban a töltéssel egyenlő: a Fe²⁺-ban +2. 3. Vegyületben a hidrogéné többnyire +1, az oxigéné többnyire −2, a fluoré mindig −1. 4. Az összeg az egész töltésével egyenlő: molekulánál 0.[1] Az SO₂-ban a két oxigén −4-et ér, a kéné ezért +4. (Vannak kivételek: a hidrogén-peroxidban, a H₂O₂-ban az oxigéné −1.)[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ],
    "fig": "pairs"
   },
   {
    "h": "#sulfur&view=ox&level=core",
    "en": "Sulfur climbs the whole ladder from −2 to +6. It is −2 in hydrogen sulfide, H₂S, the gas that smells of rotten eggs; 0 in sulfur itself; +4 in sulfur dioxide, SO₂; and +6 in sulfuric acid, H₂SO₄.[1] Tap a highlighted number in the panel for an example compound.",
    "hu": "A kén a teljes létrát bejárja −2-től +6-ig. A kén-hidrogénben, a záptojásszagú H₂S-ben −2, magában a kénben 0, a kén-dioxidban, az SO₂-ban +4, a kénsavban, a H₂SO₄-ben +6.[1] Egy példavegyületért koppints a panel valamelyik kiemelt számára.",
    "sec": "oxid",
    "act": "#ox6",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#nitrogen&view=ox&level=core",
    "en": "Nitrogen spans an equally wide range, from −3 to +5: −3 in ammonia, NH₃; 0 in the nitrogen of the air, N₂; +2 in nitrogen monoxide, NO; +4 in the brown gas nitrogen dioxide, NO₂; and +5 in nitric acid, HNO₃.[1] In laughing gas, N₂O, the two nitrogen atoms together are +2, an average of +1 each.",
    "hu": "A nitrogén oxidációs számai ugyanilyen széles tartományt fognak át, −3-tól +5-ig: az ammóniában, az NH₃-ban −3, a levegő nitrogénjében, az N₂-ben 0, a nitrogén-monoxidban, az NO-ban +2, a barna nitrogén-dioxidban, az NO₂-ben +4, a salétromsavban, a HNO₃-ban +5.[1] A kéjgázban, az N₂O-ban a két nitrogénatom oxidációs számának összege +2, átlagosan tehát +1.",
    "sec": "oxid",
    "act": "#ox5",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Supplemental_Modules_(Organic_Chemistry)/Amines/Properties_of_Amines/Oxidation_States_of_Nitrogen"
    ]
   },
   {
    "h": "#manganese&view=ox&level=core",
    "en": "Manganese has many states, from +2 in its pale pink salts to +7 in purple permanganate.[1] The panel has scrolled to its Oxidation section and opened +7: the card lists compounds in that state and draws their structure, with the manganese atoms marked. Point at or tap the other numbers to compare.",
    "hu": "A mangánnak sok oxidációs száma van, a halvány rózsaszín sóiban +2-től a lila permanganátban +7-ig.[1] A panel az Oxidáció részhez görgetett, és megnyitotta a +7-et: a kártya felsorolja az ilyen oxidációs számú vegyületeket, és felrajzolja a szerkezetüket, a mangánatomokat kiemelve. Mutass rá vagy koppints a többi számra is, és hasonlítsd össze őket.",
    "sec": "oxid",
    "act": "#ox7",
    "src": [
     "https://chem.libretexts.org/Courses/University_of_California_Davis/UCDemos/Oxidation_States_of_Manganese"
    ]
   },
   {
    "h": "#iron&view=ox&level=core",
    "en": "An oxidation state belongs to a single atom and is usually a whole number. Sometimes a formula seems to give a fraction: in magnetite, Fe₃O₄, the four oxygens count −8, so iron is +8/3 on average. Formally one iron is +2 and two are +3; the average hides the difference. (In the real crystal some electrons hop between iron atoms, so the formal states are a model.)[1] The example opened here is a compound in which iron is +3.",
    "hu": "Az oxidációs szám egyetlen atomhoz tartozik, és rendszerint egész szám. Néha egy képlet törtet ad: a magnetitben, a Fe₃O₄-ben a négy oxigén −8-at ér, így a vas átlagosan +8/3. Formálisan egy vas +2-es, kettő pedig +3-as; az átlag eltakarja a különbséget. (A valódi kristályban egyes elektronok vasatomok között ugrálnak, így a formális oxidációs számok modellt írnak le.)[1] Az itt megnyitott példa olyan vegyület, amelyben a vas +3-as.",
    "sec": "oxid",
    "act": "#ox3",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10405268"
    ]
   },
   {
    "h": "#carbon&view=ox&level=core",
    "fig": "oxchange",
    "en": "What are these numbers good for? They show who gives and who takes in a reaction. If the oxidation state of an atom rises, it is oxidised; if it falls, it is reduced.[1] When magnesium burns, 2 Mg + O₂ → 2 MgO, magnesium goes from 0 to +2 and oxygen from 0 to −2: here electrons really are handed over. When carbon burns, C + O₂ → CO₂, no ions form, only shared pairs, and yet the numbers tell: carbon rises from 0 to +4, oxygen falls to −2. When an acid and a base neutralise each other, no number changes: that is not a redox reaction.",
    "hu": "Mire jók ezek a számok? Megmutatják, ki ad és ki vesz fel egy reakcióban. Ha egy atom oxidációs száma nő, az atom oxidálódik; ha csökken, redukálódik.[1] Amikor a magnézium ég, 2 Mg + O₂ → 2 MgO, a magnézium 0-ról +2-re, az oxigén 0-ról −2-re kerül: itt valóban elektronok kerülnek át. Amikor a szén ég, C + O₂ → CO₂, nem lesznek ionok, csak közös elektronpárok, a számok mégis eligazítanak: a szén 0-ról +4-re nő, az oxigén −2-re csökken. Ha egy sav és egy bázis közömbösíti egymást, egyik szám sem változik: ez nem redoxireakció.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#view=scat&level=core&question=13",
    "en": "Valence electrons are the ones an atom can use for bonding; here they are counted from the group. Can the oxidation number reach their full number? Up to group 8 or 9 often yes, and the dots sit on the dashed line. This is bookkeeping: such an atom has not really lost all these electrons, it shares them. Further right the highest number stays below the line.",
    "hu": "A vegyértékelektronok azok, amelyeket egy atom kötésre használhat; itt a csoport alapján számoljuk őket. Elérheti-e az oxidációs szám a teljes számukat? A 8. vagy 9. csoportig gyakran igen, a pontok a szaggatott vonalon ülnek. Ez könyvelés: az ilyen atom valójában nem veszítette el ezeket az elektronokat, hanem osztozik rajtuk. Tovább jobbra a legnagyobb szám a vonal alatt marad."
   },
   {
    "h": "#view=scat&level=core&question=15",
    "en": "Against atomic number the highest oxidation state rises and falls in waves, one wave per period. This is periodicity again, seen through chemistry.",
    "hu": "A rendszám függvényében a legmagasabb oxidációs szám hullámokban emelkedik és esik, periódusonként egy hullámmal. Ez megint a periodicitás, ezúttal a kémia szemüvegén át."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "In sulfuric acid, H₂SO₄, hydrogen is +1 and oxygen −2. What is sulfur?",
     "hu": "A kénsavban, a H₂SO₄-ben a hidrogén +1, az oxigén −2. Mennyi a kéné?"
    },
    "a": {
     "en": "+6, its highest state: two hydrogens and four oxygens add up to −6, and the molecule is neutral. It matches sulfur's six outer electrons.",
     "hu": "+6, a legmagasabb oxidációs száma: a két hidrogén és a négy oxigén összesen −6, a molekula pedig semleges. Ez megegyezik a kén hat külső elektronjával."
    }
   },
   {
    "q": {
     "en": "What is the oxidation state of oxygen in water?",
     "hu": "Mennyi az oxigén oxidációs száma a vízben?"
    },
    "a": {
     "en": "−2: oxygen pulls harder than hydrogen, so both bonding pairs are counted for oxygen, and each hydrogen is +1.",
     "hu": "−2: az oxigén erősebben húz, mint a hidrogén, ezért mindkét kötő elektronpárt neki számoljuk, és mindkét hidrogén +1."
    }
   },
   {
    "q": {
     "en": "Why does fluorine never have a positive oxidation state?",
     "hu": "Miért nincs a fluornak soha pozitív oxidációs száma?"
    },
    "a": {
     "en": "It pulls on electrons harder than any other element, so it never gives them away.",
     "hu": "Minden más elemnél erősebben húzza az elektronokat, ezért soha nem adja le őket."
    }
   },
   {
    "q": {
     "en": "What is the average oxidation state of iron in Fe₃O₄, and how is it split formally?",
     "hu": "Mennyi a vas átlagos oxidációs száma a Fe₃O₄-ben, és hogyan oszlik meg formálisan?"
    },
    "a": {
     "en": "+8/3 on average. Formally one iron is +2 and two are +3.",
     "hu": "Átlagosan +8/3. Formálisan egy vas +2-es, kettő +3-as."
    }
   },
   {
    "q": {
     "en": "What is the oxidation state of sulfur in SO₂ and in H₂S?",
     "hu": "Mennyi a kén oxidációs száma az SO₂-ban és a H₂S-ben?"
    },
    "a": {
     "en": "+4 in SO₂ (two oxygens count −4) and −2 in H₂S (two hydrogens count +2).",
     "hu": "Az SO₂-ban +4 (a két oxigén −4-et ér), a H₂S-ben −2 (a két hidrogén +2-t ér)."
    }
   },
   {
    "q": {
     "en": "Which compound in this tour contains nitrogen at +5?",
     "hu": "A túrán bemutatott vegyületek közül melyikben +5 a nitrogén oxidációs száma?"
    },
    "a": {
     "en": "Nitric acid, HNO₃.",
     "hu": "A salétromsavban, a HNO₃-ban."
    }
   },
   {
    "q": {
     "en": "In N₂ + 3 H₂ → 2 NH₃, which element is oxidised and which is reduced?",
     "hu": "Az N₂ + 3 H₂ → 2 NH₃ reakcióban melyik elem oxidálódik, és melyik redukálódik?"
    },
    "a": {
     "en": "Hydrogen is oxidised, from 0 to +1. Nitrogen is reduced, from 0 to −3.",
     "hu": "A hidrogén oxidálódik, 0-ról +1-re. A nitrogén redukálódik, 0-ról −3-ra."
    }
   }
  ]
 },
 {
  "id": "acids",
  "lv": 2,
  "th": "Reactions",
  "en": "Acids, bases and the amphoteric staircase",
  "hu": "Savak, bázisok és az amfoter lépcső",
  "pre": [
   "Oxidation states"
  ],
  "steps": [
   {
    "h": "#chlorine&view=oxa&level=core",
    "en": "First, what is an acid? A substance that gives hydrogen ions, H⁺, away: single protons, which a water molecule takes up.[1] Hydrogen chloride does this in water: HCl + H₂O → H₃O⁺ + Cl⁻; the solution is hydrochloric acid. A base takes up H⁺. Ammonia does: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.[1] Sodium hydroxide brings its OH⁻ ions along ready-made.",
    "hu": "Először is: mi a sav? Olyan anyag, amely hidrogéniont, H⁺-t ad le: ez egyetlen proton, amelyet egy vízmolekula vesz át.[1] A hidrogén-klorid vízben ezt teszi: HCl + H₂O → H₃O⁺ + Cl⁻; az oldat a sósav. A bázis H⁺-t vesz fel. Ilyen az ammónia: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.[1] A nátrium-hidroxid készen hozza magával az OH⁻-ionjait.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases"
    ],
    "fig": "proton"
   },
   {
    "h": "#hydrogen&view=oxa&level=core",
    "en": "The pH tells how acidic a solution is. Pure water is neutral at pH 7 (at 25 °C); below that a solution is acidic, above it basic.[1] In dilute solutions each step of 1 means about ten times as many H₃O⁺ ions: lemon juice, near pH 2, has about 100 000 times as many as water. When an acid and a base meet, H₃O⁺ and OH⁻ form water, and a salt is left: this is neutralisation.[2] Strong acids and bases burn skin and eyes.",
    "hu": "Azt, hogy mennyire savas egy oldat, a pH mutatja. A tiszta víz pH-ja 7, ez semleges (25 °C-on); ez alatt az oldat savas, fölötte lúgos.[1] Híg oldatban minden 1-es lépés nagyjából tízszer annyi H₃O⁺-iont jelent: a 2 körüli pH-jú citromlében nagyjából százezerszer annyi van, mint a vízben. Ha egy sav és egy bázis találkozik, a H₃O⁺ és az OH⁻ vízzé alakul, és só marad: ez a közömbösítés.[2] Az erős savak és lúgok marják a bőrt és a szemet.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh",
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ],
    "fig": "phscale"
   },
   {
    "h": "#chlorine&view=oxa&level=core",
    "fig": "acidstr",
    "en": "“Strong” and “weak” say how large a part of an acid gives its H⁺ away in water. In a strong acid it is practically all: hydrochloric acid and nitric acid are such. In a weak acid it is only a small part at any moment, because the reaction also runs back.[1] Take the same number of molecules in a litre, 0.1 mol. Of hydrogen chloride all react, and the pH is 1. Of acetic acid, the acid of vinegar, about one in 75 does, and the pH is 2.9.[1] With bases it is the same: sodium hydroxide is strong,[1] ammonia is weak. Weak does not mean dilute: a dilute acid is one with little of it in the water.",
    "hu": "Az „erős” és a „gyenge” azt mondja meg, hogy a sav mekkora része adja le vízben a H⁺-t. Az erős savnál gyakorlatilag mind: ilyen a sósav és a salétromsav. A gyenge savnál egyszerre csak kis része, mert a folyamat visszafelé is megy.[1] Vegyünk mindkettőből literenként ugyanannyi molekulát, 0,1 mólt. A hidrogén-klorid mind reagál, és a pH 1. Az ecetsavból nagyjából minden 75. molekula, és a pH 2,9.[1] A bázisoknál ugyanez a helyzet: a nátrium-hidroxid erős,[1] az ammónia gyenge. A gyenge nem azt jelenti, hogy híg: híg az a sav, amelyből kevés van a vízben.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases"
    ]
   },
   {
    "h": "#view=oxa&level=core",
    "en": "Most elements combine with oxygen, and how the oxide behaves follows the table. Many metal oxides are basic: sodium oxide gives sodium hydroxide with water, a strong base (Na₂O + H₂O → 2 NaOH).[1] Many nonmetal oxides are acidic: sulfur trioxide gives sulfuric acid (SO₃ + H₂O → H₂SO₄).[1] Some oxides, such as silicon dioxide, do not react with water;[1] for them we look at how they react with acids or bases. Blue marks basic, red acidic.",
    "hu": "A legtöbb elem egyesül az oxigénnel, és hogy az oxid hogyan viselkedik, az a táblázatot követi. Sok fémoxid bázikus: a nátrium-oxid vízzel nátrium-hidroxidot, erős bázist ad (Na₂O + H₂O → 2 NaOH).[1] Sok nemfém-oxid savas: a kén-trioxid vízzel kénsavat ad (SO₃ + H₂O → H₂SO₄).[1] Egyes oxidok, például a szilícium-dioxid, vízzel nem reagálnak;[1] ezeknél azt vizsgáljuk, hogyan reagálnak savakkal vagy bázisokkal. A kék a bázikus, a piros a savas jelleget jelöli.",
    "src": [
     "https://chemguide.co.uk/inorganic/period3/oxidesh2o.html"
    ]
   },
   {
    "h": "#sodium&view=oxa&level=core",
    "en": "Walk along period 3 from left to right. Na₂O is basic; MgO is basic too and reacts slowly with water, forming magnesium hydroxide, Mg(OH)₂.[1] Al₂O₃ is amphoteric, meaning that it reacts with both acids and bases.[1] SiO₂, P₄O₁₀, SO₃ and Cl₂O₇ are acidic. As the elements become less metallic, their oxides turn from basic to acidic.",
    "hu": "Haladj végig a 3. perióduson balról jobbra. A Na₂O bázikus; az MgO is bázikus, vízzel lassan reagál, és magnézium-hidroxid, Mg(OH)₂ keletkezik.[1] Az Al₂O₃ amfoter, vagyis savakkal és bázisokkal is reagál.[1] Az SiO₂, a P₄O₁₀, az SO₃ és a Cl₂O₇ savas. Ahogy az elemek egyre kevésbé fémesek, oxidjaik bázikusból savassá válnak.",
    "src": [
     "https://chemguide.co.uk/inorganic/period3/oxidesh2o.html"
    ]
   },
   {
    "h": "#aluminium&view=oxa&level=core",
    "en": "Aluminium oxide dissolves in hydrochloric acid, giving aluminium chloride, and reacts with hot concentrated sodium hydroxide solution, giving aluminate ions, [Al(OH)₄]⁻.[1] (Strongly heated oxide, like the mineral corundum, hardly dissolves in either.) Zinc oxide behaves the same way and forms zincate ions, [Zn(OH)₄]²⁻.[2] The elements with amphoteric oxides form a rough band across the table: beryllium, aluminium, zinc, gallium, germanium, tin, lead, antimony.",
    "hu": "Az alumínium-oxid sósavban alumínium-kloriddá oldódik, forró, tömény nátrium-hidroxid-oldattal pedig aluminátionokat, [Al(OH)₄]⁻ képez.[1] (Az erősen kihevített oxid, akárcsak a korund ásvány, egyikben sem igen oldódik.) A cink-oxid ugyanígy viselkedik, belőle cinkátionok, [Zn(OH)₄]²⁻ keletkeznek.[2] Az amfoter oxidú elemek nagyjából egy sávot rajzolnak a táblázatba: berillium, alumínium, cink, gallium, germánium, ón, ólom, antimon.",
    "src": [
     "https://chemguide.co.uk/inorganic/period3/oxidesh2o.html",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/07%3A_Acids_bases_and_ions_in_aqueous_solution/7.08%3A_Amphoteric_Oxides_and_Hydroxides/7.8A%3A_Amphoteric_Behavior"
    ]
   },
   {
    "h": "#chromium&view=oxa&level=core",
    "en": "The oxidation state matters too. Chromium's tile is split in two: Cr₂O₃ (+3) is amphoteric and CrO₃ (+6) acidic; with water CrO₃ gives chromic acid.[1] At +2 chromium is basic: its hydroxide, Cr(OH)₂, reacts with acids.[2] (Solid CrO is not known in nature.[3]) Manganese goes the same way, up to Mn₂O₇ (+7).[4] For the same element, higher oxidation states generally give more acidic oxides: at +6 chromium draws electron density away from the oxygens more strongly than at +2. Oxidation numbers are a way of counting electrons: CrO₃ contains no bare Cr⁶⁺ ions.",
    "hu": "Az oxidációs szám is számít. A króm csempéje kétfelé osztott: a Cr₂O₃ (+3) amfoter, a CrO₃ (+6) savas, vízzel krómsavat ad.[1] A +2-es króm bázikus: a hidroxidja, a Cr(OH)₂ savakkal reagál.[2] (Szilárd CrO a természetben nem ismert.[3]) A mangán ugyanígy viselkedik, egészen az Mn₂O₇-ig (+7).[4] Ugyanannak az elemnek a magasabb oxidációs számú oxidjai általában savasabbak: a króm +6-os állapotban erősebben vonzza az oxigének elektronfelhőjét, mint +2-esben. Az oxidációs szám az elektronok elszámolását segíti: a CrO₃-ban nincsenek csupasz Cr⁶⁺-ionok.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds",
     "https://melscience.com/US-en/articles/oxidation-states-chromium/",
     "https://research.rug.nl/en/publications/stabilizing-cro-by-epitaxial-growth/",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/07%3A_Acids_bases_and_ions_in_aqueous_solution/7.08%3A_Amphoteric_Oxides_and_Hydroxides/7.8A%3A_Amphoteric_Behavior"
    ]
   },
   {
    "h": "#carbon&view=oxa&level=core",
    "en": "A few oxides, such as carbon monoxide (CO), nitrogen monoxide (NO) and laughing gas (N₂O), normally show neither acidic nor basic behaviour in water. Water itself can do both: it gives H⁺ to ammonia and takes it from hydrogen chloride.[1] Of the noble gases, xenon forms several oxides, including the explosive XeO₃[2] and XeO₄, which is unstable at room temperature;[3] the lighter noble gases form none under ordinary conditions.",
    "hu": "Néhány oxid, például a szén-monoxid (CO), a nitrogén-monoxid (NO) és a kéjgáz (N₂O) vízben általában sem savas, sem bázikus jelleget nem mutat. Maga a víz mindkettőre képes: az ammóniának H⁺-t ad, a hidrogén-kloridtól átveszi.[1] A nemesgázok közül a xenonnak több oxidja is van, köztük a robbanékony XeO₃[2] és a szobahőmérsékleten bomlékony XeO₄;[3] a könnyebb nemesgázok szokásos körülmények között nem képeznek oxidot.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/14-1-bronsted-lowry-acids-and-bases",
     "https://openstax.org/books/chemistry-2e/pages/18-12-occurrence-preparation-and-properties-of-the-noble-gases",
     "https://doi.org/10.1126/science.143.3612.1322"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "In HCl + H₂O → H₃O⁺ + Cl⁻, which is the acid and which the base?",
     "hu": "A HCl + H₂O → H₃O⁺ + Cl⁻ folyamatban melyik a sav, és melyik a bázis?"
    },
    "a": {
     "en": "HCl gives the H⁺, so it is the acid; water takes it, so here it is the base.",
     "hu": "A HCl adja a H⁺-t, tehát ő a sav; a víz felveszi, tehát itt ő a bázis."
    }
   },
   {
    "q": {
     "en": "One solution has pH 3, another pH 5. Which is more acidic, and by how much?",
     "hu": "Az egyik oldat pH-ja 3, a másiké 5. Melyik savasabb, és mennyivel?"
    },
    "a": {
     "en": "The one with pH 3: it has about 10 × 10 = 100 times as many H₃O⁺ ions in the same volume.",
     "hu": "A 3-as pH-jú: ugyanakkora térfogatában nagyjából 10 × 10 = 100-szor annyi H₃O⁺-ion van."
    }
   },
   {
    "q": {
     "en": "Which oxide gives sulfuric acid with water, and which slowly forms Mg(OH)₂?",
     "hu": "Melyik oxidból lesz vízzel kénsav, és melyikből képződik lassan Mg(OH)₂?"
    },
    "a": {
     "en": "SO₃ gives the acid, so it is acidic; MgO gives the hydroxide, so it is basic.",
     "hu": "Az SO₃-ból kénsav lesz, tehát savas; az MgO-ból magnézium-hidroxid, tehát bázikus."
    }
   },
   {
    "q": {
     "en": "What happens when aluminium oxide is heated with concentrated sodium hydroxide solution?",
     "hu": "Mi történik, ha az alumínium-oxidot tömény nátrium-hidroxid-oldattal melegítjük?"
    },
    "a": {
     "en": "It reacts to form soluble aluminate, because aluminium oxide is amphoteric.",
     "hu": "Oldható aluminát keletkezik, mert az alumínium-oxid amfoter."
    }
   },
   {
    "q": {
     "en": "Why is CrO₃ acidic but Cr(OH)₂ basic?",
     "hu": "Miért savas a CrO₃, és miért bázikus a Cr(OH)₂?"
    },
    "a": {
     "en": "In CrO₃ chromium has oxidation number +6, in Cr(OH)₂ +2. At +6 it draws electron density away from the oxygens more strongly, so they are less able to accept a proton, and the oxide behaves like a nonmetal's.",
     "hu": "A króm oxidációs száma a CrO₃-ban +6, a Cr(OH)₂-ban +2. +6-os állapotban erősebben vonzza az oxigének elektronfelhőjét, így azok nehezebben vesznek fel protont, és az oxid úgy viselkedik, mint egy nemfémé."
    }
   },
   {
    "q": {
     "en": "Name an oxide that is neither acidic nor basic.",
     "hu": "Mondj egy oxidot, amely sem savas, sem bázikus!"
    },
    "a": {
     "en": "Carbon monoxide (or nitrogen monoxide, or laughing gas).",
     "hu": "A szén-monoxid (vagy a nitrogén-monoxid, vagy a kéjgáz)."
    }
   },
   {
    "q": {
     "en": "Can a dilute solution of a strong acid be less acidic than a concentrated solution of a weak one?",
     "hu": "Lehet-e egy erős sav híg oldata kevésbé savas, mint egy gyenge sav tömény oldata?"
    },
    "a": {
     "en": "Yes. In hydrochloric acid of 0.0001 mol/dm³ the pH is 4; in acetic acid of 0.1 mol/dm³ it is 2.9. Strong and weak tell which part of the molecules gives H⁺, not how many molecules there are.",
     "hu": "Igen. A 0,0001 mol/dm³-es sósav pH-ja 4, a 0,1 mol/dm³-es ecetsavé 2,9. Az erős és a gyenge azt mondja meg, a molekulák mekkora része ad le H⁺-t, nem azt, hogy hány molekula van."
    }
   }
  ]
 },
 {
  "id": "redox",
  "lv": 2,
  "en": "Redox potentials and the galvanic cell",
  "hu": "Redoxpotenciál és galvánelem",
  "pre": [
   "Ions: atoms with a charge",
   "Who gives, who takes: the activity series",
   "How much is a mole?"
  ],
  "steps": [
   {
    "h": "#zinc&view=redox&level=core",
    "en": "Zinc in copper(II) sulfate solution, now as an equation: Zn + Cu²⁺ → Zn²⁺ + Cu. Zinc gives two electrons away: this is oxidation. The copper ion takes them up: this is reduction.[1] The oxidation state, in a simple ion the same as the charge, rises in oxidation (zinc: 0 → +2) and falls in reduction (copper: +2 → 0). One never happens without the other; together they are a redox reaction. Zinc, which gives the electrons, is the reducing agent; the copper ion, which takes them, is the oxidising agent.[1]",
    "hu": "Cink a réz(II)-szulfát oldatában, most már egyenlettel: Zn + Cu²⁺ → Zn²⁺ + Cu. A cink két elektront ad le: ez az oxidáció. A rézion felveszi őket: ez a redukció.[1] Az oxidációs szám, amely egyszerű ionnál maga a töltés, oxidációkor nő (cink: 0 → +2), redukciókor csökken (réz: +2 → 0). Az egyik soha nem megy végbe a másik nélkül; a kettő együtt a redoxireakció. A cink, amely az elektronokat adja, a redukálószer; a rézion, amely felveszi őket, az oxidálószer.[1]",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#zinc&view=redox&level=core&pair=copper",
    "en": "In the zinc and copper reaction the electrons jump straight across. Separate the two halves, and they have to take a wire: this is a galvanic cell. Every battery works on this principle. Zinc dips into a zinc salt solution, copper into a copper salt solution, and a salt bridge, a tube soaked with salt solution, lets ions through so that no charge builds up.[1] At the anode zinc is oxidised, at the cathode copper ions are reduced.[1] The panel builds the cell: 1.10 V.",
    "hu": "A cink és a réz reakciójában az elektronok közvetlenül ugranak át. Ha szétválasztjuk a két felet, dróton kell menniük: ez a galvánelem. Ezen az elven működik minden elem és akkumulátor. A cink egy cinksó, a réz egy rézsó oldatába merül, és egy sóhíd, sóoldattal átitatott cső engedi át az ionokat, hogy ne halmozódjon fel töltés.[1] Az anódon a cink oxidálódik, a katódon a rézionok redukálódnak.[1] A panel összerakja a cellát: 1,10 V.",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells"
    ],
    "fig": "gcell"
   },
   {
    "h": "#view=redox&level=core",
    "en": "The standard redox potential, E°, measures in volts how eagerly an element and its ion trade electrons in water, compared with hydrogen at 0 V.[1] Very negative means the metal gives electrons away easily, a strong reducing agent, like lithium at −3.04 V. Very positive means the substance grabs electrons, a strong oxidising agent, like fluorine at +2.87 V.[1]",
    "hu": "A standard redoxpotenciál, az E° voltban méri, mennyire szívesen cserél elektront egy elem és az ionja vízben, a 0 V-os hidrogénhez képest.[1] Erősen negatív érték: a fém könnyen leadja az elektronjait, erős redukálószer, mint a −3,04 V-os lítium. Erősen pozitív érték: az anyag elragadja az elektronokat, erős oxidálószer, mint a +2,87 V-os fluor.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials"
    ]
   },
   {
    "h": "#silver&view=redox&level=core&pair=copper",
    "en": "The standard voltage of a cell is the difference of the two potentials, cathode minus anode. For silver and copper: +0.80 V − (+0.34 V) = 0.46 V.[1] Here silver, with the higher potential, is the cathode. The potentials are not multiplied by the numbers in the equation, although silver takes one electron and copper gives two. “Standard” means 25 °C, 1 mol/dm³ solutions and gases at 1 bar.[1] In other solutions the voltage is somewhat different.",
    "hu": "Egy cella standard feszültsége a két potenciál különbsége: katód mínusz anód. Az ezüst és a réz esetén +0,80 V − (+0,34 V) = 0,46 V.[1] Itt a nagyobb potenciálú ezüst a katód. A potenciálokat nem szorozzuk az egyenlet együtthatóival, pedig az ezüstion egy elektront vesz fel, a réz kettőt ad le. A „standard” 25 °C-ot, 1 mol/dm³-es oldatokat és 1 bar nyomású gázokat jelent.[1] Más töménységnél a feszültség is kicsit más.",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials"
    ]
   },
   {
    "h": "#iron&view=redox&level=core&pair=zinc",
    "en": "Back to rusting iron, now with numbers. Zinc's E° (−0.76 V) is lower than iron's (−0.44 V),[1] so in a scratched zinc coating zinc is the anode and dissolves, while the iron is protected.[2] Tin's (−0.14 V) is higher, so at a scratch in a tin can iron is the anode and rusts.[3] The cell builder in the panel pairs iron with zinc; choose tin instead, and see the roles change.",
    "hu": "Vissza a rozsdásodó vashoz, most már számokkal. A cink E°-je (−0,76 V) kisebb a vasénál (−0,44 V),[1] ezért a megkarcolt cinkbevonatban a cink az anód, az oldódik, a vas pedig védve marad.[2] Az óné (−0,14 V) nagyobb, ezért a megkarcolt konzervdobozon a vas az anód, és rozsdásodik.[3] A panel galvánelem-építője a vasat a cinkkel párosítja; válaszd helyette az ónt, és nézd meg, hogyan cserélődnek a szerepek.",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials",
     "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion",
     "https://www.princeton.edu/~maelabs/mae324/12/corro_30.htm"
    ]
   },
   {
    "h": "#chlorine&view=redox&level=core",
    "en": "Nonmetals have potentials too. The halogens take electrons: the tiles show +1.36 V for chlorine, +1.07 V for bromine and +0.54 V for iodine. The higher the value, the more strongly the element takes them, so each halogen pushes those with a lower value out of their salts. Chlorine water turns potassium bromide solution yellow-brown with bromine: Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂.[1] The reverse does not happen. Chlorine and bromine are poisonous.",
    "hu": "A nemfémeknek is van potenciáljuk. A halogének elektront vesznek fel: a csempéken a klóré +1,36 V, a brómé +1,07 V, a jódé +0,54 V. Minél nagyobb az érték, annál erősebben veszi el az elem az elektront, ezért mindegyik halogén kiszorítja a kisebb értékűeket a sóikból. A klóros víz sárgásbarnára színezi a kálium-bromid oldatát, mert bróm szabadul fel: Cl₂ + 2 Br⁻ → 2 Cl⁻ + Br₂.[1] Fordítva ez nem történik meg. A klór és a bróm mérgező.",
    "sec": "redox",
    "fig": "displace",
    "src": [
     "https://edu.rsc.org/experiments/halogens-in-aqueous-solution-and-their-displacement-reactions/733.article"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "In Zn + Cu²⁺ → Zn²⁺ + Cu, what is oxidised and what is reduced?",
     "hu": "A Zn + Cu²⁺ → Zn²⁺ + Cu folyamatban mi oxidálódik, és mi redukálódik?"
    },
    "a": {
     "en": "Zinc is oxidised: it gives two electrons away. The copper ion is reduced: it takes them up.",
     "hu": "A cink oxidálódik: két elektront ad le. A rézion redukálódik: felveszi őket."
    }
   },
   {
    "q": {
     "en": "What is the standard voltage of a cell made of zinc (−0.76 V) and silver (+0.80 V)?",
     "hu": "Mekkora a cinkből (−0,76 V) és ezüstből (+0,80 V) álló cella standard feszültsége?"
    },
    "a": {
     "en": "0.80 V − (−0.76 V) = 1.56 V; zinc is the anode.",
     "hu": "0,80 V − (−0,76 V) = 1,56 V; a cink az anód."
    }
   },
   {
    "q": {
     "en": "What is the salt bridge for?",
     "hu": "Mire való a sóhíd?"
    },
    "a": {
     "en": "It lets ions move between the two solutions, so that no charge builds up and the current can go on flowing.",
     "hu": "Átengedi az ionokat a két oldat között, így nem halmozódik fel töltés, és tovább folyhat az áram."
    }
   },
   {
    "q": {
     "en": "Which element is the strongest oxidising agent?",
     "hu": "Melyik elem a legerősebb oxidálószer?"
    },
    "a": {
     "en": "Fluorine, at +2.87 V: it takes electrons from almost anything.",
     "hu": "A fluor, +2,87 V-tal: szinte bármitől elveszi az elektronokat."
    }
   },
   {
    "q": {
     "en": "Will bromine free iodine from potassium iodide solution? And iodine bromine from potassium bromide?",
     "hu": "Kiszorítja-e a bróm a jódot a kálium-jodid-oldatból? És a jód a brómot a kálium-bromidból?"
    },
    "a": {
     "en": "Bromine frees iodine, because it stands above it in the group; iodine cannot free bromine.",
     "hu": "A bróm kiszorítja a jódot, mert fölötte áll a csoportban; a jód a brómot nem."
    }
   }
  ],
  "th": "Reactions"
 },
 {
  "id": "whyreact",
  "lv": 2,
  "th": "Reactions",
  "en": "Why do reactions happen?",
  "hu": "Miért mennek végbe a reakciók?",
  "pre": [
   "What happens in a chemical reaction?",
   "Chemical bonds",
   "How much is a mole?"
  ],
  "steps": [
   {
    "h": "#potassium&view=rx&level=core",
    "en": "Drop potassium into water and it bursts into flame at once. Gold can lie in the sea for centuries and stays gold. Paper lies in air for years, but one match is enough and it burns. Why do some reactions happen by themselves, others only after a push, and others not at all? There are two questions hidden here, and they are easily confused. The first: in which direction does a change run by itself? The second: how fast does it go? This tour takes them one at a time. It begins with an idea that seems obvious and turns out to be only half the truth: that reactions happen because they give off energy.",
    "hu": "Ha kálium kerül a vízbe, azonnal lángra lobban. Az arany évszázadokig heverhet a tengerben, és arany marad. A papír évekig áll a levegőn, de egyetlen gyufától lángra kap. Miért megy végbe az egyik reakció magától, a másik csak egy lökés után, a harmadik pedig sehogy? Két kérdés rejtőzik itt, és könnyű összekeverni őket. Az első: melyik irányba megy magától egy változás? A második: milyen gyorsan? Ez a túra egyenként veszi sorra őket. Egy kézenfekvőnek tűnő gondolattal kezdi, amelyről kiderül, hogy csak a fele igaz: hogy a reakciók azért mennek végbe, mert energiát adnak le."
   },
   {
    "h": "#chlorine&view=en&level=core",
    "en": "Where does the energy come from? Take H₂ + Cl₂ → 2 HCl. First bonds have to be broken, and that costs energy: 436 kJ for one mole of H–H, 243 for Cl–Cl, together 679. Then two moles of H–Cl bonds form, and each gives back 432 kJ, together 864.[1] More comes back than was spent, so 185 kJ are left over and go off as heat. Note that breaking a bond never gives energy. A reaction gives off heat when the new bonds are stronger than the old ones.",
    "hu": "Honnan jön az energia? Nézd ezt: H₂ + Cl₂ → 2 HCl. Előbb kötéseknek kell felszakadniuk, és ez energiába kerül: egy mól H–H kötés 436 kJ, a Cl–Cl 243, együtt 679. Aztán két mól H–Cl kötés jön létre, és mindegyik 432 kJ-t ad vissza, együtt 864-et.[1] Több jön vissza, mint amennyibe került, így 185 kJ marad, és hőként távozik. Jegyezd meg: egy kötés felszakítása soha nem ad energiát. Egy reakció akkor ad le hőt, ha az új kötések erősebbek a régieknél.",
    "fig": "wbonds",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds"
    ]
   },
   {
    "h": "#hydrogen&view=cat&level=core",
    "en": "Then why do hydrogen and chlorine, or paper and air, not react at once? Because the old bonds have to loosen before the new ones can pay for it. Molecules must collide, in the right position and hard enough. The least energy this takes is the activation energy: a hill between the starting substances and the products.[1] A flame helps the first molecules over the hill, and the heat they give off helps the next ones. A catalyst opens another path with a lower hill; the start and the end stay where they are.[2] The hill decides how fast a reaction runs, not whether it leads downhill.",
    "hu": "Akkor miért nem reagál azonnal a hidrogén a klórral vagy a papír a levegővel? Mert előbb a régi kötéseknek fel kell lazulniuk. A molekuláknak ütközniük kell, megfelelő helyzetben és elég erősen. Az ehhez szükséges legkisebb energia az aktiválási energia: egy domb a kiindulási anyagok és a termékek között.[1] A láng az első molekulákat segíti át a dombon, az általuk leadott hő pedig a következőket. A katalizátor másik utat nyit, alacsonyabb dombbal; a kezdet és a vég ott marad, ahol volt.[2] A domb a sebességet dönti el, nem az irányt.",
    "fig": "whill",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
     "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis"
    ]
   },
   {
    "h": "#nitrogen&view=cat&level=core",
    "en": "Now the surprise. An instant cold pack holds water and a salt, often ammonium nitrate, NH₄NO₃. Press it, the salt dissolves by itself, and the pack gets ice cold: down to −11 °C.[1] The process takes energy from its surroundings, it runs uphill, and still nobody has to drive it. Ice melting in a warm room does the same, and so does water that evaporates from your skin. So giving off energy cannot be the only thing that counts. What do these three have in common? In each, particles that were held close together end up freer to move about. (Ammonium nitrate can explode when heated; leave cold packs closed.)",
    "hu": "Most jön a meglepetés. Az instant hűtőtasakban víz van és egy só, gyakran ammónium-nitrát, NH₄NO₃. Ha megnyomod, a só magától feloldódik, és a tasak jéghideg lesz: akár −11 °C-os.[1] A folyamat a környezetétől vesz el energiát, vagyis felfelé halad, és mégsem kell senkinek hajtania. Ugyanezt teszi a meleg szobában olvadó jég, és a víz is, amely a bőrödről párolog. Nem lehet tehát az energia leadása az egyetlen, ami számít. Mi közös ebben a háromban? Mindegyikben olyan részecskék, amelyek szorosan össze voltak kötve, a végén szabadabban mozognak. (Az ammónium-nitrát hevítve felrobbanhat; a tasakot ne bontsd fel.)",
    "src": [
     "https://chemed.chem.purdue.edu/genchem/demosheets/21.3.html"
    ]
   },
   {
    "h": "#neon&view=state&t=298&level=core",
    "en": "Let a gas out of a bottle and it spreads through the room. It never gathers in the bottle again by itself. No force pushes it apart; it is a matter of counting. In the figure ten particles fly about in two halves of a box. Each can be left or right, which makes 2¹⁰ = 1024 arrangements, and in just one of them all ten are on the left. With four particles this happens fairly often, with ten seldom, and with a mole of them never. Spread-out states win because there are so many more of them.[1] The measure for this is called entropy: the more arrangements, the greater the entropy. Gases have much more of it than solids.[1]",
    "hu": "Engedj ki egy gázt a palackból, és szétterjed a szobában. Magától soha nem gyűlik vissza a palackba. Nem erő hajtja szét, ez számolás kérdése. Az ábrán tíz részecske repül egy doboz két felében. Mindegyik lehet balra vagy jobbra, ez 2¹⁰ = 1024 elrendezés, és ezek közül egyetlenegyben van mind a tíz a bal oldalon. Négy részecskével ez elég gyakran előfordul, tízzel ritkán, egy mólnyival soha. A szétterjedt állapotok azért győznek, mert sokkal több van belőlük.[1] Ennek a mértéke az entrópia: minél többféle elrendezés, annál nagyobb az entrópia. A gázoké sokkal nagyobb, mint a szilárd anyagoké.[1]",
    "fig": "wspread",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/16-2-entropy"
    ]
   },
   {
    "h": "#calcium&view=oxa&level=core",
    "en": "Heat given off spreads too: it makes the particles of the surroundings move more, so their entropy grows. The rule is that a change runs by itself if the entropy of the substances and the surroundings together grows.[1] Take limestone, CaCO₃ → CaO + CO₂. The gas that forms adds entropy, but the reaction draws heat out of the surroundings, and that takes entropy away. The same heat counts for less in hot surroundings. At 25 °C the loss wins, and mountains of limestone stand firm. Above roughly 900 °C the gain wins, and the stone falls apart into quicklime.[2,3]",
    "hu": "A leadott hő is szétterjed: a környezet részecskéi élénkebben mozognak tőle, így az ő entrópiájuk nő. A szabály: egy változás akkor megy magától, ha az anyagok és a környezet entrópiája együttvéve nő.[1] Nézd a mészkövet: CaCO₃ → CaO + CO₂. A keletkező gáz növeli az entrópiát, a reakció viszont hőt von el a környezettől, és ez csökkenti. Ugyanannyi hő forró környezetben kevesebbet számít. 25 °C-on a veszteség győz, és a mészkőhegyek szilárdan állnak. Nagyjából 900 °C fölött a nyereség győz, és a kő égetett mészre és gázra esik szét.[2,3]",
    "fig": "wlime",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/16-3-the-second-and-third-laws-of-thermodynamics",
     "https://www2.chem.wisc.edu/deptfiles/genchem/netorial/modules/thermodynamics/entropy/entropy09.htm",
      "https://www.taylorfrancis.com/books/9780429181498/chapters/10.1201/9781482277425-18"
    ]
   },
   {
    "h": "#nitrogen&view=ox&level=core",
    "en": "Must a reaction run to the end? Often it does not. In a closed kiln the carbon dioxide cannot escape, and some of it joins the quicklime again: CaCO₃ ⇌ CaO + CO₂. After a while both directions run equally fast. Nothing seems to happen any more, though both go on. This is equilibrium.[1] In an open kiln the gas escapes, and all of the stone turns into lime. The same is true of ammonia, N₂ + 3 H₂ ⇌ 2 NH₃. Heat drives it back, while cold makes it far too slow. So factories choose a middle way, with a catalyst and high pressure, and take the ammonia out as it forms. The tour “Fast and slow elements: rates and equilibrium” goes on from here.",
    "hu": "Végig kell mennie egy reakciónak? Sokszor nem megy végig. Zárt kemencéből a szén-dioxid nem tud elszökni, és egy része újra egyesül az égetett mésszel: CaCO₃ ⇌ CaO + CO₂. Egy idő után a két irány egyforma gyors lesz. Úgy tűnik, már semmi sem történik, pedig mindkettő zajlik. Ez az egyensúly.[1] Nyitott kemencéből a gáz elszáll, és az összes kőből mész lesz. Ugyanez áll az ammóniára: N₂ + 3 H₂ ⇌ 2 NH₃. A meleg visszafelé hajtja, hidegben viszont túlságosan lassú. A gyárak ezért középutat választanak, katalizátorral és nagy nyomással, és folyamatosan elvezetik a keletkező ammóniát. Innen a „Gyors és lassú elemek: reakciósebesség és egyensúly” túra folytatja.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/13-1-chemical-equilibria"
    ],
    "go": [
     [
      "rates",
      "Fast and slow elements: rates and equilibrium",
      "Gyors és lassú elemek: reakciósebesség és egyensúly"
     ]
    ]
   },
   {
    "h": "#carbon&view=ltype&level=core",
    "en": "Back to the two questions. Potassium and water: the direction is right and the hill low, so it goes at once. Paper in air: the direction is right but the hill is high, so it waits for the match. Diamond at room temperature: the direction leads to graphite, but the hill is so high that nothing ever shows.[1] Your ring is safe. Gold in air: the direction is wrong, and no catalyst can change that. Splitting water into hydrogen and oxygen also runs the wrong way, but electricity can drive it for as long as it flows. When you meet a new reaction, ask both questions: does it lead there by itself, and how high is the hill?",
    "hu": "Vissza a két kérdéshez. Kálium és víz: jó az irány, és alacsony a domb, ezért azonnal megy. Papír a levegőn: jó az irány, de magas a domb, ezért gyufára vár. Gyémánt szobahőmérsékleten: az irány a grafit felé vezet, de a domb olyan magas, hogy soha semmi nem látszik belőle.[1] A gyűrűd biztonságban van. Arany a levegőn: rossz az irány, és ezen semmilyen katalizátor nem segít. A víz felbontása hidrogénre és oxigénre szintén rossz irányba menne, de az elektromos áram hajthatja, amíg folyik. Ha új reakcióval találkozol, tedd fel mindkét kérdést: magától arra vezet-e, és milyen magas a domb?",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/16-1-spontaneity"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Someone says: “Energy is released when bonds break.” What is wrong with this?",
     "hu": "Valaki azt mondja: „A kötések felszakadásakor energia szabadul fel.” Mi a baj ezzel?"
    },
    "a": {
     "en": "Breaking a bond always costs energy. Energy is released when new bonds form; a reaction gives off heat if they give more than the breaking cost.",
     "hu": "Egy kötés felszakítása mindig energiába kerül. Az új kötések létrejöttekor szabadul fel energia; a reakció akkor ad le hőt, ha ez több, mint amennyibe a felszakítás került."
    }
   },
   {
    "q": {
     "en": "Petrol and air can stand side by side for years. Does this mean that burning is not a favourable direction?",
     "hu": "A benzin és a levegő évekig megfér egymás mellett. Azt jelenti ez, hogy az égés iránya nem kedvező?"
    },
    "a": {
     "en": "No. The direction is favourable, but the activation energy is high. A spark helps the first molecules over the hill, and then the reaction keeps itself going.",
     "hu": "Nem. Az irány kedvező, de nagy az aktiválási energia. Egy szikra átsegíti az első molekulákat a dombon, onnan a reakció fenntartja magát."
    }
   },
   {
    "q": {
     "en": "Why does a salt dissolve by itself in a cold pack, although it takes up energy?",
     "hu": "Miért oldódik fel magától a só a hűtőtasakban, pedig energiát vesz fel?"
    },
    "a": {
     "en": "Its ions leave the crystal and spread through the water. Their entropy grows by more than the surroundings lose through the heat taken from them.",
     "hu": "Az ionjai elhagyják a kristályt, és szétterjednek a vízben. Az entrópiájuk jobban nő, mint amennyit a környezet az elvont hő miatt veszít."
    }
   },
   {
    "q": {
     "en": "Can a catalyst make gold rust?",
     "hu": "Rozsdásodhat-e az arany egy katalizátortól?"
    },
    "a": {
     "en": "No. A catalyst lowers the hill, but it does not change the direction. The oxide of gold is not favourable, so gold does not react with oxygen by itself.",
     "hu": "Nem. A katalizátor csökkenti a dombot, de az irányon nem változtat. Az arany-oxid keletkezése nem kedvező, ezért az arany magától nem reagál az oxigénnel."
    }
   },
   {
    "q": {
     "en": "Limestone falls apart in a hot kiln but not on a mountain. What does the temperature change?",
     "hu": "A mészkő szétesik a forró kemencében, a hegyen viszont nem. Min változtat a hőmérséklet?"
    },
    "a": {
     "en": "The entropy that the surroundings lose. The same heat counts for less when they are hot, so above roughly 900 °C the gain from the gas that forms is greater.",
     "hu": "Azon az entrópián, amelyet a környezet veszít. Ugyanannyi hő kevesebbet számít, ha a környezet forró, ezért nagyjából 900 °C fölött a keletkező gáz nyeresége nagyobb."
    }
   }
  ]
 },
 {
  "id": "rates",
  "lv": 2,
  "th": "Reactions",
  "en": "Fast and slow elements: rates and equilibrium",
  "hu": "Gyors és lassú elemek: reakciósebesség és egyensúly",
  "pre": [
   "Why do reactions happen?"
  ],
  "steps": [
   {
    "h": "#potassium&view=ie&level=core",
    "en": "Three neighbours in one column, one and the same reaction: lithium, sodium and potassium all turn water into hydrogen and a hydroxide. Lithium fizzes quietly. Sodium melts and darts about. With potassium the hydrogen catches fire at once.[1] In this view you see one reason: further down, the outer electron comes off more easily, 520, 496 and 419 kJ/mol. This tour asks two questions about the elements. Why does one react in a flash and another hardly at all? And why does a third stop halfway? (These experiments are for trained people behind a screen.)",
    "hu": "Három szomszéd egy oszlopban, ugyanazzal a reakcióval: a lítium, a nátrium és a kálium is hidrogént és hidroxidot ad a vízzel. A lítium nyugodtan pezseg. A nátrium megolvad, és ide-oda cikázik. A káliumnál a hidrogén azonnal lángra lobban.[1] Ebben a nézetben az egyik okot látod: lefelé haladva egyre könnyebben válik le a külső elektron, 520, 496 és 419 kJ/mol kell hozzá. Ez a túra két kérdést tesz fel az elemekről. Miért reagál az egyik egy pillanat alatt, a másik meg alig? És miért áll meg félúton a harmadik? (Ezek a kísérletek képzett emberek kezébe valók, védőfal mögé.)",
    "src": [
     "https://edu.rsc.org/resources/alkali-metals/731.article"
    ]
   },
   {
    "h": "#zinc&view=redox&level=core",
    "en": "“In a flash” and “hardly” are not measurements. Take a slower metal, zinc, in hydrochloric acid: Zn + 2 HCl → ZnCl₂ + H₂. Collect the gas and read its volume every ten seconds. The rate of a reaction tells how much is used up or formed in a given time.[1] At first the curve is steep. Then it flattens, because less and less zinc and acid are left to meet, and at the end it is level: the zinc is gone. Change one thing at a time and compare two features of the curve: how steeply it starts, and how high it ends.",
    "hu": "Az „egy pillanat alatt” és az „alig” nem mérés. Vegyünk egy lassabb fémet, a cinket, sósavban: Zn + 2 HCl → ZnCl₂ + H₂. Fogd fel a gázt, és tízmásodpercenként olvasd le a térfogatát. A reakciósebesség azt mondja meg, mennyi anyag fogy el vagy keletkezik adott idő alatt.[1] A görbe eleinte meredek. Aztán ellaposodik, mert egyre kevesebb cink és sav találkozhat, a végén pedig vízszintes: elfogyott a cink. Egyszerre csak egy dolgot változtass, és két dolgot hasonlíts össze: milyen meredeken indul a görbe, és milyen magasra jut.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/12-1-chemical-reaction-rates"
    ],
    "fig": "gasrate"
   },
   {
    "h": "#iron&view=look&t=298&level=core",
    "en": "Molecules can react only where they meet. More of them in the same space means more collisions, so a more concentrated solution usually reacts faster.[1] In a solid only the surface takes part. An iron nail glows in a flame, but fine iron powder burns with sparks: cut into ever smaller pieces, the same mass of iron has ever more surface.[1] That is why a cloud of flour or coal dust can explode, although a sack of flour hardly burns. In both cases the substance is the same. Only the number of meetings per second has changed.",
    "hu": "A molekulák csak ott reagálhatnak, ahol találkoznak. Ha ugyanakkora helyen több van belőlük, több az ütközés, ezért a töményebb oldat általában gyorsabban reagál.[1] A szilárd anyagnak csak a felülete vesz részt. A vasszög a lángban csak izzik, a finom vaspor viszont szikrázva ég: minél apróbbra darabolod, annál nagyobb ugyanannyi vas felülete.[1] Ezért robbanhat fel a liszt- vagy a szénporfelhő, pedig egy zsák liszt alig ég. Az anyag mindkét esetben ugyanaz. Csak az változott, hány találkozás van másodpercenként.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates"
    ]
   },
   {
    "h": "#phosphorus&view=look&t=298&level=core",
    "en": "One element, two speeds. White phosphorus can catch fire by itself in air; red phosphorus does not, and is far safer.[1] Both would give off heat as they burn. What differs is the hill in front of them, the activation energy:[2] low for the strained P₄ molecules, high for the linked network. Only molecules that collide hard enough get over it. Warm things by 10 °C and they move less than 2% faster, yet many reactions run about twice as fast,[3] because the number of the very fast ones grows steeply. That is also why milk keeps in the fridge. Heat the gas in the figure and watch the coloured part beyond the hill.",
    "hu": "Egy elem, két sebesség. A fehérfoszfor levegőn magától is meggyulladhat, a vörösfoszfor nem, az sokkal biztonságosabb.[1] Az égés mindkettőnél hőt adna. Az előttük álló domb különbözik, vagyis az aktiválási energia:[2] alacsony a feszült P₄-molekuláknál, magas az összekapcsolt hálózatnál. Csak az a molekula jut át rajta, amelyik elég erősen ütközik. Ha 10 °C-kal melegebb van, a molekulák 2%-kal sem mozognak gyorsabban, sok reakció mégis nagyjából kétszer olyan gyors,[3] mert a nagyon gyorsak száma meredeken nő. Ezért áll el a tej is a hűtőben. Melegítsd fel az ábrán a gázt, és figyeld a dombon túli színes részt.",
    "src": [
     "https://periodic-table.rsc.org/element/15/Phosphorus",
     "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
     "https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates"
    ],
    "fig": "boltz"
   },
   {
    "h": "#platinum&view=ox&level=core",
    "en": "Look at the middle of the table. Many of the best-known catalysts come from there: iron for ammonia, vanadium for sulfuric acid, nickel for hardening oils, platinum and rhodium in the exhaust of a car, where they turn carbon monoxide and nitrogen oxide into carbon dioxide and nitrogen. A catalyst opens another path with a lower hill, and is not used up.[1] Why these metals? The colours give a hint: most have several oxidation states and can change between them, taking electrons in one step and giving them back in the next.[2] Others hold molecules on their surface. Manganese(IV) oxide makes hydrogen peroxide foam up into water and oxygen; so does a piece of liver.[3] An enzyme in it does the work, with iron at its centre: enzymes are the catalysts of living things.",
    "hu": "Nézd a táblázat közepét. Sok jól ismert katalizátor innen való: a vas az ammóniához, a vanádium a kénsavhoz, a nikkel az olajok keményítéséhez, a platina és a ródium az autó kipufogójában, ahol a szén-monoxidból és a nitrogén-monoxidból szén-dioxid és nitrogén lesz. A katalizátor másik utat nyit, alacsonyabb dombbal, és nem fogy el.[1] Miért éppen ezek a fémek? A színek árulkodnak: a legtöbbnek több oxidációs száma van, és váltani tud közöttük. Az egyik lépésben elektront vesz fel, a következőben visszaadja.[2] Mások a felületükön kötik meg a molekulákat. A mangán(IV)-oxidtól a hidrogén-peroxid felhabzik, víz és oxigén lesz belőle; egy darab májtól is.[3] Abban egy enzim végzi a munkát, a közepén vassal: az enzimek az élőlények katalizátorai.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/12-7-catalysis",
     "https://edu.rsc.org/feature/catalytic-metals-and-their-uses/3007558.article",
     "https://edu.rsc.org/resources/hydrogen-peroxide-decomposition/831.article"
    ]
   },
   {
    "h": "#fluorine&view=en&level=core",
    "en": "Now go down one column with the same partner, hydrogen. Fluorine can explode with it even in the cold and dark.[1] Chlorine needs light, bromine needs heat, and with iodine the reaction is slow even when hot.[2] So the speed falls down the group. Something else changes too. Hydrogen fluoride and hydrogen chloride hardly fall apart when heated, while hydrogen iodide does so easily: the bond from hydrogen to the halogen gets longer and weaker.[3] The way back opens. With iodine we therefore meet the second question: how far does a reaction go?",
    "hu": "Most menj végig lefelé egy oszlopon, ugyanazzal a partnerrel, a hidrogénnel. A fluor vele hidegben, sötétben is robbanhat.[1] A klórhoz fény kell, a brómhoz melegítés, a jóddal pedig forrón is lassú a reakció.[2] A sebesség tehát lefelé csökken a csoportban. És még valami változik. A hidrogén-fluorid és a hidrogén-klorid hevítve alig esik szét, a hidrogén-jodid viszont könnyen: a hidrogén és a halogén közötti kötés egyre hosszabb és gyengébb.[3] Megnyílik a visszaút. A jódnál ezért jön elő a második kérdés: meddig megy végbe egy reakció?",
    "src": [
     "https://chemguide.co.uk/inorganic/group7/otherreactions.html",
     "https://chemguide.co.uk/14to16/pt/group7.html",
     "https://www.savemyexams.com/as/chemistry/cie/25/revision-notes/11-group-17/11-2-the-chemical-properties-of-the-halogen-elements-and-the-hydrogen-halides/chemical-properties-of-the-halogens-and-hydrogen-halides/"
    ]
   },
   {
    "h": "#iodine&view=look&t=716&level=core",
    "en": "In the 1890s Max Bodenstein sealed hydrogen iodide in glass bulbs and heated them until nothing changed any more. At 443 °C 22% of it had fallen apart into hydrogen and iodine, and 78% was left.[1] Hydrogen and iodine heated together also come to the same mixture, from the other side.[2] Neither run goes to the end. Both reactions, 2 HI → H₂ + I₂ and back, go on all the time, but equally fast: this is equilibrium. We write H₂ + I₂ ⇌ 2 HI. Start from either side.",
    "hu": "Az 1890-es években Max Bodenstein hidrogén-jodidot zárt üveggömbökbe, és addig hevítette, amíg már semmi sem változott. 443 °C-on 22%-a esett szét hidrogénre és jódra, 78% megmaradt.[1] A hidrogén és a jód együtt hevítve is ugyanehhez a keverékhez jut el, a másik oldalról.[2] Egyik sem megy végig. Mindkét reakció, a 2 HI → H₂ + I₂ és a visszafelé vezető is, folyton zajlik, de egyforma gyorsan: ez az egyensúly. Így írjuk: H₂ + I₂ ⇌ 2 HI. Indulj bármelyik oldalról.",
    "src": [
     "https://web.lemoyne.edu/GIUNTA/classicalcs/bodeneq.html",
     "https://www2.chem.wisc.edu/deptfiles/genchem/sstutorial/Text13/Tx134/tx134.html"
    ],
    "fig": "hieq"
   },
   {
    "h": "#hydrogen&view=bond&with=iodine&level=core",
    "en": "One number tells how far a reaction goes, the equilibrium constant K. Multiply the concentrations of the products, divide by those of the starting substances, and raise each to the power of its number in the equation:[1] here K = [HI]² ÷ ([H₂] × [I₂]). Square brackets mean concentration. With 78 HI, 11 H₂ and 11 I₂, K = 78² ÷ (11 × 11) ≈ 50. However much of each you start with, at 443 °C the mixture ends at this value. A large K means mostly products, a small one mostly starting substances. Of acetic acid in water only a little reacts: its K is about 0.00002.[2]",
    "hu": "Egyetlen szám megmondja, meddig jut egy reakció: ez a K egyensúlyi állandó. Szorozd össze a termékek koncentrációját, oszd el a kiindulási anyagokéval, és mindegyiket emeld arra a hatványra, amennyi az együtthatója az egyenletben:[1] itt K = [HI]² ÷ ([H₂] × [I₂]). A szögletes zárójel koncentrációt jelent. Ha 78 HI, 11 H₂ és 11 I₂ van, K = 78² ÷ (11 × 11) ≈ 50. Bármennyiből is indulsz, 443 °C-on a keverék ehhez az értékhez jut. Ha K nagy, főleg termék van, ha kicsi, főleg kiindulási anyag. Az ecetsavnak vízben csak kis része reagál: a K értéke kb. 0,00002.[2]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants",
     "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases"
    ]
   },
   {
    "h": "#nitrogen&view=ox&level=core",
    "en": "Two oxides of nitrogen show that an equilibrium can be moved. Disturb it, and it shifts so as to weaken the disturbance: this is Le Chatelier’s principle.[1] Brown nitrogen dioxide pairs up into colourless N₂O₄ and gives off heat: 2 NO₂ ⇌ N₂O₄. Heat it, and the side that takes up heat grows: the gas turns darker.[2] Squeeze it, and after a moment it gets paler, because the side with fewer molecules needs less room.[3] Add a starting substance or take a product away, and the reaction goes further. Only temperature changes K itself. A catalyst shifts nothing: equilibrium just comes sooner.[1] (Nitrogen dioxide is poisonous.)",
    "hu": "A nitrogén két oxidja megmutatja, hogy az egyensúly eltolható. Ha megzavarod, úgy mozdul el, hogy a zavart gyengítse: ez a Le Chatelier-elv.[1] A barna nitrogén-dioxid molekulái színtelen N₂O₄-dá állnak párba, és közben hőt adnak le: 2 NO₂ ⇌ N₂O₄. Ha melegíted, az az oldal nő, amelyik hőt vesz fel: a gáz sötétebb lesz.[2] Ha összenyomod, egy pillanat múlva kivilágosodik, mert a kevesebb molekulából álló oldalnak kisebb hely kell.[3] Ha kiindulási anyagot adsz hozzá, vagy terméket veszel el, a reakció tovább megy. Magát a K-t csak a hőmérséklet változtatja meg. A katalizátor semmit sem tol el: az egyensúly csak hamarabb áll be.[1] (A nitrogén-dioxid mérgező.)",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle",
     "https://chemed.chem.purdue.edu/demos/demosheets/21.1.html",
     "https://edu.rsc.org/experiments/1739.article"
    ],
    "fig": "no2eq"
   },
   {
    "h": "#nitrogen&view=bond&with=hydrogen&level=core",
    "en": "Nitrogen brings both questions together. It is slow, because its triple bond is one of the strongest. And it stops halfway: N₂ + 3 H₂ ⇌ 2 NH₃ comes to an equilibrium and gives off heat. In the cold the equilibrium would hold more ammonia, but in the cold the reaction hardly moves. In the heat it is faster, but gives less ammonia. Four molecules turn into two, so high pressure helps. The answer is a compromise: 400–450 °C, about 200 atmospheres and iron as a catalyst. Even so, only about 15% turns into ammonia on each pass; the ammonia is cooled out and the rest goes round again.[1] So when you look at an element, ask both: how high is the hill in front of it, and where does its reaction come to rest?",
    "hu": "A nitrogénnél a két kérdés összeér. Lassú, mert a hármas kötése az egyik legerősebb. És félúton megáll: az N₂ + 3 H₂ ⇌ 2 NH₃ reakció egyensúlyra vezet, és közben hőt ad le. Hidegben ezért több ammónia volna az egyensúlyban, csakhogy hidegben a reakció alig halad. Melegben gyorsabb, de kevesebb ammónia lesz. Négy molekulából kettő lesz, ezért segít a nagy nyomás. A válasz kompromisszum: 400–450 °C, kb. 200 atmoszféra, és vas a katalizátor. Még így is csak nagyjából 15% alakul ammóniává egy-egy körben; az ammóniát lehűtve kivonják, a többi újra körbemegy.[1] Ha tehát ránézel egy elemre, kérdezd meg mindkettőt: milyen magas domb áll előtte, és hol áll meg a reakciója?",
    "src": [
     "https://www.chemguide.co.uk/physical/equilibria/haber.html"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "White and red phosphorus are the same element. Why does only the white one have to be kept under water?",
     "hu": "A fehér- és a vörösfoszfor ugyanaz az elem. Miért csak a fehéret kell víz alatt tartani?"
    },
    "a": {
     "en": "Its activation energy with oxygen is low, so it can catch fire at little above room temperature. The network of red phosphorus has a higher hill in front of it.",
     "hu": "Az oxigénnel való reakciójának alacsony az aktiválási energiája, ezért már alig szobahőmérséklet fölött meggyulladhat. A vörösfoszfor hálózata előtt magasabb domb áll."
    }
   },
   {
    "q": {
     "en": "The same mass of zinc reacts once as a lump and once as a powder, with plenty of acid. What is the same and what differs?",
     "hu": "Ugyanannyi cink egyszer egy darabban, egyszer porként reagál, bőséges savval. Mi ugyanaz, és mi más?"
    },
    "a": {
     "en": "The powder starts faster, because it has more surface. In the end both give the same amount of hydrogen, because there is as much zinc in both.",
     "hu": "A por gyorsabban indul, mert nagyobb a felülete. A végén mindkettő ugyanannyi hidrogént ad, mert ugyanannyi a cink."
    }
   },
   {
    "q": {
     "en": "At equilibrium the amounts no longer change. Has the reaction stopped?",
     "hu": "Egyensúlyban a mennyiségek már nem változnak. Megállt a reakció?"
    },
    "a": {
     "en": "No. Both directions go on, equally fast, so nothing changes to the eye.",
     "hu": "Nem. Mindkét irány zajlik, egyforma gyorsan, ezért szemre semmi sem változik."
    }
   },
   {
    "q": {
     "en": "Can a catalyst raise the yield at equilibrium?",
     "hu": "Növelheti-e a katalizátor az egyensúlyban elérhető termék mennyiségét?"
    },
    "a": {
     "en": "No. It speeds up both directions alike, so equilibrium comes sooner, but it stays where it was.",
     "hu": "Nem. Mindkét irányt egyformán gyorsítja, így az egyensúly hamarabb beáll, de ott marad, ahol volt."
    }
   },
   {
    "q": {
     "en": "You open a bottle of mineral water and it fizzes. Which way does CO₂(gas) ⇌ CO₂(dissolved) shift, and why?",
     "hu": "Kinyitsz egy üveg szénsavas vizet, és pezsegni kezd. Merre tolódik el a CO₂(gáz) ⇌ CO₂(oldott) egyensúly, és miért?"
    },
    "a": {
     "en": "To the left. The pressure of the gas falls, and dissolved gas comes out to make up for a part of it.",
     "hu": "Balra. A gáz nyomása csökken, és az oldott gáz kilép, hogy ennek egy részét pótolja."
    }
   },
   {
    "q": {
     "en": "H₂ + I₂ ⇌ 2 HI: does squeezing the gas shift this equilibrium?",
     "hu": "H₂ + I₂ ⇌ 2 HI: eltolja-e ezt az egyensúlyt, ha összenyomjuk a gázt?"
    },
    "a": {
     "en": "No. There are two molecules on each side, so neither side needs less room.",
     "hu": "Nem. Mindkét oldalon két molekula van, így egyik oldalnak sem kell kisebb hely."
    }
   }
  ]
 },
 {
  "id": "electrolysis",
  "lv": 2,
  "th": "Reactions",
  "en": "Electrolysis: when the current does the chemistry",
  "hu": "Elektrolízis: amikor az áram végzi a kémiát",
  "pre": [
   "Redox potentials and the galvanic cell"
  ],
  "steps": [
   {
    "h": "#sodium&view=redox&level=core",
    "en": "In a galvanic cell a reaction that runs by itself drives a current. Can it be done the other way round? Yes: a current can drive a reaction that would not run by itself. This is electrolysis.[1] The power supply works like a pump for electrons. It pulls them out of one electrode and pushes them into the other. The names stay as they were: at the anode something is always oxidised, at the cathode reduced. Only the signs change places. Here the anode is joined to the positive pole and the cathode to the negative.[1]",
    "hu": "A galvánelemben egy magától végbemenő reakció áramot hajt. Megy ez fordítva is? Igen: az áram olyan reakciót is végbevihet, amely magától nem menne. Ez az elektrolízis.[1] Az áramforrás úgy működik, mint egy elektronpumpa: az egyik elektródból kiszívja az elektronokat, a másikba belenyomja. Az elnevezések maradnak: az anódon mindig oxidálódik valami, a katódon redukálódik. Csak az előjelek cserélnek helyet. Itt az anód a pozitív pólushoz kapcsolódik, a katód a negatívhoz.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ]
   },
   {
    "h": "#sodium&view=ion&charge=1&level=core",
    "en": "Solid salt does not conduct, because its ions are held in place. Melt it, at about 800 °C, and they can move. Dip in two electrodes: the positive Na⁺ ions move to the cathode, take up an electron each and become liquid sodium. The negative Cl⁻ ions move to the anode, give an electron each and leave as chlorine gas: 2 NaCl → 2 Na + Cl₂. This is how sodium is made.[1] The two products must be kept apart, or they would turn back into salt at once. Choose the melt first, then the other two cells; we shall come to them.",
    "hu": "A szilárd só nem vezet, mert az ionjai a helyükhöz vannak kötve. Olvaszd meg nagyjából 800 °C-on, és mozogni tudnak. Meríts bele két elektródot: a pozitív Na⁺-ionok a katódhoz mennek, felvesznek egy-egy elektront, és folyékony nátrium lesz belőlük. A negatív Cl⁻-ionok az anódhoz mennek, leadnak egy-egy elektront, és klórgázként távoznak: 2 NaCl → 2 Na + Cl₂. Így gyártják a nátriumot.[1] A két terméket távol kell tartani egymástól, különben azonnal sóvá alakulnának vissza. Előbb az olvadékot válaszd, aztán a másik két cellát; ezekre még visszatérünk.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ],
    "fig": "ecell"
   },
   {
    "h": "#hydrogen&view=redox&level=core",
    "en": "Water can be split too: 2 H₂O → 2 H₂ + O₂. Pure water hardly conducts, so a little sulfuric acid is added; it is not used up. Hydrogen bubbles up at the cathode, oxygen at the anode, and there is twice as much hydrogen by volume.[1] The gases show the formula of water. Splitting it takes at least 1.23 V.[1] You know this number: it is the difference between the potentials of oxygen, +1.23 V, and of hydrogen, 0 V. In practice more is needed, because the gases form slowly on the electrodes.",
    "hu": "A víz is felbontható: 2 H₂O → 2 H₂ + O₂. A tiszta víz alig vezet, ezért egy kevés kénsavat adnak hozzá; ez nem fogy el. A katódon hidrogén buborékol, az anódon oxigén, és a hidrogén térfogata kétszer akkora.[1] A gázok a víz képletét mutatják meg. A bontáshoz legalább 1,23 V kell.[1] Ez a szám az oxigén (+1,23 V) és a hidrogén (0 V) potenciáljának különbsége. A gyakorlatban több kell, mert a gázok lassan képződnek az elektródokon.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ]
   },
   {
    "h": "#chlorine&view=redox&level=core",
    "en": "What if salt is dissolved instead of melted? Now water competes with the ions. At the cathode water wins: sodium holds on to its loss far too firmly (−2.71 V), so hydrogen forms, and OH⁻ is left. At the anode chlorine comes off, although by the numbers alone oxygen should win: +1.23 V against +1.36 V. In neutral water oxygen needs even less, about +0.82 V, because its number depends on the pH. But it forms very slowly there.[1] So brine gives three things at once: chlorine, hydrogen and sodium hydroxide. Industry makes them this way, for water treatment, plastics and soap. Remember: the potential tells what is easier, not what is faster.",
    "hu": "Mi történik, ha a sót nem megolvasztjuk, hanem feloldjuk? Most a víz versenyez az ionokkal. A katódon a víz nyer: a Na⁺ túl nehezen vesz fel elektront (−2,71 V), ezért hidrogén keletkezik, és OH⁻ marad vissza. Az anódon klór fejlődik, pedig pusztán a számok szerint az oxigénnek kellene nyernie: +1,23 V áll szemben +1,36 V-tal. Semleges vízben az oxigénhez még kevesebb is elég, nagyjából +0,82 V, mert ez a szám a pH-tól is függ. Csakhogy ott nagyon lassan képződik.[1] A sós víz tehát három dolgot ad egyszerre: klórt, hidrogént és nátrium-hidroxidot. Az ipar így állítja elő őket, vízkezeléshez, műanyaghoz, szappanhoz. Jegyezd meg: a potenciál azt mondja meg, mi könnyebb, nem azt, hogy mi gyorsabb.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ]
   },
   {
    "h": "#silver&view=redox&level=core",
    "en": "How much metal does a current bring out? Count the electrons. One mole of electrons carries 96 485 coulombs, and one ampere is one coulomb per second.[1] So 10 A for an hour is 36 000 C, or 0.373 mol of electrons. An Ag⁺ ion needs one electron: 0.373 mol of silver, 40 grams. A Cu²⁺ ion needs two, an Al³⁺ ion three. The same current therefore brings out half as many moles of copper and a third as many of aluminium. Michael Faraday found this law in the 1830s, long before anyone knew of electrons.",
    "hu": "Mennyi fémet választ ki egy áram? Számold meg az elektronokat. Egy mól elektron töltése 96 485 coulomb, egy amper pedig másodpercenként egy coulomb.[1] 10 A tehát egy óra alatt 36 000 C, vagyis 0,373 mol elektron. Az Ag⁺-ionnak egy elektron kell: ez 0,373 mol, 40 gramm ezüst. A Cu²⁺-ionnak kettő, az Al³⁺-ionnak három. Ugyanaz az áram ezért rézből feleannyi, alumíniumból harmadannyi mólt választ ki. Michael Faraday az 1830-as években találta meg ezt a törvényt, jóval azelőtt, hogy bárki tudott volna az elektronokról.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ],
    "fig": "coulomb"
   },
   {
    "h": "#aluminium&view=make&level=core",
    "en": "Aluminium holds its oxygen so firmly that carbon does not free it at any practical temperature. From a solution in water it cannot be won either, because hydrogen would come off instead. So aluminium oxide is dissolved in a melt, cryolite, and electrolysed there.[1] The metal collects as a liquid at the cathode. The oxygen burns the carbon anodes away, and carbon dioxide leaves. Three electrons for each light atom: that is why aluminium needs so much electricity, and why smelters are often built near cheap power. Melting old cans takes about 95% less energy.[1]",
    "hu": "Az alumínium olyan erősen köti az oxigént, hogy szénnel a gyakorlatban elérhető hőmérsékleten nem szabadítható ki. Vizes oldatból sem nyerhető ki, mert helyette hidrogén fejlődne. Ezért az alumínium-oxidot egy olvadékban, kriolitban oldják fel, és ott elektrolizálják.[1] A fém folyékonyan gyűlik össze a katódon. Az oxigén elégeti a szénanódokat, és szén-dioxid távozik. Egy-egy könnyű atomhoz három elektron kell: ezért igényel az alumínium annyi áramot, és ezért épülnek a kohók gyakran olcsó áram közelébe. A régi dobozok beolvasztása kb. 95%-kal kevesebb energiát kíván.[1]",
    "src": [
     "https://periodic-table.rsc.org/element/13/aluminium"
    ]
   },
   {
    "h": "#copper&view=cond&level=core",
    "en": "Copper for wires has to be very pure, because foreign atoms get in the way of the electrons. Current does the cleaning. A slab of raw copper, about 99% pure, is the anode; it dissolves as Cu²⁺, and the ions settle on the cathode as pure copper. Metals that oxidise more easily than copper stay in the solution. Silver and gold do not dissolve at all: they fall to the bottom as a sludge, from which they are won.[1] In the same way a spoon hung up as the cathode gets a thin coat of silver: this is electroplating.[2]",
    "hu": "A vezetékekhez nagyon tiszta réz kell, mert az idegen atomok útban vannak az elektronoknak. A tisztítást az áram végzi. A nyers, kb. 99%-os réztömb az anód; Cu²⁺-ként feloldódik, és az ionok tiszta rézként kiválnak a katódon. A réznél könnyebben oxidálódó fémek az oldatban maradnak. Az ezüst és az arany nem is oldódik fel: iszapként a cella aljára hullik, és onnan kinyerik.[1] Ugyanígy kap vékony ezüstbevonatot a kanál, ha katódként lógatják be: ez a galvanizálás.[2]",
    "src": [
     "https://core.ac.uk/download/429667775.pdf",
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ]
   },
   {
    "h": "#lithium&view=redox&level=core",
    "en": "You do electrolysis every evening. While your phone runs, its battery is a galvanic cell. On the charger the current drives the reaction back.[1] The same idea could store the power of sunny and windy days: split water, keep the hydrogen and use it later. Every step loses some energy, so it pays only where a battery will not do. Put the two cells side by side. In the galvanic cell the reaction pays with its energy and electrons flow; in electrolysis we pay, and get substances that would never form by themselves: sodium, aluminium, fluorine.",
    "hu": "Minden este elektrolizálsz. Amíg a telefonod működik, az akkumulátora galvánelem. A töltőn az áram visszafelé hajtja a reakciót.[1] Ugyanez az ötlet eltárolhatná a napos és szeles napok áramát: bontsuk a vizet, tegyük el a hidrogént, és használjuk fel később. Minden lépésben elvész valamennyi energia, ezért csak ott éri meg, ahol az akkumulátor nem elég. Tedd egymás mellé a két cellát. A galvánelemben a reakció fizet az energiájával, és elektronok áramlanak; az elektrolízisben mi fizetünk, és olyan anyagokat kapunk, amelyek maguktól nem jönnének létre: nátriumot, alumíniumot, fluort.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Where is sodium formed when molten salt is electrolysed, and is that oxidation or reduction?",
     "hu": "Hol keletkezik a nátrium az olvadt só elektrolízisekor, és oxidáció vagy redukció ez?"
    },
    "a": {
     "en": "At the cathode. Na⁺ takes up an electron there: reduction.",
     "hu": "A katódon. A Na⁺ ott elektront vesz fel: ez redukció."
    }
   },
   {
    "q": {
     "en": "Why does electrolysis of salt water give no sodium?",
     "hu": "Miért nem ad nátriumot a sós víz elektrolízise?"
    },
    "a": {
     "en": "Water takes up electrons far more easily than Na⁺, so hydrogen forms at the cathode instead.",
     "hu": "A víz sokkal könnyebben vesz fel elektront, mint a Na⁺, ezért a katódon helyette hidrogén keletkezik."
    }
   },
   {
    "q": {
     "en": "10 A flow for an hour, 0.373 mol of electrons. How many grams of copper (63.5 g/mol) settle from Cu²⁺?",
     "hu": "Egy órán át 10 A folyik, ez 0,373 mol elektron. Hány gramm réz (63,5 g/mol) válik ki Cu²⁺-ból?"
    },
    "a": {
     "en": "Each ion needs two electrons: 0.373 ÷ 2 = 0.187 mol, about 11.9 g.",
     "hu": "Minden ionhoz két elektron kell: 0,373 ÷ 2 = 0,187 mol, kb. 11,9 g."
    }
   },
   {
    "q": {
     "en": "In a galvanic cell the anode is negative, in electrolysis positive. What do the two anodes have in common?",
     "hu": "A galvánelemben az anód negatív, az elektrolízisben pozitív. Mi a közös a két anódban?"
    },
    "a": {
     "en": "At both something is oxidised and gives electrons to the electrode.",
     "hu": "Mindkettőn oxidálódik valami, és elektronokat ad át az elektródnak."
    }
   }
  ]
 },
 {
  "id": "period3",
  "lv": 2,
  "th": "The order of the table",
  "en": "A journey across period 3: from metal to noble gas",
  "hu": "Végig a 3. perióduson: a fémtől a nemesgázig",
  "pre": [
   "One element, many forms",
   "Atoms large and small",
   "Acids, bases and the amphoteric staircase"
  ],
  "steps": [
   {
    "h": "#view=look&t=298&level=core",
    "en": "Walk along one row: sodium, magnesium, aluminium, silicon, phosphorus, sulfur, chlorine, argon. A soft metal that reacts vigorously with water stands at one end, a gas that reacts with neither oxygen nor chlorine at the other.[1] Yet each step adds only one proton to the nucleus and one electron to the third shell; the ten electrons inside stay the same. So whatever changes along the row comes from these two small steps, repeated seven times. Watch how each property behaves. Some change little by little, others make a sudden jump. This tour asks why.",
    "hu": "Járj végig egy soron: nátrium, magnézium, alumínium, szilícium, foszfor, kén, klór, argon. Az egyik végén puha, a vízzel hevesen reagáló fém áll, a másikon egy gáz, amely az oxigénnel és a klórral sem reagál.[1] Pedig minden lépés csak egy protont ad az atommaghoz és egy elektront a harmadik héjhoz; a belső tíz elektron ugyanaz marad. Ami tehát a sorban változik, az ebből a két kis lépésből következik, hétszer egymás után. Figyeld, hogyan viselkednek a tulajdonságok. Van, amelyik lépésről lépésre változik, és van, amelyik hirtelen ugrik. Ez a túra azt kérdezi, miért.",
    "src": [
     "https://www.chemguide.co.uk/inorganic/period3/elementsreact.html"
    ]
   },
   {
    "h": "#view=rad&level=core",
    "en": "First the atoms themselves. From sodium to chlorine the nucleus gains six protons, while the inner electrons shield it about as much as before. The outer electrons are pulled closer, and the atoms shrink: from 166 pm to 102 pm. For the same reason the electronegativity grows from 0.93 to 3.16. Both change smoothly. Argon does not fit the series, because it forms no ordinary bonds from which a radius could be measured.[1] The ionisation energy rises too, but not at every step.",
    "hu": "Először maguk az atomok. A nátriumtól a klórig hat protonnal nő az atommag töltése, a belső elektronok viszont nagyjából ugyanannyira árnyékolják, mint előtte. A külső elektronok közelebb kerülnek, az atomok kisebbek lesznek: 166 pm-ről 102 pm-re csökken a sugaruk. Ugyanezért nő az elektronegativitás 0,93-ról 3,16-ra. Mindkettő fokozatosan változik. Az argon nem illik a sorba, mert nincsenek olyan szokásos kötései, amelyekből sugarat lehetne mérni.[1] Az ionizációs energia is nő, de nem minden lépésnél.",
    "fig": "p3atoms",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Period/Period_3_Elements/Physical_Properties_of_Period_3_Elements"
    ]
   },
   {
    "h": "#view=ie&level=core",
    "en": "The ionisation energy has two small dips. Aluminium (578 kJ/mol) lies below magnesium (738). Its outermost electron is the first in the 3p subshell, which lies a little farther out and is better shielded than 3s, so it comes off more easily. Sulfur (1000) lies just below phosphorus (1012). In phosphorus the three 3p electrons each have an orbital of their own. In sulfur a fourth has to share one, and the two repel each other.[1] So the dips are no exceptions to be learned by heart: they show the subshells. Look at period 2 as well: the same dips come at boron and at oxygen.",
    "hu": "Az ionizációs energiában két kis visszaesés van. Az alumíniumé (578 kJ/mol) kisebb, mint a magnéziumé (738). A legkülső elektronja az első a 3p alhéjon, amely kicsit kijjebb van és jobban árnyékolt, mint a 3s, ezért könnyebben leszakad. A kéné (1000) kicsivel kisebb, mint a foszforé (1012). A foszfor három 3p elektronjának külön-külön pályája van. A kénben a negyediknek osztoznia kell az egyiken, és a két elektron taszítja egymást.[1] A visszaesések tehát nem bemagolandó kivételek: az alhéjakat mutatják meg. Nézd meg a 2. periódust is: ugyanez történik a bórnál és az oxigénnél.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Period/Period_3_Elements/Physical_Properties_of_Period_3_Elements"
    ]
   },
   {
    "h": "#view=ltype&level=core",
    "en": "Now put many atoms together. Sodium, magnesium and aluminium have few outer electrons, and they hold them loosely: these are shared by the whole metal. Silicon has four and uses them for four bonds, one to each neighbour, so a single network runs through the crystal. Phosphorus needs only three bonds, sulfur two, chlorine one. Their bonds are used up within small molecules: P₄, S₈ and Cl₂. Argon, with eight outer electrons, stays alone.[1] This change is not gradual: between silicon and white phosphorus the endless network breaks up into separate molecules.",
    "hu": "Most tegyünk össze sok atomot. A nátriumnak, a magnéziumnak és az alumíniumnak kevés külső elektronja van, és lazán tartják őket: ezeken az egész fém osztozik. A szilíciumnak négy van, és négy kötést létesít velük, minden szomszédjával egyet, így egyetlen háló fut végig a kristályon. A foszfornak már csak három kötés kell, a kénnek kettő, a klórnak egy. Ezek a kötések kis molekulákon belül elfogynak: P₄, S₈ és Cl₂. Az argon a nyolc külső elektronjával egyedül marad.[1] Ez a változás nem fokozatos: a szilícium és a fehérfoszfor között a végtelen háló különálló molekulákra esik szét.",
    "fig": "p3build",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Period/Period_3_Elements/Physical_Properties_of_Period_3_Elements"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "This jump shows in the melting points. Silicon melts at 1414 °C, its neighbour, white phosphorus, at 44 °C. Are the bonds in phosphorus that much weaker? No: they do not even break. To melt silicon, strong bonds in the network have to be loosened. To melt phosphorus, only the weak attraction between whole P₄ molecules has to be overcome. S₈ is larger, attracts its neighbours more strongly and melts at a higher temperature.[1] Among the metals the melting point rises, because more electrons per atom hold them together. The conductivity ends with the metals; silicon conducts only a little.",
    "hu": "Ez az ugrás az olvadáspontokon is látszik. A szilícium 1414 °C-on olvad, a szomszédja, a fehérfoszfor 44 °C-on. Ennyivel gyengébbek volnának a foszfor kötései? Nem: fel sem szakadnak. A szilícium megolvasztásához a háló erős kötéseit kell fellazítani. A foszforéhoz csak az egész P₄-molekulák közti gyenge vonzást kell legyőzni. Az S₈ nagyobb, erősebben vonzza a szomszédait, és magasabb hőmérsékleten olvad.[1] A fémek között az olvadáspont nő, mert atomonként több elektron tartja össze őket. Jól csak a fémek vezetnek, a szilícium már csak egy kicsit.",
    "fig": "p3matter",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Period/Period_3_Elements/Physical_Properties_of_Period_3_Elements"
    ]
   },
   {
    "h": "#view=ox&level=core",
    "en": "Next, compounds. Look at the highest oxidation state of each element: +1, +2, +3, +4, +5, +6, +7. It equals the number of outer electrons. This is why the oxides follow one simple rhythm: Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀, SO₃, Cl₂O₇. For each atom of the element there is half an oxygen atom more at every step. From the place in the row alone you could have written these formulas down, much as Mendeleev used such patterns to predict the compounds of undiscovered elements. Argon ends the series: no oxide of it is known. Lower states exist as well, as in SO₂ and PCl₃.",
    "hu": "Jöjjenek a vegyületek. Nézd meg az egyes elemek legnagyobb oxidációs számát: +1, +2, +3, +4, +5, +6, +7. Megegyezik a külső elektronok számával. Ezért követnek az oxidok egyetlen egyszerű ritmust: Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀, SO₃, Cl₂O₇. Az elem minden atomjára lépésenként fél oxigénatommal több jut. Ezeket a képleteket pusztán a sorban elfoglalt helyből felírhattad volna, ahogy Mengyelejev is ilyen szabályosságokból jósolta meg a még fel nem fedezett elemek vegyületeit. Az argon lezárja a sort: egyetlen oxidja sem ismert. Kisebb oxidációs számok is előfordulnak, például a SO₂-ban és a PCl₃-ban."
   },
   {
    "h": "#view=oxa&level=core",
    "en": "What does water do with them? Sodium oxide gives a strongly basic solution, magnesium oxide a slightly basic one. Aluminium oxide and silicon dioxide do not react with water. The oxides of phosphorus, sulfur and chlorine give acids.[1] The chlorides change too. Sodium chloride simply dissolves, and the solution stays neutral. Aluminium chloride gives an acidic solution, and silicon tetrachloride reacts violently, giving off fumes of hydrogen chloride.[2] The cause is the same: on the left the bonds are mainly ionic, on the right covalent, because the difference in electronegativity shrinks.",
    "hu": "Mit kezd velük a víz? A nátrium-oxid erősen lúgos oldatot ad, a magnézium-oxid enyhén lúgosat. Az alumínium-oxid és a szilícium-dioxid nem reagál a vízzel. A foszfor, a kén és a klór oxidjából sav lesz.[1] A kloridok is változnak. A nátrium-klorid egyszerűen feloldódik, az oldata semleges marad. Az alumínium-klorid savas oldatot ad, a szilícium-tetraklorid pedig hevesen reagál, és hidrogén-klorid-füst száll fel belőle.[2] Az ok ugyanaz: balra a kötések főleg ionosak, jobbra kovalensek, mert csökken az elektronegativitások különbsége.",
    "fig": "p3water",
    "src": [
     "https://www.chemguide.co.uk/inorganic/period3/oxidesh2o.html",
     "https://www.chemguide.co.uk/inorganic/period3/chlorides.html"
    ]
   },
   {
    "h": "#potassium&view=rad&level=core",
    "en": "After argon comes potassium, and the row starts again: a new shell, one outer electron, a large atom, a soft metal. That is what the word period means. Sort what you have seen. Radius, electronegativity and highest oxidation state change step by step, because they follow the charge of the nucleus and the number of electrons. Structure, melting point and conductivity jump, because they depend on what the atoms build together. Period 2 runs in a similar way, with carbon in the place of silicon, though nitrogen and oxygen form small molecules, N₂ and O₂. In period 4 ten transition metals come in between.",
    "hu": "Az argon után a kálium jön, és a sor újrakezdődik: új héj, egy külső elektron, nagy atom, puha fém. Ezt jelenti a periódus szó. Rendezd el, amit láttál. A sugár, az elektronegativitás és a legnagyobb oxidációs szám lépésről lépésre változik, mert az atommag töltését és az elektronok számát követi. A szerkezet, az olvadáspont és a vezetés ugrik, mert azon múlik, mit építenek fel együtt az atomok. A 2. periódus hasonlóan halad, a szilícium helyén a szénnel, bár a nitrogén és az oxigén kis molekulákat alkot: N₂ és O₂. A 4. periódusban tíz átmenetifém ékelődik közbe."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Silicon and phosphorus are neighbours. Why does one melt at 1414 °C and the other, as white phosphorus, at 44 °C?",
     "hu": "A szilícium és a foszfor szomszédok. Miért olvad az egyik 1414 °C-on, a másik, fehérfoszforként, 44 °C-on?"
    },
    "a": {
     "en": "Silicon is one network of strong covalent bonds, which have to be loosened. White phosphorus is made of P₄ molecules; on melting only the weak attraction between them is overcome.",
     "hu": "A szilícium egyetlen, erős kovalens kötésekből álló háló, ezeket kell fellazítani. A fehérfoszfor P₄-molekulákból áll; olvadáskor csak a köztük ható gyenge vonzást kell legyőzni."
    }
   },
   {
    "q": {
     "en": "Why do the atoms become smaller from sodium to chlorine, although they have more and more electrons?",
     "hu": "Miért lesznek egyre kisebbek az atomok a nátriumtól a klórig, pedig egyre több az elektronjuk?"
    },
    "a": {
     "en": "The new electrons go into the same shell, while the charge of the nucleus grows and the inner electrons shield it about as much as before. So the shell is pulled closer.",
     "hu": "Az új elektronok ugyanarra a héjra kerülnek, közben nő az atommag töltése, és a belső elektronok nagyjából ugyanannyira árnyékolják. Így a héj közelebb húzódik."
    }
   },
   {
    "q": {
     "en": "Why does aluminium lose its first electron more easily than magnesium?",
     "hu": "Miért adja le könnyebben az első elektronját az alumínium, mint a magnézium?"
    },
    "a": {
     "en": "The electron of aluminium comes from the 3p subshell, which lies farther out and is better shielded than the 3s subshell of magnesium.",
     "hu": "Az alumínium elektronja a 3p alhéjról távozik, amely kijjebb van és jobban árnyékolt, mint a magnézium 3s alhéja."
    }
   },
   {
    "q": {
     "en": "An element of this row forms the oxide XO₃. Which one is it, and will its solution in water be acidic or basic?",
     "hu": "A sor egyik eleme XO₃ képletű oxidot alkot. Melyik ez, és savas vagy lúgos lesz a vizes oldata?"
    },
    "a": {
     "en": "Sulfur: three oxygens at −2 make +6, so it has six outer electrons. The solution is acidic; it contains sulfuric acid.",
     "hu": "A kén: három −2-es oxigén +6-ot jelent, tehát hat külső elektronja van. Az oldat savas, kénsavat tartalmaz."
    }
   },
   {
    "q": {
     "en": "Which of these change step by step along the row, and which jump: melting point, radius, electronegativity, structure?",
     "hu": "Melyik változik lépésről lépésre a sorban, és melyik ugrik: olvadáspont, sugár, elektronegativitás, szerkezet?"
    },
    "a": {
     "en": "Radius and electronegativity belong to the single atom and change step by step. Structure and melting point depend on how the atoms are joined, and they jump after silicon.",
     "hu": "A sugár és az elektronegativitás az egyes atomhoz tartozik, és lépésenként változik. A szerkezet és az olvadáspont azon múlik, hogyan kapcsolódnak össze az atomok, és a szilícium után ugrik."
    }
   }
  ]
 },
 {
  "id": "hydrogen",
  "lv": 2,
  "th": "Families of elements",
  "en": "Hydrogen: an element without a family",
  "hu": "A hidrogén: elem család nélkül",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#hydrogen&view=lewis&level=core",
    "on": "H Li F Na Cl",
    "en": "Hydrogen has the simplest atom of all: one proton and one electron. So where does it belong? Count the dots. Lithium and sodium have one outer electron, and so has hydrogen: a point for column 1. But the first shell holds only two electrons, so hydrogen is also one short of a full shell, like fluorine and chlorine: a point for column 17.[1] Most tables put it above lithium, as this one does, yet it is not counted among the alkali metals.[2] Follow it through its reactions. At the end you can decide where you would put it.",
    "hu": "A hidrogénnek van a legegyszerűbb atomja: egy proton és egy elektron. Hová tartozik akkor? Számold meg a pontokat. A lítiumnak és a nátriumnak egy külső elektronja van, a hidrogénnek is: egy pont az 1. oszlopnak. Az első héjon viszont csak két elektron fér el, így a hidrogénnek is egy hiányzik a telt héjhoz, mint a fluornak és a klórnak: egy pont a 17. oszlopnak.[1] A legtöbb táblázat, ez is, a lítium fölé teszi, mégsem számít alkálifémnek.[2] Kövesd végig a reakcióin. A végén eldöntheted, te hová tennéd.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen",
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"
    ]
   },
   {
    "h": "#hydrogen&view=ie&level=core",
    "en": "Let the numbers speak. It takes 1312 kJ/mol to remove the electron of hydrogen,[1] two and a half times as much as for lithium. The electron sits in the first shell, close to the nucleus, and no inner electrons shield it. Fluorine holds its electrons even more tightly. In electronegativity hydrogen stands between the two: a reactive metal can give it an electron, while fluorine or oxygen pulls the shared electrons away from it. And as a substance? Lithium is a metal that boils far above 1000 °C, hydrogen and fluorine are gases. Try the three buttons: each gives a different answer.",
    "hu": "Beszéljenek a számok. A hidrogén elektronjának leszakításához 1312 kJ/mol energia kell,[1] két és félszer annyi, mint a lítiuméhoz. Ez az elektron az első héjon van, közel a maghoz, és nincsenek belső elektronok, amelyek árnyékolnák. A fluor még erősebben tartja az elektronjait. A hidrogén elektronegativitása a kettőé közé esik: egy reakcióképes fém elektront adhat neki, a fluor vagy az oxigén viszont magához húzza tőle a közös elektronokat. És anyagként? A lítium fém, és jóval 1000 °C fölött forr; a hidrogén és a fluor gáz. Próbáld ki a három gombot: mindegyik más választ ad.",
    "fig": "hplace",
    "src": [
     "https://periodic-table.rsc.org/element/1/hydrogen"
    ]
   },
   {
    "h": "#hydrogen&view=state&t=18&level=core",
    "en": "Two hydrogen atoms share their electrons, and each then counts two: a full first shell. The bond in H₂ is strong: breaking it takes 436 kJ/mol, against 160 for F₂.[1] Yet the table is cooled to 18 K (−255 °C) here, and only now is hydrogen a liquid. At 20 K it already boils. Boiling leaves the molecules whole; it only has to overcome the very weak attraction between them.[2] Hydrogen is also the lightest gas: a litre weighs 0.09 g, a litre of air 1.29 g. That is why it filled balloons and airships, until the airship Hindenburg burned in 1937.[3]",
    "hu": "Két hidrogénatom megosztja az elektronjait, így mindkettő kettőt számolhat magáénak: telt az első héj. A H₂ kötése erős: 436 kJ/mol energia kell a felszakításához, a F₂-éhoz csak 160.[1] A táblázatot itt mégis 18 K-re (−255 °C) hűtöttük, és a hidrogén csak most folyékony. 20 K-en már forr. Forráskor a molekulák egyben maradnak, csak a köztük ható nagyon gyenge vonzást kell legyőzni.[2] A hidrogén a legkönnyebb gáz is: egy litere 0,09 g, egy liter levegő 1,29 g. Ezért töltöttek vele léggömböket és léghajókat, amíg 1937-ben ki nem gyulladt a Hindenburg léghajó.[3]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds",
     "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces",
     "https://periodic-table.rsc.org/element/1/hydrogen"
    ]
   },
   {
    "h": "#hydrogen&view=bond&with=oxygen&level=core",
    "en": "Its name means water-former, and this is why: 2 H₂ + O₂ → 2 H₂O. Mixed at room temperature, the two gases can stand side by side, because strong bonds would have to break first. A spark is enough to start it, and then the mixture explodes. Each mole of water formed releases 286 kJ.[1] In a test tube a little hydrogen burns with a squeaky pop, the usual test for the gas. In air, mixtures from about 4% to 75% hydrogen can burn or explode,[2] so it must never collect in a closed room. Burned under control, it drives rockets.[1]",
    "hu": "A neve vízképzőt jelent, és ezért: 2 H₂ + O₂ → 2 H₂O. Szobahőmérsékleten a két gáz megfér egymás mellett, mert előbb erős kötéseknek kellene felszakadniuk. Egy szikra elég az indításhoz, és a keverék felrobban, ezért hívják durranógáznak. Minden mól keletkező víz 286 kJ energiát szabadít fel.[1] Kémcsőben egy kevés hidrogén éles pukkanással ég el, erről szokás felismerni a gázt. Levegőben a nagyjából 4% és 75% közötti hidrogéntartalmú keverék éghet vagy robbanhat,[2] ezért zárt térben soha nem gyűlhet össze. Szabályozottan elégetve rakétákat hajt.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen",
     "https://edu.rsc.org/download?ac=515175"
    ]
   },
   {
    "h": "#oxygen&view=en&level=core",
    "en": "In water oxygen pulls the shared electrons towards itself. Hydrogen has no other electrons, so the outer side of its nucleus is left poorly covered and slightly positive. It attracts a lone pair of the next water molecule. This is the hydrogen bond, typical where hydrogen is bound to nitrogen, oxygen or fluorine.[1] In water one such bond has only about a twentieth of the strength of the O–H bond within the molecule,[2] but there are many. Without them, water would boil at about −80 °C if it followed the trend of its relatives.[1] Hydrogen bonds also hold the two strands of DNA together.",
    "hu": "A vízben az oxigén magához húzza a közös elektronokat. A hidrogénnek nincs más elektronja, ezért a magja a külső oldalon alig van fedve, és kissé pozitív. Vonzza a szomszédos vízmolekula egyik nemkötő elektronpárját. Ez a hidrogénkötés, amely ott jellemző, ahol a hidrogén nitrogénhez, oxigénhez vagy fluorhoz kapcsolódik.[1] A vízben egy ilyen kötés csak nagyjából huszadannyira erős, mint a molekulán belüli O–H kötés,[2] de sok van belőle. Nélkülük a víz körülbelül −80 °C-on forrna, ha követné a rokonai trendjét.[1] A DNS két szálát is hidrogénkötések tartják össze.",
    "fig": "hydrides",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces",
     "https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_8A%3A_Organic_Chemistry_-_Brief_Course_(Franz)/02%3A_Electronic_Structure_and_Covalent_Bonding/2.11%3A_The_Bonds_in_Water"
    ]
   },
   {
    "h": "#hydrogen&view=ox&level=core",
    "en": "First hydrogen gives. In hydrogen chloride, HCl, it has the oxidation state +1. In water the chlorine keeps the shared pair, and the nucleus of the hydrogen, a single proton, moves over to a water molecule: HCl + H₂O → H₃O⁺ + Cl⁻.[1] This is what an acid does. Compare it with Na⁺, which still has ten electrons around its nucleus. H⁺ has none left: it is a bare nucleus, tens of thousands of times smaller than an atom. In water it never stays alone, and H⁺ is just a short way of writing it. In this, hydrogen is like no other element of column 1.",
    "hu": "Először a hidrogén ad. A hidrogén-kloridban, a HCl-ban +1 az oxidációs száma. Vízben a klór megtartja a közös elektronpárt, a hidrogén magja, egyetlen proton, pedig átkerül egy vízmolekulára: HCl + H₂O → H₃O⁺ + Cl⁻.[1] Ezt teszi egy sav. Hasonlítsd össze a Na⁺-szal, amelynek a magja körül még tíz elektron van. A H⁺-nak egy sem maradt: csupasz atommag, több tízezerszer kisebb egy atomnál. Vízben soha nincs egyedül, a H⁺ csak rövid írásmód. Ebben a hidrogén az 1. oszlop egyetlen más elemére sem hasonlít.",
    "fig": "hgive",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions"
    ]
   },
   {
    "h": "#hydrogen&view=ox&level=core",
    "en": "Now hydrogen takes. With heated sodium it forms sodium hydride: 2 Na + H₂ → 2 NaH. The crystal is built of Na⁺ and H⁻ ions, as table salt is of Na⁺ and Cl⁻.[1] The hydride ion H⁻ has two electrons, a full shell, and its oxidation state is −1. It takes a proton from water at once: NaH + H₂O → NaOH + H₂. The reaction is violent, and the hydrogen can catch fire.[2] Follow the colours in the figure: one atom of the new H₂ comes from the hydride, the other from the water. They were −1 and +1, now both are 0. This time water is the acid.",
    "hu": "Most a hidrogén vesz fel. A felhevített nátriummal nátrium-hidridet képez: 2 Na + H₂ → 2 NaH. A kristály Na⁺- és H⁻-ionokból épül fel, ahogy a konyhasó Na⁺- és Cl⁻-ionokból.[1] A hidridionnak, a H⁻-nak két elektronja van, telt a héja, és az oxidációs száma −1. A víztől azonnal elvesz egy protont: NaH + H₂O → NaOH + H₂. A reakció heves, és a hidrogén meggyulladhat.[2] Kövesd a színeket az ábrán: az új H₂ egyik atomja a hidridből jön, a másik a vízből. Az egyik −1 volt, a másik +1, most mindkettő 0. Itt a víz a sav.",
    "fig": "htake",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen",
     "https://cameochemicals.noaa.gov/chris/SDH.pdf"
    ]
   },
   {
    "h": "#hydrogen&view=iso&isotope=2&level=core",
    "en": "The isotopes of hydrogen have names of their own, because in no other element do they differ so much. The nucleus of ordinary hydrogen, protium, is a single proton. Deuterium has a neutron as well, so it is twice as heavy; about one hydrogen atom in 7000 is of this kind.[1] Tritium has two neutrons and is radioactive, with a half-life of 12.3 years. Cosmic rays make a little of it in the upper air.[2] All three have one electron, so they react in the same way, if not equally fast. But mass shows: ice made of heavy water, D₂O, sinks in ordinary water.[3]",
    "hu": "A hidrogén izotópjainak saját nevük van, mert egyetlen más elemnél sem ekkora köztük a különbség. A közönséges hidrogén, a prócium magja egyetlen proton. A deutériumé mellett egy neutron is van, ezért kétszer olyan nehéz; nagyjából minden 7000. hidrogénatom ilyen.[1] A tríciumban két neutron van, és radioaktív, a felezési ideje 12,3 év. A kozmikus sugárzás kelt belőle egy keveset a felső légkörben.[2] Mindháromnak egy elektronja van, ezért ugyanúgy reagálnak, ha nem is egyforma gyorsan. A tömeg viszont számít: a nehézvízből, D₂O-ból készült jég elsüllyed a közönséges vízben.[3]",
    "fig": "hisotopes",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen",
     "https://www.epa.gov/node/80517",
     "https://web.stanford.edu/group/Zarelab/publinks/942.pdf"
    ]
   },
   {
    "h": "#hydrogen&view=org&level=core",
    "en": "About nine in ten atoms of the universe are hydrogen.[1] Nearly all of it dates from the Big Bang. In the core of the Sun its nuclei fuse into helium, and this gives us light and heat.[2] On Earth hydrogen is mostly bound in water, so the gas has to be made, usually from natural gas and steam.[3] That releases carbon dioxide. In 2025 the world used over 100 million tonnes, chiefly in refineries and industry, for example for ammonia. Less than 1% was made with low emissions.[4] So hydrogen carries energy, but it is only as clean as the way it was made.",
    "hu": "A világegyetem minden tíz atomjából nagyjából kilenc hidrogén.[1] Szinte mind az ősrobbanásból származik. A Nap magjában a hidrogén atommagjai héliummá egyesülnek, ez adja a fényt és a meleget.[2] A Földön a hidrogén többnyire vízben van megkötve, ezért a gázt elő kell állítani, általában földgázból és vízgőzből.[3] Ez szén-dioxid-kibocsátással jár. 2025-ben a világ több mint 100 millió tonnát használt fel, főleg finomítókban és az iparban, például ammóniához. Kevesebb mint 1%-a készült alacsony kibocsátással.[4] A hidrogén tehát energiát hordoz, de csak annyira tiszta, amennyire az előállítása.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/18-5-occurrence-preparation-and-compounds-of-hydrogen",
     "https://science.nasa.gov/sun/facts/",
     "https://periodic-table.rsc.org/element/1/hydrogen",
     "https://www.iea.org/reports/global-hydrogen-review-2026/executive-summary"
    ]
   },
   {
    "h": "#hydrogen&view=cat&level=core",
    "en": "One surprise is left. Deep inside Jupiter the pressure is so great that, scientists think, liquid hydrogen conducts electricity like a metal, and its currents produce the magnetic field of the planet.[1] So where does hydrogen belong? Above lithium the table shows its single outer electron and the +1 state. Above fluorine it would show the one missing electron, the H₂ molecule and the H⁻ ion. Some tables put it in both places or on its own.[2] Each place shows something true and hides something else. Where would you put it, and which property would your table then hide?",
    "hu": "Egy meglepetés még maradt. A Jupiter mélyén akkora a nyomás, hogy a kutatók szerint a folyékony hidrogén úgy vezeti az áramot, mint egy fém, és az áramai keltik a bolygó mágneses terét.[1] Hová tartozik tehát a hidrogén? A lítium fölött a táblázat az egyetlen külső elektronját és a +1-es állapotot mutatja. A fluor fölött a hiányzó egy elektront, a H₂-molekulát és a H⁻-iont mutatná. Van táblázat, amely mindkét helyre vagy külön teszi.[2] Mindegyik hely megmutat valami igazat, és elrejt valami mást. Te hová tennéd, és melyik tulajdonságát rejtené el akkor a táblázatod?",
    "src": [
     "https://science.nasa.gov/jupiter/jupiter-facts/",
     "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "A friend moves hydrogen above fluorine. What does this show, and what does it hide?",
     "hu": "Egy barátod a fluor fölé teszi a hidrogént. Mit mutat meg ez, és mit rejt el?"
    },
    "a": {
     "en": "It shows that one electron is missing from a full shell and that both form molecules of two atoms. It hides that hydrogen, like lithium, has a single outer electron and usually has the oxidation state +1.",
     "hu": "Megmutatja, hogy egy elektron hiányzik a telt héjhoz, és hogy mindkettő kétatomos molekulát alkot. Elrejti, hogy a hidrogénnek, akárcsak a lítiumnak, egyetlen külső elektronja van, és az oxidációs száma többnyire +1."
    }
   },
   {
    "q": {
     "en": "What leaves boiling liquid hydrogen: H atoms or H₂ molecules?",
     "hu": "Mi távozik a forrásban lévő folyékony hidrogénből: H-atomok vagy H₂-molekulák?"
    },
    "a": {
     "en": "H₂ molecules. Boiling only overcomes the weak attraction between them; breaking the H–H bond would take far more energy.",
     "hu": "H₂-molekulák. A forrás csak a köztük ható gyenge vonzást győzi le; a H–H kötés felszakításához sokkal több energia kellene."
    }
   },
   {
    "q": {
     "en": "Water meets HCl in one reaction and NaH in another. In which one is water the acid?",
     "hu": "A víz az egyik reakcióban HCl-lal, a másikban NaH-del találkozik. Melyikben a víz a sav?"
    },
    "a": {
     "en": "With NaH: water gives a proton to the hydride ion, and OH⁻ remains. With HCl water takes the proton, so there it is the base.",
     "hu": "A NaH-del: a víz protont ad a hidridionnak, és OH⁻ marad vissza. A HCl-tól a víz veszi át a protont, ott tehát ő a bázis."
    }
   },
   {
    "q": {
     "en": "Does hydrogen become another element inside Jupiter? And in the Sun?",
     "hu": "Más elemmé válik a hidrogén a Jupiter belsejében? És a Napban?"
    },
    "a": {
     "en": "Not in Jupiter: every nucleus there still has one proton, only the electrons behave differently. In the Sun it does: the nuclei fuse into helium, with two protons.",
     "hu": "A Jupiterben nem: ott minden atommagban továbbra is egy proton van, csak az elektronok viselkednek másképp. A Napban igen: az atommagok héliummá egyesülnek, amelyben két proton van."
    }
   },
   {
    "q": {
     "en": "Burning hydrogen gives only water. Why is a hydrogen car still not automatically clean?",
     "hu": "A hidrogén égésekor csak víz keletkezik. Miért nem lesz mégis magától tiszta egy hidrogénautó?"
    },
    "a": {
     "en": "Because the hydrogen has to be made first. Most of it comes from natural gas or coal, and that releases carbon dioxide.",
     "hu": "Mert a hidrogént előbb elő kell állítani. A legtöbb földgázból vagy szénből készül, és ez szén-dioxidot bocsát ki."
    }
   }
  ]
 },
 {
  "id": "halogens",
  "lv": 2,
  "th": "Families of elements",
  "en": "The halogens: a family of elements",
  "hu": "A halogének: egy elemcsalád",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&only=h&level=core",
    "en": "The elements of one column resemble each other like a family. This one is group 17, the halogens. Fluorine, chlorine, bromine and iodine each have seven outer electrons, one short of a noble gas’s eight.[1] Much of their chemistry follows from this single gap. Halogen means “salt former” in Greek, and with metals they do form salts.[2]",
    "hu": "Egy oszlop elemei úgy hasonlítanak egymásra, mint egy család tagjai. Ez itt a 17. csoport, a halogéneké. A fluornak, a klórnak, a brómnak és a jódnak is hét külső elektronja van, eggyel kevesebb a nemesgázok nyolcánál.[1] Kémiájuk nagy része ebből az egy hiányból következik. A halogén görögül „sóképzőt” jelent, és a fémekkel valóban sókat képeznek.[2]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_17%3A_The_Halogens/0Group_17%3A_Physical_Properties_of_the_Halogens/Group_17%3A_General_Properties_of_Halogens",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/17%3A_The_Group_17_Elements/17.02%3A_Occurrence_Extraction_and_Uses/17.2A%3A_Occurrence"
    ]
   },
   {
    "h": "#chlorine&view=lewis&level=core",
    "en": "When halogen atoms have only each other, they share. Two atoms join with one shared pair of electrons, so each counts eight: F₂, Cl₂, Br₂, I₂. The other six outer electrons of each atom stay as three lone pairs. In nature these molecules are very rare, because they react with most other elements.[1] What you usually find is their ions: chloride in the sea and in rock salt, fluoride in the mineral fluorite, CaF₂.[2]",
    "hu": "Ha a halogénatomok csak egymásra számíthatnak, osztoznak. Két atomot egy közös elektronpár kapcsol össze, így mindkettő nyolcat számol: F₂, Cl₂, Br₂, I₂. Atomonként a többi hat külső elektron három nemkötő párban marad. A természetben ezek a molekulák nagyon ritkák, mert a legtöbb elemmel reagálnak.[1] Általában az ionjaikat találod meg: kloridot a tengerben és a kősóban, fluoridot a fluorit nevű ásványban, CaF₂.[2]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_17%3A_The_Halogens/0Group_17%3A_Physical_Properties_of_the_Halogens/Group_17%3A_General_Properties_of_Halogens",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/17%3A_The_Group_17_Elements/17.02%3A_Occurrence_Extraction_and_Uses/17.2A%3A_Occurrence"
    ]
   },
   {
    "h": "#bromine&view=look&t=298&level=core",
    "en": "A family is alike, not identical, and many differences run in one direction. At 25 °C fluorine and chlorine are gases, bromine is a liquid, iodine a solid. The colour deepens from pale yellow through yellow-green and red-brown to dark grey.[1] The main reason for the change of state is size: larger molecules have more electrons and usually attract each other more strongly. Heated, iodine gives a violet vapour.[1] All four elements are poisonous;[2] their ions behave quite differently.",
    "hu": "Egy család tagjai hasonlók, de nem egyformák, és sok különbség egy irányba mutat. 25 °C-on a fluor és a klór gáz, a bróm folyadék, a jód szilárd. A szín a halványsárgától a sárgászöldön és a vörösbarnán át a sötétszürkéig mélyül.[1] A halmazállapot változásának fő oka a méret: a nagyobb molekulákban több az elektron, és általában erősebben vonzzák egymást. Melegítve a jód ibolyaszínű gőzt ad.[1] Mind a négy elem mérgező;[2] az ionjaik egészen másképp viselkednek.",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group7.html",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_17%3A_The_Halogens/0Group_17%3A_Physical_Properties_of_the_Halogens/Group_17%3A_General_Properties_of_Halogens"
    ]
   },
   {
    "h": "#sodium&view=bond&with=chlorine&level=core",
    "en": "With metals they often form salts. The metal gives electrons, each halogen atom takes one and becomes a halide ion: F⁻, Cl⁻, Br⁻, I⁻. The formula follows from the charges: NaCl, but MgCl₂ and AlF₃. Hot iron wool glows in chlorine, in bromine vapour and in iodine vapour, most brightly in chlorine and least in iodine.[1] Chlorine and bromine take three electrons from each iron atom, giving FeCl₃ and FeBr₃; iodine gives mainly FeI₂.[2]",
    "hu": "A fémekkel gyakran sót képeznek. A fém elektront ad le, minden halogénatom egyet vesz fel, és halogenidion lesz belőle: F⁻, Cl⁻, Br⁻, I⁻. A képlet a töltésekből következik: NaCl, de MgCl₂ és AlF₃. A forró vasgyapot klórban, brómgőzben és jódgőzben is felizzik, klórban a leghevesebben, jódban a legkevésbé.[1] A klór és a bróm vasatomonként három elektront vesz el, így FeCl₃ és FeBr₃ keletkezik; a jóddal főleg FeI₂.[2]",
    "src": [
     "https://edu.rsc.org/experiments/halogen-reactions-with-iron-wool/804.article",
     "https://chemguide.co.uk/14to16/pt/group7.html"
    ],
    "vid": [
     {
      "id": "saLvwX3_p1s",
      "en": "Sodium with chlorine, bromine and iodine",
      "hu": "Nátrium klórral, brómmal és jóddal",
      "by": "Bunsen Burns",
      "y": 2015,
      "no": 1
     }
    ]
   },
   {
    "h": "#hydrogen&view=bond&with=chlorine&level=core",
    "en": "With hydrogen each gives a compound of the same pattern: HF, HCl, HBr, HI. How they get there shows the order again. Fluorine and hydrogen can explode even in the cold and dark;[1] chlorine and hydrogen when light falls on them; bromine needs heating; with iodine the reaction is slow and does not run to the end.[2] Dissolved in water all four are acids. HCl(aq) is hydrochloric acid, a strong acid like HBr and HI; HF is a weak one.[3] Weak does not mean harmless: HF dissolves glass, and it passes through the skin and damages the tissue below.[4]",
    "hu": "Hidrogénnel mindegyik azonos felépítésű vegyületet ad: HF, HCl, HBr, HI. Az út megint a sorrendet mutatja. A fluor és a hidrogén hidegben, sötétben is robbanhat;[1] a klór és a hidrogén akkor, ha fény éri; a brómhoz melegítés kell; a jóddal lassú a reakció, és nem megy végig.[2] Vízben oldva mind a négy sav. A HCl vizes oldata a sósav, erős sav, ahogy a HBr és a HI is; a HF gyenge sav.[3] A gyenge nem azt jelenti, hogy ártalmatlan: a HF oldja az üveget, a bőrön pedig áthatol, és az alatta lévő szövetet is károsítja.[4]",
    "src": [
     "https://chemguide.co.uk/inorganic/group7/otherreactions.html",
     "https://chemguide.co.uk/14to16/pt/group7.html",
     "https://water.lsbu.ac.uk/water/aqueous_hydrogen_halides.html",
     "https://hsrm.umn.edu/hydroflouric-acid"
    ]
   },
   {
    "h": "#view=cat&only=h&level=core",
    "fig": "displace",
    "en": "Who is the strongest? Let them compete for the electron. Chlorine takes it from bromide and from iodide, and bromine and iodine are set free. Bromine takes it only from iodide. Iodine can take it from neither. So the order in water is Cl₂ > Br₂ > I₂.[1] Fluorine would come first, but it cannot be tried in this way: it attacks the water itself. Choose which halogen is added.",
    "hu": "Ki a legerősebb? Versenyezzenek az elektronért. A klór elveszi a bromidtól és a jodidtól is, és bróm, illetve jód szabadul fel. A bróm csak a jodidtól veszi el. A jód egyiktől sem tudja. A sorrend vízben tehát Cl₂ > Br₂ > I₂.[1] A fluor lenne az első, de így nem próbálható ki: magát a vizet támadja meg. Válaszd ki, melyik halogént adjuk az oldatokhoz.",
    "src": [
     "https://edu.rsc.org/experiments/halogens-in-aqueous-solution-and-their-displacement-reactions/733.article"
    ],
    "vid": [
     {
      "id": "P2WaUvCLyCI",
      "en": "Halogens displace each other",
      "hu": "A halogének kiszorítják egymást",
      "by": "North Carolina School of Science and Mathematics",
      "y": 2022,
      "no": 1
     }
    ]
   },
   {
    "h": "#fluorine&view=en&level=core",
    "en": "Why does the strength fall going down? The simplest picture uses distance. The electron taken up goes into the outermost shell: in fluorine the second, close to the nucleus, in iodine the fifth. The covalent radius grows from 57 pm through 102 and 120 to 139 pm, and more inner electrons screen the nucleus, so the pull on a further electron weakens. Electronegativity shows the same: 3.98, 3.16, 2.96, 2.66. This picture is simplified:[1] the bond in the molecule and the surroundings of the ion count too. In the alkali metals of group 1 the trend is the opposite: their atoms give an electron away, and that gets easier downwards.",
    "hu": "Miért csökken az erő lefelé? A legegyszerűbb kép a távolsággal magyarázza. A felvett elektron a legkülső héjra kerül: a fluorban a másodikra, közel a maghoz, a jódban az ötödikre. A kovalens sugár 57 pm-ről 102-n és 120-on át 139 pm-re nő, és több belső elektron árnyékolja a magot, ezért gyengül az újabb elektronra ható vonzás. Az elektronegativitás ugyanezt mutatja: 3,98; 3,16; 2,96; 2,66. Ez a kép leegyszerűsített:[1] a molekula kötése és az ion környezete is számít. Az 1. csoportban, az alkálifémeknél fordított az irány: az ő atomjaik leadnak egy elektront, és ez lefelé egyre könnyebb.",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group7.html"
    ]
   },
   {
    "h": "#view=cat&only=h&level=core",
    "fig": "silver",
    "en": "The ions share a chemistry too, and one reagent helps to tell them apart. Silver nitrate solution gives a solid with three of them: silver chloride is white, silver bromide cream, silver iodide yellow. The colours are close, so ammonia is added to decide: it dissolves the chloride easily, the bromide mostly when concentrated, the iodide not at all.[1] Fluoride is the odd one out: silver fluoride dissolves in water. Silver chloride darkens quickly in bright light, silver bromide more slowly;[1] photographic film is based on such light-sensitive salts.",
    "hu": "Az ionoknak is közös a kémiájuk, és egy reagens segít megkülönböztetni őket. Az ezüst-nitrát-oldat hárommal csapadékot ad: az ezüst-klorid fehér, az ezüst-bromid halványsárga, krémszínű, az ezüst-jodid sárga. A színek közel állnak egymáshoz, ezért ammónia dönt: a kloridot könnyen feloldja, a bromid nagy részét csak tömény oldatban, a jodidot egyáltalán nem.[1] A fluorid kilóg a sorból: az ezüst-fluorid vízben oldódik. Az ezüst-klorid erős fényben gyorsan megsötétedik, az ezüst-bromid lassabban;[1] a fényképezőfilm ilyen fényérzékeny sókra épül.",
    "src": [
     "https://edu.rsc.org/download?ac=12437"
    ]
   },
   {
    "h": "#iodine&view=life&level=core",
    "en": "Because they take up electrons, chlorine and iodine can kill many germs: chlorine is used to keep drinking water safe,[1] iodine to disinfect wounds. Household bleach contains hypochlorite; mixed with acid it gives off poisonous chlorine, so the two must never be mixed.[2] As ions they are part of life: chloride in blood and stomach acid, iodide for the thyroid gland,[3] and fluoride helps to prevent tooth decay.[4] How far does the family go? Astatine is so rare and radioactive that little is known of it,[5] and calculations suggest that tennessine, made atom by atom, may differ much from the other halogens.[6]",
    "hu": "Mivel elektront vesznek fel, a klór és a jód sok kórokozót elpusztíthat: a klórral az ivóvizet fertőtlenítik,[1] a jóddal a sebeket. A háztartási hipó hipokloritot tartalmaz; savval keverve mérgező klór szabadul fel belőle, ezért a kettőt soha nem szabad összekeverni.[2] Ionként az élethez tartoznak: klorid van a vérben és a gyomorsavban, a jodid a pajzsmirigynek kell,[3] a fluorid pedig segít megelőzni a fogszuvasodást.[4] Meddig tart a család? Az asztácium olyan ritka és radioaktív, hogy keveset tudunk róla,[5] az atomonként előállított tenesszium pedig a számítások szerint sokban eltérhet a többi halogéntől.[6]",
    "src": [
     "https://archive.cdc.gov/www_cdc_gov/healthywater/drinking/history.html",
     "https://www.michigan.gov/documents/michiganprepares/Bleach_Fact_Sheet_08-2014_466233_7.pdf",
     "https://ods.od.nih.gov/factsheets/Iodine-Consumer/",
     "https://ods.od.nih.gov/factsheets/Fluoride-Consumer/",
     "https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch10/group7.php",
     "https://arxiv.org/abs/2503.14746"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What do all halogen atoms have in common, and what follows from it?",
     "hu": "Mi a közös minden halogénatomban, és mi következik belőle?"
    },
    "a": {
     "en": "Seven outer electrons, one short of eight. So they take up one electron (F⁻, Cl⁻, Br⁻, I⁻) or share one pair (Cl₂, HCl).",
     "hu": "Hét külső elektron, eggyel kevesebb nyolcnál. Ezért egy elektront vesznek fel (F⁻, Cl⁻, Br⁻, I⁻), vagy egy közös párral kötnek (Cl₂, HCl)."
    }
   },
   {
    "q": {
     "en": "Bromine water is added to potassium chloride and to potassium iodide solution. What happens?",
     "hu": "Brómos vizet adunk kálium-klorid- és kálium-jodid-oldathoz. Mi történik?"
    },
    "a": {
     "en": "Nothing with the chloride. From the iodide iodine is set free: Br₂ + 2 I⁻ → 2 Br⁻ + I₂.",
     "hu": "A kloriddal semmi. A jodidból jód szabadul fel: Br₂ + 2 I⁻ → 2 Br⁻ + I₂."
    }
   },
   {
    "q": {
     "en": "Why is chlorine a stronger oxidising agent than iodine?",
     "hu": "Miért erősebb oxidálószer a klór, mint a jód?"
    },
    "a": {
     "en": "The electron it takes up comes closer to the nucleus, into the third shell and not the fifth, and is screened by fewer inner electrons. This is the simple picture: the strength of the X–X bond and the water around the ion count too.",
     "hu": "A felvett elektron közelebb kerül a maghoz, a harmadik és nem az ötödik héjra, és kevesebb belső elektron árnyékolja. Ez az egyszerű kép: az X–X kötés erőssége és az iont körülvevő víz is számít."
    }
   },
   {
    "q": {
     "en": "How do you tell chloride, bromide and iodide apart in solution?",
     "hu": "Hogyan különböztethető meg oldatban a klorid, a bromid és a jodid?"
    },
    "a": {
     "en": "With silver nitrate: white, cream and yellow solids. Dilute ammonia dissolves only the first, concentrated ammonia the second too.",
     "hu": "Ezüst-nitráttal: fehér, krémszínű és sárga csapadék keletkezik. Híg ammónia csak az elsőt oldja fel, a tömény a másodikat is."
    }
   }
  ]
 },
 {
  "id": "oxygens",
  "lv": 2,
  "th": "Families of elements",
  "en": "The oxygen group: from gas to metal",
  "hu": "Az oxigéncsoport: a gáztól a fémig",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "on": "O S Se Te Po Lv",
    "en": "Group 16 starts with oxygen; below it stand sulfur, selenium, tellurium and polonium. All have six outer electrons, two short of eight, so the number two turns up often in their chemistry: they tend to take up two electrons or to form two bonds. But look at the colours of the column. This family crosses the staircase, from nonmetals through a metalloid to a metal.[1] The group’s name, chalcogens, is usually read as “ore formers”, from Greek.[2]",
    "hu": "A 16. csoport az oxigénnel kezdődik; alatta a kén, a szelén, a tellúr és a polónium áll. Mindnek hat külső elektronja van, kettővel kevesebb nyolcnál, ezért a kettes szám gyakran előkerül a kémiájukban: hajlamosak két elektront felvenni vagy két kötést kialakítani. De nézd meg az oszlop színeit. Ez a család átlépi a lépcsőt, a nemfémektől egy félfémen át egy fémig.[1] A csoport görög eredetű nevét, a kalkogént, általában „ércképzőnek” fordítják.[2]",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry%3A_An_Atoms_First_Approach/Unit_8%3A__Materials/Chapter_22%3A_The_p-Block_Elements/Chapter_22.4%3A_The_Elements_of_Group_16_(The_Chalcogens)",
     "https://homepages.uc.edu/~jensenwb/reprints/072.%20Chalcogen.pdf"
    ]
   },
   {
    "h": "#sulfur&view=look&t=298&level=core",
    "en": "Oxygen is a colourless gas, sulfur a yellow solid, selenium usually grey, tellurium silvery and brittle, polonium a metal. Why is oxygen a gas and not the others? One reason is the size of the atoms. Small oxygen atoms come close enough for a strong double bond, so two of them are satisfied with each other: O₂. The larger sulfur atoms usually bond singly to two neighbours, and in the common form eight of them close into a ring, S₈.[1] In grey selenium and in tellurium the atoms form long chains. In polonium the electrons are shared by the whole crystal, as in other metals.",
    "hu": "Az oxigén színtelen gáz, a kén sárga szilárd anyag, a szelén általában szürke, a tellúr ezüstös és rideg, a polónium fém. Miért éppen az oxigén gáz, és miért nem a többi? Az egyik ok az atomok mérete. A kicsi oxigénatomok elég közel kerülnek egymáshoz egy erős kettős kötéshez, így kettő már elég egymásnak: O₂. A nagyobb kénatomok rendszerint egyszeres kötéssel kapcsolódnak két szomszédhoz, és a szokásos formában nyolc atom gyűrűvé záródik, S₈.[1] A szürke szelénben és a tellúrban hosszú láncok vannak. A polóniumban az egész kristály osztozik az elektronokon, mint a többi fémben.",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry%3A_An_Atoms_First_Approach/Unit_8%3A__Materials/Chapter_22%3A_The_p-Block_Elements/Chapter_22.4%3A_The_Elements_of_Group_16_(The_Chalcogens)"
    ],
    "vid": [
     {
      "id": "rz57PJToGEs",
      "en": "Liquid oxygen and a magnet",
      "hu": "Folyékony oxigén és egy mágnes",
      "by": "The Royal Institution",
      "y": 2013,
      "no": 1
     }
    ]
   },
   {
    "h": "#zinc&view=bond&with=sulfur&level=core",
    "en": "With metals they form oxides and sulfides, with the ions O²⁻ and S²⁻ or bonds close to that. Two electrons are needed, so typical formulas are Na₂O, MgO and Al₂O₃, and in the same way Na₂S, MgS and Al₂S₃. A heated mixture of iron and sulfur glows and turns into black iron sulfide, FeS.[1] The name of the group fits: many metals are mined as oxides or sulfides.[2] Iron comes mostly from haematite, Fe₂O₃, and magnetite, Fe₃O₄, zinc from sphalerite, ZnS, and lead from galena, PbS.",
    "hu": "A fémekkel oxidokat és szulfidokat képeznek, O²⁻- és S²⁻-ionokkal vagy ehhez közeli kötésekkel. Két elektron kell hozzájuk, ezért a jellemző képletek: Na₂O, MgO és Al₂O₃, és ugyanígy Na₂S, MgS és Al₂S₃. A vas és a kén hevített keveréke felizzik, és fekete vas-szulfid, FeS lesz belőle.[1] A csoport neve találó: sok fémet oxidként vagy szulfidként bányásznak.[2] A vas főleg a hematitból, Fe₂O₃, és a magnetitből, Fe₃O₄, a cink a szfaleritből, ZnS, az ólom a galenitből, PbS, származik.",
    "src": [
     "https://edu.rsc.org/experiment/iron-and-sulfur-reaction/713.article",
     "https://homepages.uc.edu/~jensenwb/reprints/072.%20Chalcogen.pdf"
    ]
   },
   {
    "h": "#view=cat&level=core",
    "fig": "hydrides",
    "en": "With hydrogen the pattern is the same four times: H₂O, H₂S, H₂Se, H₂Te. The substances themselves are very different. Water is a liquid we drink; the other three are foul-smelling, very poisonous gases. Hydrogen sulfide smells of rotten eggs, but at higher concentrations it numbs the sense of smell, so people may not notice the danger.[1] Water is a liquid mainly because of its hydrogen bonds: the hydrogen of one molecule is attracted by a lone pair on the oxygen of the next. In the others this matters much less.[2] Dissolved in water, the other three are weak acids, and their strength grows going down.[3]",
    "hu": "Hidrogénnel négyszer ugyanaz a minta: H₂O, H₂S, H₂Se, H₂Te. Maguk az anyagok nagyon különböznek. A víz folyadék, megisszuk; a másik három bűzös, nagyon mérgező gáz. A kén-hidrogén záptojásszagú, nagyobb töménységben viszont elbénítja a szaglást, ezért az ember nem mindig veszi észre a veszélyt.[1] A víz főleg a hidrogénkötések miatt folyékony: az egyik molekula hidrogénjét a szomszéd oxigénjének egyik nemkötő párja vonzza. A többinél ez sokkal kevesebbet számít.[2] Vízben oldva a másik három gyenge sav, és az erősségük lefelé nő.[3]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Chemistry_of_the_Main_Group_Elements_(Barron)/09%3A_Group_16/9.07%3A_Chalconide_Hydrides",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry%3A_An_Atoms_First_Approach/Unit_8%3A__Materials/Chapter_22%3A_The_p-Block_Elements/Chapter_22.4%3A_The_Elements_of_Group_16_(The_Chalcogens)",
     "https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases"
    ]
   },
   {
    "h": "#oxygen&view=en&level=core",
    "en": "Oxygen differs most from the rest of its family. Its electronegativity is 3.44, second only to fluorine on this table; sulfur has 2.58, selenium 2.55, tellurium 2.10. So oxygen usually draws electrons to itself, and its oxidation state is −2 in most compounds.[1] It is the oxidising agent of ordinary burning, rusting and breathing. The others can also give electrons, above all to oxygen: sulfur, selenium and tellurium form SO₂, SeO₂ and TeO₂ (+4), and can reach +6 as well.[1]",
    "hu": "Az oxigén különbözik legjobban a családja többi tagjától. Elektronegativitása 3,44, ezen a táblázaton csak a fluoré nagyobb; a kéné 2,58, a szeléné 2,55, a tellúré 2,10. Az oxigén ezért rendszerint magához vonzza az elektronokat, és oxidációs száma a legtöbb vegyületben −2.[1] Ő a közönséges égés, a rozsdásodás és a légzés oxidálószere. A többiek le is adhatnak elektront, leginkább az oxigénnek: a kén, a szelén és a tellúr SO₂-t, SeO₂-t és TeO₂-t képez (+4), és a +6-ot is elérheti.[1]",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry%3A_An_Atoms_First_Approach/Unit_8%3A__Materials/Chapter_22%3A_The_p-Block_Elements/Chapter_22.4%3A_The_Elements_of_Group_16_(The_Chalcogens)"
    ],
    "vid": [
     {
      "id": "7NXfyCezUFk",
      "en": "Liquid oxygen, in slow motion",
      "hu": "Folyékony oxigén lassítva",
      "by": "Periodic Videos, University of Nottingham",
      "y": 2013,
      "no": 1
     }
    ]
   },
   {
    "h": "#view=ox&level=core",
    "fig": "road",
    "en": "Sulfur shows the whole range, from −2 to +6. Choose a step and follow it on the ladder. The way up is an important one in the chemical industry: sulfur is burnt to sulfur dioxide, a catalyst helps it to take up more oxygen, and from sulfur trioxide comes sulfuric acid.[1] Near volcanoes the way can lead back to the middle: pure sulfur is often found there.[2]",
    "hu": "A kén az egész skálát bejárja −2-től +6-ig. Válassz egy lépést, és kövesd a létrán. A felfelé vezető út fontos a vegyiparban: a ként kén-dioxiddá égetik, egy katalizátor segítségével további oxigént vesz fel, és a kén-trioxidból kénsav lesz.[1] Vulkánok közelében az út visszafelé, középre is vezethet: ott gyakran található tiszta kén.[2]",
    "src": [
     "https://www.thenational.academy/teachers/lessons/industrial-equilibria-contact-process",
     "https://periodic-table.rsc.org/element/16/sulfur"
    ],
    "vid": [
     {
      "id": "ACo7mgawxZs",
      "en": "Sulfur dioxide meets hydrogen sulfide",
      "hu": "Kén-dioxid és kén-hidrogén találkozása",
      "by": "Periodic Videos, University of Nottingham",
      "y": 2015,
      "no": 1
     }
    ]
   },
   {
    "h": "#sulfur&view=oxa&level=core",
    "en": "The oxides of sulfur are acidic. Coal and oil contain sulfur, and when they burn, the sulfur dioxide can turn into acid in the air. Together with nitrogen oxides it causes acid rain,[1] which harms forests and lakes and corrodes limestone buildings; where power stations clean their smoke, much less of it falls.[2] Sulfuric acid is also made on purpose, mostly for fertilisers.[3] When concentrated it draws water even out of sugar and leaves black carbon.[4] It burns the skin, and it heats up strongly with water. That is why chemists add the acid slowly to the water, never water to the acid.[5]",
    "hu": "A kén oxidjai savasak. A szénben és az olajban kén van, és ha elégetik őket, a kén-dioxidból a levegőben sav lehet. A nitrogén-oxidokkal együtt ez okozza a savas esőt,[1] amely árt az erdőknek és a tavaknak, és marja a mészkő épületeket; ahol az erőművek tisztítják a füstjüket, sokkal kevesebb hullik belőle.[2] A kénsavat szándékosan is gyártják, főleg műtrágyához.[3] Töményen még a cukorból is elvonja a vizet, és fekete szén marad utána.[4] Marja a bőrt, és vízzel erősen felmelegszik. Ezért a vegyészek a savat adják lassan a vízhez, soha nem a vizet a savhoz.[5]",
    "src": [
     "https://www.epa.gov/acid-rain/what-acid-rain",
     "https://www.dec.ny.gov/environmental-protection/acid-rain",
     "https://periodic-table.rsc.org/element/16/sulfur",
     "https://edu.rsc.org/experiments/sulfuric-acid-as-a-dehydrating-agent/999.article",
     "https://ehs.cornell.edu/book/export/html/1410"
    ]
   },
   {
    "h": "#selenium&view=life&level=core",
    "en": "What are they to us? Oxygen makes up about 65% of the body’s mass,[1] mostly in water. Sulfur is in proteins: it helps to cross-link the keratin of hair,[2] and one of its compounds gives crushed garlic its smell.[3] We need selenium only in traces, and too much of it is harmful.[4] Tellurium has no known task in us; with cadmium it is used in solar cells.[5] Polonium, found by Marie and Pierre Curie in 1898, is an alpha emitter and highly toxic because of its radioactivity.[6] Livermorium has been made only in laboratories, and its atoms decay within a fraction of a second.[7]",
    "hu": "Mit jelentenek nekünk? A test tömegének kb. 65%-a oxigén,[1] főleg a vízben. A kén a fehérjékben van: segít összekötni a haj keratinjának szálait,[2] és egyik vegyülete adja a zúzott fokhagyma szagát.[3] Szelénből csak nyomnyi kell, a túl sok pedig árt.[4] A tellúrnak nem ismerjük szerepét bennünk; kadmiummal napelemekben használják.[5] A polónium, amelyet Marie és Pierre Curie fedezett fel 1898-ban, alfa-sugárzó, és a radioaktivitása miatt erősen mérgező.[6] Livermóriumot csak laboratóriumban állítottak elő, és atomjai a másodperc törtrésze alatt elbomlanak.[7]",
    "src": [
     "https://openstax.org/books/anatomy-and-physiology-2e/pages/2-1-elements-and-atoms-the-building-blocks-of-matter",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC9247342",
     "https://pubmed.ncbi.nlm.nih.gov/33801955/",
     "https://ods.od.nih.gov/factsheets/Selenium-Consumer/",
     "https://periodic-table.rsc.org/element/52/tellurium",
     "https://periodic-table.rsc.org/element/84/polonium",
     "https://ciaaw.org/radioactive-elements.htm"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does the number two keep returning in the chemistry of group 16?",
     "hu": "Miért tér vissza mindig a kettes szám a 16. csoport kémiájában?"
    },
    "a": {
     "en": "Each atom has six outer electrons, two short of eight. It takes up two electrons (O²⁻, S²⁻) or forms two bonds (H₂O, H₂S).",
     "hu": "Minden atomnak hat külső elektronja van, kettővel kevesebb nyolcnál. Két elektront vesz fel (O²⁻, S²⁻), vagy két kötést alakít ki (H₂O, H₂S)."
    }
   },
   {
    "q": {
     "en": "Water boils at 100 °C, hydrogen sulfide at −60 °C, although its molecule is heavier. Why?",
     "hu": "A víz 100 °C-on forr, a kén-hidrogén −60 °C-on, pedig a molekulája nehezebb. Miért?"
    },
    "a": {
     "en": "Water molecules hold each other by hydrogen bonds; H₂S molecules hardly do.",
     "hu": "A vízmolekulákat hidrogénkötések tartják össze; a H₂S-molekulák ilyet alig képeznek."
    }
   },
   {
    "q": {
     "en": "Why does sulfur reach +6, while oxygen is −2 in most compounds?",
     "hu": "Miért éri el a kén a +6-ot, miközben az oxigén a legtöbb vegyületben −2?"
    },
    "a": {
     "en": "Oxygen pulls electrons harder than almost every partner, so it takes them. Sulfur can lose its share of all six outer electrons to oxygen.",
     "hu": "Az oxigén szinte minden partnerénél erősebben vonzza az elektronokat, ezért elveszi őket. A kén mind a hat külső elektronját átengedheti az oxigénnek."
    }
   },
   {
    "q": {
     "en": "Which three steps lead from sulfur to sulfuric acid?",
     "hu": "Melyik három lépés vezet a kéntől a kénsavig?"
    },
    "a": {
     "en": "Burning to SO₂, oxidation to SO₃ with a catalyst, and reaction with water to H₂SO₄. In a factory the SO₃ is led into concentrated sulfuric acid, which is then diluted: with water alone it would give a mist.",
     "hu": "Égetés SO₂-vé, oxidáció SO₃-má katalizátorral, majd reakció vízzel H₂SO₄-gyé. A gyárban az SO₃-at tömény kénsavba vezetik, és azt hígítják: magával a vízzel ködöt adna."
    }
   }
  ]
 },
 {
  "id": "alkali",
  "lv": 2,
  "th": "Families of elements",
  "en": "The alkali metals: one electron too many",
  "hu": "Az alkálifémek: eggyel több elektron",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&only=a&level=core",
    "en": "The metals of the first column, lithium, sodium, potassium, rubidium and caesium, each have one electron more than a noble gas. They give it away more easily than most other elements, and what remains is an ion with a single positive charge: Li⁺, Na⁺, K⁺. Much of what they do follows from this.[1] Hydrogen stands above them with one electron too, but it is a nonmetal and is not counted in the family.",
    "hu": "Az első oszlop fémeinek, a lítiumnak, a nátriumnak, a káliumnak, a rubídiumnak és a céziumnak eggyel több elektronja van, mint egy nemesgáznak. Ezt a legtöbb más elemnél könnyebben leadják, és egyszeres pozitív töltésű ion marad belőlük: Li⁺, Na⁺, K⁺. Viselkedésük nagy része ebből következik.[1] Fölöttük a hidrogénnek is egy elektronja van, de nemfém, és nem számítjuk a családhoz.",
    "src": [
     "https://periodic-table.rsc.org/element/55/caesium"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "fig": "alktrend",
    "en": "They are metals, but unusual ones: shiny where freshly cut, and soft enough to be cut with a knife.[1] They are light for metals and melt easily, and both have a common cause. Each atom gives only one electron to the shared cloud that holds a metal together, and the atoms are the largest in their periods. Compare the five. Melting point and ionisation energy fall down the group; density rises, with one step out of line at potassium.",
    "hu": "Fémek, de szokatlanok: frissen vágva fényesek, és elég puhák ahhoz, hogy késsel vágják őket.[1] Fémhez képest könnyűek, könnyen olvadnak, és a kettőnek van közös oka. Minden atom csak egy elektront ad a közös felhőbe, amely a fémet összetartja, az atomok pedig a legnagyobbak a periódusukban. Hasonlítsd össze az ötöt. Az olvadáspont és az ionizációs energia csökken lefelé; a sűrűség nő, a káliumnál egy kilógó lépéssel.",
    "src": [
     "https://edu.rsc.org/resources/alkali-metals/731.article"
    ]
   },
   {
    "h": "#sodium&view=oxa&level=core",
    "en": "Air soon dulls the fresh surface, so lithium, sodium and potassium are kept under oil, and rubidium and caesium usually sealed in glass under argon,[1] because they can catch fire in air. Burning shows a difference inside the family: lithium gives the oxide, Li₂O, sodium a mixture of the oxide and the peroxide, Na₂O₂, and potassium a mixture of its peroxide and the superoxide, KO₂.[2] The metals are not found free in nature, only as compounds. In 1807 Humphry Davy freed first potassium and then sodium from their hydroxides, with electricity.[3]",
    "hu": "A levegőn a friss felület hamar megfakul, ezért a lítiumot, a nátriumot és a káliumot olaj alatt tartják, a rubídiumot és a céziumot pedig általában üvegbe forrasztva, argon alatt,[1] mert levegőn meggyulladhatnak. Az égésnél a családon belül is van különbség: a lítiumból oxid lesz, Li₂O, a nátriumból oxid és peroxid, Na₂O₂, keveréke, a káliumból pedig a peroxidjáé és a szuperoxidé, KO₂.[2] A természetben a fémek nem fordulnak elő szabadon, csak vegyületeikben. Humphry Davy 1807-ben szabadította fel árammal előbb a káliumot, majd a nátriumot a hidroxidjukból.[3]",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group1.html",
     "https://chemguide.co.uk/inorganic/group1/reacto2.html",
     "https://periodic-table.rsc.org/element/11/sodium"
    ]
   },
   {
    "h": "#view=cat&only=a&level=core",
    "fig": "alkwater",
    "en": "Their best-known reaction is the one with water. The metal gives its electron, hydrogen gas escapes, and the hydroxide stays in solution: 2 Na + 2 H₂O → 2 NaOH + H₂. The solution is strongly alkaline, which gave the family its name.[1] The equation follows the same pattern for all, the vigour does not. Choose a metal.[2] These reactions belong in the hands of trained people behind a safety screen: the metals and their hydroxides burn skin and eyes, and even a small piece can explode.",
    "hu": "Legismertebb reakciójuk a vízzel megy végbe. A fém leadja az elektronját, hidrogéngáz távozik, és a hidroxid az oldatban marad: 2 Na + 2 H₂O → 2 NaOH + H₂. Az oldat erősen lúgos, vagyis alkáli, innen a család neve.[1] Az egyenlet mindegyiknél ugyanolyan mintájú, a hevesség nem ugyanakkora. Válassz egy fémet.[2] Ezek a reakciók képzett emberek kezébe valók, védőfal mögé: a fémek és a hidroxidjaik marják a bőrt és a szemet, és már egy kis darab is felrobbanhat.",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group1.html",
     "https://edu.rsc.org/resources/alkali-metals/731.article"
    ],
    "vid": [
     {
      "id": "eaChisV5uR0",
      "en": "The alkali metals in water",
      "hu": "Az alkálifémek vízben",
      "by": "Royal Society of Chemistry",
      "y": 2013,
      "no": 1
     }
    ]
   },
   {
    "h": "#caesium&view=ie&level=core",
    "en": "Why does it usually get wilder going down? One important reason is that the outer electron lies farther and farther from the nucleus, so it leaves more easily:[1] 520 kJ/mol for lithium, 376 for caesium. In the halogens of group 17 the trend runs the other way: their atoms take up an electron, and that gets harder downwards. How does the explosion start? In 2015 researchers filmed drops of a sodium–potassium alloy at high speed and simulated the first moments. Their results suggest that electrons leave the metal so fast that the positive ions left behind repel each other: spikes shoot out of the drop, and fresh metal meets the water.[2]",
    "hu": "Miért lesz lefelé rendszerint egyre vadabb? Az egyik fontos ok, hogy a külső elektron egyre messzebb van az atommagtól, ezért könnyebben távozik:[1] a lítiumnál 520 kJ/mol kell hozzá, a céziumnál 376. A 17. csoportban, a halogéneknél fordított az irány: az ő atomjaik felvesznek egy elektront, és ez lefelé egyre nehezebb. Hogyan indul a robbanás? 2015-ben kutatók nátrium–kálium-ötvözet cseppjeit filmezték nagy sebességgel, és számítógéppel követték az első pillanatokat. Eredményeik szerint az elektronok valószínűleg olyan gyorsan hagyják el a fémet, hogy a hátramaradó pozitív ionok taszítják egymást: a cseppből tüskék lövellnek ki, és friss fém ér a vízhez.[2]",
    "src": [
     "https://chemguide.co.uk/14to16/pt/group1.html",
     "https://doi.org/10.1038/nchem.2161"
    ]
   },
   {
    "h": "#caesium&view=bond&with=fluorine&level=core",
    "en": "What happens when a giver meets a taker? The halogens, from fluorine to iodine, have seven outer electrons, one short of eight. An alkali metal and a halogen fit well, one electron for one gap, so the simple salts are one to one: LiF, NaCl, KBr, CsI. They are built of ions and are usually colourless or white. Caesium and fluorine stand at the two ends of the electronegativity scale, so their bond is among the most ionic on this map; only francium, whose value is an estimate, matches caesium. Sodium burns in chlorine with a bright yellow flame, and two dangerous substances turn into table salt: a compound can be quite unlike its elements.[1]",
    "hu": "Mi történik, ha egy adó találkozik egy elvevővel? A halogéneknek, a fluortól a jódig, hét külső elektronjuk van, eggyel kevesebb nyolcnál. Egy alkálifém és egy halogén jól illik egymáshoz, egy elektron egy hiányhoz, ezért az egyszerű sók képlete egy az egyhez: LiF, NaCl, KBr, CsI. Ionokból állnak, és általában színtelenek vagy fehérek. A cézium és a fluor az elektronegativitási skála két végén áll, ezért a kötésük a térkép legionosabbjai közé tartozik; a céziummal csak a francium van egy szinten, amelynek az értéke becslés. A nátrium élénksárga lánggal ég klórban, és két veszélyes anyagból konyhasó lesz: egy vegyület nagyon más lehet, mint az elemei.[1]",
    "src": [
     "https://edu.rsc.org/exhibition-chemistry/the-reaction-between-sodium-and-chlorine/4015463.article"
    ],
    "vid": [
     {
      "id": "TLOFaWdPxB0",
      "en": "Caesium and fluorine",
      "hu": "Cézium és fluor",
      "by": "The Royal Institution",
      "y": 2012,
      "no": 1
     }
    ]
   },
   {
    "h": "#view=flame&level=core",
    "fig": "spectrum",
    "en": "How do you recognise them in a compound? Many ions show themselves by a solid that falls out of the solution. But the common salts of these metals mostly dissolve in water and are colourless or white,[1] so this seldom helps. The flame does: lithium crimson, sodium yellow, potassium lilac.[2] Choose them one by one: seen through a prism, each element has lines of its own. In 1860 and 1861 Robert Bunsen and Gustav Kirchhoff saw lines that belonged to no known element, and so discovered caesium and rubidium.[3] Pure caesium metal was made only some 20 years later.[4]",
    "hu": "Hogyan ismered fel őket egy vegyületben? Sok iont az oldatból kiváló csapadék árul el. Ezeknek a fémeknek a szokásos sói viszont többnyire oldódnak vízben, és színtelenek vagy fehérek,[1] ezért ez ritkán segít. A láng igen: a lítium kárminvörös, a nátrium sárga, a kálium fakóibolya.[2] Válaszd ki őket sorban: prizmán át nézve minden elemnek megvannak a saját vonalai. Robert Bunsen és Gustav Kirchhoff 1860-ban és 1861-ben olyan vonalakat látott, amelyek egyetlen ismert elemhez sem tartoztak, és így fedezték fel a céziumot és a rubídiumot.[3] Tiszta céziumfémet csak mintegy 20 évvel később állítottak elő.[4]",
    "src": [
     "https://edu.rsc.org/experiments/properties-of-alkali-metal-compounds/1764.article",
     "https://edu.rsc.org/experiments/testing-salts-for-anions-and-cations/464.article",
     "https://www.nature.com/articles/nchem.2407",
     "https://www.aps.org/apsnews/2018/05/this-month-in-physics-history"
    ]
   },
   {
    "h": "#potassium&view=life&level=core",
    "en": "The metals are dangerous, but life needs two of the ions. Your cells pump sodium ions out and potassium ions in,[1] and nerve signals use the difference.[2] Lithium ions carry the charge in many rechargeable batteries, and lithium carbonate is a medicine.[3] Sodium hydroxide is used to make soap and paper, and potassium salts are fertilisers. The caesium atom keeps time: today the second is defined by it.[4] And francium, at the bottom? Its longest-lived isotope halves in about 22 minutes,[5] so nobody has seen a lump of it.[6]",
    "hu": "A fémek veszélyesek, de két ionjukra az életnek szüksége van. A sejtjeid nátriumiont pumpálnak ki és káliumiont be,[1] és az idegi jelek ezt a különbséget használják.[2] Sok újratölthető akkumulátorban lítiumionok viszik a töltést, a lítium-karbonát pedig gyógyszer.[3] Nátrium-hidroxidot használnak a szappan- és a papírgyártásban, a káliumsók műtrágyák. A céziumatom méri az időt: ma ezzel határozzák meg a másodpercet.[4] És legalul a francium? Leghosszabb életű izotópja kb. 22 perc alatt feleződik,[5] ezért darabját még senki sem látta.[6]",
    "src": [
     "https://www.ncbi.nlm.nih.gov/books/NBK10857/",
     "https://www.ncbi.nlm.nih.gov/books/NBK546639/",
     "https://periodic-table.rsc.org/element/3/lithium",
     "https://www.bipm.org/en/si-base-units/second",
     "https://periodic-table.rsc.org/element/87/francium",
     "https://chemguide.co.uk/14to16/pt/group1.html"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Compare the outer electrons of the alkali metals and the halogens. What follows?",
     "hu": "Hasonlítsd össze az alkálifémek és a halogének külső elektronjait. Mi következik belőle?"
    },
    "a": {
     "en": "One against seven. The metal gives its electron and becomes M⁺, the halogen takes one and becomes X⁻, so their simple salts are MX.",
     "hu": "Egy áll szemben héttel. A fém leadja az elektronját, és M⁺ lesz, a halogén felvesz egyet, és X⁻ lesz, ezért az egyszerű sóik MX képletűek."
    }
   },
   {
    "q": {
     "en": "Why do alkali metals react more vigorously going down the group, and halogens less?",
     "hu": "Miért hevesebbek az alkálifémek lefelé haladva, és miért gyengébbek a halogének?"
    },
    "a": {
     "en": "Farther from the nucleus an electron is easier to lose, which helps the metals, but harder to take up, which hinders the halogens. This is one important reason, not the only one: melting, for example, brings fresh metal to the water faster.",
     "hu": "A magtól távolabb egy elektron könnyebben elveszíthető, ez a fémeknek kedvez, de nehezebben vehető fel, ez a halogéneket gátolja. Ez fontos ok, de nem az egyetlen: ha például a fém megolvad, gyorsabban ér friss felülete a vízhez."
    }
   },
   {
    "q": {
     "en": "What is formed when potassium reacts with water?",
     "hu": "Mi keletkezik, ha a kálium vízzel reagál?"
    },
    "a": {
     "en": "Potassium hydroxide and hydrogen: 2 K + 2 H₂O → 2 KOH + H₂. The hydrogen burns with a flame that potassium colours lilac.",
     "hu": "Kálium-hidroxid és hidrogén: 2 K + 2 H₂O → 2 KOH + H₂. A hidrogén lánggal ég, amelyet a kálium fakóibolyára fest."
    }
   },
   {
    "q": {
     "en": "Why are these metals kept under oil or in sealed glass?",
     "hu": "Miért tartják ezeket a fémeket olaj alatt vagy leforrasztott üvegben?"
    },
    "a": {
     "en": "To keep them away from the oxygen and moisture of the air, with which they react readily.",
     "hu": "Hogy ne érje őket a levegő oxigénje és nedvessége, mert könnyen reagálnak velük."
    }
   }
  ]
 },
 {
  "id": "alkearth",
  "lv": 2,
  "th": "Families of elements",
  "en": "The alkaline earth metals: two electrons to give",
  "hu": "Az alkáliföldfémek: két leadható elektron",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&only=e&level=core",
    "en": "The second column is group 2: beryllium, magnesium, calcium, strontium, barium and radium. Each has two electrons more than a noble gas, and in most of their compounds both have been given away: Mg²⁺, Ca²⁺, Ba²⁺.[1] The name is old. Early chemists called a solid an earth if water did not dissolve it and fire did not change it. Lime and its relatives were earths, but they made water alkaline.[2] Only later did it turn out that these earths are oxides, and that each hides a metal.",
    "hu": "A második oszlop a 2. csoport: a berillium, a magnézium, a kalcium, a stroncium, a bárium és a rádium. Mindegyiknek két elektronnal több van, mint egy nemesgáznak, és a legtöbb vegyületükben mindkettőt leadták: Mg²⁺, Ca²⁺, Ba²⁺.[1] A név régi. A korai kémikusok földnek hívták az olyan szilárd anyagot, amelyet a víz nem oldott fel, és a tűz nem változtatott meg. A mész és rokonai ilyen földek voltak, de lúgossá, vagyis alkálivá tették a vizet.[2] Csak később derült ki, hogy ezek a földek oxidok, és mindegyikben egy fém rejtőzik.",
    "src": [
     "https://www.ebsco.com/research-starters/earth-and-atmospheric-sciences/alkaline-earth-metals",
     "https://westportlibrary.libguides.com/Elements/AlkalineEarthMetals"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "They are silvery metals. Compare each with its neighbour in group 1, an alkali metal, whose atoms have only one outer electron. Here every atom gives two electrons to the shared cloud, and the atoms are smaller, so the metal usually holds together better: it is harder and denser and melts much higher. Going down, the first ionisation energy falls from beryllium to barium, because the outer electrons lie farther and farther from the nucleus.[1] The melting point falls too, but magnesium breaks the order, and there is no simple explanation for that.[1]",
    "hu": "Ezüstös fémek. Hasonlítsd össze mindegyiket az 1. csoportbeli szomszédjával, egy alkálifémmel, amelynek az atomjaiban csak egy külső elektron van. Itt minden atom két elektront ad a közös felhőbe, és az atomok kisebbek, ezért a fém rendszerint jobban összetart: keményebb, sűrűbb, és jóval magasabb hőmérsékleten olvad. Lefelé az első ionizációs energia a berilliumtól a báriumig csökken, mert a külső elektronok egyre messzebb vannak a magtól.[1] Az olvadáspont is csökken, de a magnézium megtöri a sort, és erre nincs egyszerű magyarázat.[1]",
    "fig": "earthtrend",
    "src": [
     "https://chemguide.co.uk/inorganic/group2/properties.html"
    ]
   },
   {
    "h": "#magnesium&view=ie&level=core",
    "en": "Why two electrons, and not one or three? Look at magnesium. Taking away the first costs 738 kJ/mol, the second 1451, the third 7733. The third would have to come from a full inner shell, and ordinary reactions cannot supply that much energy. But why not stop at one, as sodium does? Because an ion with two charges attracts the negative ions of a crystal, or the water molecules around it, much more strongly than an ion with one. In its usual reactions this more than makes up for the cost of the second electron. So the formulas are MgO, CaCl₂ and Ca(OH)₂.",
    "hu": "Miért két elektron, és miért nem egy vagy három? Nézd meg a magnéziumot. Az első elvétele 738 kJ/mol energiába kerül, a másodiké 1451-be, a harmadiké 7733-ba. A harmadiknak egy teli belső héjról kellene jönnie, és ennyi energiát a szokásos reakciók nem tudnak fedezni. De miért nem áll meg egynél, mint a nátrium? Azért, mert a két töltésű ion sokkal erősebben vonzza a kristály negatív ionjait vagy a körülötte lévő vízmolekulákat, mint az egytöltésű. A szokásos reakcióiban ez bőven ellensúlyozza a második elektron árát. Ezért a képletek: MgO, CaCl₂ és Ca(OH)₂."
   },
   {
    "h": "#view=cat&only=e&level=core",
    "en": "With water the family shows its order. In cold water beryllium does nothing and magnesium almost nothing; calcium, strontium and barium react more and more briskly: Ca + 2 H₂O → Ca(OH)₂ + H₂.[1] Two things are behind this. Lower down the electrons are easier to take, so the reaction starts more easily, and beryllium is also protected by a thin layer of oxide.[1] On the whole these metals are calmer than their neighbours in group 1, the alkali metals, some of which explode in water. Choose a metal.",
    "hu": "A vízzel a család megmutatja a sorrendjét. Hideg vízben a berillium nem csinál semmit, a magnézium szinte semmit; a kalcium, a stroncium és a bárium egyre élénkebben reagál: Ca + 2 H₂O → Ca(OH)₂ + H₂.[1] Két dolog áll emögött. Lejjebb könnyebb elvenni az elektronokat, ezért könnyebben indul a reakció, a berilliumot pedig vékony oxidréteg is védi.[1] Összességében ezek a fémek nyugodtabbak az 1. csoportbeli szomszédaiknál, az alkálifémeknél, amelyek közül némelyik vízben felrobban. Válassz egy fémet.",
    "fig": "earthwater",
    "src": [
     "https://www.chemguide.co.uk/inorganic/group2/reacth2o.html"
    ],
    "vid": [
     {
      "id": "i-rFsFwdkTU",
      "en": "Calcium in water",
      "hu": "Kalcium vízben",
      "by": "North Carolina School of Science and Mathematics",
      "y": 2011,
      "no": 1
     }
    ]
   },
   {
    "h": "#view=flame&level=core",
    "en": "Fire brings out their colours. The salts of three of them colour a flame: calcium brick red, strontium crimson, barium pale green. Choose one and look at its light. In fireworks strontium gives the red[1] and barium the green.[2] Magnesium salts give no colour, but the metal itself burns with a bright white light, used in flares.[3] Do not look into it: it contains ultraviolet light that can damage the eyes for good.[4] Water and carbon dioxide do not put out burning magnesium; it takes the oxygen from both.[5]",
    "hu": "A tűz előhozza a színeiket. Hármuk sói színezik a lángot: a kalcium téglavörösre, a stroncium kárminvörösre, a bárium fakózöldre. Válassz egyet, és nézd meg a fényét. A tűzijátékban a stroncium adja a vöröset[1] és a bárium a zöldet.[2] A magnézium sói nem adnak színt, maga a fém viszont vakító fehér fénnyel ég, ezért jelzőfényekben használják.[3] Ne nézz bele: ultraibolya fény is van benne, amely maradandóan károsíthatja a szemet.[4] Az égő magnéziumot a víz és a szén-dioxid nem oltja el, mert mindkettőből elveszi az oxigént.[5]",
    "fig": "spectrum",
    "fe": "Ca",
    "src": [
     "https://periodic-table.rsc.org/element/38/strontium",
     "https://periodic-table.rsc.org/element/56/barium",
     "https://periodic-table.rsc.org/element/12/magnesium",
     "https://chem.libretexts.org/Bookshelves/Ancillary_Materials/Demos_Techniques_and_Experiments/Lecture_Demonstrations/Burning_Magnesium",
     "https://chem.washington.edu/lecture-demos/magnesium-fires"
    ],
    "vid": [
     {
      "id": "1EXr_L7Ojqg",
      "en": "Flame tests of metal ions",
      "hu": "Fémionok lángfestése",
      "by": "North Carolina School of Science and Mathematics",
      "y": 2011,
      "no": 1
     },
     {
      "id": "_xCbal2YyaE",
      "en": "Magnesium burns in dry ice",
      "hu": "Magnézium ég szárazjégben",
      "by": "Royal Society of Chemistry",
      "y": 2011,
      "no": 1
     }
    ]
   },
   {
    "h": "#beryllium&view=oxa&level=core",
    "en": "The first member of a family is often the odd one out, and beryllium is a good example. Its atom is small and holds its electrons tightly, so it tends to share them: beryllium chloride is covalent, while magnesium chloride counts as ionic.[1] Its hydroxide is amphoteric, it reacts with acids and with bases; the other hydroxides are only basic.[1] In this it resembles aluminium, its diagonal neighbour. Beryllium and its compounds are poisonous and can cause cancer, and breathing in the dust can lead to an incurable lung disease.[2] Yet the emerald is a beryllium mineral, and beryllium alloys make springs and tools that do not spark.[2]",
    "hu": "Egy család első tagja gyakran kilóg a sorból, és a berillium jó példa erre. Atomja kicsi, és szorosan tartja az elektronjait, ezért inkább osztozik rajtuk: a berillium-klorid kovalens, a magnézium-klorid viszont ionosnak számít.[1] Hidroxidja amfoter, savakkal és bázisokkal is reagál; a többi hidroxid csak bázisos.[1] Ebben az alumíniumra, az átlós szomszédjára hasonlít. A berillium és vegyületei mérgezők és rákot okozhatnak, a por belélegzése pedig gyógyíthatatlan tüdőbetegséghez vezethet.[2] A smaragd mégis berilliumásvány, a berillium ötvözeteiből pedig rugók és nem szikrázó szerszámok készülnek.[2]",
    "src": [
     "https://chemguide.co.uk/inorganic/group2/beryllium.html",
     "https://periodic-table.rsc.org/element/4/beryllium"
    ]
   },
   {
    "h": "#view=cat&only=e&level=core",
    "en": "The best-known compound of the family is a rock: limestone, calcium carbonate. Follow it round. Strongly heated, it loses carbon dioxide and becomes quicklime; with water this becomes slaked lime; and slaked lime mixed with sand hardens as it takes carbon dioxide back from the air.[1] Clear limewater turns cloudy for the same reason, and so shows carbon dioxide.[2] Outdoors, rainwater with carbon dioxide slowly dissolves limestone and hollows out caves. Where the gas escapes from the dripping water, the stone comes out again.[3] Limescale in a kettle forms in a similar way.",
    "hu": "A család legismertebb vegyülete egy kőzet: a mészkő, vagyis kalcium-karbonát. Kövesd végig az útját. Erősen hevítve szén-dioxidot veszít, és égetett mész lesz belőle; ebből vízzel oltott mész; a homokkal kevert oltott mész pedig megköt, miközben visszaveszi a levegőből a szén-dioxidot.[1] A tiszta meszes víz ugyanezért zavarosodik meg, és így kimutatja a szén-dioxidot.[2] A szabadban a szén-dioxidos esővíz lassan oldja a mészkövet, és barlangokat váj bele. Ahol a csepegő vízből eltávozik a gáz, ott a kő újra kiválik.[3] A vízkő is hasonlóan keletkezik a vízforralóban.",
    "fig": "limecycle",
    "src": [
     "https://periodic-table.rsc.org/element/20/calcium",
     "https://edu.rsc.org/experiments/thermal-decomposition-of-calcium-carbonate/704.article",
     "https://pubs.usgs.gov/gip/7000072/report.pdf"
    ]
   },
   {
    "h": "#view=cat&only=e&level=core",
    "en": "In solution two trends run against each other. Going down the group the hydroxides dissolve better, the sulfates worse.[1] Choose what is added to solutions of the four ions, and watch which tubes turn cloudy. The sulfate tells barium from magnesium: magnesium sulfate stays dissolved, barium sulfate falls out as a white solid.[2] For patients this difference is vital. Barium compounds that dissolve are poisonous, but barium sulfate is so insoluble that it can be swallowed before an X-ray, and the stomach then shows up clearly.[3]",
    "hu": "Oldatban két irány fut egymással szemben. Lefelé haladva a hidroxidok egyre jobban, a szulfátok egyre rosszabbul oldódnak.[1] Válaszd ki, mit adunk a négy ion oldatához, és figyeld, melyik kémcső zavarosodik meg. A szulfát megkülönbözteti a báriumot a magnéziumtól: a magnézium-szulfát oldatban marad, a bárium-szulfát fehér csapadékként kiválik.[2] A betegeknek ez a különbség létfontosságú. Az oldódó báriumvegyületek mérgezők, a bárium-szulfát viszont annyira oldhatatlan, hogy röntgenvizsgálat előtt le lehet nyelni, és a gyomor jól látszik a képen.[3]",
    "fig": "solubility",
    "src": [
     "https://www.chemguide.co.uk/inorganic/group2/solubility.html",
     "https://edu.rsc.org/experiments/sulfate-and-carbonate-solubility-of-groups-1-and-2/512.article",
     "https://periodic-table.rsc.org/element/56/barium"
    ]
   },
   {
    "h": "#calcium&view=life&level=core",
    "en": "Two of the family are vital to us. You carry about a kilogram of calcium, nearly all of it in your bones and teeth.[1] Magnesium helps hundreds of enzymes to work, and a magnesium ion sits in the middle of chlorophyll, which makes leaves green.[2] Being alike can also be dangerous. Radium, found by Marie and Pierre Curie in 1898, is taken up by bone like calcium, and there its radiation harms.[3] Many of the workers who painted watch dials with glowing radium paint fell ill. Today doctors use the same likeness: radium-223 is given against some cancers that have spread to the bones.[3]",
    "hu": "A család két tagja létfontosságú nekünk. Kb. egy kilogramm kalciumot hordozol, szinte mindet a csontjaidban és a fogaidban.[1] A magnézium több száz enzim működését segíti, és magnéziumion ül a levelek zöldjét adó klorofill közepén is.[2] A hasonlóság veszélyes is lehet. A rádiumot, amelyet Marie és Pierre Curie 1898-ban fedezett fel, a csont a kalciumhoz hasonlóan felveszi, és ott a sugárzása árt.[3] Sokan megbetegedtek azok közül, akik világító rádiumfestékkel festettek óraszámlapokat. Ma az orvosok éppen ezt a hasonlóságot használják ki: a rádium-223-at egyes, csontba terjedt daganatok ellen adják.[3]",
    "src": [
     "https://periodic-table.rsc.org/element/20/calcium",
     "https://periodic-table.rsc.org/element/12/magnesium",
     "https://periodic-table.rsc.org/element/88/radium"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why do the metals of group 2 form ions with two charges and not three?",
     "hu": "Miért két töltésű ionokat képeznek a 2. csoport fémei, és miért nem hármat?"
    },
    "a": {
     "en": "Their two outer electrons can be taken with the energy a reaction supplies. A third would have to come from a full inner shell, which costs far more: 7733 kJ/mol for magnesium.",
     "hu": "Két külső elektronjuk elvételét a reakció energiája fedezi. A harmadiknak egy teli belső héjról kellene jönnie, és ez jóval többe kerül: a magnéziumnál 7733 kJ/mol."
    }
   },
   {
    "q": {
     "en": "Which reacts more briskly with cold water, magnesium or barium, and why?",
     "hu": "Melyik reagál élénkebben hideg vízzel, a magnézium vagy a bárium, és miért?"
    },
    "a": {
     "en": "Barium. Its outer electrons lie farther from the nucleus and are easier to take. Magnesium is also slowed by its own hydroxide, which hardly dissolves and coats the metal.",
     "hu": "A bárium. Külső elektronjai messzebb vannak a magtól, és könnyebb elvenni őket. A magnéziumot a saját hidroxidja is lassítja, mert alig oldódik, és bevonja a fémet."
    }
   },
   {
    "q": {
     "en": "Which three steps bring limestone back to itself?",
     "hu": "Melyik három lépés vezet a mészkőtől vissza a mészkőhöz?"
    },
    "a": {
     "en": "Heating gives CaO and CO₂, water gives Ca(OH)₂, and carbon dioxide from the air gives CaCO₃ again.",
     "hu": "Hevítve CaO és CO₂ lesz belőle, vízzel Ca(OH)₂, a levegő szén-dioxidjával pedig újra CaCO₃."
    }
   },
   {
    "q": {
     "en": "Barium ions are poisonous. Why can a patient swallow barium sulfate?",
     "hu": "A báriumion mérgező. Miért nyelhet le egy beteg mégis bárium-szulfátot?"
    },
    "a": {
     "en": "Barium sulfate hardly dissolves, so almost no barium ions get into the body, and it leaves again unchanged.",
     "hu": "A bárium-szulfát alig oldódik, ezért szinte semennyi báriumion nem jut a szervezetbe, és változatlanul távozik."
    }
   }
  ]
 },
 {
  "id": "borons",
  "lv": 2,
  "th": "Families of elements",
  "en": "The boron group: from +3 to +1",
  "hu": "A bórcsoport: a +3-tól a +1-ig",
  "pre": [
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "on": "B Al Ga In Tl Nh",
    "en": "Group 13, the third main group, starts with boron. Below it stand aluminium, gallium, indium and thallium, and last nihonium, made only in laboratories. All have three outer electrons. Boron is a metalloid, the next four are metals.[1] Do not expect smooth trends in this family; almost every member has a surprise. One line does run through it: at the top the oxidation state is usually +3, and towards the bottom +1 becomes more and more common.[2] Aluminium is the most abundant metal in the Earth’s crust;[3] the others are rare there.",
    "hu": "A 13. csoport, a harmadik főcsoport a bórral kezdődik. Alatta az alumínium, a gallium, az indium és a tallium áll, legalul pedig a csak laboratóriumban előállított nihónium. Mindnek három külső elektronja van. A bór félfém, a következő négy fém.[1] Ebben a családban ne várj sima tendenciákat; szinte minden tagja tartogat meglepetést. Egy irány azért végigvonul rajta: felül az oxidációs szám rendszerint +3, lefelé pedig egyre gyakoribb a +1.[2] Az alumínium a földkéreg leggyakoribb féme;[3] a többi ott ritka.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_13:_The_Boron_Family",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.1:_The_Elements_of_Group_13",
     "https://periodic-table.rsc.org/element/13/aluminium"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "Compare the five. Boron melts above 2000 °C, because covalent bonds run through its whole crystal. Gallium melts at 30 °C, in a warm hand.[1] In solid gallium the atoms stand in pairs, and this has long been given as a reason why it melts so easily;[2] a study of 2024 calls for a new explanation.[3] The ionisation energy is odd too: after aluminium it hardly falls. Before gallium come ten elements that fill d electrons, and before thallium also those that fill f electrons. These inner electrons screen the growing charge of the nucleus poorly, so the outer ones are held more firmly than you would expect.[4]",
    "hu": "Hasonlítsd össze az ötöt. A bór 2000 °C fölött olvad, mert egész kristályát kovalens kötések járják át. A gallium 30 °C-on olvad, akár egy meleg kézben is.[1] A szilárd galliumban az atomok párokban állnak, és sokáig ezt tartották az egyik okának, hogy ilyen könnyen olvad;[2] egy 2024-es kutatás szerint új magyarázat kell.[3] Az ionizációs energia is furcsa: az alumínium után alig csökken. A gallium előtt tíz olyan elem áll, amelyben d-elektronok töltődnek be, a tallium előtt f-elektronok is. Ezek a belső elektronok rosszul árnyékolják az atommag növekvő töltését, ezért a mag a külsőket a vártnál erősebben tartja.[4]",
    "fig": "borontrend",
    "src": [
     "https://periodic-table.rsc.org/element/31/gallium",
     "https://pubs.rsc.org/en/content/articlehtml/2014/cp/c4cp03643c",
     "https://www.auckland.ac.nz/en/news/2024/07/01/strange-metal-gallium-s-quirk-revealed-by-research-.html",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.1:_The_Elements_of_Group_13"
    ],
    "vid": [
     {
      "id": "JtJgveKrHi8",
      "en": "Gallium makes aluminium brittle",
      "hu": "A gallium törékennyé teszi az alumíniumot",
      "by": "The Royal Institution",
      "y": 2026
     }
    ]
   },
   {
    "h": "#view=lewis&level=core",
    "en": "With three outer electrons an atom can form three shared pairs. That puts only six electrons around it, not eight. In boron trifluoride, BF₃, there is still room for a pair, and a molecule with a lone pair can fill it: in ammonia both electrons of the new bond come from nitrogen.[1] Aluminium chloride helps itself. In its vapour, if it is not too hot, two AlCl₃ molecules join: a chlorine atom of each gives a pair to the aluminium of the other.[1] So the octet rule is only a rule of thumb here: BF₃ exists without an octet, but readily takes up what is missing. Choose one of the three.",
    "hu": "Három külső elektronnal egy atom három közös párt alakíthat ki. Így csak hat elektron veszi körül, nem nyolc. A bór-trifluoridban, BF₃, még van hely egy párnak, és egy nemkötő párral rendelkező molekula betöltheti: az ammóniánál az új kötés mindkét elektronja a nitrogéntől jön.[1] Az alumínium-klorid önmagán segít. Nem túl forró gőzében két AlCl₃-molekula összekapcsolódik: mindkettő egyik klóratomja ad egy párt a másik alumíniumának.[1] Az oktettszabály itt tehát csak ökölszabály: a BF₃ oktett nélkül is létezik, de könnyen felveszi, ami hiányzik. Válassz a három közül.",
    "fig": "sextet",
    "src": [
     "https://www.chemguide.co.uk/atoms/bonding/dative.html"
    ]
   },
   {
    "h": "#aluminium&view=redox&level=core",
    "en": "Aluminium seems to contradict itself. By its place in the activity series it gives electrons easily and should react with water and acids. Yet foil and window frames last for decades. The reason is its skin: in air a thin, hard layer of oxide forms at once and shuts the metal off.[1] When the layer fails, the true nature shows. In copper sulfate solution the foil lies unchanged; once table salt is dissolved in it as well, a vigorous reaction starts and red copper appears.[2] Aluminium even takes the oxygen from iron oxide. This thermite reaction gives molten iron and is used for welding,[3] for example of rails.",
    "hu": "Az alumínium mintha ellentmondana önmagának. Az aktivitási sorban elfoglalt helye szerint könnyen ad le elektront, tehát reagálnia kellene vízzel és savakkal. A fólia és az ablakkeret mégis évtizedekig megmarad. Az ok a bőre: levegőn azonnal vékony, kemény oxidréteg képződik rajta, amely elzárja a fémet.[1] Ha ez a réteg nem véd, kiderül az igazi természete. Réz-szulfát-oldatban a fólia változatlan marad; ha konyhasót is feloldanak benne, heves reakció indul, és vörös réz jelenik meg.[2] Az alumínium még a vas-oxidtól is elveszi az oxigént. Ez a termitreakció olvadt vasat ad, és hegesztésre használják,[3] például síneknél.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_2e_(OpenStax)/18%3A_Representative_Metals_Metalloids_and_Nonmetals/18.02%3A_Periodicity",
     "https://edu.rsc.org/experiments/the-reaction-of-aluminium-and-copperii-sulfate/439.article",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.1:_The_Elements_of_Group_13"
    ]
   },
   {
    "h": "#view=oxa&level=core",
    "en": "Aluminium hydroxide stands on the border between acid and base. Sodium hydroxide added to a solution of Al³⁺ first gives a white solid; more of it makes the solid disappear again.[1] Acid dissolves it too. A substance that reacts with acids and with bases is called amphoteric. Magnesium and calcium ions also give a white solid, but theirs does not dissolve in more alkali, so this test tells aluminium from them.[1] In the family the metallic character grows downwards: the oxides of aluminium and gallium are amphoteric, those of indium and thallium are basic,[2] while that of boron, at the top, is acidic.",
    "hu": "Az alumínium-hidroxid a sav és a bázis határán áll. Ha Al³⁺-oldathoz nátrium-hidroxidot adnak, először fehér csapadék keletkezik; még több hatására a csapadék újra eltűnik.[1] A sav is feloldja. Az olyan anyagot, amely savval és bázissal is reagál, amfoternek nevezzük. A magnézium- és a kalciumion is fehér csapadékot ad, de az övék több lúgban sem oldódik fel, így ez a próba megkülönbözteti tőlük az alumíniumot.[1] A családban lefelé nő a fémes jelleg: az alumínium és a gallium oxidja amfoter, az indiumé és a talliumé bázisos,[2] a legfelül álló bóré viszont savas.",
    "fig": "amphoter",
    "src": [
     "https://edu.rsc.org/experiments/microscale-reactions-of-positive-ions-with-sodium-hydroxide/757.article",
     "https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_2e_(OpenStax)/18%3A_Representative_Metals_Metalloids_and_Nonmetals/18.02%3A_Periodicity"
    ]
   },
   {
    "h": "#aluminium&view=year&year=1886&level=core",
    "en": "Its compounds lie everywhere, yet the metal was once a luxury: in the middle of the 19th century aluminium was worth more than gold.[1] Carbon, which frees iron from its ore, does not work well here. In 1886 two young men, Charles Hall in the United States and Paul Héroult in France, found the same way out independently.[2] Aluminium oxide, won from bauxite, is dissolved in molten cryolite, and an electric current takes it apart. It is still made like this, and it needs a great deal of electricity.[3] Melting down old aluminium takes about 95% less energy,[3] so every can counts.",
    "hu": "Vegyületei mindenütt ott vannak, a fém mégis luxus volt: a 19. század közepén az alumínium többet ért az aranynál.[1] A szén, amely a vasat kiszabadítja az ércéből, itt nem válik be. 1886-ban két fiatalember, Charles Hall az Egyesült Államokban és Paul Héroult Franciaországban, egymástól függetlenül ugyanazt a megoldást találta meg.[2] A bauxitból nyert alumínium-oxidot olvadt kriolitban oldják fel, és elektromos árammal bontják szét. Ma is így készül, és nagyon sok áram kell hozzá.[3] A régi alumínium beolvasztása kb. 95%-kal kevesebb energiát igényel,[3] ezért minden doboz számít.",
    "src": [
     "https://www.sciencehistory.org/stories/magazine/aluminum-common-metal-uncommon-past/",
     "https://www.sciencehistory.org/education/scientific-biographies/paul-heroult/",
     "https://periodic-table.rsc.org/element/13/aluminium"
    ]
   },
   {
    "h": "#thallium&view=ox&level=core",
    "en": "Look at the oxidation numbers. Boron and aluminium are usually +3. Further down +1 becomes more common, and for thallium it is the usual one: TlCl, Tl₂SO₄.[1] The atom then gives only its single p electron and keeps the two s electrons. This is called the inert pair effect, but the name does not explain it. You may read that heavy atoms simply hold this pair more tightly; the measured energies do not bear that out on their own. It also matters that large atoms form weaker bonds, which do not repay the use of two more electrons.[2] The heaviest members of the next two groups are similar: lead is usually +2 and not +4, bismuth +3 and not +5.",
    "hu": "Nézd meg az oxidációs számokat. A bór és az alumínium rendszerint +3-as. Lejjebb egyre gyakoribb a +1, a talliumnál pedig ez a szokásos: TlCl, Tl₂SO₄.[1] Az atom ilyenkor csak az egyetlen p-elektronját adja le, a két s-elektront megtartja. Ezt inert pár effektusnak hívják, de a név még nem magyarázat. Olvashatod, hogy a nehéz atomok egyszerűen erősebben tartják ezt a párt; a mért energiák önmagukban ezt nem támasztják alá. Az is számít, hogy a nagy atomok gyengébb kötéseket alakítanak ki, és ezek nem térítik meg két további elektron felhasználását.[2] A következő két csoport nehéz tagjai hasonlók: az ólom rendszerint +2-es és nem +4-es, a bizmut +3-as és nem +5-ös.",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.1:_The_Elements_of_Group_13",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Chemistry_of_the_Main_Group_Elements_(Barron)/06:_Group_13/6.02:_Trends_for_the_Group_13_Compounds"
    ]
   },
   {
    "h": "#view=flame&level=core",
    "en": "Three members of the family gave themselves away by their light: seen through a prism, every element has lines of its own. In 1861 William Crookes saw a bright green line that belonged to no known element, and called the new one thallium, after the Greek word for a green shoot.[1] In 1863 Ferdinand Reich, who was colour-blind, asked Hieronymus Richter to look into the spectroscope for him. Richter saw a violet line, and so indium got its name.[2] For gallium there was a gap waiting: Mendeleev had predicted an element below aluminium with a density of 5.9 g/cm³. In 1875 Paul-Émile Lecoq de Boisbaudran found it, again by a new line.[3] Choose one and look at its light.",
    "hu": "A család három tagját a fénye árulta el: prizmán át nézve minden elemnek megvannak a saját vonalai. 1861-ben William Crookes egy élénkzöld vonalat látott, amely egyetlen ismert elemhez sem tartozott, és az új elemet a zöld hajtás görög nevéről talliumnak nevezte el.[1] 1863-ban a színvak Ferdinand Reich megkérte Hieronymus Richtert, hogy nézzen bele helyette a spektroszkópba. Richter ibolyaszínű vonalat látott, erről kapta a nevét az indium.[2] A galliumra egy üres hely várt: Mengyelejev megjósolt egy elemet az alumínium alá, 5,9 g/cm³ sűrűséggel. 1875-ben Paul-Émile Lecoq de Boisbaudran találta meg, szintén egy új vonal alapján.[3] Válassz egyet, és nézd meg a fényét.",
    "fig": "spectrum",
    "fe": "In",
    "src": [
     "https://periodic-table.rsc.org/element/81/thallium",
     "https://periodic-table.rsc.org/element/49/indium",
     "https://periodic-table.rsc.org/element/31/gallium"
    ]
   },
   {
    "h": "#indium&view=cat&level=core",
    "en": "You meet them every day. Boric oxide makes glass that withstands heat, for oven dishes and laboratories, and plants need boron for their cell walls.[1] Gallium nitride gives the light of blue LEDs.[2] Your touch screen probably works through a layer of indium tin oxide, which conducts electricity and is transparent.[3] Aluminium has no known task in the body.[4] Thallium is dangerous: its ion is so similar to the potassium ion that it gets into the cells in its place. It was once used as rat poison, which many countries have banned.[5] Of nihonium only a few atoms have ever been made.[6]",
    "hu": "Nap mint nap találkozol velük. A bór-oxiddal hőálló üveg készül, sütőedényekhez és laboratóriumokba, a növényeknek pedig a sejtfalukhoz kell a bór.[1] A gallium-nitrid adja a kék LED-ek fényét.[2] Az érintőképernyőd valószínűleg indium-ón-oxid réteggel működik, amely vezeti az áramot, és átlátszó.[3] Az alumíniumnak nem ismerjük szerepét a testben.[4] A tallium veszélyes: ionja annyira hasonlít a káliumionra, hogy helyette bejut a sejtekbe. Régen patkányméregnek használták, ezt sok országban betiltották.[5] Nihóniumból eddig csak néhány atomot állítottak elő.[6]",
    "src": [
     "https://periodic-table.rsc.org/element/5/boron",
     "https://periodic-table.rsc.org/element/31/gallium",
     "https://periodic-table.rsc.org/element/49/indium",
     "https://periodic-table.rsc.org/element/13/aluminium",
     "https://periodic-table.rsc.org/element/81/thallium",
     "https://periodic-table.rsc.org/element/113/nihonium"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does boron trifluoride react with ammonia?",
     "hu": "Miért reagál a bór-trifluorid az ammóniával?"
    },
    "a": {
     "en": "Boron has only six electrons around it, room for one more pair. The nitrogen atom of ammonia has a lone pair and gives it.",
     "hu": "A bór körül csak hat elektron van, elfér még egy pár. Az ammónia nitrogénatomjának van nemkötő párja, és azt adja oda."
    }
   },
   {
    "q": {
     "en": "Aluminium is a reactive metal. Why does a window frame made of it last?",
     "hu": "Az alumínium reakcióképes fém. Miért tartós mégis az alumínium ablakkeret?"
    },
    "a": {
     "en": "A thin, hard layer of oxide forms on it in air at once and keeps air and water away from the metal.",
     "hu": "Levegőn azonnal vékony, kemény oxidréteg képződik rajta, amely távol tartja a fémtől a levegőt és a vizet."
    }
   },
   {
    "q": {
     "en": "A white solid forms with sodium hydroxide. How do you find out whether it is aluminium or magnesium hydroxide?",
     "hu": "Nátrium-hidroxiddal fehér csapadék keletkezik. Hogyan derül ki, hogy alumínium- vagy magnézium-hidroxid?"
    },
    "a": {
     "en": "With more sodium hydroxide. Aluminium hydroxide dissolves as [Al(OH)₄]⁻, magnesium hydroxide stays.",
     "hu": "Még több nátrium-hidroxiddal. Az alumínium-hidroxid [Al(OH)₄]⁻-ként feloldódik, a magnézium-hidroxid megmarad."
    }
   },
   {
    "q": {
     "en": "Which oxidation state is usual for aluminium, and which for thallium?",
     "hu": "Melyik oxidációs szám szokásos az alumíniumnál, és melyik a talliumnál?"
    },
    "a": {
     "en": "+3 for aluminium, +1 for thallium. Thallium usually keeps its two outer s electrons.",
     "hu": "Az alumíniumnál a +3, a talliumnál a +1. A tallium rendszerint megtartja a két külső s-elektronját."
    }
   }
  ]
 },
 {
  "id": "carbons",
  "lv": 2,
  "th": "Families of elements",
  "en": "The carbon group: from diamond to lead",
  "hu": "A széncsoport: a gyémánttól az ólomig",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "on": "C Si Ge Sn Pb Fl",
    "en": "Group 14 has a nonmetal at the top and metals at the bottom. Carbon is followed by silicon and germanium, two metalloids, then by tin and lead, two metals, and by flerovium, of which only a few atoms have been made.[1] All have four outer electrons, exactly half of eight. Giving away four or taking up four would both cost much energy, so sharing suits them best: the lighter members usually form four covalent bonds. The metallic character grows downwards,[2] and lead behaves quite differently from carbon.",
    "hu": "A 14. csoport tetején nemfém áll, az alján fémek. A szenet a szilícium és a germánium követi, két félfém, aztán az ón és az ólom, két fém, végül a fleróvium, amelyből csak néhány atomot állítottak elő.[1] Mindnek négy külső elektronja van, éppen a nyolc fele. Négyet leadni vagy négyet felvenni is sok energiába kerülne, ezért az osztozás illik hozzájuk a legjobban: a könnyebb tagok rendszerint négy kovalens kötést alakítanak ki. Lefelé nő a fémes jelleg,[2] és az ólom már egészen másképp viselkedik, mint a szén.",
    "src": [
     "https://periodic-table.rsc.org/element/114/flerovium",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.2:_The_Elements_of_Group_14"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "Compare the five. In diamond, silicon and germanium every atom is bound to four neighbours, and the whole crystal is one network.[1] The larger the atoms, the longer and weaker the bonds, so the temperature needed to break the network falls. White tin and lead are ordinary metals and melt easily. Now choose the energy gap. It tells how much energy frees an electron from a bond. It is large in diamond, small in silicon and germanium, and about zero in grey tin.[2] Diamond therefore insulates, silicon and germanium are semiconductors.",
    "hu": "Hasonlítsd össze az ötöt. A gyémántban, a szilíciumban és a germániumban minden atom négy szomszédhoz kötődik, és az egész kristály egyetlen háló.[1] Minél nagyobbak az atomok, annál hosszabbak és gyengébbek a kötések, ezért egyre alacsonyabb hőmérséklet is elég a háló felbontásához. A fehér ón és az ólom közönséges fém, könnyen olvad. Most válaszd az energiarést. Ez azt mutatja, mennyi energia szabadít ki egy elektront a kötésből. A gyémántban nagy, a szilíciumban és a germániumban kicsi, a szürke ónban kb. nulla.[2] A gyémánt ezért szigetel, a szilícium és a germánium félvezető.",
    "fig": "carbontrend",
    "src": [
     "https://www.chemguide.co.uk/inorganic/group4/properties.html",
     "https://chem.libretexts.org/Courses/CSU_San_Bernardino/CHEM_4300%3A_Inorganic_Chemistry_(Mink)/11%3A_Electronic_Properties_of_Materials_-_Superconductors_and_Semiconductors/11.05%3A_Semiconductors-_Band_Gaps_Colors_Conductivity_and_Doping"
    ]
   },
   {
    "h": "#view=lewis&level=core",
    "en": "Why is life built on carbon and not on silicon? One reason is the strength of the bonds. Carbon atoms bind each other about as strongly as they bind oxygen. So long chains and rings of carbon last, even in air, unless they are ignited: burning would release energy, but without heat it hardly starts. Silicon binds oxygen about twice as strongly as another silicon atom.[1] Chains of silicon atoms are therefore reactive, and in nature silicon is found bound to oxygen, in sand and rocks.[2] In silicones, too, silicon and oxygen take turns in the chain, with groups of carbon and hydrogen at the sides.[2]",
    "hu": "Miért a szénre épül az élet, és miért nem a szilíciumra? Az egyik ok a kötések erőssége. A szénatomok egymást nagyjából olyan erősen kötik, mint az oxigént. A hosszú szénláncok és -gyűrűk ezért levegőn is megmaradnak, hacsak meg nem gyújtják őket: az égés energiát adna, de hő nélkül alig indul be. A szilícium az oxigént kb. kétszer olyan erősen köti, mint egy másik szilíciumatomot.[1] A szilíciumatomokból álló láncok ezért reakcióképesek, a természetben pedig a szilícium oxigénhez kötve fordul elő, homokban és kőzetekben.[2] A szilikonok láncában is szilícium és oxigén váltakozik, oldalt szénből és hidrogénből álló csoportokkal.[2]",
    "fig": "carbonds",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Chemistry_of_the_Main_Group_Elements_(Barron)/07:_Group_14/7.09:_Comparison_Between_Silicon_and_Carbon",
     "https://periodic-table.rsc.org/element/14/silicon"
    ],
    "vid": [
     {
      "id": "PoxyZjwd17k",
      "en": "A diamond burns",
      "hu": "Egy gyémánt elég",
      "by": "Beda Hofmann",
      "y": 2015,
      "no": 1
     }
    ]
   },
   {
    "h": "#view=oxa&level=core",
    "en": "Two oxides with the same kind of formula: CO₂ is a gas that you breathe out, SiO₂ is quartz, the hard grain of sand. The small carbon atom comes close enough to oxygen for double bonds, so three atoms make a finished molecule. The larger silicon atom forms only single bonds with oxygen, four of them, and so a network without an end grows.[1] Choose each of the two. The oxides also show the way from nonmetal to metal: CO₂ and SiO₂ are weakly acidic, those of germanium, tin and lead amphoteric.[1]",
    "hu": "Két oxid azonos típusú képlettel: a CO₂ gáz, ezt lélegzed ki, a SiO₂ pedig kvarc, a kemény homokszem. A kicsi szénatom elég közel kerül az oxigénhez a kettős kötésekhez, így három atomból kész molekula lesz. A nagyobb szilíciumatom az oxigénnel csak egyszeres kötéseket alakít ki, négyet, és így végtelen háló épül fel.[1] Válaszd ki mindkettőt. Az oxidok is mutatják az utat a nemfémtől a fémig: a CO₂ és a SiO₂ gyengén savas, a germániumé, az óné és az ólomé amfoter.[1]",
    "fig": "dioxides",
    "src": [
     "https://www.chemguide.co.uk/inorganic/group4/oxides.html"
    ]
   },
   {
    "h": "#view=cond&level=core",
    "en": "Computer chips rest on a small trick, usually with silicon. Pure silicon conducts poorly, because nearly all its outer electrons sit in bonds. Put in a very few atoms of phosphorus, which has one electron more, and there are electrons that can move.[1] Boron, the neighbour with one electron fewer, leaves holes instead.[2] As little as one foreign atom in a million changes the conductivity greatly.[1] Where the two kinds of silicon meet, current flows easily in one direction only; diodes, transistors and solar cells are built on such borders. Choose what is added.",
    "hu": "A számítógépek chipjei egy apró fogáson alapulnak, amelyhez rendszerint szilíciumot használnak. A tiszta szilícium rosszul vezet, mert szinte minden külső elektronja kötésben van. Ha nagyon kevés foszforatomot tesznek bele, amelynek eggyel több elektronja van, lesznek mozgékony elektronok.[1] A bór, az eggyel kevesebb elektronú szomszéd, ehelyett lyukakat hagy.[2] Már milliónként egy idegen atom is nagyon megváltoztatja a vezetést.[1] Ahol a kétféle szilícium találkozik, az áram csak az egyik irányban folyik könnyen; ilyen határokra épülnek a diódák, a tranzisztorok és a napelemek. Válaszd ki, mit adunk hozzá.",
    "fig": "doping",
    "src": [
     "https://eng.libretexts.org/Bookshelves/Materials_Science/TLP_Library_II/22%3A_Introduction_to_Semiconductors/22.4%3A_Intrinsic_and_Extrinsic_Semiconductors",
     "https://periodic-table.rsc.org/element/14/silicon"
    ]
   },
   {
    "h": "#tin&view=ltype&level=core",
    "en": "Germanium was missing when Mendeleev drew his table. He left a gap below silicon and predicted a density of about 5.5 g/cm³; Clemens Winkler found the element in 1886,[1] and its density is 5.3. Tin has been with us far longer. A little tin makes copper harder and easier to melt: this is bronze, which gave a whole age its name.[2] Tin cans are really steel with a thin coat of tin against corrosion.[2] Tin stands on the border between metal and nonmetal. Below about 13 °C its grey form is the stable one, a brittle powder with the structure of diamond, though the change is very slow.[2]",
    "hu": "A germánium még hiányzott, amikor Mengyelejev megrajzolta a táblázatát. Üres helyet hagyott a szilícium alatt, és kb. 5,5 g/cm³ sűrűséget jósolt; Clemens Winkler 1886-ban találta meg az elemet,[1] a sűrűsége 5,3. Az ón sokkal régebben velünk van. Egy kevés ón keményebbé és könnyebben olvadóvá teszi a rezet: ez a bronz, amely egy egész kornak adott nevet.[2] A konzervdoboz valójában acél, vékony ónréteggel a korrózió ellen.[2] Az ón a fémek és a nemfémek határán áll. Kb. 13 °C alatt a szürke formája a stabil, egy gyémántszerkezetű, rideg por, bár az átalakulás nagyon lassú.[2]",
    "src": [
     "https://periodic-table.rsc.org/element/32/germanium",
     "https://periodic-table.rsc.org/element/50/tin"
    ],
    "vid": [
     {
      "id": "vVtCPw7RsW4",
      "en": "White tin turns grey",
      "hu": "A fehér ón szürkévé alakul",
      "by": "New Scientist",
      "y": 2008
     }
    ]
   },
   {
    "h": "#lead&view=ox&level=core",
    "en": "The heavy members tend to keep two of their four outer electrons. (In the group before, thallium does the same.) For carbon and silicon +4 is the most stable positive state; in tin compounds +4 is still more stable but +2 is common; for lead +2 is the rule.[1] So tin(II) and lead(IV) are not at rest. Tin(II) gives electrons, it is a reducing agent. Lead(IV) oxide, PbO₂, takes them, and even sets chlorine free from concentrated hydrochloric acid.[1] The lead battery of a car uses this: lead and PbO₂ both turn into lead(II) sulfate, and charging drives them back.",
    "hu": "A nehéz tagok hajlamosak megtartani kettőt a négy külső elektronjukból. (Az előző csoportban a tallium ugyanígy tesz.) A szénnél és a szilíciumnál a +4 a legstabilabb pozitív állapot; az ónvegyületekben még mindig a +4 a stabilabb, de a +2 is gyakori; az ólomnál a +2 a szabály.[1] Az ón(II) és az ólom(IV) tehát nincs nyugalomban. Az ón(II) elektront ad, vagyis redukálószer. Az ólom(IV)-oxid, PbO₂, elektront vesz el, és még a tömény sósavból is klórt szabadít fel.[1] Az autók ólomakkumulátora ezt használja ki: az ólom és a PbO₂ is ólom(II)-szulfáttá alakul, a töltés pedig visszahajtja őket.",
    "src": [
     "https://www.chemguide.co.uk/inorganic/group4/oxstates.html"
    ]
   },
   {
    "h": "#lead&view=haz&level=core",
    "en": "Lead is soft, easily worked and lasts long, so the Romans already made water pipes of it.[1] But it is poisonous. It is stored in the bones and harms the brain, above all in children, and no safe amount is known.[2] In the 20th century a lead compound was added to petrol so that engines would run more smoothly, and exhaust gas spread the metal all over the world. The last country stopped selling such petrol in 2021.[3] Lead is still used in car batteries and against radiation.[1] Old paint and old pipes can still contain it.",
    "hu": "Az ólom puha, könnyen megmunkálható és tartós, ezért már a rómaiak is készítettek belőle vízvezetéket.[1] Csakhogy mérgező. A csontokban raktározódik, és károsítja az agyat, különösen a gyerekekét; biztonságos mennyiséget nem ismerünk.[2] A 20. században ólomvegyületet kevertek a benzinbe, hogy a motorok simábban járjanak, és a kipufogógáz az egész világon szétszórta a fémet. Az utolsó ország 2021-ben hagyta abba az ilyen benzin árusítását.[3] Az ólmot ma is használják autóakkumulátorban és sugárzás ellen.[1] Régi festékben és régi csövekben még ma is előfordulhat.",
    "src": [
     "https://periodic-table.rsc.org/element/82/lead",
     "https://www.who.int/news-room/fact-sheets/detail/lead-poisoning-and-health",
     "https://www.unep.org/news-and-stories/story/inside-20-year-campaign-rid-world-leaded-fuel-0"
    ]
   },
   {
    "h": "#carbon&view=life&level=core",
    "en": "One family, two worlds. Carbon is the framework of living things. Plants take it from the carbon dioxide of the air, and through food it reaches your proteins and your DNA.[1] Silicon is the framework of the ground: after oxygen it is the most abundant element in the Earth’s crust, more than a quarter of its mass.[2] We take from both. From sand we make glass and chips; by burning coal, oil and gas we return old carbon to the air. Its carbon dioxide content is now about half as high again as before the Industrial Revolution, and this warms the climate.[3]",
    "hu": "Egy család, két világ. A szén az élőlények váza. A növények a levegő szén-dioxidjából veszik fel, és a táplálékkal jut el a fehérjéidbe és a DNS-edbe.[1] A szilícium a talaj és a kőzetek váza: az oxigén után a földkéreg leggyakoribb eleme, a tömegének több mint negyede.[2] Mindkettőből merítünk. Homokból üveget és chipet készítünk; a kőszén, a kőolaj és a földgáz elégetésével pedig régi szenet juttatunk vissza a levegőbe. A levegő szén-dioxid-tartalma ma kb. másfélszerese az ipari forradalom előttinek, és ez melegíti az éghajlatot.[3]",
    "src": [
     "https://periodic-table.rsc.org/element/6/carbon",
     "https://periodic-table.rsc.org/element/14/silicon",
     "https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is carbon dioxide a gas and silicon dioxide a hard solid?",
     "hu": "Miért gáz a szén-dioxid, és miért kemény szilárd anyag a szilícium-dioxid?"
    },
    "a": {
     "en": "Carbon forms double bonds with oxygen, which gives small separate molecules. Silicon forms four single bonds, and these link all atoms into one network.",
     "hu": "A szén kettős kötéseket alakít ki az oxigénnel, így kis, különálló molekulák jönnek létre. A szilícium négy egyszeres kötést alakít ki, és ezek az összes atomot egyetlen hálóba kapcsolják."
    }
   },
   {
    "q": {
     "en": "Why does a trace of phosphorus make silicon conduct better?",
     "hu": "Miért vezet jobban a szilícium egy kevés foszfortól?"
    },
    "a": {
     "en": "Phosphorus has five outer electrons. Four go into bonds, and the fifth can move through the crystal.",
     "hu": "A foszfornak öt külső elektronja van. Négy kötésbe kerül, az ötödik pedig el tud mozdulni a kristályban."
    }
   },
   {
    "q": {
     "en": "Which oxidation state is most stable for silicon, and which for lead?",
     "hu": "Melyik oxidációs szám a legstabilabb a szilíciumnál, és melyik az ólomnál?"
    },
    "a": {
     "en": "+4 for silicon, +2 for lead. That is why PbO₂ is a strong oxidising agent.",
     "hu": "A szilíciumnál a +4, az ólomnál a +2. Ezért erős oxidálószer a PbO₂."
    }
   },
   {
    "q": {
     "en": "What makes long chains of carbon more durable than chains of silicon?",
     "hu": "Mitől tartósabbak a hosszú szénláncok, mint a szilíciumláncok?"
    },
    "a": {
     "en": "The C–C bond is much stronger than the Si–Si bond and nearly as strong as C–O. Silicon binds oxygen far more strongly than itself. The bonds are not the whole reason: carbon chains could burn in air too, but at room temperature this reaction is extremely slow.",
     "hu": "A C–C kötés sokkal erősebb, mint a Si–Si, és majdnem olyan erős, mint a C–O. A szilícium az oxigént jóval erősebben köti, mint önmagát. Nem csak a kötéseken múlik: a szénláncok is eléghetnének a levegőn, de szobahőmérsékleten ez a reakció rendkívül lassú."
    }
   }
  ]
 },
 {
  "id": "nitrogens",
  "lv": 2,
  "th": "Families of elements",
  "en": "The nitrogen group: from air to bismuth",
  "hu": "A nitrogéncsoport: a levegőtől a bizmutig",
  "pre": [
   "How much is a mole?",
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series"
  ],
  "steps": [
   {
    "h": "#view=cat&level=core",
    "on": "N P As Sb Bi Mc",
    "en": "Group 15 runs from a gas to a metal. Nitrogen and phosphorus are nonmetals, arsenic and antimony metalloids, bismuth a metal.[1] At the bottom stands moscovium, of which only a few atoms have ever been made.[2] All have five outer electrons, three short of eight. The light members usually fill the gap by sharing, with three covalent bonds, and one pair of electrons remains as a lone pair. Two of the family, nitrogen and phosphorus, are indispensable to every living thing; arsenic is a notorious poison.",
    "hu": "A 15. csoport egy gáztól egy fémig vezet. A nitrogén és a foszfor nemfém, az arzén és az antimon félfém, a bizmut fém.[1] Legalul a moszkóvium áll, amelyből eddig csak néhány atomot állítottak elő.[2] Mindnek öt külső elektronja van, hárommal kevesebb nyolcnál. A könnyű tagok ezt a hiányt rendszerint osztozással pótolják, három kovalens kötéssel, és egy elektronpár magányos párként megmarad. A család két tagja, a nitrogén és a foszfor minden élőlénynek nélkülözhetetlen; az arzén hírhedt méreg.",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.3:_The_Elements_of_Group_15_(The_Pnicogens)",
     "https://periodic-table.rsc.org/element/115/moscovium"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "Compare the five. The melting point does not simply rise or fall. Nitrogen and white phosphorus consist of small separate molecules, which hold on to each other only weakly. In grey arsenic, antimony and bismuth the atoms are linked into puckered layers,[1] so much more heat is needed. In bismuth, with its larger atoms, the bonds are weaker, and it melts at 271 °C.[2] The other two quantities change steadily: downwards the outer electrons are easier to remove, and the elements become denser and more metallic.[3]",
    "hu": "Hasonlítsd össze az ötöt. Az olvadáspont nem egyszerűen nő vagy csökken. A nitrogén és a fehérfoszfor kis, különálló molekulákból áll, amelyek csak gyengén vonzzák egymást. A szürke arzénben, az antimonban és a bizmutban az atomok hullámos rétegekké kapcsolódnak össze,[1] ezért sokkal több hő kell. A nagyobb atomokból álló bizmutban gyengébbek a kötések, és már 271 °C-on megolvad.[2] A másik két mennyiség egyenletesen változik: lefelé könnyebb eltávolítani a külső elektronokat, az elemek pedig egyre sűrűbbek és fémesebbek.[3]",
    "fig": "pnictrend",
    "src": [
     "https://arxiv.org/pdf/1407.2179",
     "https://periodic-table.rsc.org/element/83/bismuth",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.3:_The_Elements_of_Group_15_(The_Pnicogens)"
    ]
   },
   {
    "h": "#view=lewis&level=core",
    "en": "Nitrogen atoms go in pairs, N₂; the atoms of white phosphorus in fours, P₄. The reason lies in the bonds. The small nitrogen atoms come close to each other, and their triple bond is very strong: 942 kJ/mol, against 167 for a single bond.[1] One triple bond is worth more than three single ones. With the larger phosphorus atoms it is the other way round.[2] So nitrogen is a sluggish gas, while P₄ is reactive, partly because its bonds are forced into angles of only 60°.[1]",
    "hu": "A nitrogénatomok párban járnak: N₂; a fehérfoszfor atomjai négyesben: P₄. Az ok a kötésekben rejlik. A kis nitrogénatomok közel kerülnek egymáshoz, és hármas kötésük nagyon erős: 942 kJ/mol, míg az egyszeres kötésé csak 167.[1] Egy hármas kötés többet ér, mint három egyszeres. A nagyobb foszforatomoknál ez fordítva van.[2] Ezért a nitrogén nehezen reagáló gáz, a P₄ viszont reakcióképes, részben azért, mert a kötései mindössze 60°-os szögbe kényszerülnek.[1]",
    "fig": "triple",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.3:_The_Elements_of_Group_15_(The_Pnicogens)",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7571143/table/molecules-25-04236-t001"
    ]
   },
   {
    "h": "#view=en&level=core",
    "en": "With hydrogen each forms a gas of the same type: NH₃, PH₃, AsH₃, SbH₃. All four are low pyramids with a lone pair on top. Ammonia boils higher than expected from its small size, because hydrogen bonds hold its molecules together: the hydrogen of one is attracted by the lone pair of the next.[1] Its lone pair can also bind a hydrogen ion, so ammonia is a base in water; PH₃ is practically neutral.[1] Going down, the bonds to hydrogen generally weaken, and the compounds fall apart more easily.[1] All four gases are harmful, but arsine, AsH₃, is poisonous even in tiny amounts.[2]",
    "hu": "Hidrogénnel mindegyik azonos típusú gázt alkot: NH₃, PH₃, AsH₃, SbH₃. Mind a négy lapos piramis, a tetején magányos elektronpárral. Az ammónia magasabb hőmérsékleten forr, mint a kis méretéből várnánk, mert a molekuláit hidrogénkötések tartják össze: az egyik hidrogénjét a másik magányos párja vonzza.[1] A magányos párja hidrogéniont is meg tud kötni, ezért az ammónia vízben bázis; a PH₃ gyakorlatilag semleges.[1] Lefelé a hidrogénnel alkotott kötések általában gyengülnek, és a vegyületek egyre könnyebben bomlanak.[1] Mind a négy gáz ártalmas, de az arzin, AsH₃, már nagyon kis mennyiségben is mérgező.[2]",
    "fig": "pnhydrides",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Chemistry_of_the_Main_Group_Elements_(Barron)/08:_Group_15_-_The_Pnictogens/8.03:_Hydrides",
     "https://www.cdc.gov/niosh/npg/npgd0040.html"
    ],
    "vid": [
     {
      "id": "X1BktOPsc7g",
      "en": "The ammonia fountain",
      "hu": "Az ammónia-szökőkút",
      "by": "Royal Society of Chemistry",
      "y": 2011,
      "no": 1
     }
    ]
   },
   {
    "h": "#nitrogen&view=bond&with=hydrogen&level=core",
    "en": "Air is 78% nitrogen,[1] yet plants cannot use N₂: the triple bond is in the way. Fritz Haber and Carl Bosch opened it on an industrial scale. In the Haber–Bosch process nitrogen reacts with hydrogen over iron, at 400–450 °C and about 200 atmospheres. A lower temperature would favour ammonia but would be too slow, so the temperature is a compromise.[2] Fertilisers are made from the ammonia. They are estimated to feed about half of humanity.[3] The price: the hydrogen comes mainly from natural gas,[2] and making it releases carbon dioxide.",
    "hu": "A levegő 78%-a nitrogén,[1] a növények mégsem tudják felhasználni az N₂-t: útban van a hármas kötés. Ipari méretben Fritz Haber és Carl Bosch nyitotta fel. A Haber–Bosch-eljárásban a nitrogén vas katalizátoron reagál a hidrogénnel, 400–450 °C-on és kb. 200 atmoszférán. Az alacsonyabb hőmérséklet kedvezne az ammóniának, de túl lassú volna, ezért a hőmérséklet kompromisszum.[2] Az ammóniából műtrágya készül. Becslések szerint ez az emberiség kb. felét táplálja.[3] Az ára: a hidrogén főleg földgázból származik,[2] és az előállítása szén-dioxiddal jár.",
    "src": [
     "https://periodic-table.rsc.org/element/7/nitrogen",
     "https://www.chemguide.co.uk/physical/equilibria/haber.html",
     "https://ourworldindata.org/how-many-people-does-synthetic-fertilizer-feed"
    ]
   },
   {
    "h": "#view=ox&level=core",
    "en": "Nitrogen can take up to three electrons or give up to five, so its oxidation number runs from −3 to +5. The road from air to nitric acid uses the whole range. First nitrogen goes down to −3 in ammonia. Then oxygen lifts it step by step, the first time on a catalyst of platinum and rhodium, and at the end it reaches +5 in nitric acid.[1] Follow the four steps. Nitric acid goes into fertilisers, dyes and explosives.[2] Many explosives owe part of their power to N₂: when its strong triple bond forms again, much energy is released.",
    "hu": "A nitrogén legfeljebb három elektront vesz fel, és legfeljebb ötöt ad le, ezért az oxidációs száma −3-tól +5-ig terjed. A levegőtől a salétromsavig vezető út a teljes tartományt bejárja. A nitrogén először −3-ig süllyed az ammóniában. Aztán az oxigén lépésről lépésre emeli, elsőként platina-ródium katalizátoron, és a végén a salétromsavban eléri a +5-öt.[1] Kövesd végig a négy lépést. A salétromsavból műtrágya, festék és robbanóanyag készül.[2] Sok robbanóanyag az erejének egy részét az N₂-nek köszönheti: amikor az erős hármas kötés újra létrejön, sok energia szabadul fel.",
    "fig": "nitroroad",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Catalysis/Examples/Examples_of_Catalysis/2._Examples_of_Catalysis_in_the_Inorganic_Chemical_Industry",
     "https://periodic-table.rsc.org/element/7/nitrogen"
    ],
    "vid": [
     {
      "id": "DFfRqoIdArM",
      "en": "Nitrogen triiodide explodes, in slow motion",
      "hu": "Nitrogén-trijodid robbanása lassítva",
      "by": "The Royal Institution",
      "y": 2015,
      "no": 1
     }
    ]
   },
   {
    "h": "#phosphorus&view=look&t=298&level=core",
    "en": "Hennig Brand of Hamburg was looking for the philosopher’s stone in 1669. He boiled down urine, heated the residue, and found a substance that glowed in the dark: phosphorus.[1] The white form is very poisonous, catches fire by itself in air and burns the skin badly. Matches made with it destroyed the jaws of factory workers, and in the early 1900s they were banned.[1] Red phosphorus is far safer; today it is on the side of the matchbox.[1] In the body phosphorus occurs only as phosphate: in bones and teeth, in the backbone of DNA, and in ATP, which passes on energy in the cells.[1]",
    "hu": "A hamburgi Hennig Brand 1669-ben a bölcsek kövét kereste. Vizeletet párolt be, hevítette a maradékot, és egy sötétben világító anyagot talált: a foszfort.[1] A fehér változat nagyon mérgező, levegőn magától meggyullad, és súlyos égési sebet okoz. A belőle készült gyufa a gyári munkások állkapcsát pusztította, ezért az 1900-as évek elején betiltották.[1] A vörösfoszfor sokkal biztonságosabb; ma ez van a gyufásdoboz oldalán.[1] A szervezetben a foszfor foszfátként fordul elő: a csontokban és a fogakban, a DNS vázában és az ATP-ben, amely a sejtekben az energiát adja tovább.[1]",
    "src": [
     "https://periodic-table.rsc.org/element/15/Phosphorus"
    ],
    "vid": [
     {
      "id": "LSYLUat03A4",
      "en": "Phosphorus",
      "hu": "A foszfor",
      "by": "Periodic Videos, University of Nottingham",
      "y": 2010,
      "no": 1
     }
    ]
   },
   {
    "h": "#arsenic&view=haz&level=core",
    "en": "Arsenic was long a poisoner’s tool. Today the greater danger comes from the ground: in many places arsenic dissolves from the rocks into well water. According to the WHO, about 140 million people in at least 70 countries have been drinking water with more arsenic than its guideline value. Over the years it can cause cancer and skin damage.[1] Yet it is useful too: gallium arsenide is a semiconductor.[2] The ancient Egyptians painted their eyes with the black sulfide of antimony. Antimony now goes into flame retardants and hardens the lead of batteries. Many of its compounds are toxic as well.[3]",
    "hu": "Az arzén sokáig a mérgezők eszköze volt. Ma a nagyobb veszély a föld alól jön: sok helyen a kőzetekből arzén oldódik a kutak vizébe. A WHO szerint legalább 70 országban kb. 140 millió ember ivott olyan vizet, amelyben az irányértéknél több arzén volt. Ez az évek során rákot és bőrelváltozásokat okozhat.[1] Pedig hasznos is: a gallium-arzenid félvezető.[2] Az ókori egyiptomiak az antimon fekete szulfidjával festették a szemüket. Az antimont ma égésgátlókban használják, és az akkumulátorok ólmát keményítik vele. Sok vegyülete szintén mérgező.[3]",
    "src": [
     "https://www.who.int/news-room/fact-sheets/detail/arsenic",
     "https://periodic-table.rsc.org/element/33/arsenic",
     "https://periodic-table.rsc.org/element/51/antimony"
    ]
   },
   {
    "h": "#bismuth&view=oxa&level=core",
    "en": "The oxides show the way to the metal: those of phosphorus are acidic, those of arsenic mainly acidic, antimony’s is amphoteric, bismuth’s is basic.[1] The most stable state changes too. Phosphorus is happiest at +5; bismuth usually gives only three of its five outer electrons and is +3,[1] so its +5 compounds are strong oxidising agents. Bismuth is a surprisingly gentle neighbour of lead: it is far less toxic, and some of its compounds are remedies for the stomach, though too much of them can harm. Like water, it expands as it freezes.[2] It was long thought to be stable. In 2003 it turned out to decay, but with a half-life more than a billion times the age of the universe.[3]",
    "hu": "Az oxidok is mutatják az utat a fémig: a foszforé savas, az arzéné főleg savas, az antimoné amfoter, a bizmuté bázisos.[1] A legstabilabb állapot is változik. A foszfor a +5-öt kedveli; a bizmut az öt külső elektronjából többnyire csak hármat ad le, és +3-as,[1] ezért a +5-ös vegyületei erős oxidálószerek. A bizmut az ólom meglepően szelíd szomszédja: sokkal kevésbé mérgező, és egyes vegyületei gyomorgyógyszerek, bár túl nagy mennyiségben ezek is ártanak. A vízhez hasonlóan fagyáskor kitágul.[2] Sokáig stabilnak hitték. 2003-ban kiderült, hogy bomlik, de a felezési ideje több mint egymilliárdszorosa a világegyetem korának.[3]",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.3:_The_Elements_of_Group_15_(The_Pnicogens)",
     "https://periodic-table.rsc.org/element/83/bismuth",
     "https://www.sciencenews.org/article/not-even-bismuth-209-lasts-forever"
    ]
   },
   {
    "h": "#nitrogen&view=life&level=core",
    "en": "Two elements that often limit how much can grow. Nitrogen is all around us but locked up. Lightning and certain bacteria, some of them in the roots of peas, beans and clover, turn it into compounds that plants can use; other bacteria send it back into the air.[1] Phosphorus has no such way through the air. Fertiliser makers take it from phosphate rock,[2] which forms far more slowly than we mine it. Too much is harmful as well: fertiliser washed into lakes makes algae multiply, and the water runs short of oxygen.[2] What feeds a field can choke a lake.",
    "hu": "Két elem, amely gyakran megszabja, mennyi élőlény nőhet. A nitrogén mindenütt ott van körülöttünk, de elzárva. A villámlás és egyes baktériumok – részben a borsó, a bab és a lóhere gyökerében – a növényeknek is használható vegyületekké alakítják; más baktériumok visszajuttatják a levegőbe.[1] A foszfornak nincs ilyen útja a levegőn át. A műtrágyagyártók foszfátkőzetből nyerik,[2] amely sokkal lassabban képződik, mint ahogy bányásszuk. A túl sok is árt: a tavakba mosódó műtrágyától elszaporodnak az algák, és a vízből elfogy az oxigén.[2] Ami a földet táplálja, a tavat megfojthatja.",
    "src": [
     "https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/Biology_(Kimball)/17:_Ecology/17.02:_Cycles_of_Matter_in_the_Biosphere/17.2B:_Nitrogen_Cycle",
     "https://periodic-table.rsc.org/element/15/Phosphorus"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is nitrogen N₂ but white phosphorus P₄?",
     "hu": "Miért N₂ a nitrogén, de P₄ a fehérfoszfor?"
    },
    "a": {
     "en": "Between small nitrogen atoms one triple bond is stronger than three single bonds. Between larger phosphorus atoms three single bonds are worth more. Red and black phosphorus also keep to single bonds, in larger networks.",
     "hu": "A kis nitrogénatomok között egy hármas kötés erősebb, mint három egyszeres. A nagyobb foszforatomok között három egyszeres kötés ér többet. A vörös- és a feketefoszforban is egyszeres kötések vannak, nagyobb hálózatokban."
    }
   },
   {
    "q": {
     "en": "Why does ammonia boil at a higher temperature than phosphine, PH₃?",
     "hu": "Miért forr magasabb hőmérsékleten az ammónia, mint a foszfin, PH₃?"
    },
    "a": {
     "en": "There are hydrogen bonds between ammonia molecules. In phosphine they play hardly any part.",
     "hu": "Az ammónia molekulái között hidrogénkötések vannak. A foszfinban ezek alig játszanak szerepet."
    }
   },
   {
    "q": {
     "en": "What is the oxidation number of nitrogen in ammonia, and what is it in nitric acid?",
     "hu": "Mennyi a nitrogén oxidációs száma az ammóniában, és mennyi a salétromsavban?"
    },
    "a": {
     "en": "−3 in ammonia, NH₃, and +5 in nitric acid, HNO₃: the two ends of its range.",
     "hu": "Az ammóniában, NH₃, −3, a salétromsavban, HNO₃, +5: ez a tartomány két vége."
    }
   },
   {
    "q": {
     "en": "Which has a basic oxide: phosphorus, antimony or bismuth?",
     "hu": "Melyiknek bázisos az oxidja: a foszfornak, az antimonnak vagy a bizmutnak?"
    },
    "a": {
     "en": "Bismuth, the metal of the three. The oxide of phosphorus is acidic, that of antimony amphoteric.",
     "hu": "A bizmutnak, hármuk közül ez a fém. A foszfor oxidja savas, az antimoné amfoter."
    }
   }
  ]
 },
 {
  "id": "nobles",
  "lv": 2,
  "th": "Families of elements",
  "en": "The noble gases: not quite so idle",
  "hu": "A nemesgázok: nem is olyan tétlenek",
  "pre": [
   "The octet rule and its limits"
  ],
  "steps": [
   {
    "h": "#view=cat&only=g&level=core",
    "en": "The last column holds the noble gases: helium, neon, argon, krypton, xenon and radon. At room temperature all six are colourless, odourless gases made of single atoms. Their outer shell holds eight electrons, or two in helium: an especially stable arrangement.[1] They have little to gain by giving, taking or sharing electrons, so they hardly react. For a long time they were thought unable to react at all and were called inert gases. Below them stands oganesson, which is an odd case. This tour also shows where “noble” stops being true.",
    "hu": "Az utolsó oszlopban a nemesgázok állnak: a hélium, a neon, az argon, a kripton, a xenon és a radon. Szobahőmérsékleten mind a hat színtelen, szagtalan gáz, és különálló atomokból áll. A külső héjukon nyolc elektron van, a héliuménál kettő: ez különösen stabil elrendezés.[1] Elektron leadásával, felvételével vagy megosztásával keveset nyernének, ezért alig reagálnak. Sokáig azt hitték, hogy egyáltalán nem képesek reagálni, és inert gázoknak hívták őket. Alattuk az oganeszon áll, amely különös eset. A túra azt is megmutatja, hol ér véget a „nemesség”.",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.6:_The_Elements_of_Group_18_(The_Noble_Gases)"
    ]
   },
   {
    "h": "#view=bp&level=core",
    "en": "Compare the six. Between the atoms there is only a very weak attraction, so all boil at low temperatures. The larger the atom, the more electrons it has and the stronger this attraction, so the boiling point rises steadily. Helium boils at 4 K, lower than any other substance. Now choose the ionisation energy: downwards the outer electrons are farther from the nucleus and easier to remove.[1] Remember this, it will matter in step 7. The density of the gases grows with the mass of their atoms. Helium lifts a balloon; a balloon of xenon drops like a ball.",
    "hu": "Hasonlítsd össze a hatot. Az atomok között csak nagyon gyenge vonzás hat, ezért mind alacsony hőmérsékleten forr. Minél nagyobb az atom, annál több az elektronja, és annál erősebb ez a vonzás, ezért a forráspont egyenletesen nő. A hélium 4 K-en forr, alacsonyabb hőmérsékleten, mint bármely más anyag. Most válaszd az ionizációs energiát: lefelé a külső elektronok egyre távolabb vannak a magtól, és könnyebb eltávolítani őket.[1] Ezt jegyezd meg, a 7. lépésben fontos lesz. A gázok sűrűsége az atomjaik tömegével nő. A hélium felemeli a léggömböt; a xenonnal töltött léggömb leesik, mint egy labda.",
    "fig": "nobletrend",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.6:_The_Elements_of_Group_18_(The_Noble_Gases)"
    ]
   },
   {
    "h": "#view=year&year=1894&level=core",
    "en": "A gas hid in the air, and a small difference gave it away. Lord Rayleigh weighed nitrogen. A litre made from compounds weighed 1.2505 g, a litre from the air 1.2572 g.[1] He did not dismiss the half per cent as an error. William Ramsay suspected a heavier gas in the air. He took the nitrogen away with hot magnesium, and in 1894 a gas remained that reacted with nothing: argon, from the Greek for idle.[1,2] It makes up almost 1% of the air.[2] Henry Cavendish had already been left with this small bubble in 1785, but did not know what it was.[2]",
    "hu": "Egy gáz rejtőzött a levegőben, és egy apró eltérés árulta el. Lord Rayleigh a nitrogén tömegét mérte. Egy liter, vegyületekből előállított nitrogén 1,2505 g volt, egy liter levegőből nyert pedig 1,2572 g.[1] A fél százalékot nem intézte el mérési hibaként. William Ramsay nehezebb gázra gyanakodott a levegőben. Forró magnéziummal kivonta a nitrogént, és 1894-ben maradt egy gáz, amely semmivel sem reagált: az argon, a görög „tétlen” szóból.[1,2] A levegőnek majdnem 1%-a.[2] Henry Cavendishnek már 1785-ben is megmaradt ez a kis buborék, de nem tudta, mi az.[2]",
    "fig": "rayleigh",
    "src": [
     "https://www.chem.ucl.ac.uk/resources/history/chemhistucl/hist14.html",
     "https://periodic-table.rsc.org/element/18/argon"
    ]
   },
   {
    "h": "#helium&view=org&level=core",
    "en": "Helium was found in the Sun first. Every element has lines of its own in its light, and in 1868 a yellow line in sunlight fitted no known one; the name comes from the Greek word for the Sun. Ramsay found it on Earth in 1895.[1] In the universe it is the second most common element, but on Earth it is rare, because it is so light that it escapes into space. What we use formed underground: uranium and thorium give off alpha particles, which are helium nuclei, and part of the gas collects with natural gas.[1] Most of the argon in the air also comes from a decay, that of potassium-40 in the rocks.[2]",
    "hu": "A héliumot előbb találták meg a Napban. Minden elem fényében megvannak a saját vonalai, és 1868-ban egy sárga vonal a napfényben egyetlen ismerthez sem illett; a neve a Nap görög nevéből származik. A Földön Ramsay találta meg 1895-ben.[1] A világegyetemben a második leggyakoribb elem, a Földön mégis ritka, mert olyan könnyű, hogy elszökik a világűrbe. Amit használunk, a föld alatt keletkezett: az urán és a tórium alfa-részecskéket bocsát ki, ezek héliumatommagok, és a gáz egy része a földgázzal együtt gyűlik össze.[1] A levegő argonjának nagy része is bomlásból ered: a kőzetekben lévő kálium-40-éből.[2]",
    "src": [
     "https://periodic-table.rsc.org/element/2/helium",
     "https://scied.ucar.edu/learning-zone/air-quality/argon"
    ]
   },
   {
    "h": "#view=look&t=298&level=core",
    "en": "You cannot see these gases, unless a current runs through them. Fast electrons in the tube strike the atoms and lift their electrons to higher levels. When these fall back, light comes out, and each gas has its own lines. Neon glows reddish orange. Only the red “neon signs” hold pure neon; other colours need other gases or a coating inside the glass.[1] The lines also helped to find these elements: when Ramsay and Morris Travers saw the bright red glow of a new gas in 1898, they knew they had neon.[1] Choose the gases one by one.",
    "hu": "Ezeket a gázokat nem látod, hacsak nem folyik rajtuk áram. A csőben gyors elektronok ütköznek az atomokba, és magasabb szintre emelik az elektronjaikat. Amikor ezek visszaesnek, fény keletkezik, és minden gáznak megvannak a saját vonalai. A neon vöröses narancssárgán világít. Csak a vörös „neonreklámban” van tiszta neon; a többi színhez más gáz vagy a cső belső bevonata kell.[1] A vonalak a felfedezésben is segítettek: amikor Ramsay és Morris Travers 1898-ban meglátta egy új gáz élénkvörös fényét, tudták, hogy új elemet találtak, a neont.[1] Válaszd ki sorban a gázokat.",
    "fig": "nobletube",
    "src": [
     "https://periodic-table.rsc.org/element/10/neon"
    ],
    "vid": [
     {
      "id": "DBSquEqc0_4",
      "en": "Gas discharge tubes",
      "hu": "Gázkisülési csövek",
      "by": "Ohio State University",
      "y": 2020,
      "no": 1
     }
    ]
   },
   {
    "h": "#argon&view=tc&level=core",
    "en": "Doing nothing is a useful skill. Argon keeps the oxygen of the air away from hot metal during welding, and it fills the gap between window panes,[1] because it conducts heat less well than air; look at its tile. Liquid helium cools the magnets of MRI scanners.[2] Xenon, pushed out at high speed by electric fields, drives satellites.[3] Not reacting does not mean harmless. A noble gas can push the oxygen out of a closed room, and since it has no smell, nobody notices. Breathing in helium for a funny voice has killed people.",
    "hu": "A semmittevés is hasznos képesség. Az argon hegesztéskor távol tartja a levegő oxigénjét a forró fémtől, és kitölti az ablaküvegek közötti rést,[1] mert rosszabbul vezeti a hőt, mint a levegő; nézd meg a csempéjét. A folyékony hélium az MRI-készülékek mágneseit hűti.[2] A xenon, ha elektromos tér nagy sebességgel kilöki, műholdakat hajt.[3] Ami nem reagál, még lehet veszélyes. A nemesgáz kiszoríthatja az oxigént egy zárt helyiségből, és mivel nincs szaga, senki sem veszi észre. A vicces hang kedvéért belélegzett hélium is okozott már halált.",
    "src": [
     "https://periodic-table.rsc.org/element/18/argon",
     "https://periodic-table.rsc.org/element/2/helium",
     "https://periodic-table.rsc.org/element/54/xenon"
    ]
   },
   {
    "h": "#view=ie&level=core",
    "en": "In 1962 the word “inert” fell. Neil Bartlett had found that platinum hexafluoride, PtF₆, can take an electron even from oxygen, O₂. He noticed that removing an electron from xenon needs almost the same energy. So he let the two gases meet, and a yellow-orange solid formed: the first compound of a noble gas.[1] Many followed, mostly with fluorine and oxygen, such as XeF₂ and the explosive XeO₃.[2] Here xenon has more than eight electrons around it, so the octet rule fails. Argon was caught in 2000, in HArF, but only in extreme cold.[3] Helium and neon have no compounds that last under ordinary conditions.[2]",
    "hu": "1962-ben megdőlt az „inert” szó. Neil Bartlett rájött, hogy a platina-hexafluorid, PtF₆, még az oxigéntől, O₂, is el tud venni egy elektront. Észrevette, hogy a xenonról majdnem ugyanennyi energiával lehet leszakítani egyet. Összeengedte tehát a két gázt, és sárgás-narancssárga szilárd anyag keletkezett: egy nemesgáz első vegyülete.[1] Sok másik követte, főleg fluorral és oxigénnel, például a XeF₂ és a robbanékony XeO₃.[2] Ezekben a xenon körül nyolcnál több elektron van, vagyis az oktettszabály nem teljesül. Az argont 2000-ben sikerült rábírni, a HArF-ban, de csak rendkívüli hidegben.[3] A héliumnak és a neonnak nincs közönséges körülmények között tartós vegyülete.[2]",
    "fig": "noblecomp",
    "src": [
     "https://www.acs.org/education/whatischemistry/landmarks/bartlettnoblegases.html",
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.6:_The_Elements_of_Group_18_(The_Noble_Gases)",
     "https://physicsworld.com/a/argon-makes-a-cold-compound/"
    ],
    "vid": [
     {
      "id": "Ejoct_6pQ74",
      "en": "Xenon",
      "hu": "A xenon",
      "by": "Periodic Videos, University of Nottingham",
      "y": 2008,
      "no": 1
     }
    ]
   },
   {
    "h": "#radon&view=hl&level=core",
    "en": "Radon hardly reacts, and yet it is the dangerous one, because its nucleus is unstable. It forms from the uranium that is present in small amounts in all rocks and soils, seeps out of the ground and can collect in cellars and badly aired rooms. You cannot see or smell it. When it decays, it leaves solid radioactive particles, and those that we breathe in can damage the lungs. According to the WHO it causes 3 to 14% of lung cancers, depending on the country, and smokers are at far greater risk.[1] It can be measured with a small, cheap detector, and better ventilation helps.[1]",
    "hu": "A radon alig reagál, mégis ő a veszélyes, mert az atommagja nem stabil. Abból az uránból keletkezik, amely kis mennyiségben minden kőzetben és talajban ott van; kiszivárog a földből, és összegyűlhet a pincékben és a rosszul szellőző helyiségekben. Nem látható, és nincs szaga. Bomlásakor szilárd, radioaktív részecskék maradnak utána, és amelyeket belélegzünk, azok károsíthatják a tüdőt. A WHO szerint országtól függően a tüdőrákok 3–14%-át okozza, és a dohányzók sokkal nagyobb veszélyben vannak.[1] Kicsi, olcsó detektorral mérhető, és a jobb szellőztetés segít.[1]",
    "src": [
     "https://www.who.int/news-room/fact-sheets/detail/radon-and-health"
    ]
   },
   {
    "h": "#oganesson&view=state&t=298&level=core",
    "en": "At the bottom stands element 118, oganesson. Only five atoms had been made by 2020, and the half-life of its confirmed isotope, oganesson-294, is less than a thousandth of a second.[1] Nobody has seen a visible amount, so all we have is calculation. It predicts that oganesson would be neither a gas nor truly noble: a solid that melts at around 50 °C.[1] In such a heavy atom the electrons move so fast that Einstein’s theory of relativity changes their behaviour, and the atoms attract each other more strongly.[1] The column of the table is a good guide, but at its lower end the pattern can break.",
    "hu": "Legalul a 118-as elem, az oganeszon áll. 2020-ig mindössze öt atomját állították elő, és a megerősített izotópja, az oganeszon-294 felezési ideje egy ezredmásodpercnél is rövidebb.[1] Látható mennyiségben senki sem látta, ezért csak számításaink vannak róla. Ezek szerint az oganeszon nem volna sem gáz, sem igazán nemes: szilárd anyag lenne, amely kb. 50 °C-on olvad.[1] Egy ilyen nehéz atomban az elektronok olyan gyorsan mozognak, hogy Einstein relativitáselmélete megváltoztatja a viselkedésüket, és az atomok erősebben vonzzák egymást.[1] A táblázat oszlopa jó útmutató, de az alsó végén a szabályosság megtörhet.",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7814676/"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why do the noble gases hardly react?",
     "hu": "Miért alig reagálnak a nemesgázok?"
    },
    "a": {
     "en": "Their outer electrons form an especially stable arrangement, and they hold their electrons tightly. Giving, taking or sharing electrons brings them little.",
     "hu": "A külső elektronjaik különösen stabil elrendezésben vannak, és erősen tartják az elektronjaikat. Elektron leadásával, felvételével vagy megosztásával keveset nyernek."
    }
   },
   {
    "q": {
     "en": "Why does xenon form compounds more easily than neon?",
     "hu": "Miért alkot könnyebben vegyületet a xenon, mint a neon?"
    },
    "a": {
     "en": "Its outer electrons are farther from the nucleus and easier to remove, so fluorine or oxygen can bind it.",
     "hu": "A külső elektronjai távolabb vannak a magtól, és könnyebb eltávolítani őket, ezért a fluor vagy az oxigén meg tudja kötni."
    }
   },
   {
    "q": {
     "en": "How did the density of nitrogen lead to argon?",
     "hu": "Hogyan vezetett a nitrogén sűrűsége az argonhoz?"
    },
    "a": {
     "en": "Nitrogen from the air was about half a per cent heavier than nitrogen from compounds: a heavier gas was mixed with it.",
     "hu": "A levegőből nyert nitrogén kb. fél százalékkal nehezebb volt, mint a vegyületekből előállított: egy nehezebb gáz keveredett bele."
    }
   },
   {
    "q": {
     "en": "Where does the helium in balloons come from?",
     "hu": "Honnan származik a léggömbökben lévő hélium?"
    },
    "a": {
     "en": "From natural gas. It formed underground from the alpha particles of uranium and thorium.",
     "hu": "A földgázból. A föld alatt keletkezett, az urán és a tórium alfa-részecskéiből."
    }
   }
  ]
 },
 {
  "id": "dmetals",
  "lv": 2,
  "th": "Families of elements",
  "en": "The transition metals: ten in a row",
  "hu": "Az átmenetifémek: tízen egy sorban",
  "pre": [
   "Acids, bases and the amphoteric staircase",
   "Who gives, who takes: the activity series",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#view=blk&level=core",
    "on": "Sc Ti V Cr Mn Fe Co Ni Cu Zn",
    "en": "In the middle of the table lie the metals we build with: iron, copper, nickel, chromium, zinc. This tour takes the first row of the d block, ten metals from scandium to zinc. In a museum they lie side by side in a case, and the label says “The ten transition metals”. Is the label right? It sounds like a simple question, yet chemists answer it in more than one way. First we look at what these metals have in common: their electrons, their size, their many oxidation states, their colours. Keep an eye on the two at the ends, scandium and zinc. At the end you write the label.",
    "hu": "A táblázat közepén vannak a fémek, amelyekből építkezünk: a vas, a réz, a nikkel, a króm, a cink. Ez a túra a d-mező első sorát járja végig, tíz fémet a szkandiumtól a cinkig. Egy múzeumban egymás mellett fekszenek a tárlóban, és a felirat ez: „A tíz átmenetifém”. Igaz a felirat? Egyszerű kérdésnek hangzik, a vegyészek mégis többféleképpen válaszolnak rá. Előbb megnézzük, mi közös ezekben a fémekben: az elektronjaik, a méretük, a sokféle oxidációs számuk, a színeik. Figyeld a két szélsőt, a szkandiumot és a cinket. A végén te írod meg a feliratot."
   },
   {
    "h": "#iron&view=blk&level=core",
    "en": "In a main group the new electrons go into the outer shell. Here they go one shell further in, into the 3d subshell, while outside mostly two 4s electrons remain. Chromium and copper have only one. So these neighbours look much alike from outside. There is one more rule: when such an atom becomes an ion, it loses the outer 4s electrons first and only then 3d electrons.[1] Iron, 3d⁶ 4s², becomes Fe²⁺ with 3d⁶ and Fe³⁺ with 3d⁵. In the figure, count the 3d electrons of the atoms, then switch to the ions.",
    "hu": "Egy főcsoportban az új elektronok a külső héjra kerülnek. Itt eggyel beljebb, a 3d alhéjra, kívül pedig többnyire két 4s elektron marad. A krómnak és a réznek csak egy van. Kívülről nézve tehát ezek a szomszédok nagyon hasonlók. Van még egy szabály: amikor egy ilyen atomból ion lesz, először a külső 4s elektronjait adja le, és csak utána a 3d elektronokat.[1] A vasból, 3d⁶ 4s², így lesz Fe²⁺ 3d⁶ és Fe³⁺ 3d⁵ elektronnal. Az ábrán számold meg az atomok 3d elektronjait, aztán válts az ionokra.",
    "fig": "dcount",
    "src": [
     "https://www.chemguide.co.uk/inorganic/transition/features.html"
    ]
   },
   {
    "h": "#nickel&view=rad&level=core",
    "en": "Because the inner 3d electrons shield the nucleus, the atoms shrink only slowly: from chromium to zinc the radius stays between 122 and 139 pm. Atoms of similar size can replace each other in a crystal. Take a 10-forint coin: 75% copper and 25% nickel.[1] It is an alloy in which nickel atoms sit in the places of copper atoms, and the two metals mix in any proportion.[2] Steel is iron with a little carbon; the small carbon atoms sit in the gaps and make it harder. With about 12% chromium a very thin layer of oxide covers the steel, and it becomes stainless.[3]",
    "hu": "Mivel a belső 3d elektronok árnyékolják a magot, az atomok csak lassan lesznek kisebbek: a krómtól a cinkig a sugár 122 és 139 pm között marad. A hasonló méretű atomok helyettesíthetik egymást a kristályban. Vegyél elő egy 10 forintost: 75% réz és 25% nikkel.[1] Olyan ötvözet, amelyben nikkelatomok ülnek a rézatomok helyén, és a két fém bármilyen arányban elegyedik.[2] Az acél vas egy kevés szénnel; a kis szénatomok a résekbe ülnek, és keményebbé teszik. Nagyjából 12% krómmal nagyon vékony oxidréteg borítja be az acélt, és rozsdamentes lesz.[3]",
    "fig": "dalloy",
    "src": [
     "https://en.numista.com/810",
     "https://www.doitpoms.ac.uk/tlplib/solid-solutions/intro.php",
     "https://www.phase-trans.msm.cam.ac.uk/2005/Stainless_steels/stainless.html"
    ]
   },
   {
    "h": "#view=mp&level=core",
    "en": "Most of these metals are hard and melt at high temperatures: vanadium and chromium near 2180 K, about 1900 °C. The reason is that not only the 4s but also 3d electrons take part in holding the metal together.[1] Calcium, just before them, has only its two 4s electrons and melts at 1115 K. Then look at the end of the row. In zinc the 3d subshell is full and lies deep, it hardly helps any more, and the metal melts at 693 K. Manganese, in the middle, is an exception with a complicated crystal structure. The density grows as well, from 3.0 g/cm³ for scandium to 9.0 for copper.",
    "hu": "Ezeknek a fémeknek a többsége kemény, és magas hőmérsékleten olvad: a vanádium és a króm 2180 K, azaz körülbelül 1900 °C közelében. Az ok az, hogy nemcsak a 4s, hanem 3d elektronok is részt vesznek a fém összetartásában.[1] A közvetlenül előttük álló kalciumnak csak a két 4s elektronja van erre, és 1115 K-en olvad. Nézd meg aztán a sor végét. A cinkben a 3d alhéj tele van, mélyen fekszik, alig segít már, és a fém 693 K-en olvad. Középen a mangán kivétel, bonyolult a kristályszerkezete. A sűrűség is nő: a szkandiumé 3,0 g/cm³, a rézé 9,0.",
    "fig": "dtrend",
    "src": [
     "https://www.chemguide.co.uk/atoms/bonding/metallic.html"
    ]
   },
   {
    "h": "#view=ox&level=core",
    "en": "Sodium is always +1 in its ordinary compounds. Iron can be +2 or +3, manganese anything up to +7. The 3d and 4s electrons are so close in energy that different numbers of them can take part in bonding. Up to manganese the highest state counts all of them: scandium +3, titanium +4, vanadium +5, chromium +6, manganese +7.[1] After that the nucleus holds the 3d electrons more and more tightly, and the high states become rare. Copper is mostly +2 or +1, zinc in practice only +2. The figure shows the common states: a hill with its top at manganese.",
    "hu": "A nátrium a szokásos vegyületeiben mindig +1. A vas +2 vagy +3 is lehet, a mangán bármi +7-ig. A 3d és a 4s elektronok energiája olyan közel van egymáshoz, hogy különböző számban vehetnek részt a kötésben. A mangánig a legnagyobb oxidációs szám mindet beszámítja: szkandium +3, titán +4, vanádium +5, króm +6, mangán +7.[1] Utána az atommag egyre erősebben tartja a 3d elektronokat, és a nagy oxidációs számok ritkák lesznek. A réz többnyire +2 vagy +1, a cink gyakorlatilag csak +2. Az ábrán a gyakori értékek láthatók: egy hegy, a csúcsán a mangánnal.",
    "fig": "dstates",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds"
    ]
   },
   {
    "h": "#copper&view=aq&level=core",
    "en": "Look at the ions in water. Many are coloured: Cu²⁺ is blue, Ni²⁺ green, Co²⁺ pink. Na⁺, Mg²⁺ and Al³⁺ are colourless. In the coloured ions the 3d subshell is only partly filled; light can lift a 3d electron to a slightly higher level, and the colour that is absorbed is missing from the light that passes through.[1] Now look at the ends of the row. Sc³⁺ has no 3d electron, Zn²⁺ has all ten: in the one there is nothing to lift, in the other no free place. Both are colourless. (The deep purple of permanganate arises in another way.) How this works is explained in the advanced tour on the colours of these ions.",
    "hu": "Nézd meg az ionokat vízben. Sokuk színes: a Cu²⁺ kék, a Ni²⁺ zöld, a Co²⁺ rózsaszín. A Na⁺, a Mg²⁺ és az Al³⁺ színtelen. A színes ionokban a 3d alhéj csak részben van betöltve; a fény kicsit magasabb szintre emelhet egy 3d elektront, és az elnyelt szín hiányzik az áthaladó fényből.[1] Most nézd a sor két végét. A Sc³⁺-nak egyetlen 3d elektronja sincs, a Zn²⁺-nak mind a tíz megvan: az egyikben nincs mit felemelni, a másikban nincs szabad hely. Mindkettő színtelen. (A permanganát mélylila színe másképp keletkezik.) A részleteket a haladó szintű túra mondja el ezeknek az ionoknak a színéről.",
    "src": [
     "https://www.chemguide.co.uk/inorganic/transition/features.html"
    ],
    "go": [
     [
      "ioncolours",
      "advanced tour on the colours of these ions",
      "haladó szintű túra"
     ]
    ]
   },
   {
    "h": "#vanadium&view=ox&level=core",
    "en": "A metal that easily changes its oxidation state can do a special job: it takes part in a reaction and comes out unchanged. That is a catalyst. Sulfuric acid needs SO₃, but SO₂ and oxygen react far too slowly by themselves. On vanadium(V) oxide the reaction takes two easier steps. SO₂ takes an oxygen, and vanadium falls from +5 to +4. Then oxygen from the air brings it back to +5.[1] Iron does such a job in making ammonia, nickel in hardening vegetable oils.[2] There the gases stick to the surface of the metal, and their bonds loosen.",
    "hu": "Az a fém, amelyik könnyen váltja az oxidációs számát, különleges munkára képes: részt vesz egy reakcióban, és a végén változatlanul kerül ki belőle. Ez a katalizátor. A kénsavhoz SO₃ kell, de a SO₂ és az oxigén magától túl lassan reagál. Vanádium(V)-oxidon a reakció két könnyebb lépésben megy végbe. A SO₂ elvisz egy oxigént, és a vanádium +5-ről +4-re kerül. Aztán a levegő oxigénje visszaviszi +5-re.[1] A vas az ammónia gyártásában, a nikkel a növényi olajok keményítésében végez ilyen munkát.[2] Ott a gázok a fém felületén kötődnek meg, és fellazulnak a kötéseik.",
    "fig": "dcycle",
    "src": [
     "https://www.chemguide.co.uk/inorganic/transition/vanadium.html",
     "https://www.chemguide.co.uk/inorganic/transition/features.html"
    ]
   },
   {
    "h": "#iron&view=mag&level=core",
    "en": "Alike does not mean the same. Of the ten metals only iron, cobalt and nickel are strongly attracted by a magnet at room temperature. (The 10-forint coin is not, although a quarter of it is nickel. Try it!) In dilute hydrochloric acid zinc and iron give off hydrogen; copper does not react. Iron rusts through, while chromium protects itself with its oxide. Titanium is light and strong enough for aircraft and for artificial hips. Copper conducts electricity better than any metal but silver. A family name says what the members share; it does not replace looking at each of them.",
    "hu": "A hasonló nem azt jelenti, hogy egyforma. A tíz fém közül szobahőmérsékleten csak a vasat, a kobaltot és a nikkelt vonzza erősen a mágnes. (A 10 forintost nem, pedig a negyede nikkel. Próbáld ki!) Híg sósavban a cinkből és a vasból hidrogén fejlődik; a réz nem reagál. A vas átrozsdásodik, a krómot megvédi a saját oxidja. A titán elég könnyű és erős repülőgépekhez és csípőprotézisekhez. A réz az ezüst kivételével minden fémnél jobban vezeti az áramot. A családnév megmondja, mi a közös a tagokban, de nem helyettesíti, hogy mindegyiket megnézd."
   },
   {
    "h": "#zinc&view=blk&level=core",
    "en": "Back to the label. The IUPAC Gold Book calls an element a transition element if its atom, or one of its positive ions, has an incomplete d subshell.[1] Test it in the figure. Scandium passes because of its atom, 3d¹. Copper passes because of its ion: the atom has 3d¹⁰, but Cu²⁺ has 3d⁹. Zinc has ten in both, so it does not pass. By this rule there are nine. But the word is used more widely too: often all elements of groups 3 to 12 are called transition elements,[2] and this page also gives zinc the colour of the transition metals. So the answer depends on the definition. What will your label say?",
    "hu": "Vissza a felirathoz. Az IUPAC Arany Könyve szerint átmeneti elem az, amelynek az atomjában vagy valamelyik pozitív ionjában nem teljes a d alhéj.[1] Próbáld ki az ábrán. A szkandium az atomja miatt felel meg: 3d¹. A réz az ionja miatt: az atomja 3d¹⁰, de a Cu²⁺ 3d⁹. A cinkben mindkettőben tíz van, tehát nem felel meg. E szerint kilencen vannak. A szót viszont tágabban is használják: gyakran a 3–12. csoport minden elemét átmeneti elemnek nevezik,[2] és ez az oldal is az átmenetifémek színét adja a cinknek. A válasz tehát a definíción múlik. Mi áll majd a te feliratodon?",
    "fig": "dcount",
    "src": [
     "https://old.goldbook.iupac.org/pdf/T06456.pdf",
     "https://pubs.rsc.org/en/content/articlepdf/2019/dt/c9dt00765b"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Iron is 3d⁶ 4s². How many 3d electrons does Fe³⁺ have, and which electrons left first?",
     "hu": "A vas 3d⁶ 4s². Hány 3d elektronja van a Fe³⁺-nak, és melyik elektronok távoztak először?"
    },
    "a": {
     "en": "Five. First the two 4s electrons leave, then one 3d electron.",
     "hu": "Öt. Először a két 4s elektron távozik, aztán egy 3d elektron."
    }
   },
   {
    "q": {
     "en": "Why can nickel and copper be mixed in any proportion?",
     "hu": "Miért elegyíthető a nikkel és a réz bármilyen arányban?"
    },
    "a": {
     "en": "Their atoms are nearly the same size and both metals have the same crystal structure, so one atom can take the place of the other.",
     "hu": "Az atomjaik majdnem egyforma nagyok, és a két fém kristályszerkezete azonos, ezért az egyik atom a másik helyére kerülhet."
    }
   },
   {
    "q": {
     "en": "Zinc sulfate solution is colourless, copper(II) sulfate solution blue. What is the reason?",
     "hu": "A cink-szulfát oldata színtelen, a réz(II)-szulfáté kék. Mi az oka?"
    },
    "a": {
     "en": "The 3d subshell of Zn²⁺ is full, so no 3d electron can move to a higher 3d level. Cu²⁺ has nine 3d electrons and one free place, and it absorbs part of the visible light.",
     "hu": "A Zn²⁺ 3d alhéja tele van, így egyetlen 3d elektron sem léphet magasabb 3d szintre. A Cu²⁺-nak kilenc 3d elektronja és egy szabad helye van, és elnyeli a látható fény egy részét."
    }
   },
   {
    "q": {
     "en": "In making SO₃ vanadium goes from +5 to +4. What must still happen, so that we may call its oxide a catalyst?",
     "hu": "A SO₃ gyártásakor a vanádium +5-ről +4-re kerül. Minek kell még történnie, hogy az oxidját katalizátornak hívhassuk?"
    },
    "a": {
     "en": "Oxygen has to bring it back to +5. A catalyst is there again at the end, ready for the next round.",
     "hu": "Az oxigénnek vissza kell vinnie +5-re. A katalizátor a végén újra ott van, készen a következő körre."
    }
   },
   {
    "q": {
     "en": "Someone says: “Zinc is not a transition metal.” Is that right?",
     "hu": "Valaki azt mondja: „A cink nem átmenetifém.” Igaza van?"
    },
    "a": {
     "en": "By the definition of the Gold Book, yes: both Zn and Zn²⁺ have a full 3d subshell. By the definition that counts groups 3 to 12, no. One has to say which definition is meant.",
     "hu": "Az Arany Könyv definíciója szerint igen: a Zn és a Zn²⁺ 3d alhéja is tele van. Aszerint, amelyik a 3–12. csoportot számítja ide, nem. Meg kell mondani, melyik definícióra gondolunk."
    }
   }
  ]
 },
 {
  "id": "colours",
  "lv": 2,
  "th": "Light, nucleus, history",
  "en": "Colours in the chemistry of the elements",
  "hu": "Színek az elemek kémiájában",
  "pre": [
   "How we came to know the atom",
   "Ions: atoms with a charge"
  ],
  "steps": [
   {
    "h": "#copper&view=look&t=298&level=core",
    "en": "Colour starts with light. White light is a mix of all colours; a substance looks coloured when it absorbs part of that light, and we see what is left. In metals the free electrons reflect almost all visible light about equally, so most metals look silvery grey. Copper and gold are the exceptions: they absorb part of the blue and green light, so the light they reflect is reddish or yellow.[1] Caesium is pale gold for a similar reason. Osmium is the opposite case: it has a bluish tint,[2] because it reflects less red and orange light than blue. Gold's colour is fully explained only at the expert level, in the tour on heavy atoms.",
    "hu": "A szín a fénnyel kezdődik. A fehér fény az összes szín keveréke; egy anyag akkor színes, ha ennek egy részét elnyeli, és mi a maradékot látjuk. A fémekben a szabad elektronok a látható fény szinte minden színét egyformán visszaverik, ezért a legtöbb fém ezüstösszürke. Kivétel a réz és az arany: a kék és a zöld fény egy részét elnyelik, így a visszavert fény vöröses, illetve sárga.[1] A cézium hasonló okból halvány aranyszínű. Az ozmium fordított eset: kékes árnyalatú,[2] mert a vörös és a narancs fényből kevesebbet ver vissza, mint a kékből. Az arany színét teljesen csak a profi szinten, a nehéz atomokról szóló túrában magyarázzuk meg.",
    "src": [
     "https://www.webexhibits.org/causesofcolor/9.html",
     "https://winter.group.shef.ac.uk/webelements/osmium/"
    ],
    "go": [
     [
      "relativity",
      "tour on heavy atoms",
      "nehéz atomokról szóló túrában"
     ]
    ]
   },
   {
    "h": "#bromine&view=look&t=298&level=core",
    "en": "In nonmetals the electrons are held in bonds, and absorbing light lifts one of them to a higher energy level. Down the halogen group the molecules get larger and this step needs less energy,[1] so the absorbed light moves from the violet end towards green, and the colour we see deepens: fluorine is pale yellow, chlorine yellow-green, bromine a red-brown liquid, and iodine violet-black crystals that give off violet vapour. Sulfur, another nonmetal, is bright yellow.[2]",
    "hu": "A nemfémekben az elektronok kötésekben vannak, és a fény elnyelésekor egyikük magasabb energiaszintre lép. A halogének csoportjában lefelé haladva a molekulák nagyobbak, és ehhez a lépéshez kevesebb energia kell,[1] ezért az elnyelt fény az ibolya végtől a zöld felé tolódik, a látott szín pedig mélyül: a fluor halványsárga, a klór sárgászöld, a bróm vörösbarna folyadék, a jód ibolyásfekete kristály, amelyből ibolyaszínű gőz száll fel. A kén, egy másik nemfém, élénksárga.[2]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/2_p-Block_Elements/Group_17%3A_The_Halogens/0Group_17%3A_Physical_Properties_of_the_Halogens",
     "https://www.chm.bris.ac.uk/motm/S8/s8h.htm"
    ]
   },
   {
    "h": "#oxygen&view=look&t=77&level=core",
    "en": "Cooled to −196 °C, the temperature of liquid nitrogen, most gases become liquids or solids. Liquid nitrogen is as clear as water, but liquid oxygen is pale blue: pairs of O₂ molecules that collide in the liquid absorb some yellow and red light together, and we see the blue that is left.[1] Fluorine is a bright yellow liquid. Frozen radon glows by its own radiation; the advanced tour “Light from heat and radiation” tells how.",
    "hu": "−196 °C-ra, a folyékony nitrogén hőmérsékletére hűtve a legtöbb gáz folyadékká vagy szilárd anyaggá válik. A folyékony nitrogén olyan átlátszó, mint a víz, a folyékony oxigén viszont halványkék: a folyadékban egymásnak ütköző O₂-molekulapárok együtt nyelnek el valamennyi sárga és vörös fényt, és mi a megmaradó kéket látjuk.[1] A fluor élénksárga folyadék. A megfagyott radon saját sugárzásától világít; hogy miért, arról a haladó szintű „Fény hőből és sugárzásból” túra szól.",
    "src": [
     "https://thesis.caltech.edu/9567/"
    ],
    "go": [
     [
      "light",
      "Light from heat and radiation",
      "Fény hőből és sugárzásból"
     ]
    ]
   },
   {
    "h": "#sulfur&view=look&t=480&level=core",
    "en": "The colour can change inside one phase when the structure changes. Sulfur melts at about 115 °C into a runny pale yellow liquid of S₈ rings. Above 159 °C the rings open and join into long chains: the melt grows about two thousand times thicker and turns dark red.[1] Drag the temperature slider between 390 and 540 K to watch it.",
    "hu": "A szín egy halmazállapoton belül is változhat, ha a szerkezet megváltozik. A kén kb. 115 °C-on híg, halványsárga folyadékká olvad, amely S₈-gyűrűkből áll. 159 °C fölött a gyűrűk felnyílnak, és hosszú láncokká kapcsolódnak: az olvadék nagyjából kétezerszer sűrűbben folyó lesz, és sötétvörösre színeződik.[1] Húzd a hőmérséklet-csúszkát 390 és 540 K között, és figyeld.",
    "src": [
     "https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch10/group6.php"
    ]
   },
   {
    "h": "#sodium&view=flame&level=core",
    "en": "In a flame it works the other way round: atoms give light out instead of absorbing it. The heat lifts an electron to a higher energy level; when it falls back, the atom sends out light of one exact energy, and so of one exact colour. Each element has its own set of these lines, so the colour of a flame can show which metal is in a sample.[1] Sodium's yellow, at 589 nm, is so strong that a trace of sodium hides the other colours.[2]",
    "hu": "A lángban fordítva történik: az atomok nem elnyelik, hanem kibocsátják a fényt. A hő egy elektront magasabb energiaszintre emel; amikor visszaesik, az atom pontosan meghatározott energiájú, vagyis pontosan meghatározott színű fényt sugároz ki. Minden elemnek megvannak a saját vonalai, ezért a láng színe elárulja, melyik fém van a mintában.[1] A nátrium 589 nm-es sárga fénye olyan erős, hogy már nyomnyi nátrium is elnyomja a többi színt.[2]",
    "src": [
     "https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article",
     "https://www.soinc.org/sites/default/files/uploaded_files/flametest.pdf"
    ],
    "fig": "spectrum"
   },
   {
    "h": "#potassium&view=flame&level=core",
    "en": "Potassium colours the flame lilac; through cobalt-blue glass, which holds back sodium's yellow, it can be seen even beside sodium.[1] Lithium and strontium give crimson, calcium brick red, barium pale green, and copper green, or blue with chloride.[2] Some of these colours come from small molecules formed in the flame, such as CaOH or CuCl, not from free atoms. Fireworks use the same chemistry: strontium for red, barium for green, sodium for yellow and copper for blue.",
    "hu": "A kálium fakóibolyára festi a lángot; kobaltkék üvegen át, amely visszatartja a nátrium sárgáját, nátrium mellett is látható.[1] A lítium és a stroncium kárminvörös, a kalcium téglavörös, a bárium fakózöld, a réz zöld, kloriddal kék lángot ad.[2] E színek egy részét nem szabad atomok, hanem a lángban képződő kis molekulák, például a CaOH vagy a CuCl adják. A tűzijáték ugyanezt használja: vöröshöz stronciumot, zöldhöz báriumot, sárgához nátriumot, kékhez rezet.",
    "src": [
     "https://chem.libretexts.org/Courses/Hope_College/General_Chemistry_Labs/Pre-Lab_Materials/Flame_Test",
     "https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article"
    ]
   },
   {
    "h": "#copper&view=aq&level=core",
    "en": "In water we are back to absorbed light. Copper(II) ions absorb the orange and red part of white light, so copper(II) sulfate solution looks blue.[1] Many ions of the transition metals are coloured, while the ions of the main groups, such as Na⁺, Mg²⁺, Al³⁺ and Cl⁻, are colourless.[1] The reason lies in their inner electrons; the advanced tour “Colours of transition-metal ions” explains it.",
    "hu": "Vízben ismét az elnyelt fény számít. A réz(II)-ionok a fehér fény narancs és vörös részét nyelik el, ezért a réz(II)-szulfát oldata kéknek látszik.[1] Sok átmenetifém-ion színes, a főcsoportok ionjai, például a Na⁺, a Mg²⁺, az Al³⁺ és a Cl⁻ viszont színtelenek.[1] Az ok a belső elektronjaikban rejlik; a haladó szintű „Az átmenetifémek ionjainak színe” túra magyarázza meg.",
    "src": [
     "https://chemguide.co.uk/inorganic/complexions/colour.html"
    ],
    "fig": "cuband",
    "go": [
     [
      "ioncolours",
      "Colours of transition-metal ions",
      "Az átmenetifémek ionjainak színe"
     ]
    ]
   },
   {
    "h": "#iron&view=aq&level=core",
    "en": "The colour depends on the charge of the ion and on what surrounds it. Solutions of Fe²⁺ are pale green and those of Fe³⁺ usually yellow-brown,[1] so a fresh iron(II) solution slowly turns yellow-brown in air, as oxygen takes an electron from each Fe²⁺. Co²⁺ is pink in water but turns blue in concentrated hydrochloric acid, where chloride ions take the place of water.[2] Silica gel drying agent with a cobalt indicator shows a similar change: blue when dry, pink when it has taken up water.[2]",
    "hu": "A szín függ az ion töltésétől és attól is, mi veszi körül. A Fe²⁺ oldata fakózöld, a Fe³⁺-é többnyire sárgásbarna,[1] ezért egy frissen készült vas(II)-oldat levegőn lassan sárgásbarnává válik, ahogy az oxigén egy-egy elektront vesz el a Fe²⁺-ionoktól. A Co²⁺ vízben rózsaszín, tömény sósavban viszont kék lesz, mert ott kloridionok lépnek a vízmolekulák helyére.[2] A kobaltos jelzőanyagot tartalmazó szilikagél szárítószer hasonlóan változik: szárazon kék, vizet felvéve rózsaszín.[2]",
    "src": [
     "https://filestore.aqa.org.uk/resources/chemistry/AQA-7405-REACTIONS-OF-METAL-IONS.PDF",
     "https://edu.rsc.org/experiments/the-equilibrium-between-two-coloured-cobalt-species/1.article"
    ]
   },
   {
    "h": "#manganese&view=aq&level=core",
    "en": "Ions made of several atoms can have strong colours too. Permanganate, MnO₄⁻, is deep purple: a few grains colour a whole beaker. Dichromate, Cr₂O₇²⁻, is orange and chromate, CrO₄²⁻, yellow;[1] compounds of chromium(VI) are poisonous and cause cancer,[2] so they are avoided in schools today.",
    "hu": "Több atomból álló ionoknak is lehet erős színük. A permanganát, MnO₄⁻, mélylila: néhány szemcséje egy egész főzőpoharat megfest. A dikromát, Cr₂O₇²⁻, narancssárga, a kromát, CrO₄²⁻, sárga;[1] a króm(VI) vegyületei mérgezők és rákkeltők,[2] ezért az iskolákban ma már kerülik őket.",
    "src": [
     "https://chemguide.co.uk/inorganic/transition/chromium.html",
     "https://www.niehs.nih.gov/health/topics/agents/hex-chromium"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Copper(II) sulfate solution looks blue. What happens to the orange and red light?",
     "hu": "A réz(II)-szulfát oldata kéknek látszik. Mi történik a narancs és a vörös fénnyel?"
    },
    "a": {
     "en": "The copper ions absorb it, and we see what is left.",
     "hu": "A rézionok elnyelik, és mi a maradékot látjuk."
    }
   },
   {
    "q": {
     "en": "How can you see potassium's flame colour when sodium is also present?",
     "hu": "Hogyan látható a kálium lángfestése, ha nátrium is van a mintában?"
    },
    "a": {
     "en": "Look through cobalt-blue glass: it holds back sodium's yellow and lets potassium's lilac through.",
     "hu": "Kobaltkék üvegen át kell nézni: visszatartja a nátrium sárgáját, a kálium fakóibolya fényét pedig átengedi."
    }
   },
   {
    "q": {
     "en": "How does a flame colour differ from the colour of a solution?",
     "hu": "Miben különbözik a lángfestés a színes oldatok színétől?"
    },
    "a": {
     "en": "In a flame, hot atoms and small molecules give out light at the energies of their electron jumps. A solution absorbs part of white light, and we see the rest.",
     "hu": "A lángban a forró atomok és kis molekulák kibocsátják a fényt, elektronugrásaik energiáján. Az oldat a fehér fény egy részét elnyeli, és mi a maradékot látjuk."
    }
   },
   {
    "q": {
     "en": "Which are usually coloured, the ions of the main groups or of the transition metals?",
     "hu": "Melyek színesek többnyire, a főcsoportok vagy az átmenetifémek ionjai?"
    },
    "a": {
     "en": "Those of the transition metals, such as Cu²⁺, Fe³⁺ or Co²⁺.",
     "hu": "Az átmenetifémeké, például a Cu²⁺, a Fe³⁺ vagy a Co²⁺."
    }
   }
  ]
 },
 {
  "id": "isotopes",
  "lv": 2,
  "th": "Light, nucleus, history",
  "en": "Isotopes and radioactivity",
  "hu": "Izotópok és radioaktivitás",
  "pre": [
   "What is an atom like?"
  ],
  "steps": [
   {
    "h": "#carbon&view=iso&level=core",
    "en": "All atoms of one element have the same number of protons, but the number of neutrons can differ. These versions are called isotopes, and they are named by their mass number, protons plus neutrons. Carbon has two stable isotopes, carbon-12 and carbon-13,[1] and many radioactive ones, such as carbon-14.",
    "hu": "Egy elem minden atomjában ugyanannyi proton van, a neutronok száma viszont eltérhet. Ezeket a változatokat izotópoknak hívjuk, és a tömegszámukkal, a protonok és neutronok összegével nevezzük meg őket. A szénnek két stabil izotópja van, a szén-12 és a szén-13,[1] és sok radioaktív is, például a szén-14.",
    "src": [
     "https://ciaaw.org/carbon.htm"
    ]
   },
   {
    "h": "#view=iso&level=core",
    "en": "Coloured by the number of stable isotopes. Tin has the most, ten.[1] Elements with an even atomic number tend to have far more than their odd neighbours, because protons and neutrons are most stable in pairs.[2]",
    "hu": "A stabil izotópok száma szerint színezve. Az ónnak van a legtöbb, tíz.[1] A páros rendszámú elemeknek általában sokkal több van, mint páratlan szomszédaiknak, mert a protonok és a neutronok párban a legstabilabbak.[2]",
    "src": [
     "https://ciaaw.org/tin.htm",
     "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability"
    ]
   },
   {
    "h": "#view=hl&level=core",
    "en": "A radioactive nucleus changes by itself, often into the nucleus of another element. Its half-life is the time after which half of the nuclei in a large sample have decayed.[1] 80 elements have at least one stable isotope, and lead is the heaviest of them.[2] Technetium and promethium have none: even technetium's longest-lived isotope has a half-life of only about 4 million years.[3]",
    "hu": "A radioaktív atommag magától átalakul, gyakran egy másik elem atommagjává. A felezési idő az az idő, amely alatt egy nagy minta atommagjainak fele elbomlik.[1] 80 elemnek van legalább egy stabil izotópja, közülük az ólom a legnehezebb.[2] A technéciumnak és a prométiumnak nincs: a technécium leghosszabb életű izotópjának felezési ideje is csak nagyjából 4 millió év.[3]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay",
     "https://www.sciencenews.org/article/not-even-bismuth-209-lasts-forever",
     "https://ciaaw.org/radioactive-elements.htm"
    ],
    "fig": "hundredn"
   },
   {
    "h": "#uranium&view=hl&level=core",
    "en": "Uranium-238 has a half-life of 4.5 billion years,[1] about the age of the Earth, so roughly half of what the Earth started with is still here. Its slow decay helps keep the inside of the Earth hot.[2]",
    "hu": "Az urán-238 felezési ideje 4,5 milliárd év,[1] nagyjából a Föld kora, ezért a Föld eredeti készletének körülbelül fele még megvan. Lassú bomlása segít melegen tartani a Föld belsejét.[2]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay",
     "https://newscenter.lbl.gov/2011/07/17/kamland-geoneutrinos/"
    ]
   },
   {
    "h": "#uranium&view=iso&level=core&isotope=238",
    "en": "Two kinds of decay are the most common. In α decay the nucleus throws out two protons and two neutrons together: the atomic number falls by two, the mass number by four.[1] So uranium-238 becomes thorium-234. In β⁻ decay a neutron turns into a proton and an electron flies out, with a particle that is very hard to detect, an antineutrino: the atomic number rises by one, the mass number stays. So carbon-14 becomes nitrogen-14.[2]",
    "hu": "Kétféle bomlás a leggyakoribb. Alfa-bomláskor az atommag két protont és két neutront lök ki egyszerre: a rendszám kettővel, a tömegszám néggyel csökken.[1] Így lesz az urán-238-ból tórium-234. Béta-mínusz bomláskor egy neutron protonná alakul, és kirepül egy elektron meg egy nagyon nehezen észlelhető részecske, az antineutrínó: a rendszám eggyel nő, a tömegszám nem változik. Így lesz a szén-14-ből nitrogén-14.[2]",
    "sec": "iso",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay",
     "https://education.jlab.org/glossary/betadecay.html"
    ],
    "fig": "decays"
   },
   {
    "h": "#carbon&view=iso&level=core&isotope=14",
    "en": "Carbon-14 is made in the air by cosmic rays and taken up by every living thing. After death no new carbon comes in, and the carbon-14 decays with a half-life of about 5,700 years. Measuring what is left dates wood, bone and cloth up to about 50,000 years old.[1]",
    "hu": "A szén-14 a levegőben keletkezik a kozmikus sugárzás hatására, és minden élőlény felveszi. A halál után nem jön új szén, a szén-14 pedig nagyjából 5700 éves felezési idővel elbomlik. A megmaradt mennyiség méréséből nagyjából 50 000 éves korig megállapítható a fa, a csont és a textil kora.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What is the difference between carbon-12 and carbon-14?",
     "hu": "Mi a különbség a szén-12 és a szén-14 között?"
    },
    "a": {
     "en": "Carbon-14 has two more neutrons: 8 instead of 6. Both have 6 protons.",
     "hu": "A szén-14-ben két neutronnal több van: 6 helyett 8. Mindkettőben 6 proton van."
    }
   },
   {
    "q": {
     "en": "How much of a sample of carbon-14 is left after about 11,400 years?",
     "hu": "Mennyi marad egy szén-14-mintából nagyjából 11 400 év után?"
    },
    "a": {
     "en": "About a quarter: two half-lives have passed, and each halves what is left.",
     "hu": "Nagyjából a negyede: két felezési idő telt el, és mindegyik megfelezi a maradékot."
    }
   },
   {
    "q": {
     "en": "Why is there still uranium in the Earth, but hardly any technetium?",
     "hu": "Miért van még urán a Földben, technécium viszont szinte egyáltalán nincs?"
    },
    "a": {
     "en": "Uranium-238 has a half-life of about 4.5 billion years, about the age of the Earth, so roughly half of the original is still here. For technetium, over a thousand of even its longest half-lives have passed since the Earth formed, so what it started with is gone.",
     "hu": "Az urán-238 felezési ideje nagyjából 4,5 milliárd év, körülbelül a Föld kora, így az eredeti mennyiség nagyjából fele még megvan. A technéciumnál a Föld kialakulása óta még a leghosszabb felezési idejéből is több mint ezer telt el, ezért ami kezdetben volt belőle, eltűnt."
    }
   },
   {
    "q": {
     "en": "Radium-226 gives off an α particle. What does it become?",
     "hu": "A rádium-226 alfa-részecskét bocsát ki. Mi lesz belőle?"
    },
    "a": {
     "en": "Radon-222: two protons fewer (88 → 86) and four nucleons fewer (226 → 222).",
     "hu": "Radon-222: két protonnal kevesebb (88 → 86) és négy nukleonnal kevesebb (226 → 222)."
    }
   }
  ]
 },
 {
  "id": "weights",
  "lv": 2,
  "th": "Light, nucleus, history",
  "en": "Atoms on the scales: how do we know water is H₂O?",
  "hu": "Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?",
  "pre": [
   "What happens in a chemical reaction?"
  ],
  "steps": [
   {
    "h": "#oxygen&view=mass&level=core",
    "en": "Split 9 grams of water into its elements, and you always get 8 grams of oxygen and 1 gram of hydrogen (rounded).[1] That is a measurement. But it does not yet tell how heavy an oxygen atom is. If water is HO, it is 8 times as heavy as a hydrogen atom. If it is H₂O, 16 times, because the 1 gram of hydrogen then holds twice as many atoms as the 8 grams of oxygen. One measurement, two unknowns: the weight of the atom and the formula. This tour tells how chemists found both.",
    "hu": "Ha 9 gramm vizet elemeire bontasz, mindig 8 gramm oxigént és 1 gramm hidrogént kapsz (kerekítve).[1] Ez mérés. De ebből még nem tudod, milyen nehéz egy oxigénatom. Ha a víz HO, akkor 8-szor olyan nehéz, mint egy hidrogénatom. Ha H₂O, akkor 16-szor, mert az 1 gramm hidrogénben kétszer annyi atom van, mint a 8 gramm oxigénben. Egy mérés, két ismeretlen: az atomtömeg és a képlet. Ez a túra azt meséli el, hogyan találták meg a vegyészek mind a kettőt.",
    "src": [
     "https://hydrogen.atomistry.com/history_weight_of_hydrogen.html"
    ],
    "fig": "hform"
   },
   {
    "h": "#copper&view=mass&level=core",
    "en": "How were these 8 grams and 1 gram measured? Hydrogen is so light that it is hard to weigh, so in 1819 Jöns Jacob Berzelius and Pierre Louis Dulong went round it. They weighed black copper oxide, heated it red-hot and led hydrogen over it. The hydrogen took the oxygen away as water, and copper was left. What the oxide had lost was the oxygen. They weighed the water too: what it weighed beyond the oxygen was the hydrogen.[1] More hydrogen may flow through than is needed, because only the part that turned into water is counted.",
    "hu": "Hogyan mérték meg ezt a 8 grammot és 1 grammot? A hidrogén olyan könnyű, hogy nehéz lemérni, ezért Jöns Jacob Berzelius és Pierre Louis Dulong 1819-ben kikerülte ezt. Lemértek egy adag fekete réz-oxidot, vörösizzásig hevítették, és hidrogént vezettek át rajta. A hidrogén víz alakjában elvitte az oxigént, és réz maradt. Amennyivel az oxid könnyebb lett, annyi volt az oxigén. A vizet is lemérték: ami az oxigénen felül volt benne, az a hidrogén.[1] Nem baj, ha a kelleténél több hidrogén áramlik át, mert csak az számít, amelyikből víz lett.",
    "src": [
     "https://hydrogen.atomistry.com/history_weight_of_hydrogen.html"
    ],
    "fig": "cuox"
   },
   {
    "h": "#nitrogen&view=mass&level=core",
    "en": "For the formula John Dalton chose a rule in the early 1800s: if only one compound of two elements is known, count one atom of each.[1] So water became HO and ammonia NH. This made the atomic weights wrong as well. Ammonia holds 14 grams of nitrogen for every 3 grams of hydrogen. If it were NH, a nitrogen atom would weigh 14 ÷ 3 ≈ 4.7 times as much as a hydrogen atom. Today we know it is 14 times, because the formula is NH₃. Better scales do not help here. Something was needed that counts particles instead of weighing them.",
    "hu": "A képlethez John Dalton az 1800-as évek elején egy szabályt választott: ha két elemnek csak egy vegyülete ismert, mindegyikből egy atomot számolunk.[1] A víz így HO lett, az ammónia NH. Ettől az atomtömegek is rosszak lettek. Az ammóniában 14 gramm nitrogénre 3 gramm hidrogén jut. Ha NH volna, a nitrogénatom 14 ÷ 3 ≈ 4,7-szer lenne olyan nehéz, mint a hidrogénatom. Ma tudjuk, hogy 14-szer, mert a képlet NH₃. Ezen pontosabb mérleg sem segít. Olyasmi kellett, ami nem méri, hanem számolja a részecskéket.",
    "src": [
     "https://chimia.ch/chimia/article/download/2021_1052/37/10594"
    ]
   },
   {
    "h": "#hydrogen&view=state&level=core",
    "en": "The clue was the volume of gases. But how do you hit the exact ratio, so that no hydrogen or oxygen is left over? You do not have to. In 1805 Alexander von Humboldt and Joseph Louis Gay-Lussac took too much of one gas on purpose. A spark exploded the mixture, the water condensed and took up hardly any room, and they measured the gas that was left. From 100 parts of oxygen and 300 of hydrogen, 101.3 parts remained, hydrogen. From 200 and 200, 101.7 remained, oxygen.[1] From both sides the answer is the same: 100 parts of oxygen use up 200 of hydrogen, once a trace of nitrogen in the gases is allowed for. (This mixture explodes violently: never try it at home or without a teacher!)",
    "hu": "A nyom a gázok térfogata volt. De hogyan találod el a pontos arányt, hogy se hidrogén, se oxigén ne maradjon? Nem kell eltalálni. Alexander von Humboldt és Joseph Louis Gay-Lussac 1805-ben szándékosan vett túl sokat az egyik gázból. Az elegyet szikra robbantotta fel, a víz lecsapódott, és alig foglalt helyet, a megmaradt gázt pedig megmérték. 100 rész oxigénből és 300 rész hidrogénből 101,3 rész maradt, hidrogén. 200 és 200 részből 101,7 maradt, oxigén.[1] Mindkét oldalról ugyanaz jön ki: 100 rész oxigén 200 rész hidrogént fogyaszt el, ha a gázokban lévő kevés nitrogént is beszámítjuk. (Ez az elegy hevesen robban: otthon vagy tanár nélkül soha ne próbáld ki!)",
    "src": [
     "https://humboldt.unibe.ch/text/1805-Experiences_sur_les-4-neu/text?norm"
    ],
    "fig": "eudio"
   },
   {
    "h": "#nitrogen&view=state&level=core",
    "en": "Is only water so tidy? In 1809 Gay-Lussac published the numbers for other gases. Ammonia was split into its elements by electric sparks, which nearly doubled its volume;[1] the mixture held 3 parts of hydrogen for 1 of nitrogen.[2] Carbon monoxide burns with half its volume of oxygen, and the carbon dioxide takes up as much room as the carbon monoxide did.[2] Two parts of nitrogen monoxide hold one part of nitrogen and one of oxygen.[2] Always small whole numbers. In the masses, 8 to 1 or 14 to 3, no such simple rule can be seen.",
    "hu": "Csak a víz ilyen szabályos? Gay-Lussac 1809-ben más gázok számait is közölte. Az ammóniát elektromos szikrákkal bontották elemeire, és a térfogata ettől majdnem a kétszeresére nőtt;[1] az elegyben 1 rész nitrogénre 3 rész hidrogén jutott.[2] A szén-monoxid fele annyi térfogatú oxigénnel ég el, és a szén-dioxid ugyanakkora helyet foglal el, mint előtte a szén-monoxid.[2] Két rész nitrogén-monoxidban egy rész nitrogén és egy rész oxigén van.[2] Mindig kis egész számok. A tömegeknél, a 8 : 1-nél vagy a 14 : 3-nál, ilyen egyszerű szabály nem látszik.",
    "src": [
     "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-107275/",
     "https://web.lemoyne.edu/Giunta/EA/GAYLUSSACann.HTML"
    ]
   },
   {
    "h": "#chlorine&view=state&level=core",
    "en": "In 1811 Amedeo Avogadro linked volumes to particles: at the same temperature and pressure, equal volumes of gases hold equal numbers of molecules.[1] Then the ratio of the volumes is the ratio of the molecules. One volume of nitrogen gives two volumes of ammonia, so every nitrogen molecule must split in two:[1] it consists of at least two atoms, N₂. In the same way we get H₂, O₂ and Cl₂. Now the formulas can be read off the volumes: H₂O, NH₃, HCl, CO₂. Try each of them with the buttons and count the atoms.",
    "hu": "Amedeo Avogadro 1811-ben kötötte össze a térfogatot a részecskékkel: azonos hőmérsékleten és nyomáson egyforma térfogatú gázokban ugyanannyi molekula van.[1] Akkor a térfogatok aránya egyben a molekulák aránya. Egy térfogat nitrogénből két térfogat ammónia lesz, tehát minden nitrogénmolekulának ketté kell válnia:[1] legalább két atomból áll, N₂. Ugyanígy adódik a H₂, az O₂ és a Cl₂. A térfogatokból most már leolvasható a képlet: H₂O, NH₃, HCl, CO₂. Nézd végig őket a gombokkal, és számold meg az atomokat.",
    "src": [
     "https://web.lemoyne.edu/GIUNTA/avogadro.html"
    ],
    "fig": "gvol"
   },
   {
    "h": "#carbon&view=mass&level=core",
    "en": "But why not H₄ instead of H₂? In 1858 Stanislao Cannizzaro answered by comparing many compounds. If equal volumes hold equal numbers of molecules, weigh the same glass bulb filled with one gas after another: the masses compare the molecules. Liquids are turned into vapour in the bulb first, as Jean-Baptiste Dumas did from 1826.[1] Analysis then tells how much of this is carbon. With the hydrogen atom as 1, it is 12, 24, 36 or 48: never less than 12, and always a whole multiple of it.[2] This smallest portion is the atom. For hydrogen the smallest portion is half of the H₂ molecule.",
    "hu": "De miért H₂ és nem H₄? Stanislao Cannizzaro 1858-ban sok vegyület összehasonlításával felelt. Ha egyforma térfogatban ugyanannyi molekula van, mérd le ugyanazt az üveggömböt sorra más-más gázzal töltve: a tömegek a molekulákat hasonlítják össze. A folyadékot előbb gőzzé kell alakítani a gömbben, ahogy Jean-Baptiste Dumas tette 1826-tól.[1] Az elemzésből kiderül, mennyi ebből a szén. Ha a hidrogénatom 1, akkor 12, 24, 36 vagy 48: sosem kevesebb 12-nél, és mindig annak egész számú többszöröse.[2] Ez a legkisebb adag az atom. A hidrogénnél a legkisebb adag a H₂-molekula fele.",
    "src": [
     "https://www.chemistryworld.com/opinion/classic-kit-victor-meyers-apparatus/3004947.article",
     "https://www.chemteam.info/Chem-History/Cannizzaro.html"
    ],
    "fig": "cshare"
   },
   {
    "h": "#copper&view=mass&level=core",
    "en": "Metals are harder: copper oxide does not turn into a gas. In the black oxide, 4 grams of copper go with 1 gram of oxygen (rounded). If it is CuO, copper weighs 64; if it is CuO₂, about 127. In 1819 Pierre Louis Dulong and Alexis Petit found a handhold: take the heat that warms 1 gram of a solid element by 1 °C and multiply it by the atomic weight, and nearly the same number comes out for most metals.[1] With 64 copper fits in, with 127 it would be twice as much. So it is CuO, and the red oxide, with 8 grams of copper for 1 gram of oxygen, is Cu₂O. This is a rule of thumb; carbon, for one, does not obey it.",
    "hu": "A fémekkel nehezebb: a réz-oxidból nem lesz gáz. A fekete oxidban 4 gramm rézre 1 gramm oxigén jut (kerekítve). Ha CuO, a réz atomtömege 64; ha CuO₂, akkor nagyjából 127. Pierre Louis Dulong és Alexis Petit 1819-ben talált egy fogódzót: vedd azt a hőt, amely egy szilárd elem 1 grammját 1 °C-kal melegíti, szorozd meg az atomtömeggel, és a legtöbb fémnél majdnem ugyanaz a szám jön ki.[1] A réz 64-gyel beleillik a sorba, 127-tel kétszer akkora volna. Tehát CuO, a vörös oxid pedig, amelyben 8 gramm réz jut 1 gramm oxigénre, Cu₂O. Ez ökölszabály; a szén például nem követi.",
    "src": [
     "https://web.lemoyne.edu/Giunta/petit.html"
    ],
    "fig": "heatm"
   },
   {
    "h": "#view=mass&level=core",
    "en": "No single measurement was proof. What convinced the chemists was that masses, gas volumes, vapour densities and the heat of metals all led to the same atomic weights. Cannizzaro’s paper was handed out at a congress in Karlsruhe in 1860, and it opened the way to the table of the elements:[1] the tour “How the periodic table was found” goes on from here. Today a mass spectrometer compares charged molecules directly. For water the strongest signal is at 18,[2] just as 2 × 1 + 16 says.",
    "hu": "Egyetlen mérés önmagában nem volt bizonyíték. Az győzte meg a vegyészeket, hogy a tömegek, a gázok térfogata, a gőzök sűrűsége és a fémek hője mind ugyanazokra az atomtömegekre vezetett. Cannizzaro írását 1860-ban egy karlsruhei kongresszuson osztották szét, és ez nyitotta meg az utat az elemek táblázatához:[1] innen a „Hogyan találták meg a periódusos rendszert?” túra folytatja. Ma a tömegspektrométer közvetlenül hasonlítja össze az elektromosan töltött molekulákat. A víznél a legerősebb jel 18-nál van,[2] ahogy a 2 × 1 + 16 mondja.",
    "src": [
     "https://web.lemoyne.edu/GIUNTA/EA/CLASSIFICATION.HTML",
     "https://webbook.nist.gov/cgi/cbook.cgi?Name=H2O&cMS=on"
    ],
    "go": [
     [
      "tablehist",
      "How the periodic table was found",
      "Hogyan találták meg a periódusos rendszert?"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Water is 8 parts oxygen and 1 part hydrogen by mass. Why is this not enough to say how heavy an oxygen atom is?",
     "hu": "A víz tömege szerint 8 rész oxigén és 1 rész hidrogén. Miért nem elég ez ahhoz, hogy megmondjuk, milyen nehéz egy oxigénatom?"
    },
    "a": {
     "en": "Because the formula is needed too: with HO it would be 8 times as heavy as a hydrogen atom, with H₂O 16 times.",
     "hu": "Mert a képlet is kell hozzá: HO esetén 8-szor, H₂O esetén 16-szor lenne olyan nehéz, mint egy hidrogénatom."
    }
   },
   {
    "q": {
     "en": "50 cm³ of oxygen and 120 cm³ of hydrogen are exploded and cooled down. Which gas is left, and how much?",
     "hu": "Felrobbantanak 50 cm³ oxigént és 120 cm³ hidrogént, majd lehűtik. Melyik gáz marad, és mennyi?"
    },
    "a": {
     "en": "20 cm³ of hydrogen: 50 cm³ of oxygen use up 100 cm³ of hydrogen.",
     "hu": "20 cm³ hidrogén: 50 cm³ oxigén 100 cm³ hidrogént fogyaszt el."
    }
   },
   {
    "q": {
     "en": "One volume of chlorine and one volume of hydrogen give two volumes of hydrogen chloride. What does this say about the chlorine molecule?",
     "hu": "Egy térfogat klórból és egy térfogat hidrogénből két térfogat hidrogén-klorid lesz. Mit árul el ez a klórmolekuláról?"
    },
    "a": {
     "en": "That it splits in two: every molecule of chlorine supplies two molecules of HCl. So it holds at least two atoms, Cl₂.",
     "hu": "Azt, hogy kettéválik: minden klórmolekulából két HCl-molekula lesz. Tehát legalább két atomból áll, Cl₂."
    }
   },
   {
    "q": {
     "en": "With the hydrogen atom as 1, a molecule of methane weighs 16, and 12 of this is carbon. What is the formula?",
     "hu": "Ha a hidrogénatom 1, egy metánmolekula 16, és ebből 12 a szén. Mi a képlete?"
    },
    "a": {
     "en": "CH₄: 12 is one carbon atom, and the other 4 are four hydrogen atoms.",
     "hu": "CH₄: a 12 egy szénatom, a maradék 4 pedig négy hidrogénatom."
    }
   },
   {
    "q": {
     "en": "What would have happened to the atomic weight of carbon if someone had found a gas with only 6 parts of carbon in its molecule?",
     "hu": "Mi történt volna a szén atomtömegével, ha valaki olyan gázt talál, amelynek a molekulájában csak 6 rész szén van?"
    },
    "a": {
     "en": "It would have been halved to 6. Cannizzaro’s smallest portion is only an upper limit; but no such gas has ever been found.",
     "hu": "A felére, 6-ra csökkent volna. Cannizzaro legkisebb adagja csak felső határ; ilyen gázt azonban azóta sem találtak."
    }
   }
  ]
 },
 {
  "id": "tablehist",
  "lv": 2,
  "th": "Light, nucleus, history",
  "en": "How the periodic table was found",
  "hu": "Hogyan találták meg a periódusos rendszert?",
  "pre": [
   "Why do atoms join together?",
   "Discovering the elements"
  ],
  "steps": [
   {
    "h": "#strontium&view=year&year=1829&level=core",
    "en": "Long before Mendeleev, chemists noticed patterns. In 1817 Johann Döbereiner compared calcium, strontium and barium (as their oxides) and found that the middle one has about the average weight of the other two. By 1829 he had described several such groups of three similar elements, triads: one was chlorine, bromine and iodine, where bromine's atomic weight is close to the mean of the other two.[1] The slider shows how few elements were known then.",
    "hu": "Jóval Mengyelejev előtt is észrevettek mintázatokat a vegyészek. Johann Döbereiner 1817-ben a kalcium, a stroncium és a bárium oxidjait összehasonlítva figyelt fel arra, hogy a középső tömege nagyjából a másik kettő átlaga. 1829-re több ilyen, három hasonló elemből álló csoportot, triádot írt le: az egyiket a klór, a bróm és a jód alkotta, ahol a bróm relatív atomtömege közel van a másik kettő átlagához.[1] A csúszka mutatja, milyen kevés elemet ismertek akkor.",
    "src": [
     "https://web.lemoyne.edu/giunta/dobereiner.html"
    ]
   },
   {
    "h": "#view=mass&level=core",
    "en": "But what were the atomic weights? Chemists then could not weigh individual atoms, so they compared the masses that combine. That only works if you know the formula: is water HO or H₂O? In 1811 Amedeo Avogadro proposed that equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. Two volumes of hydrogen react with one of oxygen to give two of steam; with H₂ and O₂ molecules this means H₂O. Avogadro was mostly ignored, until Stanislao Cannizzaro's pamphlet, handed out at the first international chemistry congress in Karlsruhe in 1860, showed how his idea gives a consistent set of atomic weights;[1] for metals, the heat needed to warm them (the rule of Dulong and Petit) helped. Both Lothar Meyer and Mendeleev were there.[2] What was measured for this, and how, is told in the tour “Atoms on the scales: how do we know water is H₂O?”.",
    "hu": "De mekkorák voltak az atomtömegek? Akkoriban a vegyészek egyes atomokat még nem tudtak lemérni, ezért a kapcsolódó tömegeket hasonlították össze. Ez csak akkor működik, ha ismerjük a képletet: HO vagy H₂O a víz? Amedeo Avogadro 1811-ben azt javasolta, hogy azonos hőmérsékleten és nyomáson azonos térfogatú gázokban ugyanannyi molekula van. Két térfogatnyi hidrogén és egy térfogatnyi oxigén reakciójából két térfogatnyi vízgőz keletkezik; H₂- és O₂-molekulákkal ebből a víz képlete H₂O. Avogadróra alig figyeltek, amíg Stanislao Cannizzaro írása, amelyet az első nemzetközi kémiai kongresszuson, Karlsruhéban osztottak szét 1860-ban, meg nem mutatta, hogyan ad ez az ötlet egységes atomtömegeket;[1] a fémeknél a melegítésükhöz szükséges hő (Dulong és Petit szabálya) segített. Lothar Meyer és Mengyelejev is ott volt.[2] Hogy ehhez mit és hogyan mértek, azt az „Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?” túra meséli el.",
    "src": [
     "https://web.lemoyne.edu/GIUNTA/EA/CLASSIFICATION.HTML",
     "https://www.sciencehistory.org/education/scientific-biographies/julius-lothar-meyer-and-dmitri-ivanovich-mendeleev/"
    ],
    "fig": "avogadro",
    "go": [
     [
      "weights",
      "Atoms on the scales: how do we know water is H₂O?",
      "Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?"
     ]
    ]
   },
   {
    "h": "#view=year&year=1865&level=core",
    "en": "With reliable atomic weights the repetition became visible. In 1862 Alexandre-Émile Béguyer de Chancourtois wrote the elements in order on a spiral round a cylinder, his telluric screw, and similar elements lined up one above the other.[1] In 1865 John Newlands noted that every eighth element often resembles the first, like the octaves in music. When he presented the idea in London in 1866, one listener asked whether he had tried alphabetical order, and the Chemical Society declined to publish his paper.[1]",
    "hu": "Megbízható atomtömegekkel láthatóvá vált az ismétlődés. 1862-ben Alexandre-Émile Béguyer de Chancourtois sorban egy henger köré tekeredő spirálra írta az elemeket, ez volt a „tellurikus csavar”, és a hasonló elemek egymás fölé kerültek.[1] 1865-ben John Newlands észrevette, hogy a sorban minden nyolcadik elem gyakran hasonlít az elsőre, mint a zenei oktávok. Amikor 1866-ban Londonban előadta az ötletét, valaki megkérdezte, próbálkozott-e már az ábécérenddel, és a Kémiai Társaság nem közölte a dolgozatát.[1]",
    "src": [
     "https://periodic-table.rsc.org/about"
    ]
   },
   {
    "h": "#tellurium&view=year&year=1869&level=core",
    "en": "In 1869 Dmitri Mendeleev put the elements in order of atomic weight and cut the list into pieces so that similar elements lined up (in his first table they ran across the page, with iodine next to bromine). He trusted the chemistry more than the numbers: he put tellurium before iodine although it seemed heavier,[1] because iodine clearly belongs with chlorine and bromine. And where nothing fitted, he left a gap.",
    "hu": "1869-ben Dmitrij Mengyelejev atomtömeg szerint sorba rendezte az elemeket, és úgy tördelte a listát, hogy a hasonló elemek egy vonalba kerüljenek (első táblázatában egy sorba, egymás mellé: a jód például a bróm mellé). Jobban bízott a kémiában, mint a számokban: a tellúrt a jód elé tette, pedig nehezebbnek látszott,[1] mert a jód egyértelműen a klórhoz és a brómhoz tartozik. Ahol pedig semmi sem illett a helyre, ott üresen hagyta.",
    "src": [
     "https://periodic-table.rsc.org/about"
    ]
   },
   {
    "h": "#germanium&view=year&year=1886&level=core",
    "en": "The gaps were predictions. Mendeleev described the missing elements eka-aluminium, eka-boron and eka-silicon, with their weights, densities and compounds. Gallium was found in 1875,[1] scandium in 1879[2] and germanium in 1886,[3] and they matched his descriptions closely.[4] That convinced the chemists. Lothar Meyer had found the same order independently; his curve of atomic volumes, from 1870,[5] is in the tour Atoms large and small.",
    "hu": "Az üres helyek jóslatok voltak. Mengyelejev leírta a hiányzó eka-alumíniumot, eka-bórt és eka-szilíciumot, a tömegükkel, sűrűségükkel és vegyületeikkel együtt. A galliumot 1875-ben,[1] a szkandiumot 1879-ben,[2] a germániumot 1886-ban fedezték fel,[3] és szorosan egyeztek a leírásaival.[4] Ez győzte meg a vegyészeket. Lothar Meyer tőle függetlenül ugyanerre a sorrendre jutott; 1870-es atomtérfogat-görbéje[5] a „Nagy és kicsi atomok” túrában szerepel.",
    "src": [
     "https://periodic-table.rsc.org/about",
     "https://ciaaw.org/scandium.htm",
     "https://ciaaw.org/germanium.htm",
     "https://chemed.chem.purdue.edu/genchem/history/mendeleeff.html",
     "https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s11-01-the-history-of-the-periodic-ta.html"
    ],
    "fig": "ekasil",
    "go": [
     [
      "sizes",
      "Atoms large and small",
      "Nagy és kicsi atomok"
     ]
    ]
   },
   {
    "h": "#argon&view=year&year=1898&level=core",
    "en": "Some surprises did not fit any gap at all. In 1894 Lord Rayleigh and William Ramsay found argon in air.[1] Helium had already been seen in sunlight in 1868; in 1895 Ramsay isolated it on Earth,[2] and neon, krypton and xenon followed in 1898.[3,4,5] They formed a whole new column, the noble gases, which slotted in neatly at the end of each row.",
    "hu": "Néhány meglepetés egyik üres helyre sem illett. 1894-ben Lord Rayleigh és William Ramsay argont talált a levegőben.[1] A héliumot már 1868-ban kimutatták a Nap színképében; Ramsay 1895-ben földi mintából is elkülönítette,[2] a neont, a kriptont és a xenont pedig 1898-ban fedezték fel.[3,4,5] Egy egész új oszlopot alkottak, a nemesgázokét, amely szépen beillett minden sor végére.",
    "src": [
     "https://www.nobelprize.org/prizes/chemistry/1904/ramsay/facts/",
     "https://ciaaw.org/helium.htm",
     "https://ciaaw.org/neon.htm",
     "https://ciaaw.org/krypton.htm",
     "https://ciaaw.org/xenon.htm"
    ]
   },
   {
    "h": "#cobalt&view=cat&level=core",
    "en": "What does the order really count? In 1913–14 Henry Moseley compared the characteristic X-rays that different elements give off when hit by electrons. For the same kind of line, the square root of the frequency rose in nearly equal steps from element to element: the place in the table, the atomic number Z, is a real physical quantity.[1] Today we know that Z counts the protons; the nucleus carries Z times the charge of one proton. It settled the swapped pairs (cobalt before nickel, argon before potassium, tellurium before iodine)[2] and showed exactly which elements were still missing.[3]",
    "hu": "Mit számol valójában a sorrend? Henry Moseley 1913–14-ben különböző elemek jellegzetes röntgensugárzását hasonlította össze, amelyet elektronokkal bombázva bocsátanak ki. Az azonos típusú vonalak frekvenciájának négyzetgyöke elemről elemre közel egyenletes lépésekben nőtt: a táblázatbeli hely, a Z rendszám valódi fizikai mennyiség.[1] Ma már tudjuk, hogy Z a protonok száma; az atommag töltése egy proton töltésének Z-szerese. Ez rendezte a felcserélt párokat (kobalt a nikkel előtt, argon a kálium előtt, tellúr a jód előtt),[2] és pontosan megmutatta, mely elemek hiányoznak még.[3]",
    "src": [
     "https://archwww.physics.ox.ac.uk/history/Moseley.html",
     "https://www.nist.gov/news-events/news/2024/02/henry-moseley-and-periodic-table-elements",
     "https://www.aps.org/apsnews/2012/08/henry-moseley-killed-action-1915"
    ]
   },
   {
    "h": "#uranium&view=cat&level=core",
    "en": "The last big change came in 1944–45. Glenn Seaborg proposed that actinium and the elements after it, from thorium and uranium to (as we now know) lawrencium, form a second series like the lanthanides, instead of sitting under hafnium and tungsten.[1] That is why two rows stand below the table today. Since then new elements have filled the seventh row; its last four unnamed elements, numbers 113, 115, 117 and 118, got their names in 2016.[2]",
    "hu": "Az utolsó nagy változás 1944–45-ben jött. Glenn Seaborg azt javasolta, hogy az aktínium és az utána következő elemek, a tóriumtól és az urántól (mai tudásunk szerint) a laurenciumig, a lantanoidákhoz hasonló második sorozatot alkotnak, és nem a hafnium és a volfrám alatt a helyük.[1] Ezért áll ma két sor a táblázat alatt. Azóta az új elemek feltöltötték a hetedik sort; utolsó négy, addig névtelen eleme, a 113-as, a 115-ös, a 117-es és a 118-as 2016-ban kapott nevet.[2]",
    "src": [
     "https://www.lanl.gov/media/publications/actinide-research-quarterly/0521-source-of-the-actinide-concept",
     "https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why did Mendeleev leave gaps in his table?",
     "hu": "Miért hagyott üres helyeket Mengyelejev a táblázatában?"
    },
    "a": {
     "en": "Because no known element fitted there. He predicted that undiscovered elements would fill them, and gallium, scandium and germanium did.",
     "hu": "Mert egyik ismert elem sem illett oda. Megjósolta, hogy felfedezetlen elemek töltik majd ki őket, és a gallium, a szkandium és a germánium ki is töltötte."
    }
   },
   {
    "q": {
     "en": "Why does tellurium come before iodine, although it is heavier?",
     "hu": "Miért áll a tellúr a jód előtt, pedig nehezebb?"
    },
    "a": {
     "en": "The order counts protons, not mass: tellurium has 52, iodine 53. Mendeleev placed them by their chemistry; Moseley's atomic numbers proved him right.",
     "hu": "A sorrend a protonokat számolja, nem a tömeget: a tellúrnak 52, a jódnak 53 van. Mengyelejev a kémiájuk alapján rakta őket így, és Moseley rendszámai igazolták."
    }
   },
   {
    "q": {
     "en": "Why did chemists need Avogadro's idea to find atomic weights?",
     "hu": "Miért kellett Avogadro ötlete az atomtömegek meghatározásához?"
    },
    "a": {
     "en": "At the same temperature and pressure, gas volume ratios give molecule ratios. With H₂ and O₂ as the molecules of the two gases, they fix formulas such as H₂O, and with the formula the combining masses give relative atomic masses.",
     "hu": "Azonos hőmérsékleten és nyomáson a gázok térfogataránya megadja a molekulák számarányát. Ha a két gáz molekulája H₂ és O₂, ebből adódik a képlet, például a H₂O, a képlet ismeretében pedig az egyesülő tömegekből kiszámíthatók a relatív atomtömegek."
    }
   },
   {
    "q": {
     "en": "What did Moseley measure, and what did it show?",
     "hu": "Mit mért Moseley, és mit mutatott ki vele?"
    },
    "a": {
     "en": "The frequencies of the characteristic X-rays of the elements. They showed that the atomic number counts the positive elementary charges in the nucleus.",
     "hu": "Az elemek jellegzetes röntgensugárzásának frekvenciáját. Kiderült belőle, hogy a rendszám azt adja meg, hány pozitív elemi töltése van az atommagnak."
    }
   }
  ]
 },
 {
  "id": "spdf",
  "lv": 3,
  "en": "Where do s, p, d and f come from?",
  "hu": "Honnan jön az s, p, d és f?",
  "pre": [
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#view=blk&level=higher",
    "fig": "series",
    "en": "In a hotter light source, such as a sodium lamp, weaker lines appear too, and there is an order in them. Between 1872 and 1880 George Liveing and James Dewar described the lines of the alkali metals by their look: the principal ones are the strongest, others are sharp, others diffuse, that is, blurred.[1] Lines of one kind form a series. In 1890 Johannes Rydberg gave a formula for the series: within each, the lines crowd closer and closer towards shorter wavelengths. Lithium, sodium and potassium show the same three series in different places.",
    "hu": "Forróbb fényforrásban, például nátriumlámpában a gyengébb vonalak is megjelennek, és rend van bennük. 1872 és 1880 között George Liveing és James Dewar a külsejük szerint jellemezte az alkálifémek vonalait: a fő (principal) vonalak a legerősebbek, mások élesek (sharp), megint mások elmosódottak (diffuse).[1] Az egyforma vonalak sorozatot alkotnak. 1890-ben Johannes Rydberg képletet adott a sorozatokra: mindegyikben egyre sűrűbben követik egymást a vonalak a rövidebb hullámhosszak felé. A lítium, a nátrium és a kálium ugyanazt a három sorozatot mutatja, más-más helyen.",
    "src": [
     "https://homepages.uc.edu/~jensenwb/reprints/137.%20s,%20p,%20d,%20f.pdf"
    ]
   },
   {
    "h": "#view=blk&level=higher",
    "fig": "letters",
    "en": "What makes a series? Heat or electricity lifts sodium’s single outer electron, and each time it falls back to a lower level, light of one wavelength leaves. The lines of a series start from the same kind of level: the sharp ones from s levels, the principal ones from p, the diffuse ones from d. In 1907 Arno Bergmann found a fourth series, the fundamental,[1] in the infrared; its lines start from f levels. So the initials of four kinds of lines became the names of four kinds of levels, the subshells. Friedrich Hund wrote them as 3s, 3p, 3d in 1927.[1]",
    "hu": "Mitől lesz egy sorozat? A hő vagy az elektromosság feljebb emeli a nátrium egyetlen külső elektronját, és valahányszor alacsonyabb szintre esik vissza, egyetlen hullámhosszú fény távozik. Egy sorozat vonalai azonos fajta szintről indulnak: az élesek s-, a fők p-, az elmosódottak d-szintről. 1907-ben Arno Bergmann az infravörösben talált egy negyediket, az alapsorozatot (fundamental);[1] ennek vonalai f-szintről indulnak. Így lett négyféle vonal kezdőbetűje négyféle szintnek, az alhéjaknak a neve. A 3s, 3p, 3d írásmódot Friedrich Hund használta 1927-ben.[1]",
    "src": [
     "https://homepages.uc.edu/~jensenwb/reprints/137.%20s,%20p,%20d,%20f.pdf"
    ]
   },
   {
    "h": "#view=blk&level=higher",
    "fig": "shell3",
    "en": "Why does a shell split at all? In hydrogen the only electron sees nothing but the nucleus, and the levels of a shell practically coincide.[1] In sodium ten inner electrons screen the nucleus. A 3d electron stays almost wholly outside them and feels about one unit of charge, so its level lies almost where hydrogen has it. A 3s electron often gets in among them, close to the nucleus, and is held far more strongly;[2] 3p lies between. The same effect pulls 4s below 3d: here 188 against 147 kJ/mol. That is why the fourth period starts with 4s.",
    "hu": "Miért válik szét egyáltalán egy héj? A hidrogén egyetlen elektronja csak az atommagot érzi, és egy héj szintjei gyakorlatilag egybeesnek.[1] A nátriumban tíz belső elektron árnyékolja a magot. A 3d-elektron szinte teljesen rajtuk kívül marad, és nagyjából egységnyi töltést érez, ezért a szintje majdnem ott van, ahol a hidrogéné. A 3s-elektron gyakran közéjük jut, közel a maghoz, és sokkal erősebben kötődik;[2] a 3p a kettő között van. Ugyanez a hatás húzza a 4s-t a 3d alá: itt 188 áll szemben 147 kJ/mol-lal. Ezért kezdődik a negyedik periódus a 4s-sel.",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable5.htm",
     "https://chem.libretexts.org/Courses/Saint_Marys_College_Notre_Dame_IN/CHEM_342%3A_Bio-inorganic_Chemistry/Readings/Week_1%3A_Analysis_of_Periodic_Trends/1.1%3A_Concepts_and_principles_that_explain_periodic_trends/1.1.3%3A_Shielding_and_Penetration"
    ]
   },
   {
    "h": "#sodium&view=blk&level=higher",
    "en": "Looked at closely, many lines are double. Sodium’s yellow line is a pair, at 589.0 and 589.6 nm;[1] hydrogen’s red line is split as well: two groups stand out in it, about forty times closer together.[2] Bohr’s circular orbits could not explain this. In 1916 Arnold Sommerfeld let the electron move on ellipses of different shapes within one shell, the first form of subshells, and with relativity he obtained the splitting of hydrogen.[3] Electrons do not really move on such paths. Sodium’s pair was explained only by the spin of the electron, proposed in 1925 by George Uhlenbeck and Samuel Goudsmit.[4]",
    "hu": "Közelebbről nézve sok vonal kettős. A nátrium sárga vonala egy pár, 589,0 és 589,6 nm-nél;[1] a hidrogén vörös vonala is felhasad: két csoport válik el benne, nagyjából negyvenszer közelebb egymáshoz.[2] Bohr körpályái ezt nem magyarázták meg. 1916-ban Arnold Sommerfeld megengedte, hogy egy héjon belül az elektron különböző alakú ellipsziseken mozogjon: ez volt az alhéjak első formája, és a relativitáselmélettel együtt kiadta a hidrogén felhasadását.[3] Ilyen pályákon az elektronok valójában nem mozognak. A nátrium vonalpárját csak az elektron spinje magyarázta meg, amelyet 1925-ben George Uhlenbeck és Samuel Goudsmit vetett fel.[4]",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable3.htm",
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
     "https://arxiv.org/pdf/2203.07833",
     "https://nature.com/articles/117265a0.pdf"
    ]
   },
   {
    "h": "#view=blk&level=higher",
    "en": "How many electrons fit into each subshell was also found before the theory was complete. In 1924 Edmund Stoner, from X-ray spectra and chemistry, divided the first three full shells into 2; 2 + 2 + 4; 2 + 2 + 4 + 4 + 6.[1] Taken together in pairs these are today’s 2, 6 and 10. The chemist John David Main Smith reached a similar division independently,[2] two years before Schrödinger’s equation. In 1927 Friedrich Hund’s book wrote the subshells with the letters of the spectral series: 3s, 3p, 3d.[3] Why the numbers are exactly 2, 6, 10 and 14, and what the places look like, is told by the tour “Orbitals: the quantum atom”.",
    "hu": "Azt is a teljes elmélet előtt találták meg, hány elektron fér egy-egy alhéjra. 1924-ben Edmund Stoner röntgenszínképekből és a kémiai tulajdonságokból az első három teli héjat így osztotta fel: 2; 2 + 2 + 4; 2 + 2 + 4 + 4 + 6.[1] Ha a szomszédos párokat összevonjuk, ez a mai 2, 6 és 10. John David Main Smith vegyész tőle függetlenül hasonló felosztásra jutott,[2] két évvel a Schrödinger-egyenlet előtt. Friedrich Hund 1927-es könyve már a színképsorozatok betűivel írta az alhéjakat: 3s, 3p, 3d.[3] Hogy miért éppen 2, 6, 10 és 14 a létszám, és hogyan néznek ki a helyek, arról az „Atompályák: a kvantumos atom” túra szól.",
    "src": [
     "https://web.chemteam.info/Chem-History/Stoner-1924/Stoner-ElectronDist-1924.html",
     "https://blog.oup.com/?p=118192",
     "https://homepages.uc.edu/~jensenwb/reprints/137.%20s,%20p,%20d,%20f.pdf"
    ],
    "go": [
     [
      "orbitals",
      "Orbitals: the quantum atom",
      "Atompályák: a kvantumos atom"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Where do the letters s, p, d and f come from?",
     "hu": "Honnan származnak az s, p, d és f betűk?"
    },
    "a": {
     "en": "From the names of series of spectral lines of the alkali metals: sharp, principal, diffuse and fundamental. Each letter marks the kind of level from which the electron falls.",
     "hu": "Az alkálifémek színképvonal-sorozatainak nevéből: sharp (éles), principal (fő), diffuse (elmosódott) és fundamental (alap). A betű azt a fajta szintet jelöli, ahonnan az elektron visszaesik."
    }
   },
   {
    "q": {
     "en": "What do the lines of one series have in common?",
     "hu": "Mi a közös egy sorozat vonalaiban?"
    },
    "a": {
     "en": "The electron falls from the same kind of level: from s levels in the sharp series, p in the principal, d in the diffuse and f in the fundamental one. The lines also end on a common level, in sodium 3p for the sharp and the diffuse series, 3s for the principal and 3d for the fundamental one.",
     "hu": "Az elektron azonos fajta szintről esik vissza: az éles sorozatban s-, a főben p-, az elmosódottban d-, az alapsorozatban f-szintről. A vonalak közös szinten is végződnek: a nátriumnál az éles és az elmosódott sorozat a 3p-n, a fő a 3s-en, az alapsorozat a 3d-n."
    }
   },
   {
    "q": {
     "en": "Why does sodium’s 3s level lie far below 3d, although both belong to the third shell?",
     "hu": "Miért van a nátrium 3s szintje jóval a 3d alatt, bár mindkettő a harmadik héjhoz tartozik?"
    },
    "a": {
     "en": "The 3s electron often gets inside the cloud of the ten inner electrons, where the nucleus is less screened; the 3d electron hardly does.",
     "hu": "A 3s-elektron gyakran a tíz belső elektron felhőjén belülre jut, ahol a mag kevésbé árnyékolt; a 3d-elektron alig."
    }
   },
   {
    "q": {
     "en": "What makes sodium’s yellow line double?",
     "hu": "Mitől kettős a nátrium sárga vonala?"
    },
    "a": {
     "en": "The spin of the electron: together with its motion around the nucleus (spin–orbit coupling) it splits the 3p level into two that lie very close together.",
     "hu": "Az elektron spinjétől: ez a mag körüli mozgással együtt (spin–pálya csatolás) a 3p szintet két, egymáshoz nagyon közeli szintre hasítja."
    }
   }
  ]
 },
 {
  "id": "orbitals",
  "lv": 3,
  "en": "Orbitals: the quantum atom",
  "hu": "Atompályák: a kvantumos atom",
  "pre": [
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#hydrogen&view=blk&level=higher&orbital=1s",
    "en": "In quantum mechanics, from 1925 onwards (Heisenberg, Schrödinger), an electron has no exact path. It is described by a wave function ψ, and its squared magnitude, |ψ|², gives the probability density of finding the electron at each place.[1] The wave function of a single electron is an orbital. The picture shows hydrogen's 1s orbital as a cloud (1 for the first shell, s for a spherical orbital): each dot is one place where the electron could be found, and more dots in the same volume mean a higher probability.",
    "hu": "A kvantummechanikában, 1925-től (Heisenberg, Schrödinger), az elektronnak nincs pontos pályája. Egy hullámfüggvény írja le, amelynek abszolút értékének négyzete megmondja, mekkora eséllyel találjuk az elektront az egyes helyeken.[1] Egyetlen elektron hullámfüggvénye az atompálya vagy orbitál. A kép a hidrogén 1s pályáját mutatja felhőként (az 1 az első héjat jelöli, az s gömbszimmetrikus pályát): minden pont egy hely, ahol az elektron előfordulhat, és azonos térfogatban több pont nagyobb valószínűséget jelez.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory"
    ]
   },
   {
    "h": "#hydrogen&view=blk&level=higher&orbital=1s",
    "en": "The graph below the cloud shows the chance of finding the electron at each distance from the nucleus. For hydrogen's 1s orbital it peaks at about 53 pm, exactly the radius of Bohr's first orbit:[1] Bohr's number survives, but now as the most likely distance, not a fixed track. You can also drag the cloud to turn it; a 1s orbital looks the same from every side.",
    "hu": "A felhő alatti grafikon azt mutatja, mekkora eséllyel van az elektron az atommagtól különböző távolságokban. A hidrogén 1s pályájánál nagyjából 53 pm-nél van a csúcs, pontosan Bohr első pályájának sugaránál:[1] Bohr száma megmarad, de most a legvalószínűbb távolságként, nem rögzített pályaként. A felhőt meg is foghatod és elforgathatod; az 1s pálya minden irányból ugyanolyan.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Bellarmine_University/BU%3A_Chem_103_(Christianson)/Phase_3%3A_Atoms_and_Molecules_-_the_Underlying_Reality/7%3A_Quantum_Atomic_Theory/7.7%3A_Atomic_Orbitals"
    ]
   },
   {
    "h": "#hydrogen&view=blk&level=higher&orbital=2s",
    "en": "The 2s orbital is also a sphere, but with a shell inside it where the wave changes sign: orange on one side, blue on the other. Where the two meet, the wave is zero and the electron is never found. Such a place is called a node.[1] In the distance graph it shows as a dip right down to zero.",
    "hu": "A 2s pálya is gömb, de belül van egy héj, ahol a hullám előjelet vált: az egyik oldalon narancs, a másikon kék. Ahol a kettő találkozik, a hullám nulla, ott az elektron soha nem található. Az ilyen helyet csomópontnak (csomófelületnek) nevezzük.[1] A távolsággrafikonon ez egy egészen nulláig érő mélyedés.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Bellarmine_University/BU%3A_Chem_103_(Christianson)/Phase_3%3A_Atoms_and_Molecules_-_the_Underlying_Reality/7%3A_Quantum_Atomic_Theory/7.7%3A_Atomic_Orbitals"
    ]
   },
   {
    "h": "#hydrogen&view=blk&level=higher&orbital=2p",
    "en": "A 2p orbital has two lobes in which the wave function has opposite signs (the sign belongs to the wave; the electron is negative everywhere), with a flat node between them through the nucleus.[1] There are three of them, pointing along x, y and z; switch between them with the buttons below the picture, and drag the cloud to see that they are the same shape turned in space.",
    "hu": "A 2p pályának két lebenye van, ezekben a hullámfüggvény előjele ellentétes (az előjel a hullámé; az elektron töltése mindenütt negatív), köztük az atommagon átmenő sík csomófelülettel.[1] Három ilyen pálya van, az x, y és z irány mentén; a kép alatti gombokkal válthatsz köztük, és a felhő forgatásával láthatod, hogy ugyanaz az alak, csak térben elfordítva.",
    "sec": "quantum",
    "act": "#qa1",
    "src": [
     "https://chem.libretexts.org/Courses/Bellarmine_University/BU%3A_Chem_103_(Christianson)/Phase_3%3A_Atoms_and_Molecules_-_the_Underlying_Reality/7%3A_Quantum_Atomic_Theory/7.7%3A_Atomic_Orbitals"
    ]
   },
   {
    "h": "#iron&view=blk&level=higher&orbital=3d",
    "en": "The d orbitals, here iron's 3d, have two nodes through the nucleus. Four of the five look like four-leaf clovers in different orientations; the fifth, z², has two lobes along z and a ring around the middle,[1] with cone-shaped nodes between them. Electrons in iron's partly filled 3d orbitals help explain the colours of many iron compounds and, through interactions between neighbouring atoms, the magnetism of iron metal.",
    "hu": "A d-pályák mindegyikének, itt a vas öt 3d pályájának, két csomófelülete megy át az atommagon. Az öt közül négy különböző állású négylevelű lóherére hasonlít; az ötödik, a z², két lebenyből áll a z tengely mentén és egy gyűrűből középen,[1] köztük kúp alakú csomófelületekkel. A vas részben betöltött 3d pályáin lévő elektronok segítenek megmagyarázni sok vasvegyület színét, a szomszédos atomok közötti kölcsönhatások révén pedig a fémvas mágnesességét is.",
    "sec": "quantum",
    "act": "#qa0",
    "src": [
     "https://chem.libretexts.org/Courses/Bellarmine_University/BU%3A_Chem_103_(Christianson)/Phase_3%3A_Atoms_and_Molecules_-_the_Underlying_Reality/7%3A_Quantum_Atomic_Theory/7.7%3A_Atomic_Orbitals"
    ]
   },
   {
    "h": "#carbon&view=blk&level=higher&orbital=2p",
    "en": "Three numbers label every orbital. The shell n is 1, 2, 3 … The type ℓ runs from 0 to n − 1 and is written s, p, d, f, so shell 2 has only 2s and 2p. The third number picks one orbital of the subshell: s has one, p three, d five, f seven.[1] (The pₓ in the panel, like pᵧ, is a combination of two such orbitals.) They give the nodes too: in hydrogen an orbital has n − 1 in all, of which ℓ pass through the nucleus and the rest are spheres.[1]",
    "hu": "Minden pályát három szám jellemez. A héj, n: 1, 2, 3 … A típus, ℓ: 0-tól n − 1-ig terjed, és s, p, d, f betűvel írjuk, ezért a második héjon csak 2s és 2p van. A harmadik szám az alhéj egyik pályáját választja ki: az s-nek egy van, a p-nek három, a d-nek öt, az f-nek hét.[1] (A panelen látható pₓ, ahogy a pᵧ is, két ilyen pálya kombinációja.) A csomófelületek is ezekből adódnak: a hidrogénben egy pályának összesen n − 1 van, ebből ℓ megy át az atommagon, a többi gömb.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory"
    ],
    "fig": "qgrid",
    "side": 1,
    "sec": "quantum",
    "act": "#qa1"
   },
   {
    "h": "#silver&view=spin&level=higher",
    "sec": "quantum",
    "fig": "sterng",
    "en": "The electron has one more property, spin. In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms through an uneven magnet. A silver atom has a single unpaired outer electron and no other source of magnetism, and the beam split in two.[1] So this electron is a tiny magnet that, along any direction we measure, gives only one of two answers: “up” (+½) or “down” (−½).[1] Nothing really turns inside it, in spite of the name.",
    "hu": "Az elektronnak van még egy tulajdonsága, a spin. 1922-ben Otto Stern és Walther Gerlach ezüstatomok nyalábját küldte át egy egyenetlen terű mágnesen. Az ezüstatomnak egyetlen párosítatlan külső elektronja van, más nem teszi mágnessé, és a nyaláb kettévált.[1] Ez az elektron tehát olyan parányi mágnes, amely bármelyik irányban mérjük, csak kétféle választ ad: „fel” (+½) vagy „le” (−½).[1] A neve ellenére (spin: pörgés) semmi sem forog benne.",
    "src": [
     "https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)/08:_Atomic_Structure/8.04:_Electron_Spin"
    ],
    "side": 1
   },
   {
    "h": "#helium&view=spin&level=higher",
    "sec": "quantum",
    "fig": "spinbox",
    "en": "How to read the boxes: a box is an orbital, an arrow an electron, and its direction the spin. In 1925 Wolfgang Pauli stated that no two electrons in an atom can agree in all four numbers: n, ℓ, the number of the orbital, and the spin. Two electrons in one box agree in the first three, so their spins must differ:[1] that is why a pair is always ↑↓, and why a third does not fit. Helium’s two fill 1s.",
    "hu": "Így olvasd a dobozokat: a doboz egy pálya, a nyíl egy elektron, az iránya a spin. 1925-ben Wolfgang Pauli kimondta, hogy egy atomban nincs két elektron, amely mind a négy számban megegyezik: ezek az n, az ℓ, a pálya száma és a spin. Az egy dobozban lévő kettőnek az első három közös, tehát a spinjüknek különböznie kell:[1] ezért ↑↓ mindig a pár, és ezért nem fér be harmadik. A hélium két elektronja betölti az 1s-t.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ],
    "side": 1
   },
   {
    "h": "#nitrogen&view=spin&level=higher",
    "sec": "quantum",
    "fig": "hundp",
    "en": "How do electrons fill the three 2p orbitals, which have the same energy? By Hund’s rule. First put one into each box, all with parallel spins. Only when no box is empty do you start to make pairs. Then count the lone arrows.[1] Carbon has two, nitrogen three; oxygen’s fourth 2p electron has to pair up, and two are left. This is the dip in ionisation energy[2] that you met at the core level. Go through the six elements with the buttons.",
    "hu": "Hogyan töltik be az elektronok a három egyforma energiájú 2p-pályát? A Hund-szabály szerint. Előbb tégy mindegyik dobozba egyet, mind párhuzamos spinnel. Csak ha már nincs üres doboz, akkor kezdj párokat alkotni. Végül számold meg a magányos nyilakat.[1] A szénnek kettő van, a nitrogénnek három; az oxigén negyedik 2p-elektronjának párba kell állnia, és kettő marad. Ez az ionizációs energia visszaesése,[2] amellyel középszinten találkoztál. Lépkedj végig a gombokkal a hat elemen.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ],
    "side": 1,
    "go": [
     [
      "shells",
      "core level",
      "középszinten"
     ]
    ]
   },
   {
    "h": "#carbon&view=spin&level=higher",
    "sec": "quantum",
    "fig": "hundwhy",
    "en": "Where does the rule come from? From measurement. In 1925 Friedrich Hund found it while he was putting the spectra of atoms in order.[1] In carbon, for example, the two 2p electrons have the lowest energy with parallel spins; with opposite spins it is at least 1.26 eV higher.[2] The reason was understood later. Electrons with parallel spins are never found at the same place and keep out of each other’s way. So they screen the nucleus less from one another, and it holds them more tightly. The older explanation, that they simply repel each other less, did not stand up to calculation.[3]",
    "hu": "Honnan jön a szabály? Mérésekből. 1925-ben Friedrich Hund az atomok színképeinek rendezése közben talált rá.[1] A szénben például a két 2p-elektron energiája párhuzamos spinnel a legkisebb; ellentétes spinnel legalább 1,26 eV-tal nagyobb.[2] Az okát később értették meg. A párhuzamos spinű elektronok sosem találhatók ugyanazon a helyen, és kitérnek egymás elől. Így kevésbé árnyékolják le egymás elől a magot, és az erősebben köti őket. A régebbi magyarázat, hogy egyszerűen kevésbé taszítják egymást, nem állta ki a számítások próbáját.[3]",
    "src": [
     "https://css.au.dk/fileadmin/CentreScienceStudies/2012_material/hosta004.pdf",
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/carbontable5.htm",
     "https://doi.org/10.1038/310480a0"
    ],
    "side": 1
   },
   {
    "h": "#view=blk&level=higher",
    "en": "Now the shape of the table follows. One s orbital holds 2 electrons, three p orbitals 6, five d orbitals 10, seven f orbitals 14,[1] and these are the widths of the coloured blocks. The table was found from chemistry in 1869; quantum mechanics explained its pattern more than half a century later.",
    "hu": "Ebből már következik a táblázat alakja. Az egyetlen s-pályán 2 elektron fér el, a három p-pályán 6, az öt d-pályán 10, a hét f-pályán 14,[1] és éppen ilyen szélesek a színes mezők. A táblázatot 1869-ben a kémia alapján találták meg; a mintázatát a kvantummechanika több mint fél évszázaddal később magyarázta meg.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What does a dense region of dots in an orbital picture mean?",
     "hu": "Mit jelent, ha egy pályaképen sűrűek a pontok?"
    },
    "a": {
     "en": "The electron is likely to be found there. The picture shows chances, not a path.",
     "hu": "Ott valószínű megtalálni az elektront. A kép esélyeket mutat, nem pályát."
    }
   },
   {
    "q": {
     "en": "How many nodes does a 3p orbital (n = 3, ℓ = 1) have, and of which kind?",
     "hu": "Hány csomófelülete van egy 3p pályának (n = 3, ℓ = 1), és milyenek?"
    },
    "a": {
     "en": "Two in all (n − 1): one flat node through the nucleus (ℓ = 1) and one spherical node.",
     "hu": "Összesen kettő (n − 1): egy sík az atommagon át (ℓ = 1) és egy gömb alakú."
    }
   },
   {
    "q": {
     "en": "The second shell has only 2s and 2p subshells. How do they make room for eight electrons?",
     "hu": "A második héjon csak 2s és 2p alhéj van. Hogyan fér el rajtuk nyolc elektron?"
    },
    "a": {
     "en": "It has one 2s and three 2p orbitals, four in all, and each takes two electrons.",
     "hu": "Egy 2s és három 2p pályája van, összesen négy, és mindegyikre két elektron fér."
    }
   },
   {
    "q": {
     "en": "Which number from Bohr's model survives, and how?",
     "hu": "Bohr modelljének melyik száma marad meg, és milyen formában?"
    },
    "a": {
     "en": "The radius of his first orbit, about 53 pm: in hydrogen's 1s orbital it is the most likely distance of the electron.",
     "hu": "Az első pálya sugara, nagyjából 53 pm: a hidrogén 1s pályáján ez az elektron legvalószínűbb távolsága."
    }
   },
   {
    "q": {
     "en": "Oxygen has four 2p electrons. How many of them are unpaired, and why?",
     "hu": "Az oxigénnek négy 2p elektronja van. Hány párosítatlan közülük, és miért?"
    },
    "a": {
     "en": "Two: the first three spread over the three orbitals, and the fourth pairs up with one of them.",
     "hu": "Kettő: az első három szétszóródik a három pályán, a negyedik pedig párba áll az egyikkel."
    }
   },
   {
    "q": {
     "en": "Two books draw the lone electron of hydrogen differently, one as ↑, the other as ↓. Which is right?",
     "hu": "Két könyv másképp rajzolja a hidrogén magányos elektronját: az egyik ↑, a másik ↓ nyíllal. Melyiknek van igaza?"
    },
    "a": {
     "en": "Both. A free atom has no “up”; the direction matters only compared with another electron, or with a magnet from outside.",
     "hu": "Mindkettőnek. Szabad atomban nincs „fel”; az irány csak egy másik elektronhoz vagy egy külső mágneshez képest számít."
    }
   }
  ]
 },
 {
  "id": "halffull",
  "lv": 3,
  "en": "Half-filled and filled subshells",
  "hu": "Félig és teljesen telt alhéjak",
  "pre": [
   "Ions: atoms with a charge",
   "Orbitals: the quantum atom"
  ],
  "steps": [
   {
    "h": "#chromium&view=spin&level=higher",
    "en": "The 3d and 4s subshells are close in energy. Usually 4s fills before 3d, but in chromium the arrangement with the lowest total energy is [Ar] 3d⁵ 4s¹, not 3d⁴ 4s², with one electron in each of the five 3d orbitals.[1] In a half-filled subshell every electron has its own place, with parallel spins. As with Hund’s rule, such electrons keep out of each other’s way, screen the nucleus less from one another and are held more tightly.[2] This gain is counted as exchange energy, and it grows with the number of parallel pairs. Between two levels as close as these it can tip the balance.",
    "hu": "A 3d- és a 4s-alhéj energiája közel van egymáshoz. Általában a 4s töltődik be a 3d előtt, de a krómatom összenergiája az [Ar] 3d⁵ 4s¹ elrendezésben a legkisebb, nem a 3d⁴ 4s²-ben: így mind az öt 3d-pályán egy-egy elektron van.[1] Félig telt alhéjon minden elektronnak saját helye van, párhuzamos spinnel. Ahogy a Hund-szabálynál, az ilyen elektronok kitérnek egymás elől, kevésbé árnyékolják le egymás elől a magot, és az erősebben köti őket.[2] Ezt a nyereséget kicserélődési energiaként tartják számon, és a párhuzamos párok számával nő. Két ilyen közeli szint között ez eldöntheti a sorrendet.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
     "https://doi.org/10.1038/310480a0"
    ]
   },
   {
    "h": "#copper&view=spin&level=higher",
    "en": "Copper does the same with a full subshell: [Ar] 3d¹⁰ 4s¹ instead of 3d⁹ 4s².[1] Silver and gold follow it. This is a tendency, not a law: tungsten, two rows below chromium, is 5d⁴ 6s².[2] Copper forms both Cu⁺ (3d¹⁰) and Cu²⁺ (3d⁹); which one is favoured depends on its surroundings.",
    "hu": "A réz ugyanezt teszi a teli alhéjjal: [Ar] 3d¹⁰ 4s¹, nem 3d⁹ 4s².[1] Az ezüst és az arany is így tesz. Ez hajlam, nem törvény: a volfrám, két sorral a króm alatt, 5d⁴ 6s².[2] A réz Cu⁺ (3d¹⁰) és Cu²⁺ (3d⁹) iont is képez; a környezettől függ, melyik a kedvezőbb.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
     "https://periodic-table.rsc.org/element/74/Tungsten"
    ]
   },
   {
    "h": "#iron&view=spin&level=higher&charge=2",
    "en": "Now ions. Fe²⁺ is shown. Iron is [Ar] 3d⁶ 4s²: although along the table 4s fills first, its electrons also leave first.[1] Press + e⁻ twice to see neutral iron, then − e⁻ twice and watch the 4s boxes empty: Fe²⁺ is 3d⁶, and the free ion has four unpaired electrons. Why these two? In the neutral atom 3d already lies lower in energy than 4s, but it is small, and electrons crowded into it repel each other strongly. So the last two stay outside, in the roomier 4s,[2] and the outermost electrons are the first to go.",
    "hu": "Most ionok. Az Fe²⁺ látható. A vas [Ar] 3d⁶ 4s²: bár a táblázatban haladva a 4s töltődik be előbb, az elektronjai távoznak először is.[1] Nyomd meg kétszer a + e⁻ gombot, hogy a semleges vasat lásd, majd kétszer a − e⁻ gombot, és figyeld, ahogy a 4s dobozai kiürülnek: az Fe²⁺ 3d⁶, és a szabad ionnak négy párosítatlan elektronja van. Miért éppen ez a kettő? A 3d energiája már a semleges atomban is a 4s alatt van, de ez az alhéj kicsi, és a beléje zsúfolt elektronok erősen taszítják egymást. Ezért az utolsó kettő kívül marad, a tágasabb 4s-en,[2] és a legkülső elektronok távoznak elsőként.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
     "https://edu.rsc.org/opinion/five-ideas-in-chemical-education-that-must-die-part-three/2010034.article"
    ],
    "fig": "hundd",
    "side": 1
   },
   {
    "h": "#iron&view=ox&level=higher",
    "en": "The same shows in ions. Fe²⁺ (3d⁶) is oxidised by air to Fe³⁺ (3d⁵), which is why iron(II) solutions slowly turn yellow-brown. Mn²⁺ is already 3d⁵ and is the most stable state of manganese in acid solution. In ordinary water solution zinc forms only Zn²⁺ (3d¹⁰): its d subshell stays full. (A +1 state occurs only in a few special compounds with a Zn–Zn bond.)[1]",
    "hu": "Ugyanez látszik az ionoknál. A Fe²⁺-t (3d⁶) a levegő Fe³⁺-má (3d⁵) oxidálja, ezért sárgul meg lassan a vas(II)-oldat. A Mn²⁺ már 3d⁵, és savas oldatban ez a mangán legstabilabb állapota. Közönséges vizes oldatban a cink jellemző ionja a Zn²⁺ (3d¹⁰): d-alhéja telített marad. (+1-es oxidációs állapot csak néhány különleges, Zn–Zn kötést tartalmazó vegyületben fordul elő.)[1]",
    "src": [
     "https://pubmed.ncbi.nlm.nih.gov/15326350/"
    ]
   },
   {
    "h": "#europium&view=ox&level=higher",
    "en": "The lanthanides are almost all +3.[1] Several common exceptions reach an empty, half-filled or full 4f subshell: Ce⁴⁺ is 4f⁰, Eu²⁺ and Tb⁴⁺ are 4f⁷, Yb²⁺ is 4f¹⁴. Other states exist too, such as Sm²⁺ (4f⁶). Eu²⁺ survives in water kept free of oxygen but is easily oxidised in air; Yb²⁺ is a strong reducing agent that decomposes water.[2]",
    "hu": "A lantanoidák szinte mind +3-as oxidációs állapotúak.[1] Több gyakori kivétel üres, félig vagy teljesen telt 4f-alhéjat ér el: a Ce⁴⁺ 4f⁰, az Eu²⁺ és a Tb⁴⁺ 4f⁷, az Yb²⁺ 4f¹⁴. Más állapotok is léteznek, például a Sm²⁺ (4f⁶). Az Eu²⁺ oxigénmentes vizes oldatban fennmarad, levegőn viszont könnyen oxidálódik; az Yb²⁺ erős redukálószer, amely elbontja a vizet.[2]",
    "src": [
     "https://www.open.edu/openlearn/mod/oucontent/view.php?id=82441&section=3.5",
     "https://connectsci.au/ch/article-split/72/12/927/100729/Element-70-Ytterbium"
    ]
   },
   {
    "h": "#ytterbium&view=bp&level=higher",
    "en": "The metals tell the same story. Europium and ytterbium keep their half-filled 4f⁷ and full 4f¹⁴ in the metal too, so each atom gives only two electrons to the metallic bond,[1] like calcium, strontium and barium; the other lanthanides give three. The bond is weaker, and the boiling points drop: ytterbium 1469 K[2] against 2223 K for thulium and 3675 K for lutetium, europium 1802 K[3] against 2067 K for samarium and 3546 K for gadolinium.[4] At 1500 K ytterbium is already a gas.",
    "hu": "A fémek is ugyanezt mutatják. Az európium és az itterbium fémes állapotban is megtartja félig telt 4f⁷, illetve telített 4f¹⁴ alhéját, így atomonként csak két elektront ad a fémes kötésbe,[1] mint a kalcium, a stroncium és a bárium; a többi lantanoida hármat. A kötés gyengébb, a forráspont alacsonyabb: az itterbiumé 1469 K,[2] szemben a túlium 2223 és a lutécium 3675 K-ével, az európiumé 1802 K,[3] szemben a szamárium 2067 és a gadolínium 3546 K-ével.[4] 1500 K-en az itterbium már gáz.",
    "src": [
     "https://arxiv.org/html/0903.1808v1",
     "https://periodic-table.rsc.org/element/70/Ytterbium",
     "https://periodic-table.rsc.org/element/63/Europium",
     "https://periodic-table.rsc.org/element/64/Gadolinium"
    ]
   },
   {
    "h": "#europium&view=met&level=higher",
    "en": "With fewer bonding electrons the atoms sit farther apart. The metallic radius of europium, 198 pm, equals calcium's, and ytterbium's is 194 pm, while their neighbours are around 172–179 pm. They are lighter too: europium 5.24 g/cm³[1] against 7.52 for samarium and 7.90 for gadolinium,[2] ytterbium 6.90[3] against 9.32 for thulium and 9.84 for lutetium.",
    "hu": "Kevesebb kötő elektronnal az atomok távolabb kerülnek egymástól. Az európium fémes sugara, 198 pm, megegyezik a kalciuméval, az itterbiumé 194 pm, míg szomszédaiké 172–179 pm körül van. Sűrűségük is kisebb: az európiumé 5,24 g/cm³,[1] szemben a szamárium 7,52 és a gadolínium 7,90 értékével,[2] az itterbiumé 6,90,[3] szemben a túlium 9,32 és a lutécium 9,84 értékével.",
    "src": [
     "https://periodic-table.rsc.org/element/63/Europium",
     "https://periodic-table.rsc.org/element/64/Gadolinium",
     "https://periodic-table.rsc.org/element/70/Ytterbium"
    ]
   },
   {
    "h": "#calcium&view=cat&level=higher",
    "en": "Like the alkali metals and calcium, strontium and barium, europium and ytterbium dissolve in liquid ammonia and give blue solutions:[1,2] each atom releases electrons that the ammonia molecules surround. Europium has a bright side too: its compounds give the red of many screens and lamps, and fluorescent europium compounds help protect euro banknotes against forgery.[3]",
    "hu": "Az alkálifémekhez és a kalciumhoz, stronciumhoz, báriumhoz hasonlóan az európium és az itterbium is feloldódik cseppfolyós ammóniában, kék oldatot adva:[1,2] minden atom elektronokat ad le, amelyeket ammóniamolekulák vesznek körül. Az európiumnak fényes oldala is van: vegyületei adják sok képernyő és lámpa vörös színét, és fluoreszkáló európiumvegyületek védik a hamisítás ellen az euróbankjegyeket is.[3]",
    "src": [
     "https://doi.org/10.1021/j150545a033",
     "https://www.chemistryviews.org/?p=36497",
     "https://periodic-table.rsc.org/element/63/Europium"
    ]
   },
   {
    "h": "#gadolinium&view=mag&level=higher",
    "en": "Gadolinium sits in the middle, with seven 4f electrons, all with parallel spins.[1] That makes Gd³⁺ colourless and strongly magnetic: the metal is ferromagnetic below about 20 °C,[2] and gadolinium compounds are used as contrast agents in MRI scans.[1]",
    "hu": "A gadolínium középen áll, hét 4f-elektronnal, mind párhuzamos spinnel.[1] Ezért színtelen a Gd³⁺, és ezért erősen mágneses: a fém kb. 20 °C alatt ferromágneses,[2] gadolíniumvegyületeket pedig kontrasztanyagként használnak az MR-vizsgálatokban.[1]",
    "src": [
     "https://periodic-table.rsc.org/element/64/Gadolinium",
     "https://www.mdpi.com/2073-4352/11/2/82"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Which arrangement is lower in energy in copper, 3d¹⁰ 4s¹ or 3d⁹ 4s²?",
     "hu": "Melyik elrendezés energiája kisebb a rézatomban, a 3d¹⁰ 4s¹-é vagy a 3d⁹ 4s²-é?"
    },
    "a": {
     "en": "[Ar] 3d¹⁰ 4s¹, with a filled 3d subshell.",
     "hu": "Az [Ar] 3d¹⁰ 4s¹-é, amelyben a 3d-alhéj betelt."
    }
   },
   {
    "q": {
     "en": "Which electrons does iron lose first when it forms Fe²⁺?",
     "hu": "Mely elektronjait veszíti el először a vas, amikor Fe²⁺ lesz belőle?"
    },
    "a": {
     "en": "The two 4s electrons, although along the table 4s fills before 3d.",
     "hu": "A két 4s-elektront, bár a táblázatban haladva a 4s a 3d előtt töltődik be."
    }
   },
   {
    "q": {
     "en": "Why is ytterbium's boiling point much lower than its neighbours'?",
     "hu": "Miért sokkal alacsonyabb az itterbium forráspontja, mint a szomszédaié?"
    },
    "a": {
     "en": "It keeps a full 4f¹⁴ subshell in the metal and gives only two electrons per atom to the metallic bond, not three.",
     "hu": "Fémes állapotban is megtartja telített 4f¹⁴ alhéját, és atomonként csak két elektront ad a fémes kötésbe, nem hármat."
    }
   },
   {
    "q": {
     "en": "Which ions of cerium, europium, terbium and ytterbium reach an empty, half-filled or full 4f subshell?",
     "hu": "A cérium, az európium, a terbium és az itterbium mely ionja ér el üres, félig vagy teljesen telt 4f-alhéjat?"
    },
    "a": {
     "en": "Ce⁴⁺ (4f⁰), Eu²⁺ and Tb⁴⁺ (4f⁷), Yb²⁺ (4f¹⁴).",
     "hu": "Ce⁴⁺ (4f⁰), Eu²⁺ és Tb⁴⁺ (4f⁷), Yb²⁺ (4f¹⁴)."
    }
   },
   {
    "q": {
     "en": "Why does air oxidise iron(II) easily, while manganese(II) is stable in acid?",
     "hu": "Miért oxidálja a levegő könnyen a vas(II)-t, miközben a mangán(II) savas oldatban stabil?"
    },
    "a": {
     "en": "The redox potentials decide. In acid oxygen stands at +1.23 V: above Fe³⁺/Fe²⁺ (+0.77 V), but below Mn³⁺/Mn²⁺ (about +1.5 V). The half-filled 3d⁵ helps to explain the difference: Fe²⁺ (3d⁶) reaches it by losing an electron, Mn²⁺ would lose it. How fast iron(II) is oxidised depends strongly on the pH.",
     "hu": "A redoxpotenciálok döntik el. Savas oldatban az oxigéné +1,23 V: a Fe³⁺/Fe²⁺ (+0,77 V) fölött, de a Mn³⁺/Mn²⁺ (kb. +1,5 V) alatt van. A különbséget részben a félig telt 3d⁵ magyarázza: a Fe²⁺ (3d⁶) egy elektron leadásával eléri, a Mn²⁺ elveszítené. Hogy a vas(II) milyen gyorsan oxidálódik, az erősen függ a pH-tól."
    }
   },
   {
    "q": {
     "en": "Which metals does europium resemble, and in what?",
     "hu": "Mely fémekre hasonlít az európium, és miben?"
    },
    "a": {
     "en": "Calcium, strontium and barium: two bonding electrons per atom, a similar metallic radius, a low boiling point, and blue solutions in liquid ammonia.",
     "hu": "A kalciumra, a stronciumra és a báriumra: atomonként két kötő elektron, hasonló fémes sugár, alacsony forráspont, és kék oldat cseppfolyós ammóniában."
    }
   }
  ]
 },
 {
  "id": "fblock",
  "lv": 3,
  "en": "Lanthanides and actinides",
  "hu": "Lantanoidák és aktinoidák",
  "pre": [
   "Oxidation states",
   "Half-filled and filled subshells"
  ],
  "steps": [
   {
    "h": "#cerium&view=blk&level=higher",
    "on": "La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr",
    "en": "Two rows stand below the table, as if they were a footnote. They are not: they belong in periods 6 and 7, and stand apart only to save space. Here a new subshell fills, 4f in the lanthanides and 5f in the actinides. It has seven orbitals, so there is room for 14 electrons. The filling is not quite regular, because 4f and 5d, and also 5f and 6d, are very close in energy.[1] Lanthanum and gadolinium put one electron into 5d; thorium puts two into 6d and none into 5f. Yet the chemistry of the two rows differs far more than their filling. This tour asks why.",
    "hu": "A táblázat alatt két sor áll, mintha lábjegyzet volna. Nem az: a 6. és a 7. periódusba tartoznak, és csak helytakarékosságból állnak külön. Itt új alhéj töltődik be: a lantanoidákban a 4f, az aktinoidákban az 5f. Hét pályája van, tehát 14 elektron fér el rajta. A betöltődés nem egészen szabályos, mert a 4f és az 5d, illetve az 5f és a 6d energiája nagyon közel van egymáshoz.[1] A lantán és a gadolínium egy elektront az 5d-re tesz; a tórium kettőt a 6d-re, és egyet sem az 5f-re. A két sor kémiája mégis sokkal jobban eltér, mint a betöltődésük. Ez a túra azt kérdezi, miért.",
    "fig": "fconf",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/4_f-Block_Elements/The_Lanthanides/aLanthanides:_Properties_and_Reactions"
    ]
   },
   {
    "h": "#ytterbium&view=ox&level=higher",
    "en": "The lanthanides are alike as hardly any other elements are. The reason lies in the place of the new electrons. The 4f orbitals sit deep inside the atom, within the filled 5s and 5p subshells, so the neighbours hardly notice how many electrons they hold. From outside nearly all of these atoms look the same, and in compounds they are usually +3.[1] For chemists this was a nightmare. A black stone from the Swedish village of Ytterby kept yielding new elements for over a century; ytterbium, yttrium, terbium and erbium are named after the village.[2] To free lutetium from ytterbium, Georges Urbain crystallised a salt 15 000 times.[3]",
    "hu": "A lantanoidák úgy hasonlítanak egymásra, mint szinte semelyik más elemek. Az ok az új elektronok helye. A 4f-pályák mélyen az atom belsejében vannak, a betöltött 5s- és 5p-alhéjon belül, ezért a szomszédok alig veszik észre, hány elektron van rajtuk. Kívülről szinte mindegyik atom egyformának látszik, és vegyületeikben rendszerint +3-asak.[1] A vegyészeknek ez rémálom volt. Egy fekete kőből, amely a svédországi Ytterby faluból származott, több mint egy évszázadon át kerültek elő új elemek; az itterbium, az ittrium, a terbium és az erbium a faluról kapta a nevét.[2] Georges Urbain 15 000-szer kristályosított át egy sót, hogy a lutéciumot elválassza az itterbiumtól.[3]",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Descriptive_Chemistry/Elements_Organized_by_Block/4_f-Block_Elements/The_Lanthanides/aLanthanides:_Properties_and_Reactions",
     "https://edu.rsc.org/feature/the-most-important-village-in-chemistry/3009670.article",
     "https://link.springer.com/content/pdf/10.1557/s43577-022-00288-4.pdf"
    ]
   },
   {
    "h": "#lutetium&view=ion&level=higher",
    "en": "One thing does change, slowly but steadily. At each step the nucleus gains a proton, and the added 4f electron screens it poorly, so the ion shrinks: from 103 pm for La³⁺ to 86 pm for Lu³⁺. This is the lanthanide contraction.[1] No single step is larger than about 2 pm, but this small difference is what the separation of these metals has to live on. The effect reaches further. Hafnium comes right after them, and its ion, Hf⁴⁺ with 71 pm, is practically as large as Zr⁴⁺ above it with 72. So the two occur together, and hafnium long went unnoticed in zirconium minerals.[2] In 1923 Dirk Coster and the Hungarian George de Hevesy found it in Copenhagen, by X-rays.[3]",
    "hu": "Egyvalami azért változik, lassan, de folyamatosan. Lépésenként egy proton kerül az atommagba, az új 4f-elektron pedig rosszul árnyékolja, ezért az ion zsugorodik: a La³⁺ 103 pm-éről a Lu³⁺ 86 pm-ére. Ez a lantanoidakontrakció.[1] Egyik lépés sem nagyobb kb. 2 pm-nél, ezeknek a fémeknek az elválasztása mégis erre a kis különbségre épül. A hatás messzebbre is elér. Közvetlenül utánuk a hafnium jön, és ionja, a 71 pm-es Hf⁴⁺ gyakorlatilag akkora, mint a fölötte álló, 72 pm-es Zr⁴⁺. Ezért együtt fordulnak elő, és a hafnium sokáig észrevétlen maradt a cirkóniumásványokban.[2] 1923-ban Dirk Coster és a magyar Hevesy György találta meg Koppenhágában, röntgensugárzással.[3]",
    "fig": "fradii",
    "src": [
     "https://www.open.edu/openlearn/science-maths-technology/metals-medicine/content-section-3.5.1",
     "https://periodic-table.rsc.org/podcast/72/hafnium",
     "https://www.nhm.uio.no/english/about/organization/research-collections/people/rtronnes/4/other/hf-100-eng.pdf"
    ]
   },
   {
    "h": "#europium&view=ox&level=higher",
    "en": "Not all of them keep strictly to +3. Some exceptions reach an empty, half-filled or full 4f subshell, as you saw in the tour on such subshells: Ce⁴⁺, Eu²⁺, Tb⁴⁺ and Yb²⁺. This rule has gaps. It does not explain Sm²⁺ or Pr⁴⁺, and it says nothing about how stable a state is in water. In practice it is worth a lot, though. An ion with another charge behaves differently, and suddenly the separation is easy. Cerium oxidised to +4 falls out of solution, while its neighbour lanthanum stays dissolved as La³⁺.[1] Europium can be singled out too, after reduction to +2. In the figure compare the two rows; we shall come back to the lower one.",
    "hu": "Nem mindegyik ragaszkodik szigorúan a +3-hoz. Néhány kivétel üres, félig vagy teljesen telt 4f-alhéjat ér el, ahogy az ilyen alhéjakról szóló túrában láttad: Ce⁴⁺, Eu²⁺, Tb⁴⁺ és Yb²⁺. A szabálynak vannak hézagai. Nem magyarázza a Sm²⁺-t vagy a Pr⁴⁺-t, és nem mondja meg, mennyire stabil egy állapot vízben. A gyakorlatban mégis sokat ér. Az eltérő töltésű ion másképp viselkedik, és az elválasztás hirtelen könnyű lesz. A +4-esre oxidált cérium kiválik az oldatból, a szomszédja, a lantán La³⁺-ként oldva marad.[1] Az európium is kiemelhető, ha +2-esre redukálják. Az ábrán hasonlítsd össze a két sort; az alsóra még visszatérünk.",
    "fig": "fstates",
    "src": [
     "https://sites.chemistry.unt.edu/~jimm/REDISCOVERY%207-09-2018/Hexagon%20Articles/rare%20earths%20II.pdf"
    ],
    "go": [
     [
      "halffull",
      "tour on such subshells",
      "ilyen alhéjakról szóló túrában"
     ]
    ]
   },
   {
    "h": "#neodymium&view=mag&t=298&level=higher",
    "en": "Electrons hidden so deep have their uses. Because the surroundings hardly disturb them, they give light in narrow lines of almost fixed colour: Eu³⁺ red, Tb³⁺ green. Together with the blue of Eu²⁺ they turn ultraviolet light into visible light in lamps.[1] Many 4f electrons also stay unpaired. With iron and boron neodymium makes very strong magnets, which drive electric cars and sit in wind turbines.[2] The metals are often called rare earths, yet they are not rare: there is more cerium in the Earth’s crust than copper.[3] They are just seldom concentrated in one place and hard to separate. Only promethium is truly rare: it has no stable isotope.",
    "hu": "Az ilyen mélyre rejtett elektronoknak hasznuk is van. Mivel a környezet alig zavarja őket, keskeny vonalakban, szinte állandó színnel világítanak: az Eu³⁺ vörösen, a Tb³⁺ zölden. Az Eu²⁺ kékjével együtt a lámpákban látható fénnyé alakítják az ultraibolyát.[1] Sok 4f-elektron párosítatlan is marad. A neodímium vassal és bórral nagyon erős mágnest ad; ilyen hajtja az elektromos autókat, és ilyen van a szélturbinákban.[2] Ezeket a fémeket gyakran ritkaföldfémeknek hívják, pedig nem ritkák: a földkéregben több a cérium, mint a réz.[3] Csak ritkán dúsulnak fel egy helyen, és nehéz őket elválasztani. Igazán ritka csak a prométium: nincs stabil izotópja.",
    "src": [
     "https://www.nature.com/articles/nchem.760",
     "https://www.acs.org/green-chemistry-sustainability/research-innovation/endangered-elements/neodymium.html",
     "https://pubs.usgs.gov/of/1998/0125/report.pdf"
    ]
   },
   {
    "h": "#uranium&view=ox&level=higher",
    "en": "Now the lower row. It starts quite differently. Thorium is usually +4, protactinium +5, uranium +6 or +4, and neptunium and plutonium can even reach +7. The reason is again a matter of place. The 5f orbitals reach further out than the 4f, and 5f, 6d and 7s are close in energy, so the first actinides can use them all in bonds. Plutonium is the extreme case: four of its oxidation states can exist side by side in one solution, which no other element does.[1] Going on, the 5f electrons sink deeper with the growing charge of the nucleus. From americium on +3 rules, and the row becomes like the lanthanides. Nobelium is the exception: in water it prefers +2, which leaves it a full 5f subshell.[2]",
    "hu": "Most az alsó sor. Egészen másképp kezdődik. A tórium rendszerint +4-es, a protaktínium +5-ös, az urán +6-os vagy +4-es, a neptúnium és a plutónium pedig még a +7-et is elérheti. Az ok megint a hely. Az 5f-pályák messzebbre nyúlnak ki, mint a 4f-ek, és az 5f, a 6d és a 7s energiája közel van egymáshoz, ezért az első aktinoidák mindet kötésbe vihetik. A plutónium a szélső eset: négy oxidációs állapota is megfér egymás mellett ugyanabban az oldatban, más elemnél ilyen nincs.[1] Továbbhaladva az atommag növekvő töltése egyre mélyebbre húzza az 5f-elektronokat. Az amerícium után már a +3 uralkodik, és a sor a lantanoidákhoz válik hasonlóvá. A nobélium kivétel: vízben a +2-t kedveli, így marad teljes az 5f-alhéja.[2]",
    "fig": "astates",
    "src": [
     "https://www.taylorfrancis.com/books/9780203738764/chapters/10.1201/9780203738764-21",
     "https://escholarship.org/content/qt081468qm/qt081468qm.pdf"
    ]
   },
   {
    "h": "#plutonium&view=dens&level=higher",
    "en": "You can see this change in the metals themselves. Plot how much space one mole of each metal takes up. In the upper row the line falls gently, but for two peaks: europium and ytterbium give only two electrons to the bond instead of three. In the lower row the volume falls steeply from actinium to neptunium: here the 5f electrons take part in the bond and pull the atoms together.[1] Then comes the jump. In americium they have withdrawn into the atom, and the metal takes up almost half as much space again as plutonium.[1] Plutonium stands right on this border. That is thought to be why it is so odd: on heating it passes through six different crystal structures before it melts, already at 640 °C.[2]",
    "hu": "A változás magukon a fémeken is látszik. Ábrázoljuk, mekkora helyet foglal el egy mól az egyes fémekből. A felső sorban a vonal enyhén lejt, két csúccsal: az európium és az itterbium három helyett csak két elektront ad a kötésbe. Az alsó sorban a térfogat az aktíniumtól a neptúniumig meredeken csökken: itt az 5f-elektronok részt vesznek a kötésben, és összehúzzák az atomokat.[1] Aztán jön az ugrás. Az amerícium 5f-elektronjai már visszahúzódtak az atomba, és a fém majdnem másfélszer akkora helyet foglal el, mint a plutónium.[1] A plutónium éppen ezen a határon áll. Valószínűleg ezért olyan furcsa: melegítve hat különböző kristályszerkezeten megy át, mielőtt már 640 °C-on megolvad.[2]",
    "fig": "fvol",
    "src": [
     "https://www.osti.gov/biblio/942027",
     "https://sgp.fas.org/othergov/doe/lanl/pubs/00818006.pdf"
    ]
   },
   {
    "h": "#americium&view=year&level=higher",
    "en": "The lower row was once not there at all. Until the 1940s thorium stood under hafnium, protactinium under tantalum and uranium under tungsten; their high oxidation states fitted this well. So elements 95 and 96 were expected to be like iridium and platinum, and the search for them failed. A second idea, a new row starting at uranium, did not help either. In 1944 Glenn Seaborg suggested taking these elements out of the table and starting the new row right after actinium, like that of the lanthanides. Colleagues warned him that this would ruin his reputation. But then element 95 had to resemble europium and 96 gadolinium, and with this idea both were found: americium and curium.[1] The table had misled the chemists, and, once corrected, showed them the way.",
    "hu": "Az alsó sor valamikor nem is létezett. Az 1940-es évekig a tórium a hafnium, a protaktínium a tantál, az urán a volfrám alatt állt; nagy oxidációs számaik jól illettek ehhez. Ezért azt várták, hogy a 95-ös és a 96-os elem az irídiumra és a platinára hasonlít majd, és a keresésük kudarcot vallott. Egy második ötlet, az uránnal kezdődő új sor, sem segített. 1944-ben Glenn Seaborg azt javasolta, hogy vegyék ki ezeket az elemeket a táblázatból, és az új sor közvetlenül az aktínium után kezdődjön, ahogy a lantanoidáké a lantán után. Kollégái figyelmeztették, hogy ezzel tönkreteszi a hírnevét. Így viszont a 95-ösnek az európiumra, a 96-osnak a gadolíniumra kellett hasonlítania, és ezzel a gondolattal mindkettőt megtalálták: az ameríciumot és a kűriumot.[1] A táblázat félrevezette a vegyészeket, kijavítva viszont utat mutatott nekik.",
    "src": [
     "https://www.lanl.gov/media/publications/actinide-research-quarterly/0521-source-of-the-actinide-concept"
    ],
    "fig": "oldtable"
   },
   {
    "h": "#thorium&view=hl&level=higher",
    "en": "One difference has nothing to do with electrons: every actinide is radioactive.[1] Thorium and uranium have isotopes with half-lives of billions of years, so much of them is left from the time before the Earth formed. Actinium and protactinium exist only because these two keep making them as they decay. The others, apart from traces, are made in reactors and accelerators,[1] and towards the end of the row they last less and less. They are used all the same: uranium as reactor fuel, a trace of americium-241 in one type of smoke detector,[2] the heat of plutonium-238 in space probes far from the Sun.[3] They are dangerous above all inside the body, for example when breathed in as dust. So here the nucleus decides what we can do with an element, not only its electrons.",
    "hu": "Egy különbségnek semmi köze az elektronokhoz: minden aktinoida radioaktív.[1] A tóriumnak és az uránnak több milliárd éves felezési idejű izotópja is van, ezért sok maradt belőlük még a Föld keletkezése előtti időkből. Aktínium és protaktínium csak azért van, mert ez a kettő a bomlásával folyton újratermeli. A többit, nyomoktól eltekintve, reaktorokban és gyorsítókban állítják elő,[1] és a sor vége felé egyre rövidebb életűek. Mégis használjuk őket: az uránt reaktorok üzemanyagaként, nyomnyi amerícium-241-et az egyik füstérzékelő-típusban,[2] a plutónium-238 hőjét a Naptól távol járó űrszondákban.[3] Főleg a testen belül veszélyesek, például porként belélegezve. Itt tehát nemcsak az elektronok, hanem az atommag is eldönti, mihez kezdhetünk egy elemmel.",
    "fig": "flife",
    "src": [
     "https://sites.science.oregonstate.edu/chemistry/courses/ch412/Alena%20Paulenova_webinar_Overview%20of%20Actinides%20Chemistry.pdf",
     "https://world-nuclear.org/information-library/non-power-nuclear-applications/radioisotopes-research/radioisotopes-in-consumer-products.aspx",
     "https://science.nasa.gov/about-plutonium-238/"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is it so much harder to separate neodymium from praseodymium than iron from copper?",
     "hu": "Miért sokkal nehezebb a neodímiumot elválasztani a prazeodímiumtól, mint a vasat a réztől?"
    },
    "a": {
     "en": "Both are +3, and their ions differ in size by less than 1 pm. The electron in which they differ is hidden deep inside, in 4f, so they react almost alike.",
     "hu": "Mindkettő +3-as, és az ionjaik mérete kevesebb mint 1 pm-rel tér el. Az az elektron, amelyben különböznek, mélyen belül, a 4f-en van, ezért szinte egyformán reagálnak."
    }
   },
   {
    "q": {
     "en": "Zirconium and niobium are much larger than titanium and vanadium above them. Why is hafnium not much larger than zirconium?",
     "hu": "A cirkónium és a nióbium sokkal nagyobb a fölöttük álló titánnál és vanádiumnál. Miért nem sokkal nagyobb a hafnium a cirkóniumnál?"
    },
    "a": {
     "en": "Between them lie the lanthanides, along which the ions shrink. This contraction just about cancels the growth that a new shell brings.",
     "hu": "Mert előtte ott vannak a lantanoidák, amelyek mentén az ionok zsugorodnak. Ez a kontrakció nagyjából kioltja az új héj okozta növekedést."
    }
   },
   {
    "q": {
     "en": "Uranium reaches +6 easily, neodymium above it does not. Why?",
     "hu": "Az urán könnyen eléri a +6-ot, a fölötte álló neodímium nem. Miért?"
    },
    "a": {
     "en": "The 5f orbitals of uranium reach far enough out to take part in bonds, together with 6d and 7s. The 4f electrons of neodymium are held deep inside the atom.",
     "hu": "Az urán 5f-pályái elég messzire nyúlnak ki ahhoz, hogy a 6d-vel és a 7s-sel együtt kötésben vegyenek részt. A neodímium 4f-elektronjai mélyen az atom belsejében vannak."
    }
   },
   {
    "q": {
     "en": "What stands under yttrium: lanthanum or lutetium?",
     "hu": "Mi áll az ittrium alatt: a lantán vagy a lutécium?"
    },
    "a": {
     "en": "Tables differ. An IUPAC working group argued in 2021 for lutetium, because then the f block is 14 and the d block 10 elements wide; IUPAC itself prescribes no form of the table. This page also puts lutetium there.",
     "hu": "A táblázatok eltérnek. Az IUPAC egyik munkacsoportja 2021-ben a lutécium mellett érvelt, mert így az f-mező 14, a d-mező 10 elem széles; maga az IUPAC semmilyen táblázatot nem ír elő. Ez az oldal is a lutéciumot teszi oda."
    }
   }
  ]
 },
 {
  "id": "jumps",
  "lv": 3,
  "en": "What do the ionisation jumps tell?",
  "hu": "Mit árulnak el az ionizációs ugrások?",
  "pre": [
   "Ions: atoms with a charge",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#sodium&view=ie&level=higher",
    "en": "So far we took one electron off an atom. We can go on. Sodium's first electron costs 496 kJ/mol, the second 4,560, about nine times as much.[1] The first is alone in the third shell; the second has to come out of the full second shell, closer to the nucleus. The chart in the panel shows every step for sodium, in electronvolts: 1 eV for each atom is 96.5 kJ for a mole.",
    "hu": "Eddig egyetlen elektront vettünk el az atomtól. De folytathatjuk. A nátrium első elektronja 496 kJ/mol-ba kerül, a második 4560-ba, nagyjából kilencszer annyiba.[1] Az első egyedül van a harmadik héjon; a másodikat már a betelt, a maghoz közelebbi második héjról kell elvenni. A panel grafikonja a nátrium minden lépését mutatja, elektronvoltban: atomonként 1 eV egy mólra 96,5 kJ.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/01%3A_Atoms_and_Electronic_Structure/1.12%3A_Ionization_Energy"
    ]
   },
   {
    "h": "#magnesium&view=ie&level=higher",
    "en": "Every further electron is harder to remove, because it leaves an ion that is already positive. That alone is not a jump. Look at the ratios for magnesium: 738, 1,451 and 7,733 kJ/mol.[1] The second step costs twice the first, the third over five times the second. The jump comes after two electrons: magnesium has two outer electrons, forms Mg²⁺, and does not form Mg³⁺ in chemistry.",
    "hu": "Minden további elektront nehezebb elvenni, mert már pozitív iontól szakad el. Ez önmagában még nem ugrás. Nézd meg a magnéziumnál az arányokat: 738, 1451 és 7733 kJ/mol.[1] A második lépés kétszer annyiba kerül, mint az első, a harmadik több mint ötször annyiba, mint a második. Az ugrás két elektron után jön: a magnéziumnak két külső elektronja van, Mg²⁺-iont képez, Mg³⁺ pedig a kémiában nem keletkezik.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/01%3A_Atoms_and_Electronic_Structure/1.12%3A_Ionization_Energy"
    ]
   },
   {
    "h": "#aluminium&view=ie&level=higher",
    "en": "So the energies alone give the group. An element of period 3 needs 578, 1,817, 2,745 and then 11,578 kJ/mol.[1] Counting from the first electron, the first big jump comes after the third, so it has three outer electrons: aluminium. The puzzle “Ionisation energy jumps” asks exactly this. Compare ratios, not differences: the differences grow anyway as the charge of the ion grows.",
    "hu": "Az energiákból tehát kiolvasható a csoport. Egy 3. periódusbeli elemnek 578, 1817, 2745, majd 11 578 kJ/mol kell.[1] Az elsőtől számolva az első nagy ugrás a harmadik elektron után van, tehát három külső elektronja van: ez az alumínium. Az „Ionizációsenergia-ugrások” feladvány pontosan ezt kérdezi. Az arányokat hasonlítsd össze, ne a különbségeket: a különbségek az ion töltésével amúgy is nőnek.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/01%3A_Atoms_and_Electronic_Structure/1.12%3A_Ionization_Energy"
    ]
   },
   {
    "h": "#potassium&view=ie&level=higher",
    "en": "Take off all the electrons, and the shells appear one after another. Potassium has 19: one cheap electron, then a jump,[1] eight on a rising slope, a jump, eight more, a jump, and the last two, right beside the nucleus. Counted from the inside: 2, 8, 8, 1. The shells are no invention: they can be read off measured numbers. The last electron costs about a thousand times as much as the first.",
    "hu": "Vedd el az összes elektront, és egymás után megjelennek a héjak. A káliumnak 19 van: egy olcsó elektron, aztán ugrás,[1] nyolc egy emelkedőn, ugrás, újabb nyolc, ugrás, végül az utolsó kettő, közvetlenül az atommag mellett. Belülről számolva: 2, 8, 8, 1. A héjak nem kitaláltak: mért számokból olvashatók ki. Az utolsó elektron nagyjából ezerszer annyiba kerül, mint az első.",
    "sec": "quantum",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"
    ]
   },
   {
    "h": "#chlorine&view=ea&level=higher",
    "en": "Now the other way: give the atom an electron. The electron affinity is the energy released when a lone atom takes one up. The halogens release the most, chlorine 349 kJ/mol,[1] because the newcomer completes their shell. Fluorine releases a little less, 328:[1] its atom is so small that the seven outer electrons already there push the new one harder.",
    "hu": "Most fordítva: adjunk az atomnak elektront. Az elektronaffinitás az az energia, amely felszabadul, ha egy magányos atom felvesz egyet. A halogéneknél a legtöbb, a klórnál 349 kJ/mol,[1] mert az új elektronnal betelik a héjuk. A fluornál valamivel kevesebb, 328:[1] az atomja olyan kicsi, hogy a már ott lévő hét külső elektron erősebben taszítja az újat.",
    "src": [
     "https://www.chemguide.co.uk/atoms/properties/eas.html"
    ]
   },
   {
    "h": "#nitrogen&view=ea&level=higher",
    "en": "The gaps are telling too. Neon has a full shell, beryllium and magnesium a full s subshell: a new electron would have to start a higher level, and no stable ion forms.[1] In nitrogen each 2p orbital already has one electron, so the newcomer would have to pair up; that does not pay either.[2] The pattern is the same as for ionisation: shells and subshells.",
    "hu": "A hiányok is beszédesek. A neonnak betelt héja, a berilliumnak és a magnéziumnak betelt s-alhéja van: az új elektronnak magasabb szintet kellene kezdenie, és nem lesz stabil ion.[1] A nitrogénben mindegyik 2p pályán van már egy elektron, az újnak párba kellene állnia; ez sem éri meg.[2] A mintázat ugyanaz, mint az ionizációnál: héjak és alhéjak.",
    "src": [
     "https://hyperphysics.gsu.edu/hbase/Chemical/eleaff.html",
     "https://chem.libretexts.org/Courses/Mount_Royal_University/Chem_1201/Unit_2._Periodic_Properties_of_the_Elements/2.10%3A_Electron_Affinities"
    ]
   },
   {
    "h": "#oxygen&view=ion&level=higher&charge=-2",
    "en": "Oxygen releases 141 kJ/mol with the first electron, but the second has to be pushed onto an ion that is already negative, and that costs energy.[1] A lone O²⁻ ion falls apart at once. In magnesium oxide it exists all the same: when Mg²⁺ and O²⁻ come together in a lattice, their attraction pays back far more than the electrons cost.[1] So the energies of single atoms do not decide alone what forms.",
    "hu": "Az oxigén az első elektronnál 141 kJ/mol-t ad le, a másodikat azonban már egy negatív ionra kell rákényszeríteni, és ez energiába kerül.[1] A magányos O²⁻-ion azonnal szétesik. A magnézium-oxidban mégis létezik: amikor a Mg²⁺ és az O²⁻ rácsba rendeződik, a vonzásuk sokkal többet ad vissza, mint amennyibe az elektronok kerültek.[1] Hogy mi keletkezik, azt tehát nem egyedül a magányos atomok energiái döntik el.",
    "sec": "quantum",
    "src": [
     "https://chem.libretexts.org/Courses/Mount_Royal_University/Chem_1201/Unit_2._Periodic_Properties_of_the_Elements/2.10%3A_Electron_Affinities"
    ],
    "fig": "mgostair"
   }
  ],
  "qs": [
   {
    "q": {
     "en": "An element needs 1,086, 2,352, 4,621, 6,222 and 37,832 kJ/mol for its first five electrons. In which group is it?",
     "hu": "Egy elem első öt elektronjához 1086, 2352, 4621, 6222 és 37 832 kJ/mol kell. Melyik csoportban van?"
    },
    "a": {
     "en": "In group 14: the jump comes after the fourth electron. It is carbon.",
     "hu": "A 14. csoportban: az ugrás a negyedik elektron után jön. Ez a szén."
    }
   },
   {
    "q": {
     "en": "Why does the second ionisation energy of any atom exceed the first?",
     "hu": "Miért nagyobb minden atomnál a második ionizációs energia az elsőnél?"
    },
    "a": {
     "en": "The second electron leaves an ion that is already positive, which pulls it back more strongly.",
     "hu": "A második elektron már egy pozitív iontól szakad el, amely erősebben húzza vissza."
    }
   },
   {
    "q": {
     "en": "Why does beryllium not form a stable negative ion?",
     "hu": "Miért nem képez a berillium stabil negatív iont?"
    },
    "a": {
     "en": "Its 2s subshell is full, so the new electron would have to go to the higher 2p level.",
     "hu": "Betelt a 2s-alhéja, ezért az új elektronnak a magasabb 2p szintre kellene kerülnie."
    }
   },
   {
    "q": {
     "en": "A lone O²⁻ ion falls apart. Why is there O²⁻ in magnesium oxide?",
     "hu": "A magányos O²⁻-ion szétesik. Miért van mégis O²⁻ a magnézium-oxidban?"
    },
    "a": {
     "en": "The attraction of the ions in the lattice releases more energy than it took to make them.",
     "hu": "A rácsban az ionok vonzása több energiát ad, mint amennyibe a létrehozásuk került."
    }
   }
  ]
 },
 {
  "id": "electroneg",
  "lv": 3,
  "en": "Electronegativity: one idea, six scales",
  "hu": "Elektronegativitás: egy fogalom, hat skála",
  "pre": [
   "Chemical bonds",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#fluorine&view=en&level=higher",
    "en": "Electronegativity is the power of an atom to attract electrons to itself; that is how the dictionary of IUPAC, the international union of chemists, puts it. The same entry adds that the quantity has several definitions.[1] This is unusual. A melting point is read off a thermometer, and every laboratory finds the same. Nobody has ever measured an electronegativity directly: it is always worked out from something else, and there are several candidates for that something. So this page has six scales, not one. The numbers you see now are Pauling's, the ones most textbooks print. This tour asks where the idea comes from, what each method looks at, why the scales mostly agree, and what it means when they do not.",
    "hu": "Az elektronegativitás az atomnak az a képessége, hogy elektronokat vonz magához; így írja a IUPAC, a kémikusok nemzetközi szövetségének szótára. Ugyanez a szócikk hozzáteszi, hogy a mennyiségnek többféle meghatározása van.[1] Ez szokatlan. Az olvadáspontot hőmérőről olvassuk le, és minden laboratórium ugyanazt kapja. Elektronegativitást viszont még senki sem mért közvetlenül: mindig valami másból számolják ki, és erre a másra több jelölt is van. Ezért van ezen az oldalon hat skála, nem egy. A most látható számok Paulingéi, a legtöbb tankönyv ezeket közli. Ez a túra annak jár utána, honnan jön a fogalom, mit néz az egyes módszer, miért egyeznek többnyire a skálák, és mit jelent, ha nem.",
    "src": [
     "https://old.goldbook.iupac.org/html/E/E01990.html"
    ]
   },
   {
    "h": "#oxygen&view=en&level=higher",
    "en": "The idea is older than the electron. Around 1800 the first batteries split compounds with electric current, and some elements gathered at one pole, some at the other. Amedeo Avogadro drew up an order of the elements from such signs in 1809. In 1811 Jöns Jacob Berzelius gave it the word electronegativity.[1] He held that every compound is kept together by the attraction of a positive and a negative part. That worked for salts and simple oxides, but not for the growing number of organic compounds, and by the middle of the century the theory was given up.[2] The word outlived it. Chemists went on using the order of the elements, without numbers: it told them which reactions would be vigorous and which compounds stable. What they lacked was a way to calculate it.",
    "hu": "A fogalom régebbi az elektronnál. 1800 körül az első elemek (galvánelemek) áramával vegyületeket bontottak, és egyes elemek az egyik, mások a másik póluson gyűltek össze. Amedeo Avogadro 1809-ben ilyen jelekből állította sorba az elemeket. Jöns Jacob Berzelius 1811-ben adta hozzá az elektronegativitás szót.[1] Szerinte minden vegyületet egy pozitív és egy negatív rész vonzása tart össze. Ez a sóknál és az egyszerű oxidoknál bevált, az egyre több szerves vegyületnél nem, és a század közepére feladták az elméletet.[2] A szó túlélte. A kémikusok továbbra is használták az elemek sorrendjét, számok nélkül: megmutatta, melyik reakció lesz heves, és melyik vegyület stabil. Az hiányzott, hogy ki is lehessen számolni.",
    "fig": "entime",
    "src": [
     "https://arxiv.org/pdf/1004.0186",
     "https://homepages.uc.edu/~jensenwb/reprints/090.%20EN%20(II).pdf"
    ]
   },
   {
    "h": "#hydrogen&view=en&level=higher",
    "on": "H F Cl Br I",
    "en": "In 1932 Linus Pauling found a way in: the strength of bonds. If two different atoms shared their electrons equally, their bond should be about as strong as the average of the bonds that each forms with its own kind. The figure shows that it is stronger. Pauling put the surplus down to the unequal sharing: the bond is partly ionic, and the opposite charges add to it.[1] So a surplus of energy tells how unequal the two atoms are. For H–Cl it is 92 kJ/mol, or 0.96 electronvolts. Its square root is 0.98, and the difference of the two values in the table is 0.96. Fluorine and bromine come out nearly as well, iodine less so: the table rests on many bonds, not on this one.",
    "hu": "Linus Pauling 1932-ben talált rá utat: a kötések erősségét. Ha két különböző atom egyenlően osztozna az elektronokon, a kötésük nagyjából olyan erős lenne, mint annak a két kötésnek az átlaga, amelyet ki-ki a saját fajtájával alkot. Az ábra szerint erősebb. Pauling a többletet az egyenlőtlen osztozkodásnak tulajdonította: a kötés részben ionos, és az ellentétes töltések vonzása hozzáadódik.[1] Az energiatöbblet tehát megmondja, mennyire egyenlőtlen a két atom. A H–Cl kötésnél ez 92 kJ/mol, vagyis 0,96 elektronvolt. Ennek négyzetgyöke 0,98, a táblázatban a két érték különbsége pedig 0,96. A fluor és a bróm is majdnem ilyen jól kijön, a jód kevésbé: a táblázat sok kötésen alapul, nem csak ezen az egyen.",
    "fig": "ensurplus",
    "src": [
     "https://web.chemteam.info/Chem-History/Pauling-1932/Pauling-electroneg-1932.html"
    ]
   },
   {
    "h": "#lead&view=en&level=higher",
    "en": "Why the square root? Because then the numbers add up. Pauling saw that the root of the surplus for H–C plus that for C–F gives about the same as for H–N plus N–F.[1] So the atoms can be placed along one line, as towns along a road. But the method gives only distances. Someone has to say where the road begins, and that is a choice: in 1932 hydrogen stood at 0 and fluorine at 2.00;[1] later hydrogen was set at 2.1,[2] and since Allred's revision of 1961 it is 2.20.[3] The method has two limits. Where there are no bonds, there is no number: helium, neon and argon are empty here. And the same element pulls differently in different states: lead has 1.87 as +2, but 2.33 as +4. The table can show only one of the two.",
    "hu": "Miért négyzetgyök? Mert így összeadhatók a számok. Pauling észrevette, hogy a H–C és a C–F kötés többletének gyöke együtt nagyjából annyi, mint a H–N és az N–F kötésé.[1] Az atomok tehát elhelyezhetők egyetlen vonal mentén, mint városok egy út mellett. A módszer azonban csak távolságokat ad. Valakinek meg kell mondania, hol kezdődik az út, és ez választás kérdése: 1932-ben a hidrogén állt a 0-nál, a fluor pedig 2,00-nál;[1] később a hidrogént 2,1-re tették,[2] Allred 1961-es átdolgozása óta pedig 2,20.[3] A módszernek két korlátja van. Ahol nincs kötés, ott szám sincs: a hélium, a neon és az argon itt üres. És ugyanaz az elem más állapotban másképp vonz: az ólom értéke +2-esként 1,87, +4-esként 2,33. A táblázat csak az egyiket mutathatja.",
    "src": [
     "https://web.chemteam.info/Chem-History/Pauling-1932/Pauling-electroneg-1932.html",
     "https://old.goldbook.iupac.org/html/E/E01990.html",
     "https://knowledgedoor.com/2/elements_handbook/allred_electronegativity.html"
    ]
   },
   {
    "h": "#chlorine&view=en&level=higher&scale=mulliken",
    "on": "H Li C N O F Na Cl",
    "en": "Robert Mulliken asked the single atom instead, in 1934. Let two atoms, A and B, compete for one electron. If A gives and B takes, this costs the ionisation energy of A and returns the electron affinity of B. The other way round it costs that of B and returns that of A. When the two ways cost the same, neither atom pulls harder. Put the equation in order, and for both atoms the same sum stands on its side: ionisation energy plus electron affinity. Half of it is Mulliken's electronegativity:[1] how hard an atom holds its own electron and how gladly it takes another. The result has a unit, the electronvolt. The weakness is that a lone atom is not an atom in a bond, and for many elements the electron affinity is known only as an estimate.",
    "hu": "Robert Mulliken 1934-ben inkább a magányos atomot kérdezte. Versengjen két atom, A és B egyetlen elektronért! Ha A adja le és B veszi fel, az A ionizációs energiájába kerül, és B elektronaffinitása térül meg belőle. A fordított út B ionizációs energiájába kerül, és A elektronaffinitása térül meg. Ha a két út ugyanannyiba kerül, egyik atom sem vonz erősebben. Rendezd az egyenletet, és mindkét atomnál ugyanaz az összeg marad a maga oldalán: ionizációs energia plusz elektronaffinitás. Ennek a fele Mulliken elektronegativitása:[1] milyen erősen tartja az atom a saját elektronját, és mennyire szívesen fogad még egyet. Az eredménynek mértékegysége is van, az elektronvolt. A gyengéje az, hogy a magányos atom nem kötésben lévő atom, és sok elem elektronaffinitása csak becslésként ismert.",
    "fig": "enmull",
    "src": [
     "https://arxiv.org/pdf/1004.0186"
    ]
   },
   {
    "h": "#iodine&view=en&level=higher&scale=allred",
    "on": "F Cl Br I",
    "en": "A. L. Allred and Eugene Rochow thought as physicists do, in 1958: if an atom pulls, let us calculate the force. The nucleus attracts, the other electrons screen part of its charge, and the pull weakens with the square of the distance. So they divided the effective charge by the square of the covalent radius. A multiplier and a constant then turn the result into numbers of Pauling's size.[1] The figure does this for the halogens. By this count an outer electron feels the same charge in bromine and in iodine, yet the pull drops, because the atom is larger. The method needs no bond energies, so every element with a known radius can have a value. But it is only as good as the radius: with the 57 pm that this page gives for fluorine, instead of the older 72 pm, the same formula would yield 6.1, not 4.1.",
    "hu": "A. L. Allred és Eugene Rochow 1958-ban úgy gondolkodott, mint a fizikusok: ha az atom vonz, számoljuk ki az erőt! Az atommag vonz, a többi elektron a töltésének egy részét leárnyékolja, és a vonzás a távolság négyzetével gyengül. Elosztották hát az effektív magtöltést a kovalens sugár négyzetével. Egy szorzó és egy állandó aztán Pauling értékeihez hasonló nagyságú számokká alakítja az eredményt.[1] Az ábra a halogéneknél végzi ezt el. Eszerint egy külső elektron a brómban és a jódban ugyanakkora töltést érez, a vonzás mégis csökken, mert nagyobb az atom. A módszerhez nem kellenek kötési energiák, így minden ismert sugarú elemnek lehet értéke. De csak annyira jó, amennyire a sugár: ha a fluornál a régebbi 72 pm helyett az ezen az oldalon szereplő 57 pm-rel számolnánk, ugyanez a képlet 6,1-et adna, nem 4,1-et.",
    "fig": "enpull",
    "src": [
     "https://winter.group.shef.ac.uk/webelements/periodicity/eneg_allred_rochow/circles.html"
    ]
   },
   {
    "h": "#neon&view=en&level=higher&scale=allen",
    "en": "Leland Allen looked at the light of atoms. Their spectra tell how much energy holds each electron. Take the average for the valence electrons, s and p together: that is Allen's scale of 1989.[1] It uses measured data of free atoms, so the noble gases get a place too, and neon stands at the very top. It holds its own electrons most tightly, but it hardly ever shares any. So this scale answers a slightly different question. Even here someone has to choose. In 2019 Martin Rahm, Tao Zeng and Roald Hoffmann took the lowest state of the atom instead of an average over its states, and oxygen fell from 21.4 to 18.6 eV. In zinc they counted the full d subshell as valence and got 15.9; without it they get 9.4.[2] The atom is the same. The question has changed.",
    "hu": "Leland Allen az atomok fényét nézte. A színképükből kiderül, mekkora energia tartja az egyes elektronokat. Vedd ennek az átlagát a vegyértékelektronokra, az s- és a p-elektronokra együtt: ez Allen 1989-es skálája.[1] Szabad atomok mért adataira épül, így a nemesgázok is helyet kapnak, és a neon kerül a legtetejére. Ez tartja a legerősebben a saját elektronjait, csakhogy szinte soha nem osztozik rajtuk. Ez a skála tehát kissé más kérdésre felel. Választani itt is kell. 2019-ben Martin Rahm, Tao Zeng és Roald Hoffmann az atom állapotainak átlaga helyett a legalacsonyabb energiájú állapotot vette, és az oxigén értéke 21,4-ről 18,6 eV-ra csökkent. A cinknél a telt d-alhéjat is vegyértékhéjnak számolták, és 15,9-et kaptak; nélküle 9,4 jön ki.[2] Az atom ugyanaz. A kérdés változott.",
    "src": [
     "https://winter.group.shef.ac.uk/webelements/periodicity/eneg_allen/balls.html",
     "https://doi.org/10.1021/jacs.8b10246"
    ]
   },
   {
    "h": "#carbon&view=en&level=higher&scale=oganov",
    "on": "Li Be B C N O F",
    "en": "Now put the six side by side. To compare them, the figure stretches each scale so that caesium stands at the bottom and fluorine at the top. From lithium to fluorine the order is the same on all of them, with one swap: on Mulliken's scale beryllium stands above boron. This is worth a thought. One method starts from bond energies, another from spectra, a third from a force. They are not even the same kind of quantity: Pauling's is the square root of an energy.[1] Yet they agree, because behind each stands largely the same thing: how much of the nuclear charge the outer electrons feel, and from how far. But take care. The numbers of Allred–Rochow and Allen were fitted to Pauling's range, so their similar size proves nothing. The common order does: it was not put in by hand.",
    "hu": "Most tedd egymás mellé a hatot. Az összevetéshez az ábra mindegyik skálát úgy nyújtja meg, hogy a cézium legyen alul, a fluor felül. A lítiumtól a fluorig mindegyiken ugyanaz a sorrend, egyetlen cserével: Mulliken skáláján a berillium a bór fölött áll. Ezen érdemes elgondolkodni. Az egyik módszer kötési energiákból indul, a másik színképekből, a harmadik egy erőből. Még csak nem is ugyanolyan fajta mennyiségek: Paulingé egy energia négyzetgyöke.[1] Mégis egyeznek, mert mindegyik mögött nagyrészt ugyanaz áll: mennyit éreznek a külső elektronok a mag töltéséből, és milyen messziről. De vigyázz! Az Allred–Rochow- és az Allen-skála számait Pauling tartományához igazították, ezért a hasonló nagyságuk semmit sem bizonyít. A közös sorrend viszont igen: azt senki sem tette bele kézzel.",
    "fig": "enrow",
    "src": [
     "https://mdpi.com/1420-3049/27/23/8215"
    ]
   },
   {
    "h": "#tungsten&view=en&level=higher",
    "on": "H B W Mo Pt Au",
    "en": "A few elements jump out of line. Pauling's scale puts tungsten, platinum and gold above hydrogen; all the others put them below. Who is right? Look for a consequence that can be checked. If tungsten really pulled harder than boron, the metal in tungsten boride would be negative. Quantum chemical calculations find the opposite: about +0.7 on tungsten and −0.7 on boron. This was one reason why Christian Tantardini and Artem Oganov changed Pauling's formula in 2021: in theirs the surplus multiplies the bond energy instead of being added to it, and all metals come out below boron and hydrogen.[1] Still, their numbers cannot be mixed with the old ones. A large gap between scales is therefore a warning sign: it shows where a method is stretched beyond what it was made for. Here this means the heavy transition metals.",
    "hu": "Néhány elem kiugrik a sorból. Pauling skálája a volfrámot, a platinát és az aranyat a hidrogén fölé teszi, az összes többi alá. Kinek van igaza? Keress olyan következményt, amely ellenőrizhető! Ha a volfrám tényleg erősebben vonzana, mint a bór, a volfrám-boridban a fém lenne negatív. A kvantumkémiai számítások szerint fordítva van: a volfrámon kb. +0,7, a bóron −0,7 a töltés. Részben ezért változtatta meg Pauling képletét 2021-ben Christian Tantardini és Artem Oganov: náluk a többlet szorozza a kötési energiát, nem hozzáadódik, és minden fém a bór és a hidrogén alá kerül.[1] Az ő számaik azonban nem keverhetők a régiekkel. A skálák közti nagy eltérés tehát figyelmeztető jel: megmutatja, hol feszítik túl a módszert azon, amire készült. Itt ezek a nehéz átmenetifémek.",
    "fig": "enmetals",
    "src": [
     "https://www.nature.com/articles/s41467-021-22429-0"
    ]
   },
   {
    "h": "#sulfur&view=en&level=higher",
    "on": "C S",
    "en": "So how should you read these numbers? First: compare only within one scale. Second: trust large differences, not small ones. Does sulfur pull harder than carbon? Pauling, Allen and Tantardini–Oganov say yes, by a little; Mulliken, Allred–Rochow and Rahm say no. Three against three: for this pair the word itself gives no firm answer, and you have to look at the molecule. Third: the atom is not alone. By one estimate carbon has 2.5 when it holds four neighbours, but 3.2 in a straight chain with a triple bond.[1] Electronegativity is a model, an outline of many details in one number. It tells well which way the electrons lean and roughly how far. It does not tell the exact charge, or whether a bond is “ionic”. Try the scale switch above the table, or set two scales against each other under Patterns.",
    "hu": "Hogyan olvasd hát ezeket a számokat? Először: csak egy skálán belül hasonlíts. Másodszor: a nagy különbségekben bízz, a kicsikben ne. Erősebben vonz-e a kén, mint a szén? Pauling, Allen és Tantardini–Oganov szerint igen, egy kicsivel; Mulliken, Allred–Rochow és Rahm szerint nem. Három a három ellen: ennél a párnál maga a fogalom nem ad biztos választ, a molekulát kell megnézni. Harmadszor: az atom nincs egyedül. Egy becslés szerint a szén értéke 2,5, ha négy szomszédja van, de 3,2 egy egyenes láncban, hármas kötéssel.[1] Az elektronegativitás modell: sok részlet vázlata egyetlen számban. Jól megmondja, merre tolódnak el az elektronok, és nagyjából azt is, mennyire. Nem mondja meg a pontos töltést, sem azt, hogy egy kötés „ionos”-e. Próbáld ki a skálaválasztót a táblázat fölött, vagy vess össze két skálát az Összefüggésekben.",
    "src": [
     "https://mdpi.com/1420-3049/27/23/8215"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Neon has no value on the Pauling scale but the highest one on the Allen scale. Is one of them wrong?",
     "hu": "A neonnak a Pauling-skálán nincs értéke, az Allen-skálán viszont az övé a legnagyobb. Hibás valamelyik?"
    },
    "a": {
     "en": "No. Pauling needs bond energies, and neon forms no ordinary bonds. Allen asks how tightly a free atom holds its electrons, and neon does so most of all. Two questions, two answers.",
     "hu": "Nem. Paulinghoz kötési energia kell, a neon pedig nem alkot szokásos kötést. Allen azt kérdezi, milyen erősen tartja a szabad atom az elektronjait, és ebben a neon az első. Két kérdés, két válasz."
    }
   },
   {
    "q": {
     "en": "Why is it not enough to measure the energy of the H–F bond to know how unequal its two atoms are?",
     "hu": "Miért nem elég a H–F kötés energiáját megmérni ahhoz, hogy tudjuk, mennyire egyenlőtlen a két atomja?"
    },
    "a": {
     "en": "You need something to compare it with: the H–H and F–F bonds. Only the surplus over their average counts.",
     "hu": "Kell hozzá viszonyítási alap: a H–H és az F–F kötés. Csak az átlaguk feletti többlet számít."
    }
   },
   {
    "q": {
     "en": "Hydrogen is 2.20 on one scale and 3.04 on another. Has it become more electronegative?",
     "hu": "A hidrogén értéke az egyik skálán 2,20, a másikon 3,04. Erősebben vonz a másodikon?"
    },
    "a": {
     "en": "No, only the yardstick has changed. On the second scale (Tantardini–Oganov) carbon has 3.15 instead of 2.55. The order of the two is the same.",
     "hu": "Nem, csak a mérce más. A második skálán (Tantardini–Oganov) a szén értéke is 3,15 a 2,55 helyett. A kettő sorrendje ugyanaz."
    }
   },
   {
    "q": {
     "en": "On two scales chlorine has almost the same number. Does this prove that both methods are right?",
     "hu": "Két skálán majdnem ugyanaz a szám áll a klórnál. Bizonyítja ez, hogy mindkét módszer jó?"
    },
    "a": {
     "en": "Not by itself. Allred–Rochow and Allen were both fitted to Pauling’s range. The order of many elements is a better test, or a prediction that can be checked.",
     "hu": "Önmagában nem. Az Allred–Rochow- és az Allen-skálát is Pauling tartományához igazították. Jobb próba sok elem sorrendje, vagy egy ellenőrizhető jóslat."
    }
   }
  ]
 },
 {
  "id": "forces",
  "lv": 3,
  "en": "Forces between molecules",
  "hu": "Erők a molekulák között",
  "pre": [
   "Chemical bonds"
  ],
  "steps": [
   {
    "h": "#oxygen&view=lewis&level=higher",
    "en": "To see how molecules attract each other we need their shape. Electron pairs repel, so the pairs around an atom spread as far apart as they can. Four pairs point to the corners of a tetrahedron: methane, CH₄, 109.5°. In ammonia one of the four is a lone pair, in water two; lone pairs take a little more room, and the angles shrink to about 107° and 104.5°.[1] In CO₂ the carbon has only two directions to serve, so the molecule is straight.",
    "hu": "Hogy lássuk, hogyan vonzzák egymást a molekulák, tudnunk kell az alakjukat. Az elektronpárok taszítják egymást, ezért az atom körül olyan messze kerülnek egymástól, amennyire lehet. Négy pár egy tetraéder csúcsai felé mutat: metán, CH₄, 109,5°. Az ammóniában a négyből egy, a vízben kettő nemkötő pár; ezeknek kicsit több hely kell, és a szög kb. 107°-ra, illetve 104,5°-ra csökken.[1] A CO₂-ban a szénnek csak két irányba kell kötnie, ezért a molekula egyenes.",
    "sec": "atom",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
    ],
    "fig": "shapes"
   },
   {
    "h": "#oxygen&view=en&level=higher",
    "en": "Now charges and shape together. The O–H bond is polar: its oxygen end is slightly negative, its hydrogen end slightly positive. Water is bent, so the two bonds do not cancel, and the molecule has a negative and a positive side: it is a dipole. The two C=O bonds of carbon dioxide are polar too, but in a straight molecule they pull in opposite directions, so it is nonpolar as a whole.[1]",
    "hu": "Most a töltés és az alak együtt. Az O–H kötés poláris: az oxigén felőli vége kissé negatív, a hidrogén felőli kissé pozitív. A víz molekulája hajlott, ezért a két kötés hatása nem oltja ki egymást, és a molekulának van egy negatív és egy pozitív oldala: dipólus. A szén-dioxid két C=O kötése is poláris, de az egyenes molekulában ellentétes irányba húznak, ezért a molekula egészében apoláris.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity"
    ],
    "fig": "dipoles"
   },
   {
    "h": "#iodine&view=bp&level=higher",
    "en": "Dipoles attract each other, but nonpolar molecules do too. The electrons are always moving, so for an instant one side of a molecule is slightly negative, and this shifts the electrons of its neighbour: the attraction is called dispersion.[1] Among similar molecules, more electrons usually mean a cloud that shifts more easily and a stronger attraction. Go down the halogens: fluorine and chlorine are gases, bromine a liquid, iodine a solid.[1] The noble gases follow the same trend, from helium (4 K) to radon (211 K).",
    "hu": "A dipólusok vonzzák egymást, de az apoláris molekulák is. Az elektronok folyton mozognak, ezért egy-egy pillanatra a molekula egyik oldala kissé negatív, és ez eltolja a szomszéd elektronjait: ezt a vonzást diszperziós kölcsönhatásnak hívjuk.[1] Hasonló molekulák között a több elektron rendszerint könnyebben eltolódó felhőt és erősebb vonzást jelent. Menj végig lefelé a halogéneken: a fluor és a klór gáz, a bróm folyadék, a jód szilárd.[1] A nemesgázok forráspontja ugyanígy nő, a héliumtól (4 K) a radonig (211 K).",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
    ]
   },
   {
    "h": "#view=scat&level=higher&question=14",
    "en": "Here are the boiling points of the simple hydrides, such as CH₄, NH₃, H₂O and HF. Down each group they usually rise: more electrons, stronger dispersion. But the first members of three groups, ammonia, water and hydrogen fluoride, boil far too high.[1] If water followed its group it would be a gas in your kitchen. Something else must hold these molecules together.",
    "hu": "Itt az egyszerű hidridek, például a CH₄, az NH₃, a H₂O és a HF forráspontja látható. Egy csoportban lefelé többnyire nő: több elektron, erősebb diszperzió. Három csoport első tagja azonban, az ammónia, a víz és a hidrogén-fluorid, túl magasan forr.[1] Ha a víz követné a csoportját, a konyhádban gáz volna. Ezeket a molekulákat valami másnak is össze kell tartania.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces"
    ]
   },
   {
    "h": "#nitrogen&view=en&level=higher",
    "en": "It is the hydrogen bond. It usually forms when a hydrogen bound to nitrogen, oxygen or fluorine comes close to a lone pair of another such atom.[1] It is far weaker than a covalent bond:[2] in water about 23 kJ/mol, while breaking an O–H bond of the molecule takes about 490, some twenty times as much. But there are many of them. They keep water liquid, hold the molecules of ice in an open lattice, so that ice floats,[3] and join the two strands of DNA.[1]",
    "hu": "Ez a hidrogénkötés. Rendszerint akkor jön létre, ha egy nitrogénhez, oxigénhez vagy fluorhoz kötött hidrogén egy másik ilyen atom nemkötő elektronpárjának közelébe kerül.[1] Sokkal gyengébb a kovalens kötésnél:[2] vízben nagyjából 23 kJ/mol, míg a molekula egyik O–H kötésének felszakításához kb. 490 kell, vagyis hússzor annyi. De nagyon sok van belőle. Ettől folyékony a víz, ez tartja a jég molekuláit laza rácsban, ezért úszik a jég,[3] és ez köti össze a DNS két szálát.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces",
     "https://chem.libretexts.org/Courses/University_of_California_Davis/Chem_8A%3A_Organic_Chemistry_-_Brief_Course_(Franz)/02%3A_Electronic_Structure_and_Covalent_Bonding/2.11%3A_The_Bonds_in_Water",
     "https://chem1.com/acad/webtext/states/water.html"
    ],
    "fig": "icewater"
   },
   {
    "h": "#iodine&view=vdw&level=higher",
    "en": "How close do atoms come that are not bonded to each other? As far as their electron clouds allow: for two atoms of the same element, half of this distance is the van der Waals radius. For iodine it is 204 pm,[1] against a covalent radius of 139 pm. In solid iodine the two atoms of a molecule are close together and the molecules lie farther apart, held only by the weak forces, so iodine turns into violet vapour when gently warmed.",
    "hu": "Milyen közel kerülnek egymáshoz a nem kötődő atomok? Addig, ameddig az elektronfelhőik engedik: ugyanazon elem két atomjánál ennek a távolságnak a fele a Van der Waals-sugár. A jódé 204 pm,[1] a kovalens sugara 139 pm. A szilárd jódban a molekula két atomja közel van egymáshoz, a molekulák viszont távolabb, és csak gyenge erők tartják össze őket, ezért a jód enyhe melegítésre ibolyaszínű gőzzé alakul.",
    "src": [
     "https://pubs.rsc.org/en/content/articlehtml/2013/dt/c3dt50599e"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does H₂O boil at 100 °C while H₂S boils at −60 °C?",
     "hu": "Miért forr a H₂O 100 °C-on, a H₂S pedig −60 °C-on?"
    },
    "a": {
     "en": "Water molecules hold each other with hydrogen bonds; oxygen is small and strongly electronegative, sulfur is not.",
     "hu": "A vízmolekulákat hidrogénkötések tartják össze; az oxigén kicsi és erősen elektronegatív, a kén nem."
    }
   },
   {
    "q": {
     "en": "Carbon dioxide has two polar bonds. Why is the molecule nonpolar?",
     "hu": "A szén-dioxidban két poláris kötés van. Miért apoláris a molekula?"
    },
    "a": {
     "en": "It is straight, so the two bonds pull equally in opposite directions and cancel.",
     "hu": "Egyenes, ezért a két kötés egyforma erősen, ellentétes irányba húz, és kioltják egymást."
    }
   },
   {
    "q": {
     "en": "Chlorine is a gas and iodine a solid at room temperature. Why?",
     "hu": "A klór szobahőmérsékleten gáz, a jód szilárd. Miért?"
    },
    "a": {
     "en": "Iodine molecules have many more electrons, so the dispersion forces between them are stronger.",
     "hu": "A jódmolekulákban sokkal több az elektron, ezért erősebb közöttük a diszperziós kölcsönhatás."
    }
   },
   {
    "q": {
     "en": "Methane, ammonia and water all have four electron pairs around the central atom. Why are their bond angles different?",
     "hu": "A metánban, az ammóniában és a vízben is négy elektronpár van a központi atom körül. Miért más mégis a kötésszögük?"
    },
    "a": {
     "en": "Ammonia has one lone pair and water two; lone pairs take more room and push the bonds closer together.",
     "hu": "Az ammóniának egy, a víznek két nemkötő párja van; ezeknek több hely kell, és közelebb nyomják egymáshoz a kötéseket."
    }
   }
  ]
 },
 {
  "id": "crystals",
  "lv": 3,
  "en": "How are the atoms of a crystal arranged?",
  "hu": "Hogyan rendeződnek a kristály atomjai?",
  "pre": [
   "Chemical bonds",
   "How much is a mole?"
  ],
  "steps": [
   {
    "h": "#polonium&view=lat&level=higher",
    "en": "In a crystal the atoms repeat one pattern in every direction. The unit cell is a box whose copies, stacked side by side, build the whole crystal. The simplest has an atom at each corner of a cube. Every atom then touches six others, and touching spheres fill only 52% of the space. Such loose stacking is rare: polonium is the only element that has it at normal pressure.[1] You can turn the lattice in the panel.",
    "hu": "A kristályban az atomok minden irányban ugyanazt a mintát ismétlik. Az elemi cella olyan doboz, amelynek egymás mellé rakott másolataiból az egész kristály felépül. A legegyszerűbben egy kocka minden csúcsán ül egy atom. Ekkor minden atom hat másikat érint, és az egymást érintő gömbök a térnek csak 52%-át töltik ki. Az ilyen laza rendeződés ritka: normál nyomáson egyedül a polóniumé ilyen.[1] A panelen elforgathatod a rácsot.",
    "sec": "lattice",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids"
    ]
   },
   {
    "h": "#iron&view=lat&level=higher",
    "en": "Put one more atom in the middle of the cube, and you have the body-centred cubic lattice: eight neighbours, 68% of the space filled.[1] Iron has it at room temperature, and so do the alkali metals, chromium and tungsten. How many atoms belong to one cell? A corner atom is shared by eight cells, so the eight corners make one atom, and the one in the middle makes two. A smaller, slanted box could also build this crystal, but the cube shows its symmetry best.",
    "hu": "Tegyél még egy atomot a kocka közepére, és megvan a tércentrált köbös rács: nyolc szomszéd, 68%-os térkitöltés.[1] Szobahőmérsékleten ilyen a vas, az alkálifémek, a króm és a volfrám is. Hány atom tartozik egy cellához? A csúcson ülő atomon nyolc cella osztozik, ezért a nyolc csúcs együtt egy atomot ad, a középsővel pedig kettő. Egy kisebb, ferde dobozból is fel lehetne építeni ezt a kristályt, de a kocka mutatja meg legjobban a szimmetriáját.",
    "sec": "lattice",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids"
    ]
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "Greengrocers stack oranges more tightly: each layer sits in the hollows of the one below. Every atom touches twelve others, and 74% of the space is filled.[1] Kepler suspected in 1611 that equal spheres cannot be packed more densely; the proof, by Thomas Hales, came only in 1998 and needed computers.[2] If every fourth layer lies above the first (ABC), the lattice is face-centred cubic: copper, silver, gold, aluminium.[1]",
    "hu": "A zöldséges ennél szorosabban rakja a narancsot: minden réteg az alatta lévő mélyedéseibe ül. Így minden atom tizenkét másikat érint, és a tér 74%-a telik meg.[1] Kepler 1611-ben sejtette meg, hogy egyforma gömböket ennél sűrűbben nem lehet elrendezni; a bizonyítás, Thomas Hales munkája, csak 1998-ban született meg, számítógépek segítségével.[2] Ha minden negyedik réteg kerül az első fölé (ABC), a rács lapcentrált köbös: réz, ezüst, arany, alumínium.[1]",
    "sec": "lattice",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",
     "https://arxiv.org/pdf/2006.00603"
    ],
    "fig": "stackabc"
   },
   {
    "h": "#magnesium&view=lat&level=higher",
    "en": "If already the third layer lies above the first (ABAB), the lattice is hexagonal close-packed: magnesium, titanium, cobalt. The neighbours and the space filled are the same, twelve and 74%,[1] yet the metals behave differently. Layers of atoms slide over each other most easily along close-packed planes. A face-centred cubic crystal has such planes in four directions, a hexagonal one in only one: this is one reason why copper and gold are easy to shape cold, while magnesium cracks sooner.[2]",
    "hu": "Ha már a harmadik réteg az első fölé kerül (ABAB), a rács hatszöges, szoros illeszkedésű: magnézium, titán, kobalt. A szomszédok száma és a térkitöltés ugyanaz, tizenkettő és 74%,[1] a fémek mégis másképp viselkednek. Az atomrétegek a szorosan illeszkedő síkok mentén csúsznak el a legkönnyebben egymáson. A lapcentrált köbös kristályban négy irányban vannak ilyen síkok, a hatszögesben csak egyben: részben ezért alakítható hidegen könnyen a réz és az arany, a magnézium pedig ezért reped meg hamarabb.[2]",
    "sec": "lattice",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",
     "https://arxiv.org/pdf/1605.02946"
    ],
    "fig": "stackab"
   },
   {
    "h": "#copper&view=met&level=higher",
    "en": "The lattice gives sizes. In copper neighbouring atoms are 256 pm apart; half of that, 128 pm, is the metallic radius shown here. It gives the density too. A copper cell is a cube with edges of 362 pm holding four atoms.[1] Four atoms weigh 4 × 63.55 g divided by 6.022 × 10²³, and divided by the volume of the cube this makes about 8.9 g/cm³. Measure the density of a piece of copper, and you find practically the same.",
    "hu": "A rács megadja a méreteket. A rézben a szomszédos atomok távolsága 256 pm; ennek a fele, 128 pm az itt látható fémes sugár. A sűrűség is kiszámítható. A réz cellája 362 pm élű kocka, benne négy atom.[1] Négy atom tömege 4 × 63,55 g osztva 6,022 × 10²³-nal, ezt a kocka térfogatával elosztva nagyjából 8,9 g/cm³ jön ki. Ha megméred egy darab réz sűrűségét, gyakorlatilag ugyanezt kapod.",
    "src": [
     "https://winter.group.shef.ac.uk/webelements/copper/crystal_structure.html"
    ]
   },
   {
    "h": "#silicon&view=lat&level=higher",
    "en": "Not every crystal packs tightly. In silicon, as in diamond, each atom has four covalent bonds pointing to the corners of a tetrahedron.[1] The direction of the bonds decides, not the space: only four neighbours, and just 34% filled.[2] Such crystals are hard but brittle. If a layer were to slide, the bonds would have to break, so the crystal breaks instead of bending.",
    "hu": "Nem minden kristály szoros. A szilíciumban, akárcsak a gyémántban, minden atomnak négy kovalens kötése van, egy tetraéder csúcsai felé.[1] Itt a kötések iránya dönt, nem a helykihasználás: csak négy szomszéd, és mindössze 34%-os térkitöltés.[2] Az ilyen kristály kemény, de rideg. Ha egy réteg elcsúszna, a kötéseknek kellene felszakadniuk, ezért a kristály hajlás helyett eltörik.",
    "sec": "lattice",
    "src": [
     "https://defmech.engineering.dartmouth.edu/chapter_9.htm",
     "https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Physical_Methods_in_Chemistry_and_Nano_Science_(Barron)/07:_Molecular_and_Solid_State_Structure/7.01:_Crystal_Structure"
    ]
   },
   {
    "h": "#iron&view=lat&level=higher",
    "en": "A lattice can change with temperature. At 912 °C pure iron rearranges from body-centred α-iron to face-centred γ-iron;[1] the buttons in the panel show both. Steel depends on it. The hollows of γ-iron are roomier: hot, it dissolves up to about 2% carbon, α-iron only about 0.02%.[1] If hot steel is cooled suddenly, the carbon has no time to leave and strains the lattice. This is how steel is hardened.",
    "hu": "A rács a hőmérséklettel is változhat. 912 °C-on a tiszta vas tércentrált α-vasból lapcentrált γ-vassá rendeződik át;[1] a panel gombjai mindkettőt megmutatják. Az acél ezen múlik. A γ-vas üregei tágasabbak: forrón nagyjából 2% szenet old, az α-vas csak kb. 0,02%-ot.[1] Ha a forró acélt hirtelen lehűtik, a szénnek nincs ideje távozni, és megfeszíti a rácsot. Így edzik az acélt.",
    "sec": "lattice",
    "src": [
     "https://technav.ieee.org/topic/austenite/"
    ]
   },
   {
    "h": "#carbon&view=lat&level=higher",
    "en": "How do we know where the atoms are? In 1912 Max von Laue and his colleagues sent X-rays through a crystal.[1] Its rows of atoms spread the rays into a pattern of spots, much as the grooves of a CD split light into colours. In 1913 William Henry Bragg and his son Lawrence worked back from such patterns to the positions of the atoms, in table salt and in diamond.[2] The same method later helped to find the shape of DNA. Another tour goes through such an experiment step by step.",
    "hu": "Honnan tudjuk, hol vannak az atomok? 1912-ben Max von Laue és munkatársai röntgensugarat bocsátottak át egy kristályon.[1] Az atomsorok foltok mintázatává térítették el a sugarat, ahogy egy CD barázdái színekre bontják a fényt. 1913-ban William Henry Bragg és fia, Lawrence az ilyen mintázatokból visszaszámolta az atomok helyét a konyhasóban és a gyémántban.[2] Később ugyanez a módszer segített megtalálni a DNS alakját is. Egy ilyen kísérletet egy másik túra lépésről lépésre végigvezet.",
    "sec": "lattice",
    "src": [
     "https://nobelprize.org/laureate/19",
     "https://blog.oup.com/2013/08/100th-anniversary-first-crystal-structure-determinations-bragg/"
    ],
    "go": [
     [
      "xray",
      "such an experiment step by step",
      "Egy ilyen kísérletet"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "How many neighbours does an atom have in a body-centred and in a face-centred cubic metal?",
     "hu": "Hány szomszédja van egy atomnak a tércentrált és a lapcentrált köbös fémben?"
    },
    "a": {
     "en": "Eight and twelve.",
     "hu": "Nyolc, illetve tizenkettő."
    }
   },
   {
    "q": {
     "en": "How many atoms belong to one cell of the face-centred cubic lattice, with atoms at the eight corners and in the middle of the six faces?",
     "hu": "Hány atom tartozik a lapcentrált köbös rács egy cellájához, ha a nyolc csúcson és a hat lap közepén is van atom?"
    },
    "a": {
     "en": "Four: the corners give 8 × ⅛ = 1, and the faces 6 × ½ = 3, because two cells share each face.",
     "hu": "Négy: a csúcsok 8 × ⅛ = 1, a lapok 6 × ½ = 3 atomot adnak, mert egy lapon két cella osztozik."
    }
   },
   {
    "q": {
     "en": "Silicon atoms fill only 34% of the space. Why do they not pack more tightly?",
     "hu": "A szilíciumatomok a térnek csak 34%-át töltik ki. Miért nem illeszkednek szorosabban?"
    },
    "a": {
     "en": "Each atom forms four covalent bonds in fixed directions; the bonds decide the arrangement.",
     "hu": "Minden atom négy, megszabott irányú kovalens kötést alkot; az elrendezést a kötések döntik el."
    }
   },
   {
    "q": {
     "en": "What happens to the lattice of iron at 912 °C, and what is it good for?",
     "hu": "Mi történik a vas rácsával 912 °C-on, és mire jó ez?"
    },
    "a": {
     "en": "It changes from body-centred to face-centred cubic, which dissolves far more carbon: this makes the hardening of steel possible.",
     "hu": "Tércentráltból lapcentrált köbössé alakul, amely jóval több szenet old: ez teszi lehetővé az acél edzését."
    }
   }
  ]
 },
 {
  "id": "radii",
  "lv": 3,
  "en": "How big is an atom? Four radii and one volume",
  "hu": "Mekkora egy atom? Négy sugár és egy térfogat",
  "pre": [
   "Atoms large and small",
   "How are the atoms of a crystal arranged?"
  ],
  "steps": [
   {
    "h": "#hydrogen&view=rad&level=higher",
    "en": "A ball has an edge, an atom has none: its electron cloud thins out gradually and never quite ends. In a single hydrogen atom 11% of the electron is found within 31 pm, 32% within 53 pm and 83% within 120 pm. Where you stop is up to you. That is why the size of an atom is not measured on one atom. What can be measured well is the distance between two nuclei, and this distance is then shared out between the two atoms. How far apart they stand depends on what holds them together, so there are several radii.",
    "hu": "Egy golyónak van széle, egy atomnak nincs: az elektronfelhője fokozatosan ritkul, és sosem ér igazán véget. Egyetlen hidrogénatomban az elektron 11%-a van 31 pm-en belül, 32%-a 53 pm-en, 83%-a 120 pm-en belül. Hogy hol állsz meg, rajtad múlik. Ezért az atom méretét nem egyetlen atomon mérik. Két atommag távolsága viszont jól mérhető, és ezt a távolságot osztják el a két atom között. Hogy milyen messze állnak egymástól, az attól függ, mi tartja össze őket, ezért van többféle sugár.",
    "fig": "hcloud"
   },
   {
    "h": "#chlorine&view=rad&level=higher",
    "en": "Atoms joined by a single covalent bond stand close, because they share electrons. The covalent radius is half the distance of two like atoms.[1] The values of this view are averages drawn from the crystals of many compounds.[2] The idea behind them is that the two radii simply add up: carbon 76 and chlorine 102 pm give a C–Cl bond of 178 pm. It works, but not exactly. In 1964 John Slater tested a single set of radii on more than 1200 bonds of every kind and found an average miss of 12 pm.[3] Multiple bonds are shorter, and polar ones often too.",
    "hu": "Az egyszeres kovalens kötéssel összekapcsolt atomok közel állnak egymáshoz, mert közös elektronjaik vannak. A kovalens sugár két azonos atom távolságának a fele.[1] A nézet értékei sok vegyület kristályából vett átlagok.[2] A mögöttük álló gondolat az, hogy a két sugár egyszerűen összeadódik: a szén 76 és a klór 102 pm-éből 178 pm-es C–Cl-kötés lesz. Ez beválik, de nem pontosan. John Slater 1964-ben egyetlen sugárkészletet próbált ki több mint 1200, mindenféle kötésen, és átlagosan 12 pm tévedést talált.[3] A többszörös kötések rövidebbek, és gyakran a polárisak is.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
     "https://doi.org/10.1039/b801115j",
     "https://ui.adsabs.harvard.edu/abs/1964JChPh..41.3199S/abstract"
    ]
   },
   {
    "h": "#sodium&view=met&level=higher",
    "en": "In a metal the outer electrons belong to all the atoms, and every atom has eight or twelve neighbours instead of one or two. The metallic radius is half the distance to the nearest of them. The same electrons now have to hold many neighbours, so each bond is weaker and longer: sodium has 186 pm here and 166 pm as its covalent radius. The number depends on the lattice too. With twelve neighbours an atom looks a little larger than with eight, so many tables convert every metal to twelve. This page shows half of the distance that was really measured.",
    "hu": "A fémben a külső elektronok minden atoméi, és egy atomnak nem egy-két szomszédja van, hanem nyolc vagy tizenkettő. A fémes sugár a legközelebbi szomszéd távolságának a fele. Ugyanannyi elektronnak most sok szomszédot kell megtartania, ezért egy-egy kötés gyengébb és hosszabb: a nátriumé itt 186 pm, a kovalens sugara 166 pm. A szám a rácstól is függ. Tizenkét szomszéddal az atom kicsit nagyobbnak látszik, mint nyolccal, ezért sok táblázat minden fémet tizenkettőre számít át. Ez az oldal a valóban mért távolság felét mutatja."
   },
   {
    "h": "#sodium&view=ion&level=higher",
    "en": "In rock salt a sodium and a chloride ion stand side by side. The distance of the two nuclei is well known, but halving it would be wrong, because the two are not alike. Where does one end and the other begin? A convention decides. Robert Shannon’s table of 1976 fixes the size of the oxide ion and works out all the others from it.[1] He gave two versions, one with 140 pm for O²⁻ and one with 126 pm.[1,2] In the second every positive ion is 14 pm larger and every negative one 14 pm smaller, and the sum stays the same. So never add radii from two different tables.",
    "hu": "A kősóban nátrium- és kloridion áll egymás mellett. A két mag távolságát jól ismerjük, de nem szabad megfelezni, mert a két ion nem egyforma. Hol ér véget az egyik, és hol kezdődik a másik? Ezt megállapodás dönti el. Robert Shannon 1976-os táblázata rögzíti az oxidion méretét, és abból számítja ki a többit.[1] Két változatot adott: az egyikben az O²⁻ 140, a másikban 126 pm.[1,2] A másodikban minden pozitív ion 14 pm-rel nagyobb, minden negatív 14 pm-rel kisebb, az összeg pedig ugyanaz marad. Ezért sose adj össze két különböző táblázatból vett sugarat.",
    "src": [
     "https://doi.org/10.1107/S0567739476001551",
     "https://arxiv.org/pdf/2105.04085"
    ],
    "fig": "rion"
   },
   {
    "h": "#chlorine&view=vdw&level=higher",
    "en": "And if no bond holds them? Two molecules can come near each other only until their clouds begin to push. The van der Waals radius is a share of this distance. There is no single such distance, though: molecules pack in many ways. Santiago Alvarez went through more than five million distances in crystals and took the point where the number of contacts climbs to half of its peak.[1] By his own words a difference of 10 pm means nothing here.[1] It is the largest of the radii, about 90 pm more than the covalent one on average.[1] For argon it is the only one that can really be measured.",
    "hu": "És ha semmilyen kötés nem tartja össze őket? Két molekula csak addig közeledhet, amíg a felhőik taszítani nem kezdik egymást. A van der Waals-sugár ennek a távolságnak a része. Csakhogy nincs egyetlen ilyen távolság, mert a molekulák sokféleképpen rendeződhetnek el. Santiago Alvarez több mint ötmillió, kristályokban mért távolságot nézett végig, és azt a pontot vette, ahol az érintkezések száma a csúcs felére emelkedik.[1] Szerinte itt 10 pm különbség még nem jelent semmit.[1] Ez a legnagyobb a sugarak közül, átlagosan 90 pm-rel több a kovalensnél.[1] Az argonnál ez az egyetlen, amely valóban mérhető.",
    "src": [
     "https://pubs.rsc.org/en/content/articlehtml/2013/dt/c3dt50599e"
    ],
    "fig": "rvdw"
   },
   {
    "h": "#copper&view=vol&level=higher",
    "en": "There is a way to avoid the question of the edge: ask how much room an atom takes up, together with its share of the gaps. Weigh a piece of the element, measure its volume, and you have the density. The atomic weight divided by the density is the atomic volume; Lothar Meyer plotted it as early as 1870.[1] For copper 63.55 ÷ 8.96 = 7.09 cm³ per mole. Divided by Avogadro’s number this is 0.0118 nm³ for one atom. The same volume can also be found without weighing anything, from an X-ray experiment, and the two results agree.",
    "hu": "Van út, amely elkerüli a szélek kérdését: azt nézzük meg, mekkora hely jut egy atomra, a rá eső hézagokkal együtt. Mérd le az elem egy darabját, mérd meg a térfogatát, és megvan a sűrűség. Az atomtömeg osztva a sűrűséggel az atomtérfogat; Lothar Meyer már 1870-ben ábrázolta.[1] A réznél 63,55 ÷ 8,96 = 7,09 cm³ jut egy mólra. Az Avogadro-számmal osztva ez egy atomra 0,0118 nm³. Ugyanez a térfogat mérleg nélkül is kijön, egy röntgenkísérletből, és a két eredmény egyezik.",
    "src": [
     "https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s11-01-the-history-of-the-periodic-ta.html"
    ],
    "go": [
     [
      "xray",
      "an X-ray experiment",
      "egy röntgenkísérletből"
     ]
    ]
   },
   {
    "h": "#sodium&view=met&level=higher",
    "en": "So which one is the size of the atom? The volume is a measurement: it needs no edge, and two independent ways agree on it. The radii are interpretations of a measured distance. Each one answers its own question, so use the one that fits: covalent radii for bond lengths, metallic for metals, ionic for salts, van der Waals where molecules touch. In the panel you see them side by side: for sodium 166, 186, 102 and 250 pm. All four are right, and none of them is the edge of the atom. Compare elements only within one kind.",
    "hu": "Akkor melyik az atom mérete? A térfogat mérés: nem kell hozzá szél, és két független út ugyanazt adja. A sugarak egy mért távolság értelmezései. Mindegyik a saját kérdésére felel, ezért azt használd, amelyik illik: a kovalenset kötéshosszhoz, a fémeset fémekhez, az ionosat sókhoz, a van der Waals-félét ott, ahol molekulák érnek össze. A panelen egymás mellett látod őket: a nátriumnál 166, 186, 102 és 250 pm. Mind a négy helyes, és egyik sem az atom széle. Elemeket csak egyféle sugáron belül hasonlíts össze."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does chlorine have 102 pm in one table and 182 pm in another?",
     "hu": "Miért 102 pm a klór az egyik táblázatban, és 182 pm egy másikban?"
    },
    "a": {
     "en": "The first is the covalent radius, half the distance of two bonded atoms; the second is the van der Waals radius, for atoms of two molecules that only touch.",
     "hu": "Az első a kovalens sugár, két összekötött atom távolságának a fele; a második a van der Waals-sugár, két csak összeérő molekula atomjaira."
    }
   },
   {
    "q": {
     "en": "One table gives 102 pm for Na⁺, another 116 pm. Which one was measured better?",
     "hu": "Az egyik táblázat 102 pm-t ad a Na⁺-ra, a másik 116-ot. Melyiket mérték jobban?"
    },
    "a": {
     "en": "Neither: the same distances are shared out by two conventions. What was measured is the sum with the neighbour.",
     "hu": "Egyiket sem: ugyanazokat a távolságokat két megállapodás szerint osztották el. Amit mértek, az a szomszéddal vett összeg."
    }
   },
   {
    "q": {
     "en": "Why does the atomic volume need no decision about the edge of the atom?",
     "hu": "Miért nem kell az atomtérfogathoz eldönteni, hol van az atom széle?"
    },
    "a": {
     "en": "Because the volume of the whole piece is divided by the number of atoms. The gaps between the atoms are shared out too.",
     "hu": "Mert az egész darab térfogatát osztjuk el az atomok számával. Az atomok közti hézagokat is szétosztjuk."
    }
   }
  ]
 },
 {
  "id": "xray",
  "lv": 3,
  "en": "How far apart are the atoms? An X-ray experiment step by step",
  "hu": "Milyen messze vannak egymástól az atomok? Egy röntgenkísérlet lépésről lépésre",
  "pre": [
   "How are the atoms of a crystal arranged?"
  ],
  "steps": [
   {
    "h": "#copper&view=vol&level=higher",
    "en": "How much room does one copper atom take up? A pair of scales can answer. One cubic centimetre of copper weighs 8.96 g, and one mole weighs 63.55 g. So one mole fills 63.55 ÷ 8.96 = 7.09 cm³. Divided by Avogadro’s number this is 0.0118 nm³ for one atom, together with its share of the gaps. The piece must be pure and must have no pores or bubbles. But the scales say nothing of how the atoms are arranged. For that we have to look inside, and the result will show whether 0.0118 is right.",
    "hu": "Mekkora hely jut egyetlen rézatomra? Egy mérleg is felel rá. Egy köbcentiméter réz 8,96 g, egy mól réz 63,55 g. Egy mól tehát 63,55 ÷ 8,96 = 7,09 cm³-t tölt ki. Az Avogadro-számmal osztva ez egy atomra 0,0118 nm³, a rá eső hézagokkal együtt. A darabnak tisztának kell lennie, pórusok és buborékok nélkül. Arról viszont, hogyan rendeződnek el az atomok, a mérleg semmit sem mond. Ehhez bele kell nézni a fémbe, és az is kiderül majd, helyes-e a 0,0118."
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "Visible light cannot show atoms: its waves are about two thousand times longer than the distance of two atoms. X-rays have waves about as long as that distance. When they pass through a crystal, every atom scatters a little of them in all directions. In most directions these small waves cancel each other. In a few directions they all arrive in step, crest on crest, and add up to a strong beam. This is diffraction. We do not see the atoms; we measure in which directions the strong beams leave, and work back from there.",
    "hu": "Látható fénnyel nem lehet atomokat látni: a hullámai nagyjából kétezerszer hosszabbak két atom távolságánál. A röntgensugár hullámai körülbelül akkorák, mint ez a távolság. Amikor áthalad egy kristályon, minden atom szétszór belőle egy keveset, minden irányba. A legtöbb irányban ezek a kis hullámok kioltják egymást. Néhány irányban viszont mind egyszerre érkeznek, hullámhegy a hullámhegyre, és erős sugárrá adódnak össze. Ez a diffrakció, magyarul elhajlás. Az atomokat tehát nem látjuk. Azt mérjük meg, merre indulnak az erős sugarak, és abból számolunk vissza."
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "The experiment: a tube gives X-rays of a single known wavelength, here 154.2 pm. The beam hits copper powder. The powder is made of countless tiny crystals that lie in every possible direction, so some of them always lie just right. A detector moves round the sample on an arc and counts the radiation. We choose the angle at which the detector stands: how far it has turned from the straight line of the beam. This angle is called 2θ. At most angles hardly anything arrives. In one measurement on copper there were strong beams at 43.2°, 50.5°, 74.1° and 89.9°.[1] Try them.",
    "hu": "A kísérlet: egy röntgencső egyetlen, ismert hullámhosszú sugárzást ad, itt 154,2 pm-eset. A sugár rézporra esik. A por rengeteg apró kristályból áll, és ezek mindenféle irányban fekszenek, így mindig akad köztük olyan, amelyik éppen jó helyzetben van. Egy detektor körív mentén jár a minta körül, és számolja a beérkező sugárzást. Mi azt a szöget állítjuk be, amelynél a detektor áll: mennyire fordult el a sugár egyenes irányától. Ezt a szöget jelöli 2θ. A legtöbb szögnél alig érkezik valami. Egy rézen végzett mérésben 43,2°, 50,5°, 74,1° és 89,9° volt az a négy szög, ahol erős sugár jött.[1] Próbáld ki őket.",
    "src": [
     "https://www.eng.hokudai.ac.jp/labo/lmsm/jikken/text/Cu-Ti/peak.pdf"
    ],
    "fig": "xrdscan"
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "Why just there? William Lawrence Bragg pictured the crystal as a stack of atomic layers that reflect the beam like weak mirrors.[1] The beam meets the layer at an angle θ and leaves it at the same θ, so it turns by 2θ in all. That is why half of the measured angle is used: 43.2° gives 21.6°. The wave from the second layer travels farther, by 2d·sin θ, where d is the distance of the two layers. If this extra path is exactly one wavelength, the two waves are in step again. In the figure you can see this at 21.6°; at 10.6° it is half a wavelength, and nothing is left.",
    "hu": "Miért éppen ott? William Lawrence Bragg úgy képzelte el a kristályt, mint egymáson fekvő atomrétegeket, amelyek gyenge tükrökként verik vissza a sugarat.[1] A sugár θ szögben éri a réteget, és ugyanakkora θ szögben hagyja el, összesen tehát 2θ-val fordul el. Ezért kell a mért szög felével számolni: a 43,2°-ból 21,6° lesz. A második rétegről visszavert hullám hosszabb utat tesz meg, mégpedig 2d·sin θ-val, ahol d a két réteg távolsága. Ha ez a többlet éppen egy hullámhossz, a két hullám megint egyszerre lép. Az ábrán ezt 21,6°-nál látod. 10,6°-nál a többlet csak fél hullámhossz, és a két hullám kioltja egymást.",
    "src": [
     "https://www.iucr.org/__data/assets/pdf_file/0011/722/chap5.pdf"
    ],
    "fig": "bragg"
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "Now we can calculate. The extra path is one wavelength: 2d·sin θ = 154.2 pm. With θ = 21.6° this gives d = 154.2 ÷ (2 × 0.368) = 209 pm. The textbook formula is 2d·sin θ = nλ, where n may be 1, 2, 3 and so on, because the waves are also in step if the extra path is two or three wavelengths. How do we know n? We need not know it. A lag of two wavelengths between layers 209 pm apart gives the same angle as a lag of one between layers half as far apart. So by agreement n is always taken as 1, and every strong beam gets its own distance: 209, 181, 128 and 109 pm. Which layers these are comes next.",
    "hu": "Most már számolhatunk. Az úttöbblet egy hullámhossz: 2d·sin θ = 154,2 pm. Ha θ = 21,6°, akkor d = 154,2 ÷ (2 × 0,368) = 209 pm. A tankönyvi képlet 2d·sin θ = nλ, ahol n lehet 1, 2, 3 és így tovább, mert a hullámok akkor is egyszerre lépnek, ha a többlet két vagy három hullámhossz. Honnan tudjuk, mennyi az n? Nem is kell tudnunk. Ha a 209 pm-re lévő rétegek között két hullámhossz a különbség, az ugyanazt a szöget adja, mint ha feleakkora távolságra lévő rétegek között egy volna. Ezért megállapodás szerint n mindig 1, és minden erős sugárhoz saját távolság tartozik: 209, 181, 128 és 109 pm. Hogy ezek milyen rétegek, az a következő lépés."
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "One cube explains all four distances. A crystal can be sliced into layers in many directions, and each direction has its own distance. Look at the layers of 209 pm: they cut the cube at a slant, at right angles to its body diagonal. From one corner to the opposite one the diagonal crosses three gaps, so it is 3 × 209 = 627 pm long. The diagonal of a cube is √3 = 1.732 times its edge, so the edge is 627 ÷ 1.732 = 362 pm. The layers of 181 pm lie parallel to a face, two gaps to an edge: 2 × 181 = 362 pm again. The four beams agree on the same cube. That is the proof that it is a cube. More exact measurements give 361.5 pm.[1]",
    "hu": "Mind a négy távolságot egyetlen kocka magyarázza. Egy kristályt sokféle irányban fel lehet szeletelni rétegekre, és minden irányban más a rétegek távolsága. Nézd a 209 pm-es rétegeket: ferdén vágják a kockát, a testátlójára merőlegesen. Az egyik csúcstól az átellenesig a testátló három rétegközt ível át, a hossza tehát 3 × 209 = 627 pm. Egy kocka testátlója az élének √3 = 1,732-szerese, az él így 627 ÷ 1,732 = 362 pm. A 181 pm-es rétegek a kocka lapjával párhuzamosak, és egy élre két rétegköz jut: 2 × 181, megint 362 pm. A négy sugár ugyanazt a kockát adja, ebből tudjuk, hogy valóban kocka. A pontosabb mérések szerint az éle 361,5 pm.[1]",
    "src": [
     "https://winter.group.shef.ac.uk/webelements/copper/crystal_structure.html"
    ],
    "fig": "cubecut"
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "How many atoms belong to this cube? The beams tell it by their strength, and most of all by which of them are missing. Suppose there were atoms only at the corners. Then there would be a strong beam at 24.6°, from layers one edge apart. In copper there is none. Something wipes it out: another layer halfway between, with just as many atoms.[1] An atom in the middle of the cube would do this too, but it would also wipe out the beam at 43.2°, and that one is strong. Atoms in the middle of the faces fit every beam. So count: 8 corners, each shared by 8 cubes, make 1 atom; 6 faces, each shared by 2 cubes, make 3. Together 4.",
    "hu": "Hány atom tartozik ehhez a kockához? A sugarak erőssége árulja el, leginkább pedig az, hogy melyik sugár hiányzik. Tegyük fel, hogy csak a csúcsokon ülnek atomok. Akkor 24,6°-nál erős sugarat kellene látnunk, az egy élnyire lévő rétegekről. A réznél ott nincs semmi. Valami kioltja: félúton van még egy réteg, ugyanannyi atommal.[1] Egy atom a kocka közepén is kioltaná, de az a 43,2°-os sugarat is eltüntetné, az pedig nagyon is erős. A lapok közepén ülő atomok viszont minden sugárral összeférnek. Számoljunk: a 8 csúcs mindegyikén 8 kocka osztozik, ez 1 atom; a 6 lap mindegyikén 2 kocka, ez 3 atom. Összesen 4.",
    "src": [
     "https://macxray.chem.upenn.edu/cells/nacl4.html"
    ],
    "fig": "halfway"
   },
   {
    "h": "#copper&view=lat&level=higher",
    "en": "Now the volume of one atom follows. The cube is 0.3615³ = 0.0472 nm³, and a quarter of it is 0.0118 nm³. The scales gave the same. In 1913 Bragg still used the density to find how many atoms a cell holds.[1] That is less of a circle than it seems, because this number must be whole: the density of copper gives 4.01, so it can only be 4. With 3 or 5 the volume would be off by a fifth or more. What does this way assume? That the same cube repeats all through the crystal, and that the wavelength is known. It assumes nothing about the shape or the edge of the atoms.",
    "hu": "Ebből már kijön egy atom térfogata. A kocka 0,3615³ = 0,0472 nm³, a negyede 0,0118 nm³. Ugyanennyit adott a mérleg is. 1913-ban Bragg még a sűrűségből állapította meg, hány atom van egy cellában.[1] Ez kevésbé körbenforgó, mint amilyennek látszik, mert ennek a számnak egésznek kell lennie: a réz sűrűségéből 4,01 adódik, ez csak 4 lehet. Ha 3 vagy 5 volna, a térfogat legalább egyötödével eltérne. Mit tételez fel ez az út? Azt, hogy ugyanaz a kocka ismétlődik az egész kristályban, és hogy ismerjük a hullámhosszat. Az atomok alakjáról és széléről semmit sem kell feltennie.",
    "src": [
     "https://www.iucr.org/__data/assets/pdf_file/0011/722/chap5.pdf"
    ]
   },
   {
    "h": "#view=scat&level=higher&question=19",
    "en": "One way starts from a scale and a lump you can hold, the other from an angle and a cell a million times smaller than a grain of sand. Here the two are set against each other. For 67 of the 86 elements they agree within half a percent, for 79 within two percent. This tells us two things. The lump is made of the same cell all the way through, with hardly any hidden holes. And Avogadro’s number, which connects the two scales, is right: if it were wrong, every point would lie on the same side of the line, by the same percentage.",
    "hu": "Az egyik út egy mérlegről és egy kézbe vehető darabról indul, a másik egy szögről és egy olyan celláról, amely egy homokszemnél milliószor kisebb. Itt a kettőt egymással szemben látod. A 86 elemből 67-nél fél százalékon belül egyeznek, 79-nél két százalékon belül. Ez két dolgot üzen. A darab végig ugyanabból a cellából épül fel, alig van benne rejtett üreg. És helyes az Avogadro-szám is, amely a két léptéket összeköti: ha rossz volna, minden pont a vonal azonos oldalára esne, ugyanannyi százalékkal.",
    "go": [
     [
      "avogadro",
      "Avogadro’s number, which connects the two scales, is right",
      "helyes az Avogadro-szám is"
     ]
    ]
   },
   {
    "h": "#iron&view=lat&level=higher",
    "en": "And if the two do not agree, that is news too. Sometimes we compare different things: bromine was weighed as a liquid, but its crystal was measured frozen, and it takes up a fifth less room. Sometimes atoms are missing. Iron(II) oxide is written FeO, as if there were one oxygen for every iron. In one sample, however, the analysis found 5.8% more oxygen atoms than iron atoms.[1] Either extra oxygen atoms have squeezed in, or iron atoms are missing. The size of the cell does not tell which. The density does: extra oxygen would make the crystal heavier, 6.08 g/cm³, missing iron lighter, 5.74. The measured value is 5.73.[1] So iron is missing.",
    "hu": "Ha pedig a kettő nem egyezik, az is hír. Néha nem ugyanazt hasonlítjuk össze: a brómot folyadékként mérték le, a kristályát viszont fagyott állapotban, és az egyötöddel kevesebb helyet foglal el. Néha atomok hiányoznak. A vas(II)-oxidot FeO-nak írjuk, mintha minden vasatomra egy oxigénatom jutna. Az egyik mintában azonban az elemzés 5,8%-kal több oxigénatomot talált, mint vasatomot.[1] Vagy plusz oxigénatomok préselődtek a többi közé, vagy vasatomok hiányoznak. A cella méretéből ez nem derül ki. A sűrűségből igen: a plusz oxigéntől nehezebb lenne a kristály, 6,08 g/cm³, a hiányzó vastól könnyebb, 5,74. A mért érték 5,73.[1] Tehát vas hiányzik.",
    "src": [
     "https://catalogimages.wiley.com/images/db/pdf/9780470077948.excerpt.pdf"
    ],
    "fig": "feo"
   },
   {
    "h": "#iron&view=ox&level=higher",
    "en": "So is the formula not FeO? Strictly speaking it is not. For 200 oxygen atoms there are only 189 iron atoms, and 11 iron places are empty, about one in eighteen. The exact formula is Fe₀.₉₄₅O; FeO is a rounded one. But then how do the charges work out? The 200 O²⁻ ions carry 400 negative charges. If all 189 iron ions were Fe²⁺, there would be only 378 positive ones, 22 too few. The crystal is neutral, so 22 of the iron ions have given up one more electron: they are Fe³⁺. For each empty place there are two of them. The oxidation state of oxygen is still −2; that of iron is +2 or +3, on average 400 ÷ 189 = 2.12.",
    "hu": "Akkor a képlet nem is FeO? Szigorúan véve nem. 200 oxigénatomra csak 189 vasatom jut, 11 vashely üres, nagyjából minden tizennyolcadik. A pontos képlet Fe₀.₉₄₅O, az FeO kerekítés. De hogyan jön ki akkor a töltések összege? A 200 O²⁻-ion 400 negatív töltést hordoz. Ha mind a 189 vasion Fe²⁺ volna, csak 378 pozitív töltés jutna rájuk, 22-vel kevesebb a kelleténél. A kristály semleges, ezért 22 vasion még egy elektront leadott: ezek Fe³⁺-ionok. Minden üres helyre kettő jut belőlük. Az oxigén oxidációs száma továbbra is −2, a vasé +2 vagy +3, átlagosan 400 ÷ 189 = 2,12.",
    "fig": "feocharge"
   },
   {
    "h": "#iron&view=ie&level=higher",
    "en": "Why is it like this? Because iron can do it at a bearable price. Taking the third electron costs about 2960 kJ/mol for iron, but 7730 for magnesium, and magnesium oxide is MgO, very nearly one to one. A few empty places also mean more disorder, which a hot crystal favours. So the lowest free energy does not lie at one to one. Where it lies depends on the temperature and on how much oxygen there is around: from about 4% missing iron to well over 10%.[1] Every sample is therefore a little different. Below about 570 °C this oxide is not stable at all: cooled slowly, it breaks up into iron and Fe₃O₄.[1] What we can hold at room temperature was cooled quickly. The exact FeO has been made only at very high pressure.[2]",
    "hu": "És miért van ez így? Mert a vas elviselhető áron megteheti. A harmadik elektron elvétele a vasnál nagyjából 2960 kJ/mol, a magnéziumnál 7730, és a magnézium-oxid valóban MgO, szinte pontosan egy az egyhez. Néhány üres hely ráadásul nagyobb rendezetlenséget jelent, ez pedig kedvez a forró kristálynak. A szabadenergia minimuma ezért nem az egy az egyhez aránynál van. Hogy hol, az a hőmérséklettől függ, és attól, mennyi oxigén van a környezetben: a hiányzó vas nagyjából 4%-tól jóval 10% fölé terjedhet.[1] Ezért minden minta kicsit más. Körülbelül 570 °C alatt ez az oxid nem is stabil: lassan hűtve vasra és Fe₃O₄-ra esik szét.[1] Amit szobahőmérsékleten kézbe vehetünk, azt gyorsan hűtötték le. Pontosan FeO összetételűt csak igen nagy nyomáson kaptak.[2]",
    "src": [
     "https://arxiv.org/pdf/1712.03741",
     "https://iopscience.iop.org/article/10.3847/1538-4357/aa7deb"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "The detector stands at 2θ = 50.5°. Which angle goes into Bragg’s formula?",
     "hu": "A detektor 2θ = 50,5°-nál áll. Melyik szög kerül a Bragg-képletbe?"
    },
    "a": {
     "en": "Half of it, 25.25°. The beam meets the layer and leaves it at the same angle, so it turns by twice that.",
     "hu": "A fele, 25,25°. A sugár ugyanakkora szögben éri és hagyja el a réteget, ezért összesen a kétszeresével fordul el."
    }
   },
   {
    "q": {
     "en": "Why powder, and not one large crystal?",
     "hu": "Miért por, és nem egyetlen nagy kristály?"
    },
    "a": {
     "en": "In powder some of the tiny crystals always lie at the right angle. A single crystal would have to be turned as well.",
     "hu": "A porban mindig van néhány apró kristály, amelyik jó szögben áll. Egyetlen kristályt forgatni is kellene."
    }
   },
   {
    "q": {
     "en": "What does diffraction measure, and what must you know to get the volume of one atom?",
     "hu": "Mit mér a diffrakció, és mit kell még tudni, hogy egy atom térfogata kijöjjön?"
    },
    "a": {
     "en": "Angles, which give the distances of the layers and so the cell. You also need the wavelength and the number of atoms in the cell.",
     "hu": "Szögeket, ezekből adódik a rétegek távolsága és a cella. Kell még a hullámhossz és a cellában lévő atomok száma."
    }
   },
   {
    "q": {
     "en": "A lump of metal has a density 3% lower than its crystal cell would give. What could be the reason?",
     "hu": "Egy fémdarab sűrűsége 3%-kal kisebb annál, mint ami a kristálycellájából adódna. Mi lehet az oka?"
    },
    "a": {
     "en": "Pores or bubbles, impurities, or many missing atoms: the cell knows nothing of any of these.",
     "hu": "Pórusok vagy buborékok, szennyeződés, vagy sok hiányzó atom: ezekről a cella nem tud."
    }
   },
   {
    "q": {
     "en": "In a sample of iron(II) oxide 10 of 100 iron places are empty. How many Fe³⁺ ions are there?",
     "hu": "Egy vas(II)-oxid-mintában 100 vashelyből 10 üres. Hány Fe³⁺-ion van benne?"
    },
    "a": {
     "en": "Twenty: each missing Fe²⁺ leaves two charges to be made up. The other 70 iron ions are Fe²⁺; 70 × 2 + 20 × 3 = 200.",
     "hu": "Húsz: minden hiányzó Fe²⁺ helyett két töltést kell pótolni. A többi 70 vasion Fe²⁺; 70 × 2 + 20 × 3 = 200."
    }
   }
  ]
 },
 {
  "id": "avogadro",
  "lv": 3,
  "en": "How were atoms counted? The story of Avogadro’s number",
  "hu": "Hogyan számolták meg az atomokat? Az Avogadro-szám története",
  "pre": [
   "How far apart are the atoms? An X-ray experiment step by step"
  ],
  "steps": [
   {
    "h": "#hydrogen&view=mass&level=higher",
    "en": "One gram of hydrogen, 16 grams of oxygen, 63.5 grams of copper: each holds the same number of atoms, about 6 × 10²³. It is the bridge between the scales and a single atom. If you know it, you know how heavy an atom is and how much room it has. It carries the name of Amedeo Avogadro, who in 1811 claimed that equal volumes of gases hold the same number of molecules. But he had no idea how many.[1] For his claim this did not matter: it was enough that the number was the same. To find it, somebody had to measure something so small that it still showed the single particles.",
    "hu": "Egy gramm hidrogén, 16 gramm oxigén, 63,5 gramm réz: mindegyikben ugyanannyi atom van, nagyjából 6 × 10²³. Ez a szám köti össze a mérleget az egyetlen atommal. Aki ismeri, az tudja, milyen nehéz egy atom, és mekkora hely jut neki. Amedeo Avogadro nevét viseli, aki 1811-ben azt állította, hogy egyforma térfogatú gázokban ugyanannyi molekula van. De hogy mennyi, arról fogalma sem volt.[1] Az állításához nem is kellett: elég volt, hogy a szám ugyanaz. Ahhoz, hogy valaki megtalálja, olyan apró dolgot kellett mérnie, amelyen már meglátszanak az egyes részecskék.",
    "src": [
     "https://www.scientificamerican.com/article/how-was-avogadros-number/"
    ]
   },
   {
    "h": "#nitrogen&view=state&level=higher",
    "en": "The first estimate came in 1865 from Josef Loschmidt, a teacher in Vienna. He joined two facts about air. How far does a molecule fly before it hits another? This was known from the friction of gases. And how much does air shrink when it becomes a liquid, with the molecules side by side? He had to estimate this, since nobody had yet made liquid air. Large molecules collide often even if they are few; small ones only if they are many. The two facts together give both the size and the number. He found 0.97 nm for the size, about three times too much,[1] and so far too few molecules. But for the first time there was a number.",
    "hu": "Az első becslés 1865-ben született, Josef Loschmidt bécsi tanártól. A levegő két tulajdonságát kapcsolta össze. Milyen messzire repül egy molekula, mielőtt egy másikba ütközik? Ezt a gázok belső súrlódásából már tudták. És mennyire húzódik össze a levegő, ha cseppfolyós lesz, és a molekulái egymás mellé kerülnek? Ezt becsülnie kellett, mert cseppfolyós levegőt még senki sem állított elő. A nagy molekulák akkor is gyakran ütköznek, ha kevesen vannak, a kicsik csak akkor, ha sokan. A két adat együtt kiadja a méretet és a darabszámot is. A méretre 0,97 nm-t kapott, a valódinak nagyjából háromszorosát,[1] a molekulák számára pedig túl keveset. De először volt rá szám.",
    "src": [
     "https://physicstoday.aip.org/features/joseph-loschmidt-physicist-and-chemist"
    ]
   },
   {
    "h": "#oxygen&view=state&level=higher",
    "en": "Why does the air not fall to the ground? Because its molecules never stop moving. High up there are fewer of them: for oxygen the number halves about every 5 km. Jean Perrin thought that grains floating in water must behave in the same way, only their column is much lower, because they are much heavier. He made equal tiny balls of gamboge, a yellow resin, less than a thousandth of a millimetre across, and counted them under the microscope layer by layer. Their number halved every 6 µm.[1] He could weigh a grain. So he could tell how many times lighter an oxygen molecule is, and from this how many of them make 32 grams.",
    "hu": "Miért nem hullik le a levegő a földre? Mert a molekulái sosem állnak meg. Magasabban kevesebb van belőlük: az oxigéné nagyjából 5 km-enként feleződik meg. Jean Perrin úgy gondolta, hogy a vízben lebegő szemcséknek ugyanígy kell viselkedniük, csak az ő oszlopuk sokkal alacsonyabb, mert sokkal nehezebbek. Egy sárga gyantából, a gumiguttiból egyforma, ezredmilliméternél is kisebb golyócskákat készített, és mikroszkóp alatt rétegről rétegre megszámolta őket. A számuk 6 µm-enként feleződött.[1] Egy szemcse tömegét meg tudta határozni. Ebből kiszámolta, hányszor könnyebb nála egy oxigénmolekula, abból pedig azt, hány molekula tesz ki 32 grammot.",
    "src": [
     "https://nobelprize.org/prizes/physics/1926/perrin/lecture"
    ],
    "fig": "perrin"
   },
   {
    "h": "#carbon&view=mass&level=higher",
    "en": "One method can be wrong. So Perrin collected every way that leads to this number: the jittering of grains in water, the blue of the sky, the light of glowing bodies, radioactivity. They have nothing in common, except that each depends on how large the single particles are. If matter were not made of atoms, there would be no reason for the results to agree. Yet nearly all lie between 6 and 7 × 10²³.[1] This convinced most of the doubters too that atoms are real. In 1926 Perrin was given the Nobel Prize for it.[2] It was also he who named the number after Avogadro.[3]",
    "hu": "Egyetlen módszer tévedhet. Perrin ezért összegyűjtötte az összes utat, amely ehhez a számhoz vezet: a szemcsék rezgő mozgását a vízben, az ég kékjét, az izzó testek fényét, a radioaktivitást. Semmi közös nincs bennük, csak az, hogy mindegyik attól függ, mekkorák az egyes részecskék. Ha az anyag nem atomokból állna, semmi okuk nem volna egyezni. Mégis szinte mind 6 és 7 × 10²³ közé esik.[1] Ez a kételkedők nagy részét is meggyőzte arról, hogy az atomok valóban léteznek. Perrin 1926-ban Nobel-díjat kapott érte.[2] Ő nevezte el a számot Avogadróról.[3]",
    "src": [
     "https://nobelprize.org/prizes/physics/1926/perrin/lecture",
     "https://nobelprize.org/prizes/physics/1926/ceremony-speech",
     "https://www.scientificamerican.com/article/how-was-avogadros-number/"
    ],
    "fig": "nways"
   },
   {
    "h": "#silver&view=mass&level=higher",
    "en": "Electricity led to a far more exact value. From electrolysis it was known that one mole of electrons carries 96 485 coulombs. If we knew the charge of a single electron, one division would give the number. Robert Millikan measured it in Chicago. He sprayed fine oil mist between two metal plates and watched a single drop through a microscope.[1] Most drops pick up a few electrons as they are sprayed. Without voltage the drop sinks, and its speed gives its size and weight. With voltage the plates pull it upwards, and the force shows its charge. This charge was always one, two, three or more times the same small amount: the charge of one electron.",
    "hu": "Sokkal pontosabb értékhez az elektromosság vezetett. Az elektrolízisből tudták, hogy egy mól elektron töltése 96 485 coulomb. Ha ismernénk egyetlen elektron töltését, egy osztással meglenne a szám. Robert Millikan ezt mérte meg Chicagóban. Finom olajködöt porlasztott két fémlemez közé, és mikroszkóppal figyelt egyetlen cseppet.[1] A cseppek többsége porlasztás közben felszed néhány elektront. Feszültség nélkül a csepp süllyed, és a sebességéből kiderül a mérete és a súlya. Ha feszültséget kapcsolunk a lemezekre, azok felfelé húzzák, és az erőből kiderül a töltése. Ez a töltés mindig ugyanannak a kis mennyiségnek az egyszerese, kétszerese, háromszorosa vagy más egész számú többszöröse volt: ez egy elektron töltése.",
    "src": [
     "https://www.aps.org/funding-recognition/historic-sites/university-of-chicago"
    ],
    "fig": "oildrop",
    "go": [
     [
      "electrolysis",
      "From electrolysis",
      "Az elektrolízisből"
     ]
    ]
   },
   {
    "h": "#copper&view=vol&level=higher",
    "en": "A crystal is another way of counting. In copper four atoms fill a cube with an edge of 361.5 pm, as an X-ray experiment shows, and one mole fills 7.09 cm³. How many times do four atoms fit into it? About 6.0 × 10²³ atoms. For the elements of this page the two volumes nearly always agree; if the number were wrong, all of them would be off by the same percentage. In the 1930s the crystals gave 6.02, but Millikan’s charge gave 6.06. The gap of 0.6% looks small, but it was far beyond the errors of both. The fault was in the viscosity of air that Millikan had used to work out the size of the drops. With the right value the two agreed.[1]",
    "hu": "A kristály egy másik módja a számolásnak. A rézben négy atom tölt ki egy 361,5 pm élű kockát, ezt egy röntgenkísérlet mutatja meg, egy mól pedig 7,09 cm³-t. Hány atom fér ebbe, ha négyesével rakjuk? Körülbelül 6,0 × 10²³. Az oldal elemeinél a kétféle térfogat szinte mindig egyezik; ha a szám rossz volna, mindegyik ugyanannyi százalékkal térne el. Az 1930-as években a kristályokból 6,02 jött ki, Millikan töltéséből viszont 6,06. A 0,6%-os rés kicsinek látszik, de jóval túl volt mindkét mérés hibáján. A hiba a levegő viszkozitásában volt, amelyből Millikan a cseppek méretét számolta. A helyes értékkel a kettő egyezett.[1]",
    "src": [
     "https://pml.nist.gov/cuu/Constants/historical1.html"
    ],
    "fig": "volagree",
    "go": [
     [
      "xray",
      "an X-ray experiment",
      "egy röntgenkísérlet"
     ]
    ]
   },
   {
    "h": "#silicon&view=lat&level=higher",
    "en": "For the most exact count a crystal was made for the purpose: a ball of silicon, 1 kilogram, about 94 mm across. It was the work of the International Avogadro Coordination, a team of measurement institutes from several countries, the German PTB, the Japanese NMIJ and the Italian INRIM among them. They began in 2004 with enriching the isotope silicon-28, and gave their first result in 2011.[1] Why silicon? The chip industry can grow large crystals of it that are almost free of faults. Why a ball? It has no edges to chip, and a single number, its diameter, gives its volume. It was made of almost pure silicon-28, so that nearly all the atoms weigh the same. It is so round that if it were as large as the Earth, its highest and lowest points would be only a few metres apart.[2] The diameter was measured with laser light, the cell with X-rays. Volume of the ball divided by volume of the cell, times eight: this is how many atoms it holds. In 2015 the uncertainty was down to two parts in a hundred million.[3]",
    "hu": "A legpontosabb számoláshoz külön kristályt készítettek: egy 1 kilogrammos, nagyjából 94 mm átmérőjű szilíciumgömböt. Több ország mérésügyi intézetei dolgoztak rajta közösen, köztük a német PTB, a japán NMIJ és az olasz INRIM; a csoport neve International Avogadro Coordination. 2004-ben a szilícium-28 izotóp dúsításával kezdték, az első eredményt 2011-ben közölték.[1] Miért szilícium? Mert a csipgyártás miatt nagy, szinte hibátlan kristályokat tudnak belőle növeszteni. Miért gömb? Nincs éle, amely lepattanhatna, és egyetlen adat, az átmérő megadja a térfogatát. Majdnem tiszta szilícium-28-ból készült, hogy szinte minden atomja egyforma nehéz legyen. Olyan kerek, hogy ha akkora volna, mint a Föld, a legmagasabb és a legmélyebb pontja között csak néhány méter lenne a különbség.[2] Az átmérőjét lézerfénnyel mérték meg, a celláját röntgensugárral. A gömb térfogata osztva a cella térfogatával, szorozva nyolccal: ennyi atom van benne. 2015-re a bizonytalanság két százmilliomod részre csökkent.[3]",
    "src": [
     "https://arxiv.org/abs/1010.2317",
     "https://www.nist.gov/si-redefinition/kilogram/kilogram-silicon-spheres-and-international-avogadro-project",
     "https://arxiv.org/pdf/1512.05642"
    ],
    "fig": "sisphere"
   },
   {
    "h": "#platinum&view=mass&level=higher",
    "en": "Why all this effort? Because of the kilogram. From 1889 one kilogram was the mass of a certain metal cylinder made of platinum and iridium, kept near Paris. When its copies were compared with it, over a century they had drifted apart by about 50 millionths of a gram, and nobody could say which of them had changed.[1] By definition it could not be the cylinder. The mole hung on it too: it was the number of atoms in 12 grams of carbon-12.[2] So the number of atoms in a mole depended on a piece of metal in a safe. A definition should rest on something that is the same everywhere and never wears off.",
    "hu": "Mire volt jó ez a rengeteg munka? A kilogramm miatt kellett. 1889-től egy kilogramm egy bizonyos, platinából és irídiumból készült fémhenger tömege volt, amelyet Párizs mellett őriztek. Amikor a másolatait összemérték vele, kiderült, hogy egy évszázad alatt nagyjából 50 milliomod grammnyi eltérés gyűlt össze, és senki sem tudta megmondani, melyikük változott.[1] A meghatározás szerint a henger nem változhatott. Ezen függött a mól is: annyi részecske volt, ahány atom 12 gramm szén-12-ben van.[2] Hogy hány atom van egy mólban, az tehát egy páncélszekrényben őrzött fémdarabtól függött. Egy mértékegységet jobb olyasmire alapozni, ami mindenhol ugyanaz, és nem kopik.",
    "src": [
     "https://www.nist.gov/si-redefinition/kilogram-present",
     "https://www.bipm.org/documents/20126/41489679/SI-App2-mole.pdf"
    ]
   },
   {
    "h": "#silicon&view=mass&level=higher",
    "en": "In 2019 the order was turned round. Until then the units were fixed and the constants of nature were measured. Since 20 May 2019 some constants have fixed values, and the units follow from them. The kilogram rests on the Planck constant, a constant of quantum physics; the mole rests on a number, exactly 6.022 140 76 × 10²³.[1] This was not picked at will. The value was first measured as exactly as possible, among others with the silicon balls, and by a second, quite different way, with an electromagnetic balance. When the two agreed, the best value was fixed, so that nothing changed noticeably for anyone.",
    "hu": "2019-ben megfordították a sorrendet. Addig a mértékegységek voltak rögzítve, és a természeti állandókat mérték. 2019. május 20. óta néhány állandó értéke rögzített, és a mértékegységek következnek belőlük. A kilogramm a Planck-állandóra épül, a kvantumfizika egyik állandójára; a mól egy darabszámra, amely pontosan 6,022 140 76 × 10²³.[1] Ezt nem találomra választották. Előbb a lehető legpontosabban megmérték, egyebek között a szilíciumgömbökkel, és egy egészen más úton is, elektromágneses mérleggel. Amikor a kettő egyezett, a legjobb értéket rögzítették, így senki sem vett észre semmilyen változást.",
    "src": [
     "https://www.bipm.org/documents/20126/41489679/SI-App2-mole.pdf"
    ],
    "fig": "sidef"
   },
   {
    "h": "#carbon&view=mass&level=higher",
    "en": "What followed? Avogadro’s number can no longer be measured, just as nobody measures how many eggs there are in a dozen. In exchange, something that used to be exact no longer is: the mass of one mole of carbon-12 was 12 grams by definition, and now it has to be measured. It is still 12 grams to better than one part in a billion,[1] so nothing changes in the laboratory or at school. The silicon balls were given a new task: with the number known, anyone can count out a kilogram.[2] And remember that nature did not choose this number. It is what it is because we measure in grams. With another unit of mass we would have another number.",
    "hu": "Mi következett ebből? Az Avogadro-számot többé nem lehet megmérni, ahogy azt sem méri senki, hány tojás van egy tucatban. Cserébe valami, ami eddig pontos volt, már nem az: egy mól szén-12 tömege korábban a meghatározás szerint 12 gramm volt, most meg kell mérni. Egymilliárdod résznél kisebb hibával továbbra is 12 gramm,[1] ezért a laborban és az iskolában semmi sem változik. A szilíciumgömbök új feladatot kaptak: mivel a szám ismert, egy kilogrammot atomokból is ki lehet számolni.[2] És ne feledd: ezt a számot nem a természet választotta. Azért ennyi, mert grammban mérünk. Más tömegegységgel más szám jönne ki.",
    "src": [
     "https://www.degruyterbrill.com/document/doi/10.1515/ci-2019-0108/html?lang=de",
     "https://www.bipm.org/documents/20126/41489679/SI-App2-mole.pdf"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Avogadro never knew the number. Why is it called after him?",
     "hu": "Avogadro sosem ismerte a számot. Miért viseli mégis a nevét?"
    },
    "a": {
     "en": "Because he said in 1811 that equal volumes of gases hold equally many molecules. Perrin, who measured the number, named it after him.",
     "hu": "Mert 1811-ben ő mondta ki, hogy egyforma térfogatú gázokban ugyanannyi molekula van. A számot megmérő Perrin nevezte el róla."
    }
   },
   {
    "q": {
     "en": "Why was it convincing that so many methods gave nearly the same number?",
     "hu": "Miért volt meggyőző, hogy ennyi módszer közel ugyanazt a számot adta?"
    },
    "a": {
     "en": "They measure quite different things. Only if atoms are real is there a reason for them to agree.",
     "hu": "Egészen különböző dolgokat mérnek. Csak akkor van okuk egyezni, ha az atomok valóban léteznek."
    }
   },
   {
    "q": {
     "en": "The charge of the electron is 1.602 × 10⁻¹⁹ C, and one mole of electrons carries 96 485 C. What is Avogadro’s number?",
     "hu": "Az elektron töltése 1,602 × 10⁻¹⁹ C, egy mól elektroné 96 485 C. Mennyi az Avogadro-szám?"
    },
    "a": {
     "en": "96 485 ÷ (1.602 × 10⁻¹⁹) = 6.02 × 10²³.",
     "hu": "96 485 ÷ (1,602 × 10⁻¹⁹) = 6,02 × 10²³."
    }
   },
   {
    "q": {
     "en": "What would the comparison look like if Avogadro’s number were 1% wrong?",
     "hu": "Milyen volna az összehasonlítás, ha az Avogadro-szám 1%-kal rossz lenne?"
    },
    "a": {
     "en": "Every element would be off by the same 1%, in the same direction.",
     "hu": "Minden elem ugyanazzal az 1%-kal térne el, ugyanabba az irányba."
    }
   },
   {
    "q": {
     "en": "Is the mass of one mole of carbon-12 still exactly 12 grams?",
     "hu": "Pontosan 12 gramm ma is egy mól szén-12 tömege?"
    },
    "a": {
     "en": "Not by definition any more. It is measured, and it is 12 grams to better than one part in a billion.",
     "hu": "A meghatározás szerint már nem. Mérni kell, és egymilliárdod résznél kisebb hibával 12 gramm."
    }
   }
  ]
 },
 {
  "id": "mos",
  "lv": 3,
  "en": "Molecular orbitals: electrons of the whole molecule",
  "hu": "Molekulapályák: az egész molekula elektronjai",
  "pre": [
   "Chemical bonds",
   "Orbitals: the quantum atom"
  ],
  "steps": [
   {
    "h": "#oxygen&view=mag&t=298&level=higher",
    "en": "Pour liquid oxygen between the poles of a strong magnet, and it stays hanging there. So its molecules must have unpaired electrons.[1] But draw the Lewis formula, O=O, and every electron stands in a pair. One of the most familiar molecules does not fit the most familiar picture. The way out is to stop placing electrons between two atoms or on one of them. In a molecule, too, electrons are waves, and a wave may spread over the whole of it. Such an orbital is called a molecular orbital. Let us build some, starting with the simplest molecule.",
    "hu": "Önts folyékony oxigént egy erős mágnes pólusai közé, és ott marad lógva. A molekuláiban tehát párosítatlan elektronoknak kell lenniük.[1] De ha felrajzolod az O=O Lewis-képletet, minden elektron párban áll. Az egyik legismertebb molekula nem fér bele a legismertebb képbe. A kiút: ne tegyük az elektronokat két atom közé vagy valamelyik atomra. Az elektronok a molekulában is hullámok, és egy hullám az egész molekulára kiterjedhet. Az ilyen pálya neve molekulapálya. Építsünk néhányat, a legegyszerűbb molekulával kezdve.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ]
   },
   {
    "h": "#hydrogen&view=blk&orbital=1s&level=higher",
    "en": "Bring two hydrogen atoms together, and their 1s waves overlap. Waves can do this in two ways. If they have the same sign, they add up: the electron is found more often between the nuclei, and there it attracts both. This orbital lies lower than the 1s of the single atoms, and it is called bonding. If the signs are opposite, the waves cancel in the middle: there is a node, and the nuclei are poorly shielded from each other. This orbital lies higher, and it is called antibonding, marked with a star.[1] Two atomic orbitals always give two molecular ones.",
    "hu": "Hozz közel egymáshoz két hidrogénatomot, és az 1s hullámaik átfednek. Ez kétféleképpen történhet. Ha az előjelük azonos, összeadódnak: az elektron gyakrabban van a két mag között, és ott mindkettőt vonzza. Ez a pálya mélyebben van, mint a különálló atomok 1s pályája, és kötő pályának hívjuk. Ha az előjelek ellentétesek, a hullámok középen kioltják egymást: ott csomófelület van, és a magokat alig árnyékolja valami egymástól. Ez a pálya magasabban van, a neve lazító pálya, a jele csillag.[1] Két atompályából mindig két molekulapálya lesz.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ],
    "fig": "moh2"
   },
   {
    "h": "#helium&view=spin&level=higher",
    "en": "Fill these orbitals as in an atom: from below, two electrons in each, and Hund’s rule for equal levels. Then count. Bond order = (bonding − antibonding electrons) ÷ 2.[1] In H₂ both electrons are in the bonding orbital: (2 − 0) ÷ 2 = 1, a single bond. Helium would bring four: two bonding, two antibonding, (2 − 2) ÷ 2 = 0. The one pair undoes what the other gains, and He₂ does not form a bond.[1] Lewis would say: helium has a full shell. Molecular orbitals tell why a full shell brings nothing.",
    "hu": "Töltsd fel ezeket a pályákat úgy, mint az atomban: alulról fölfelé, mindegyikre két elektront, egyforma szinteknél a Hund-szabály szerint. Aztán számolj. Kötésrend = (kötő − lazító elektronok) ÷ 2.[1] A H₂-ben mindkét elektron a kötő pályán van: (2 − 0) ÷ 2 = 1, ez egyszeres kötés. A hélium négyet hozna: kettő kötő, kettő lazító, (2 − 2) ÷ 2 = 0. Az egyik pár elrontja, amit a másik nyer, így a He₂-ben nem jön létre kötés.[1] Lewis azt mondaná: a hélium héja teli. A molekulapályák azt is megmondják, miért nem hoz semmit a teli héj.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ]
   },
   {
    "h": "#nitrogen&view=blk&orbital=2p&level=higher",
    "en": "The p orbitals have a direction, so they can meet in two ways. One pair points along the line of the atoms and overlaps head-on: this gives a σ orbital, with its electrons on the axis between the nuclei. The other two pairs stand side by side and overlap above and below that line: these are π orbitals, two of them with equal energy.[1] Each kind has a bonding and an antibonding version, σ and σ*, π and π*. A single bond is usually a σ bond; a double or triple bond adds one or two π bonds.",
    "hu": "A p-pályáknak irányuk van, ezért kétféleképpen találkozhatnak. Az egyik pár az atomokat összekötő egyenesen fekszik, és szemből fed át: ebből σ-pálya lesz, az elektronjai a két mag közötti tengely körül vannak. A másik két pár egymás mellett áll, és az egyenes fölött és alatt fed át: ezek a π-pályák, kettő van belőlük, azonos energiával.[1] Mindegyiknek van kötő és lazító változata: σ és σ*, π és π*. Az egyszeres kötés általában σ-kötés; a kettős és a hármas kötésben egy, illetve két π-kötés is van.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ],
    "fig": "mopi"
   },
   {
    "h": "#oxygen&view=spin&level=higher",
    "en": "Now fill in the electrons of the second period. In N₂ all the bonding orbitals are full and the antibonding p orbitals empty: bond order 3. O₂ has two electrons more. They must go into π*, and there two places of equal energy are waiting. By Hund’s rule each takes one, with parallel spins. There they are, the two unpaired electrons, and the bond order is 2, just as in O=O.[1] F₂ fills π* and falls to 1. Step through the molecules. (Up to nitrogen σ lies above π, because the 2s and 2p orbitals mix; from oxygen on it lies below.)[1]",
    "hu": "Most töltsük be a második periódus elektronjait. Az N₂-ben minden kötő pálya teli, a lazító p-pályák üresek: a kötésrend 3. Az O₂-ben kettővel több elektron van. Ezek csak a π*-ra kerülhetnek, ahol két azonos energiájú hely várja őket. A Hund-szabály szerint egy-egy elektron jut mindegyikre, párhuzamos spinnel. Itt van tehát a két párosítatlan elektron, a kötésrend pedig 2, éppen úgy, mint az O=O-ban.[1] Az F₂-ben a π* megtelik, és a kötésrend 1-re csökken. Lépkedj végig a molekulákon. (A nitrogénig a σ a π fölött van, mert a 2s- és a 2p-pályák keverednek; az oxigéntől kezdve alatta.)[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ],
    "fig": "modiag"
   },
   {
    "h": "#oxygen&view=ox&level=higher",
    "en": "The picture makes a daring claim: take an electron away from O₂, and the bond should become stronger, because the electron comes from an antibonding orbital. Measurements agree. In O₂⁺, with bond order 2½, the atoms are 112 pm apart; in O₂ 121; in the superoxide ion O₂⁻ (1½) 128; and in the peroxide ion O₂²⁻ (1) 149 pm.[1] Each electron in π* pushes the atoms further apart. You have met these ions: burning potassium forms the superoxide KO₂, and sodium the peroxide Na₂O₂. In N₂ it is the other way round: there an electron taken away is a bonding one, and N₂⁺ is held more weakly.",
    "hu": "A kép merész állítást tesz: ha egy elektront elveszünk az O₂-től, a kötésnek erősödnie kell, mert az elektron lazító pályáról távozik. A mérések ezt igazolják. Az O₂⁺-ban, ahol a kötésrend 2½, az atomok 112 pm-re vannak egymástól; az O₂-ben 121-re; a szuperoxidionban, O₂⁻ (1½), 128-ra; a peroxidionban, O₂²⁻ (1), 149 pm-re.[1] Minden π*-ra kerülő elektron távolabb tolja egymástól az atomokat. Ezekkel az ionokkal már találkozhattál: a kálium égésekor a KO₂ szuperoxid, a nátriuméban a Na₂O₂ peroxid keletkezik. Az N₂-nél fordítva van: ott kötő elektront veszünk el, és az N₂⁺ kötése gyengébb.",
    "src": [
     "https://antoine.frostburg.edu/chem/senese/101/bonds/faq/print-oxygen-mo-and-bond-length.shtml"
    ]
   },
   {
    "h": "#carbon&view=bond&with=oxygen&level=higher",
    "en": "If the two atoms differ, their orbitals start from different heights. Those of the more electronegative atom lie lower, and the bonding orbital resembles them more: its electrons spend more time there.[1] This is the polar bond, seen from inside. Carbon monoxide has ten outer electrons, exactly as many as N₂, and also a triple bond. But its highest filled orbital sits mainly on the carbon, so CO holds on to metals with its carbon end.[2] That is how it blocks the iron of haemoglobin. The empty π* orbitals can take back electrons from the metal; the expert tour on complexes comes back to this.",
    "hu": "Ha a két atom különbözik, a pályáik más-más magasságból indulnak. Az elektronegatívabb atoméi mélyebben vannak, és a kötő pálya ezekhez hasonlít jobban: az elektronjai több időt töltenek ott.[1] Ez a poláris kötés, belülről nézve. A szén-monoxidnak tíz külső elektronja van, pontosan annyi, mint az N₂-nek, és szintén hármas kötése. A legmagasabb betöltött pályája azonban főleg a szénen ül, ezért a CO a szén felőli végével kapcsolódik a fémekhez.[2] Így foglalja el a hemoglobin vasát. Az üres π*-pályák elektront vehetnek vissza a fémtől; erre a profi szintű „Komplexek” túra tér vissza.",
    "src": [
     "https://chem.libretexts.org/Courses/Northern_Michigan_University/CH_215%3A_Chemistry_of_the_Elements_Fall_2023/03%3A_Covalent_Bonding_Models_and_Molecular_Orbital_Theory/3.04%3A_Molecular_Orbital_Theory/3.4.08%3A_Molecular_Orbitals_of_Heteronuclear_Diatomic_Molecules",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/13%3A_Organometallic_Chemistry/13.04%3A_Survey_of_Organometallic_Ligands/13.4.01%3A_Carbon_Monoxide_(Carbonyl_Complexes)"
    ],
    "go": [
     [
      "complexes",
      "expert tour on complexes",
      "Komplexek"
     ]
    ]
   },
   {
    "h": "#iodine&view=look&t=298&level=higher",
    "en": "Light can lift an electron from the highest filled molecular orbital to the lowest empty one. In the halogens this gap shrinks down the group: F₂ > Cl₂ > Br₂ > I₂.[1] Fluorine absorbs violet and looks pale yellow; iodine vapour absorbs in the yellow and green and looks violet. In H₂ or N₂ the gap is far too wide for visible light, and the gases are colourless. The same gap tells much about reactions: a molecule gives electrons from its highest filled orbital and takes them into its lowest empty one.",
    "hu": "A fény a legmagasabb betöltött molekulapályáról a legalacsonyabb üresre emelhet egy elektront. A halogéneknél ez a rés a csoportban lefelé szűkül: F₂ > Cl₂ > Br₂ > I₂.[1] A fluor az ibolyát nyeli el, és halványsárgának látszik; a jódgőz a sárgát és a zöldet, ezért ibolyaszínű. A H₂-ben vagy az N₂-ben a rés túl széles a látható fényhez, ezek a gázok színtelenek. Ugyanez a rés a reakciókról is sokat elárul: a molekula a legmagasabb betöltött pályájáról ad elektront, és a legalacsonyabb üresre vesz fel.",
    "src": [
     "https://chem.libretexts.org/Courses/Westminster_College/CHE_180_-_Inorganic_Chemistry/14%3A_Chapter_14_-_p-Block_Elements/14.5%3A_Group_17/Physical_Properties_of_the_Halogens"
    ]
   },
   {
    "h": "#lithium&view=cond&level=higher",
    "en": "What if not two atoms meet but a crystal full of them? Two orbitals give two levels, a hundred give a hundred, and in a piece of metal they lie so close that they merge into a band. Bands are molecular orbitals of a whole crystal:[1] the tour on conductors builds on them. Does this make Lewis’s dashes wrong? No. For most molecules they give the right number of bonds in seconds. Molecular orbitals are a finer model, for the cases where the dashes fail: magnetism, colour, bonds of order 2½. A model is not true or false, but good enough for a question or not.",
    "hu": "Mi van, ha nem két atom találkozik, hanem egy kristálynyi? Két pályából két szint lesz, százból száz, egy darab fémben pedig olyan sűrűn vannak, hogy sávvá olvadnak össze. A sávok az egész kristály molekulapályái:[1] ezekre épül a vezetőkről szóló túra. Rosszak akkor Lewis vonalkái? Nem. A legtöbb molekulánál másodpercek alatt megadják a kötések helyes számát. A molekulapálya finomabb modell azokra az esetekre, ahol a vonalkák csődöt mondanak: mágnesség, szín, 2½-es kötésrend. Egy modell nem igaz vagy hamis, hanem egy adott kérdéshez elég jó, vagy nem az.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ],
    "go": [
     [
      "conductors",
      "tour on conductors",
      "vezetőkről szóló túra"
     ]
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What is the bond order in He₂⁺, which has three electrons?",
     "hu": "Mennyi a kötésrend a He₂⁺-ban, amelynek három elektronja van?"
    },
    "a": {
     "en": "(2 − 1) ÷ 2 = ½: a weak bond. This ion does exist, unlike a bound He₂ molecule of this kind.",
     "hu": "(2 − 1) ÷ 2 = ½: gyenge kötés. Ez az ion létezik, ilyen kötésű He₂-molekula viszont nincs."
    }
   },
   {
    "q": {
     "en": "Why is O₂ paramagnetic, while N₂ is not?",
     "hu": "Miért paramágneses az O₂, és miért nem az N₂?"
    },
    "a": {
     "en": "The last two electrons of O₂ sit singly in two π* orbitals of equal energy. In N₂ every electron is paired.",
     "hu": "Az O₂ utolsó két elektronja egyesével ül két azonos energiájú π*-pályán. Az N₂-ben minden elektron párban van."
    }
   },
   {
    "q": {
     "en": "Which is the longer bond, the one in O₂ or the one in the peroxide ion O₂²⁻?",
     "hu": "Melyik kötés hosszabb, az O₂-é vagy a peroxidioné, O₂²⁻?"
    },
    "a": {
     "en": "That of the peroxide ion: two more antibonding electrons lower the bond order from 2 to 1.",
     "hu": "A peroxidioné: két újabb lazító elektron 2-ről 1-re csökkenti a kötésrendet."
    }
   },
   {
    "q": {
     "en": "What is the difference between a σ and a π orbital?",
     "hu": "Mi a különbség a σ- és a π-pálya között?"
    },
    "a": {
     "en": "In a σ orbital the electrons are around the line joining the nuclei; in a π orbital above and below it, and on the line itself there is a node.",
     "hu": "A σ-pályán az elektronok a magokat összekötő egyenes körül vannak; a π-pályán fölötte és alatta, magán az egyenesen pedig csomó van."
    }
   }
  ]
 },
 {
  "id": "conductors",
  "lv": 3,
  "en": "Conductors and semiconductors",
  "hu": "Vezetők és félvezetők",
  "pre": [
   "How are the atoms of a crystal arranged?",
   "Shells and subshells: how do we know?"
  ],
  "steps": [
   {
    "h": "#silver&view=cond&level=higher",
    "en": "Few properties differ as widely as this one. Silver conducts electricity about 10²³ times better than sulfur.[1] What passes through silver in one second would take, through sulfur, more than a hundred thousand times the age of the universe. Most elements are good conductors, and sulfur, white phosphorus and the gases are insulators. A few lie in between, such as silicon and germanium: these are the semiconductors. Yet all of them are built of nuclei and electrons, and every substance is full of electrons. So the number of electrons cannot be the answer. What decides is whether they can move.",
    "hu": "Kevés tulajdonságban van ekkora különbség. Az ezüst nagyjából 10²³-szor jobban vezeti az áramot, mint a kén.[1] Ami az ezüstön egy másodperc alatt átfolyik, annak a kénen a világegyetem koránál több mint százezerszer hosszabb idő kellene. A legtöbb elem jó vezető, a kén, a fehérfoszfor és a gázok szigetelők. Néhány a kettő között van, például a szilícium és a germánium: ezek a félvezetők. Pedig mind atommagokból és elektronokból áll, és minden anyag tele van elektronokkal. Nem az elektronok száma a válasz tehát. Az dönt, hogy el tudnak-e mozdulni.",
    "fig": "cscale",
    "src": [
     "https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance"
    ]
   },
   {
    "h": "#copper&view=cond&level=higher",
    "en": "In a metal the outer electrons belong to the whole crystal. Copper has about one such electron for each atom, 8.3 × 10²⁸ in a cubic metre.[1] They rush about in all directions, and a voltage only adds a slow drift. In a household copper wire carrying 20 amperes this is about half a millimetre a second.[1] The lamp still lights at once, because the electric field runs along the wire at a good part of the speed of light, and the electrons start everywhere together. How well a metal conducts also depends on how often the electrons are deflected. Aluminium has three outer electrons per atom, and still conducts less well than copper.",
    "hu": "A fémben a külső elektronok az egész kristályhoz tartoznak. A rézben atomonként nagyjából egy ilyen elektron van, köbméterenként 8,3 × 10²⁸.[1] Minden irányban száguldoznak, és a feszültség ehhez csak lassú sodródást ad. Egy 20 ampert szállító háztartási rézvezetékben ez kb. fél milliméter másodpercenként.[1] A lámpa mégis azonnal kigyullad, mert az elektromos tér a fénysebességhez mérhető sebességgel fut végig a vezetéken, és az elektronok mindenütt egyszerre indulnak el. A vezetés attól is függ, milyen gyakran térülnek el az elektronok. Az alumíniumnak atomonként három külső elektronja van, mégis rosszabbul vezet a réznél.",
    "src": [
     "https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals"
    ]
   },
   {
    "h": "#magnesium&view=cond&level=higher",
    "en": "Why are the electrons of some substances free? When very many atoms come together, their energy levels spread into broad bands, with gaps between them.[1] An electron can take up energy from the voltage only if there is an empty place just above it. In sodium, with one 3s electron, the 3s band is half full: it conducts. Magnesium has two, which would fill the band. But its 3p band overlaps the 3s band, so there are empty places after all, and magnesium is a metal.[2] In silicon and diamond the lower band is full, and the next one begins only above a gap.[1]",
    "hu": "Miért szabadok egyes anyagok elektronjai? Ha nagyon sok atom kerül össze, az energiaszintjeik széles sávokká terülnek szét, köztük hézagokkal.[1] Egy elektron csak akkor vehet fel energiát a feszültségtől, ha közvetlenül fölötte van üres hely. A nátriumnak egy 3s-elektronja van, ezért a 3s-sáv félig telt: a nátrium vezet. A magnéziumnak kettő van, és ezek megtöltenék a sávot. A 3p-sáv azonban átfed a 3s-sel, így mégis akad üres hely, és a magnézium fém.[2] A szilíciumban és a gyémántban az alsó sáv tele van, és a következő csak egy hézag, a tiltott sáv fölött kezdődik.[1]",
    "fig": "cbands",
    "src": [
     "https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids",
     "https://chemedx.org/JCESoft/jcesoftSubscriber/SolidState2/Slides/Bonding/Notes/Bond10n.htm"
    ]
   },
   {
    "h": "#germanium&view=cond&level=higher",
    "en": "The width of the gap decides: 5.5 eV in diamond, 1.1 in silicon, 0.7 in germanium.[1] (1 eV per electron is 96 kJ/mol.) Heat can lift a few electrons over a small gap. In silicon at room temperature it is only about one electron for five million million atoms.[2] That is why silicon conducts so little, and why it conducts much better when warm. A metal does the opposite. Warming brings it no new electrons, but its atoms vibrate more and deflect them more often.[3] This is the surest way to tell the two apart: a metal conducts worse when heated, a semiconductor better.",
    "hu": "A tiltott sáv szélessége dönt: a gyémántban 5,5 eV, a szilíciumban 1,1, a germániumban 0,7.[1] (Elektrononként 1 eV 96 kJ/mol-nak felel meg.) A kis hézagon a hő néhány elektront át tud emelni. A szilíciumban szobahőmérsékleten ez csak kb. egy elektron ötbillió atomra.[2] Ezért vezet a szilícium olyan rosszul, és ezért vezet melegen sokkal jobban. A fém éppen fordítva viselkedik. A melegítéstől nem lesz több szabad elektronja, az atomjai viszont erősebben rezegnek, és gyakrabban eltérítik őket.[3] Így lehet a kettőt a legbiztosabban megkülönböztetni: melegítve a fém rosszabbul, a félvezető jobban vezet.",
    "fig": "cheat",
    "src": [
     "https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids",
     "https://pveducation.org/node/1005",
     "https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance"
    ]
   },
   {
    "h": "#phosphorus&view=cond&level=higher",
    "en": "There is a far stronger way than heat. Put an atom with five outer electrons, such as phosphorus or arsenic, in the place of a silicon atom: four electrons go into bonds, and the fifth comes loose at room temperature. This is n-type silicon. An atom with three, such as boron or aluminium, leaves a hole into which neighbouring electrons can step, so the hole wanders like a positive charge. This is p-type.[1] One phosphorus atom for a million silicon atoms makes silicon conduct more than a million times better. So the silicon has to be extremely pure first: 99.9999999%.[2] Only then do the added atoms decide.",
    "hu": "A hőnél sokkal erősebb eszköz is van. Tegyünk egy szilíciumatom helyére öt külső elektronú atomot, például foszfort vagy arzént: négy elektron kötésbe kerül, az ötödik szobahőmérsékleten elszabadul. Ez az n-típusú szilícium. A három külső elektronú atom, például a bór vagy az alumínium, lyukat hagy, amelybe a szomszédos elektronok beléphetnek, így a lyuk úgy vándorol, mint egy pozitív töltés. Ez a p-típusú.[1] Egymillió szilíciumatomra egyetlen foszforatom több mint milliószorosára javítja a vezetést. Ezért a szilíciumnak előbb rendkívül tisztának kell lennie: 99,9999999%-osnak.[2] Csak így döntenek a hozzáadott atomok.",
    "fig": "doping",
    "src": [
     "https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping",
     "https://reports.wacker.com/2021/annual-report/sustainable-solutions/ultrapure-silicon-for-solar-power.html"
    ]
   },
   {
    "h": "#boron&view=cond&level=higher",
    "en": "Now join a p-type and an n-type piece. At the border electrons fall into holes, and a thin layer is left with hardly any charge that can move. Fixed ions remain in it, and their electric field stops the rest.[1] Connect the plus pole to the p side: the layer gets thinner and current flows. Turn the battery round: the layer gets wider and almost nothing flows. This one-way valve is the diode.[1] The charger of your phone uses it to turn alternating current into direct current. With a third piece one gets a transistor, in which a small current switches a large one.[1] A modern chip holds billions of transistors.",
    "hu": "Illesszünk össze egy p- és egy n-típusú darabot. A határon elektronok esnek a lyukakba, és egy vékony rétegben alig marad mozgékony töltés. Rögzített ionok maradnak benne, és az elektromos terük megállítja a többit.[1] Kösd a telep pozitív pólusát a p oldalra: a réteg elvékonyodik, és folyik az áram. Fordítsd meg a telepet: a réteg kiszélesedik, és szinte semmi sem folyik. Ez az egyirányú szelep a dióda.[1] A telefontöltőd ezzel csinál a váltakozó áramból egyenáramot. Egy harmadik darabbal tranzisztor készíthető, amelyben egy kis áram egy nagyot kapcsol.[1] Egy mai chipen több milliárd tranzisztor van.",
    "fig": "cjunction",
    "src": [
     "https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices"
    ]
   },
   {
    "h": "#gallium&view=cond&level=higher",
    "en": "The gap also decides what happens to light. A semiconductor absorbs only light whose energy is greater than its gap. For diamond no visible light is enough, so it is colourless. Cadmium sulfide takes away violet and some of the blue, and is yellow. Silicon absorbs all visible light.[1] In a solar cell, the field at the border of the n and p layers drives the electrons that light has set free into the wire.[2] An LED works the other way: current brings electrons and holes together, and the energy leaves as light. Its colour follows from the gap.[3] Blue needed a wide one: gallium nitride, honoured with the Nobel Prize in 2014.[3]",
    "hu": "A tiltott sáv arról is dönt, mi történik a fénnyel. A félvezető csak azt a fényt nyeli el, amelynek az energiája nagyobb a tiltott sávnál. A gyémánthoz semmilyen látható fény nem elég, ezért színtelen. A kadmium-szulfid elveszi az ibolyát és a kék egy részét, ezért sárga. A szilícium minden látható fényt elnyel.[1] A napelemben az n- és a p-réteg határán lévő tér a vezetékbe hajtja azokat az elektronokat, amelyeket a fény kiszabadított.[2] A LED fordítva működik: az áram összehozza az elektronokat és a lyukakat, és az energia fényként távozik. A színe a tiltott sávból következik.[3] A kékhez széles kellett: a gallium-nitridé, amelyért 2014-ben Nobel-díj járt.[3]",
    "fig": "cgap",
    "src": [
     "https://www.webexhibits.org/causesofcolor/10.html",
     "https://energyresearch.ucf.edu/?p=2780",
     "https://www.scientificamerican.com/article/physics-nobel-honors-energy-saving-lightbulbs/"
    ]
   },
   {
    "h": "#mercury&view=cond&level=higher",
    "en": "Mercury is one of the poorer conductors among the metals. In 1911 Heike Kamerlingh Onnes cooled it with liquid helium. At 4.2 K, which is −269 °C, its resistance suddenly vanished.[1] This is superconductivity: in a ring of such a metal a current keeps flowing without a battery. Lead, tin and many other metals do the same in great cold. Copper, silver and gold, the best conductors at room temperature, have not been seen to do so.[2] The picture of single electrons cannot explain it; below this temperature electrons move in pairs. So “how well does it conduct?” always needs a second question: how pure is it, and how warm?",
    "hu": "A higany a fémek között a gyengébb vezetők közé tartozik. 1911-ben Heike Kamerlingh Onnes folyékony héliummal hűtötte le. 4,2 K-en, azaz −269 °C-on az ellenállása hirtelen eltűnt.[1] Ez a szupravezetés: egy ilyen fémből készült gyűrűben az áram telep nélkül is tovább folyik. Az ólom, az ón és sok más fém is így viselkedik nagy hidegben. A réznél, az ezüstnél és az aranynál, a szobahőmérsékleten legjobb vezetőknél viszont ezt nem figyelték meg.[2] Az egyes elektronok képe nem ad rá magyarázatot; e hőmérséklet alatt az elektronok párokban mozognak. A „mennyire vezet jól?” kérdéshez tehát mindig tartozik egy másik: mennyire tiszta, és milyen meleg?",
    "src": [
     "https://www.aps.org/apsnews/2007/04/this-month-in-physics-history",
     "https://openstax.org/books/university-physics-volume-2/pages/9-6-superconductors"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Magnesium has a filled 3s subshell. Why does it still conduct electricity?",
     "hu": "A magnézium 3s-alhéja betöltött. Miért vezeti mégis az áramot?"
    },
    "a": {
     "en": "In the crystal its 3s and 3p bands overlap, so there are empty places directly above the highest electrons.",
     "hu": "A kristályban a 3s- és a 3p-sáv átfed, ezért közvetlenül a legfelső elektronok fölött vannak üres helyek."
    }
   },
   {
    "q": {
     "en": "Two grey, shiny pieces lie before you, one a metal, one a semiconductor. How can you tell them apart with a battery, an ammeter and a warm place?",
     "hu": "Két szürke, fényes darab van előtted, az egyik fém, a másik félvezető. Hogyan különbözteted meg őket egy teleppel, egy árammérővel és egy meleg hellyel?"
    },
    "a": {
     "en": "Measure the current cold and warm. In the metal it falls a little on warming, in the semiconductor it grows strongly.",
     "hu": "Mérd meg az áramot hidegen és melegen. A fémben melegítve kissé csökken, a félvezetőben erősen nő."
    }
   },
   {
    "q": {
     "en": "Which would make silicon p-type: arsenic, gallium or germanium?",
     "hu": "Melyik tenné p-típusúvá a szilíciumot: az arzén, a gallium vagy a germánium?"
    },
    "a": {
     "en": "Gallium: it has three outer electrons, so it leaves a hole. Arsenic gives n-type silicon; germanium has four, like silicon, and gives neither electrons nor holes.",
     "hu": "A gallium: három külső elektronja van, ezért lyukat hagy. Az arzéntól n-típusú lesz; a germániumnak négy van, mint a szilíciumnak, ezért sem elektront, sem lyukat nem ad."
    }
   },
   {
    "q": {
     "en": "Why can pure silicon not give blue light, however strong the current is?",
     "hu": "Miért nem adhat a tiszta szilícium kék fényt, akármilyen erős az áram?"
    },
    "a": {
     "en": "When an electron falls into a hole, about the energy of the gap is set free. In silicon this is 1.1 eV, infrared; blue light needs more than 2.5 eV.",
     "hu": "Amikor egy elektron egy lyukba esik, nagyjából a tiltott sávnak megfelelő energia szabadul fel. A szilíciumban ez 1,1 eV, vagyis infravörös; a kék fényhez több mint 2,5 eV kell."
    }
   }
  ]
 },
 {
  "id": "magnets",
  "lv": 3,
  "en": "Why some elements are magnetic",
  "hu": "Miért mágneses egyik-másik elem?",
  "pre": [
   "Orbitals: the quantum atom",
   "How are the atoms of a crystal arranged?"
  ],
  "steps": [
   {
    "h": "#view=mag&level=higher&t=298",
    "en": "A magnet acts on every substance, but in different ways. Ferromagnets, like iron, are strongly attracted and can become magnets themselves.[1] Paramagnets are weakly attracted, diamagnets weakly pushed away, and in antiferromagnets the atomic magnets cancel out. At 25 °C only iron, cobalt and nickel are ferromagnetic; gadolinium joins them just below 20 °C.[2]",
    "hu": "A mágnes minden anyagra hat, de különbözőképpen. A ferromágneses anyagokat, mint a vasat, erősen vonzza, és maguk is mágnessé válhatnak.[1] A paramágneseseket gyengén vonzza, a diamágneseseket gyengén taszítja, az antiferromágneses anyagokban pedig az atomi mágnesek kioltják egymást. 25 °C-on csak a vas, a kobalt és a nikkel ferromágneses; a gadolínium 20 °C alatt csatlakozik hozzájuk.[2]",
    "src": [
     "https://openstax.org/books/college-physics-2e/pages/22-2-ferromagnets-and-electromagnets",
     "https://www.mdpi.com/2073-4352/11/2/82"
    ]
   },
   {
    "h": "#view=spin&level=higher",
    "en": "Each electron is a tiny magnet. In a filled orbital two electrons point opposite ways and cancel; only an electron alone in its orbital, an unpaired electron, leaves a magnet behind.[1] Half-filled subshells have the most: gadolinium and curium atoms have eight: seven in the half-filled f subshell and one in d.",
    "hu": "Minden elektron egy parányi mágnes. Egy betöltött pályán két elektron ellentétes irányba áll, és kioltják egymást; csak a pályáján egyedül álló, párosítatlan elektron hagy maga után mágnest.[1] A félig betöltött alhéjakban van a legtöbb: a gadolínium és a kűrium atomjában nyolc: hét a félig betöltött f-alhéjon, egy a d-n.",
    "src": [
     "https://chem.libretexts.org/Courses/Madera_Community_College/Concepts_of_Physical_Science/08%3A_The_Amazing_Connections_Between_Magnets_and_Light_Switches/8.03%3A_Natural_Magnetism"
    ]
   },
   {
    "h": "#iron&view=spin&level=higher",
    "en": "An iron atom has four unpaired electrons. That alone is not enough: a copper atom has one, yet a magnet does not attract copper metal: it is weakly diamagnetic.[1] There the outer electrons are shared and give only a very weak attraction, and the opposing response of the filled inner shells is stronger.[2] And gadolinium has eight unpaired electrons but loses its ferromagnetism above 20 °C. In a ferromagnet the unpaired electrons of neighbouring atoms must also line up with each other. They do so region by region; such a region is called a domain.[3] In an ordinary nail the domains point in different directions, and a magnet turns them the same way.",
    "hu": "A vasatomnak négy párosítatlan elektronja van. Ez önmagában nem elég: a rézatomnak is van egy, a fém rezet mégsem vonzza a mágnes: gyengén diamágneses.[1] Ott a külső elektronok közösek, és csak nagyon gyenge vonzást adnak; a betöltött belső héjak ellentétes hatása erősebb.[2] A gadolíniumnak nyolc párosítatlan elektronja van, de 20 °C fölött elveszíti a ferromágnességét. Egy ferromágnesben a szomszédos atomok párosítatlan elektronjainak is egy irányba kell állniuk. Ez tartományonként történik; egy ilyen tartomány neve domén.[3] Egy közönséges szögben a domének különböző irányba mutatnak, a mágnes pedig egy irányba fordítja őket.",
    "src": [
     "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter",
     "https://arxiv.org/pdf/2111.05056",
     "https://openstax.org/books/college-physics-2e/pages/22-2-ferromagnets-and-electromagnets"
    ]
   },
   {
    "h": "#iron&view=lat&level=higher",
    "en": "The crystal matters as well. Ordinary iron, α-iron, has a body-centred cubic lattice, as you saw in the tour on crystals. It is ferromagnetic up to 770 °C;[1] at this temperature, the Curie temperature, heat shakes the order of its atomic magnets apart. Above 912 °C iron rearranges into face-centred γ-iron, which is not ferromagnetic in ordinary conditions.[2] That is why some stainless steels, which keep this structure at room temperature, do not stick to a magnet.[3]",
    "hu": "A kristály is számít. A közönséges vas, az α-vas tércentrált köbös rácsú, ahogy a kristályokról szóló túrában láttad. 770 °C-ig ferromágneses;[1] ezen a hőmérsékleten, a Curie-hőmérsékleten a hő felborítja az atomi mágnesek rendjét. 912 °C fölött a vas lapcentrált γ-vassá rendeződik át, amely szokásos körülmények között nem ferromágneses.[2] Ezért nem fogja a mágnes egyes rozsdamentes acélokat, amelyek szobahőmérsékleten is ezt a szerkezetet őrzik.[3]",
    "src": [
     "https://openstax.org/books/college-physics-2e/pages/22-2-ferromagnets-and-electromagnets",
     "https://technav.ieee.org/topic/austenite/",
     "https://www.scientificamerican.com/article/why-dont-magnets-work-on/"
    ],
    "go": [
     [
      "crystals",
      "tour on crystals",
      "kristályokról szóló túrában"
     ]
    ]
   },
   {
    "h": "#chromium&view=mag&level=higher&t=298",
    "en": "In chromium the unpaired electrons of neighbouring atoms point in opposite directions, so on average they cancel: below about 38 °C it is antiferromagnetic. (Strictly, its magnetism varies in a long wave through the crystal.)[1] So the metal right before manganese and iron, with plenty of unpaired electrons, is no magnet.",
    "hu": "A krómban a szomszédos atomok párosítatlan elektronjai ellentétes irányba állnak, így átlagosan kioltják egymást: nagyjából 38 °C alatt antiferromágneses. (Pontosabban a mágnesessége hosszú hullámban változik a kristályban.)[1] Így a mangán és a vas előtti fém, bár bőven van párosítatlan elektronja, nem mágnes.",
    "src": [
     "https://arxiv.org/pdf/cond-mat/0208084"
    ],
    "fig": "morder"
   },
   {
    "h": "#gadolinium&view=mag&level=higher&t=100",
    "en": "Every magnetic order has such a temperature: for ferromagnets it is the Curie, for antiferromagnets the Néel temperature. Above it the metal is only paramagnetic. The slider in this view sets the temperature. Among the lanthanides, at 100 K (−173 °C), gadolinium and terbium are ferromagnetic, and dysprosium, holmium and samarium antiferromagnetic.[1] Slide up: gadolinium gives up at about 20 °C, iron at 770 °C. Slide down to 4 K, and most of the lanthanides become ordered.",
    "hu": "Minden mágneses rendnek van ilyen hőmérséklete: a ferromágneseknél ez a Curie-, az antiferromágneseknél a Néel-hőmérséklet. Fölötte a fém csak paramágneses. Ebben a nézetben a csúszka állítja a hőmérsékletet. 100 K-en (−173 °C) a lantanoidák közül a gadolínium és a terbium ferromágneses, a diszprózium, a holmium és a szamárium antiferromágneses.[1] Csúsztasd felfelé: a gadolínium 20 °C körül, a vas 770 °C-on adja fel. Csúsztasd le 4 K-ig, és a lantanoidák többsége rendeződik.",
    "src": [
     "https://ufn.ru/ufn64/ufn64_2/ufn642b.pdf"
    ],
    "fig": "mheat"
   },
   {
    "h": "#oxygen&view=mag&level=higher&t=298",
    "en": "Molecules count too. An oxygen molecule, O₂, has two unpaired electrons, so it is paramagnetic: liquid oxygen visibly sticks between the poles of a strong magnet.[1] The Lewis formula O=O shows every electron in a pair, so here that simple picture fails; the orbitals of the whole molecule explain it, as the tour “Molecular orbitals: electrons of the whole molecule” shows. In the nitrogen molecule all electrons are paired, and it is diamagnetic.[1]",
    "hu": "A molekulák is számítanak. Az oxigénmolekulának, az O₂-nek két párosítatlan elektronja van, ezért paramágneses: a folyékony oxigén láthatóan megtapad egy erős mágnes pólusai között.[1] Az O=O Lewis-képletben minden elektron párban áll, itt tehát ez az egyszerű kép csődöt mond; az egész molekula pályái adnak magyarázatot, ahogy a „Molekulapályák: az egész molekula elektronjai” túra megmutatja. A nitrogénmolekulában minden elektron párban van, ezért diamágneses.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/8-4-molecular-orbital-theory"
    ],
    "go": [
     [
      "mos",
      "Molecular orbitals: electrons of the whole molecule",
      "Molekulapályák: az egész molekula elektronjai"
     ]
    ]
   },
   {
    "h": "#bismuth&view=mag&level=higher&t=298",
    "en": "Diamagnetism is in all matter: a magnetic field slightly changes how electrons circle and pushes the substance away.[1] It shows where no unpaired electrons are left to outweigh it, as in copper, gold and above all bismuth, the most diamagnetic metal.[2]",
    "hu": "A diamágnesség minden anyagban megvan: a mágneses tér kissé megváltoztatja az elektronok mozgását, és eltaszítja az anyagot.[1] Ott látszik, ahol nem maradt párosítatlan elektron, amely felülmúlná, például a rézben, az aranyban és főleg a bizmutban, a legerősebben diamágneses fémben.[2]",
    "src": [
     "https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter",
     "https://periodictable.com/Properties/A/MolarMagneticSusceptibility.al.html"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is iron magnetic but copper is not?",
     "hu": "Miért mágneses a vas, és miért nem a réz?"
    },
    "a": {
     "en": "Iron atoms have four unpaired electrons, and in the metal their magnets line up in large regions called domains. In copper metal the single outer electron of each atom joins the shared sea of electrons and no such order forms. These shared electrons are only very weakly attracted; the opposing response of the filled inner shells is stronger, so copper is slightly diamagnetic.",
     "hu": "A vasatomnak négy párosítatlan elektronja van, és a fémben ezek mágnesei nagy tartományokban, úgynevezett doménekben egy irányba állnak. A fém rézben az atomok egyetlen külső elektronja beolvad a közös elektrontengerbe, és nem alakul ki ilyen rend. Ezeket a közös elektronokat a mágnes csak nagyon gyengén vonzza; a betöltött belső héjak ellentétes hatása erősebb, ezért a réz gyengén diamágneses."
    }
   },
   {
    "q": {
     "en": "Why does liquid oxygen stick to a magnet?",
     "hu": "Miért tapad a folyékony oxigén a mágneshez?"
    },
    "a": {
     "en": "Each O₂ molecule has two unpaired electrons, which makes it paramagnetic.",
     "hu": "Minden O₂-molekulának két párosítatlan elektronja van, ettől paramágneses."
    }
   },
   {
    "q": {
     "en": "What happens to iron above 770 °C?",
     "hu": "Mi történik a vassal 770 °C fölött?"
    },
    "a": {
     "en": "It passes its Curie temperature: the order of its atomic magnets breaks down, and it is no longer ferromagnetic.",
     "hu": "Túllépi a Curie-hőmérsékletét: az atomi mágnesek rendje felbomlik, és már nem ferromágneses."
    }
   },
   {
    "q": {
     "en": "Why does gadolinium respond so differently to a magnet at 10 °C and at 30 °C?",
     "hu": "Miért viselkedik a gadolínium olyan másképp a mágnes közelében 10 °C-on és 30 °C-on?"
    },
    "a": {
     "en": "Below about 20 °C it is ferromagnetic and strongly attracted. Above it, it is only paramagnetic: a magnet still attracts it, but far more weakly.",
     "hu": "Kb. 20 °C alatt ferromágneses, és a mágnes erősen vonzza. Fölötte csak paramágneses: a mágnes ekkor is vonzza, de sokkal gyengébben."
    }
   }
  ]
 },
 {
  "id": "border",
  "lv": 3,
  "en": "Molecule or metal? Elements on the border",
  "hu": "Molekula vagy fém? Elemek a határon",
  "pre": [
   "Conductors and semiconductors"
  ],
  "steps": [
   {
    "h": "#view=ltype&level=higher",
    "en": "The colours sort the solid elements into boxes. Some cases are clear. In copper the outer electrons are shared by the whole piece. In diamond covalent bonds run through the whole crystal. In frozen oxygen small molecules stand side by side, held only by weak forces.[1] But what about an element whose molecules stand so close that their electrons begin to mix? Is it still made of molecules, or already a metal? This tour looks for elements between the boxes, and for a way to measure where they stand.",
    "hu": "A színek dobozokba rendezik a szilárd elemeket. Vannak tiszta esetek. A rézben a külső elektronok az egész darabhoz tartoznak. A gyémántban kovalens kötések futnak végig a teljes kristályon. A fagyott oxigénben kis molekulák állnak egymás mellett, és csak gyenge erők tartják össze őket.[1] De mi a helyzet az olyan elemmel, amelynek a molekulái annyira közel állnak, hogy az elektronjaik keveredni kezdenek? Molekulákból áll még, vagy már fém? Ez a túra a dobozok között álló elemeket keresi, és azt, hogyan lehet megmérni, hol állnak.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
    ]
   },
   {
    "h": "#iodine&view=lat&level=higher",
    "sec": "lattice",
    "fig": "gapmol",
    "en": "Here is a simple measure. In solid iodine every atom has a partner 273 pm away: together they are an I₂ molecule. The nearest atom of another molecule is 353 pm away, 1.29 times as far. In copper there is no such step: all twelve neighbours stand at the same distance, so the ratio is 1. A large ratio means separate groups of atoms, a ratio near 1 means that the groups have no edge. It is a rule of thumb. It works where the close neighbours form a closed group, such as a molecule, a chain or a layer. In diamond the bonds never end, so there is nothing to compare.",
    "hu": "Íme egy egyszerű mérőszám. A szilárd jódban minden atomnak van egy társa 273 pm-re: ketten együtt egy I₂-molekula. A legközelebbi atom egy másik molekulában 353 pm-re van, 1,29-szer olyan messze. A rézben nincs ilyen ugrás: mind a tizenkét szomszéd egyforma távol áll, az arány tehát 1. A nagy arány különálló atomcsoportokat jelent, az 1-hez közeli pedig azt, hogy a csoportoknak nincs határuk. Ez ökölszabály. Ott használható, ahol a közeli szomszédok zárt csoportot alkotnak: molekulát, láncot vagy réteget. A gyémántban a kötéseknek sosincs végük, ezért ott nincs mit összehasonlítani."
   },
   {
    "h": "#tellurium&view=lat&level=higher",
    "sec": "lattice",
    "fig": "gapchain",
    "en": "Go down group 16. In grey selenium and in tellurium the atoms form long spiral chains. In selenium the next chain is 1.45 times as far as the next atom of the chain, in tellurium only 1.23 times. In polonium the chains are gone: each atom has six equal neighbours, and the ratio is 1.[1] Look at what changes. The bonds within the chain grow longer with the size of the atoms, while the distance between the chains hardly changes. The properties follow: selenium conducts very poorly, tellurium better, and polonium is a metal.",
    "hu": "Menj végig lefelé a 16. csoporton! A szürke szelénben és a tellúrban az atomok hosszú, csavarodó láncokat alkotnak. A szelénben a szomszédos lánc 1,45-szor olyan messze van, mint a láncban a következő atom, a tellúrban már csak 1,23-szor. A polóniumban eltűnnek a láncok: minden atomnak hat szomszédja van, egyforma távolságra, és az arány 1.[1] Figyeld meg, mi változik! A láncon belüli kötések az atomok méretével együtt hosszabbak lesznek, a láncok közötti távolság viszont alig változik. A tulajdonságok követik ezt: a szelén nagyon rosszul vezeti az áramot, a tellúr jobban, a polónium pedig fém.",
    "src": [
     "https://arxiv.org/pdf/cond-mat/0512168"
    ]
   },
   {
    "h": "#bismuth&view=lat&level=higher",
    "sec": "lattice",
    "fig": "gaplayer",
    "en": "In group 15 the groups of atoms are layers. Each atom of grey arsenic, antimony and bismuth has three close neighbours in its own puckered layer and three farther ones in the next. The ratio is 1.24 in arsenic and 1.15 in antimony. If the six became equal, the lattice would be that of polonium. Pressure can do this: strongly squeezed arsenic really takes up the simple cubic lattice.[1] Bismuth shows the limits of our measure. It is more metallic than antimony, yet its ratio is 1.15 too. Distances tell much about the bonds, but not everything.",
    "hu": "A 15. csoportban az atomcsoportok rétegek. A szürke arzén, az antimon és a bizmut minden atomjának három közeli szomszédja van a saját hullámos rétegében, és három távolabbi a szomszéd rétegben. Az arány az arzénnál 1,24, az antimonnál 1,15. Ha a hat szomszéd egyforma távolra kerülne, a polónium rácsát kapnánk. A nyomás képes erre: az erősen összenyomott arzén valóban felveszi az egyszerű köbös rácsot.[1] A bizmut a mérőszámunk határát mutatja meg. Fémesebb az antimonnál, az aránya mégis szintén 1,15. A távolságok sokat elárulnak a kötésekről, de nem mindent.",
    "src": [
     "https://arxiv.org/pdf/0909.5356"
    ]
   },
   {
    "h": "#gallium&view=lat&level=higher",
    "sec": "lattice",
    "fig": "gappair",
    "en": "Gallium looks like a crystal of molecules. Each atom has one close partner, 247 pm away, and the bond between the two is covalent.[1] So why is it not in the same box as iodine? Six more neighbours follow at 270 to 279 pm, only 1.09 times as far. The pairs have no edge, and the other electrons are shared by the whole crystal: gallium shines and conducts like a metal. The pairs still leave a mark. Along one axis of the crystal gallium conducts about seven times as well as along another, an unusually large difference for a metal.[2]",
    "hu": "A gallium ránézésre molekulákból álló kristály. Minden atomnak van egy közeli társa 247 pm-re, és kettejüket kovalens kötés kapcsolja össze.[1] Miért nincs mégis egy dobozban a jóddal? Mert további hat szomszéd következik 270–279 pm-re, vagyis csak 1,09-szer olyan messze. A pároknak nincs határuk, és a többi elektronon az egész kristály osztozik: a gallium fémként csillog és vezet. A szerkezet azért nyomot hagy. A kristály egyik tengelye mentén a gallium nagyjából hétszer olyan jól vezeti az áramot, mint egy másik mentén; fémek között ez szokatlanul nagy különbség.[2]",
    "src": [
     "https://arxiv.org/pdf/physics/0312110",
     "https://royalsocietypublishing.org/doi/10.1098/rspa.1951.0223"
    ]
   },
   {
    "h": "#iodine&view=cond&level=higher",
    "fig": "squeeze",
    "en": "Can molecules be turned into a metal? Push them closer. In iodine the molecules are already nearer to each other than two iodine atoms that merely touch: 353 pm instead of about 408. Under pressure the electron clouds overlap more, the bands widen, and the gap between them closes. Somewhere between 14 and 24 GPa iodine becomes a metal.[1] The molecules do not break at a single point. They begin to dissolve at 16 GPa, and the last trace of them disappears only at 29 GPa.[2] On the way there is a range where iodine is metal and molecule at once.",
    "hu": "Lehet-e a molekulákból fémet csinálni? Nyomjuk őket közelebb egymáshoz! A jódban a molekulák már eleve közelebb vannak, mint két olyan jódatom, amely csak összeér: 353 pm-re a kb. 408 helyett. Nyomás alatt az elektronfelhők jobban átfednek, a sávok kiszélesednek, és a köztük lévő tiltott sáv bezárul. A jód valahol 14 és 24 GPa között válik fémmé.[1] A molekulák nem egyetlen ponton esnek szét. 16 GPa-nál kezdenek felbomlani, és az utolsó nyomuk csak 29 GPa-nál tűnik el.[2] Közben van egy tartomány, ahol a jód egyszerre fém és molekula.",
    "src": [
     "https://arxiv.org/pdf/2301.05657",
     "https://doaj.org/article/d95b2f13760843b8b1d48d70909f842b"
    ]
   },
   {
    "h": "#hydrogen&view=ltype&level=higher",
    "en": "Would this work with hydrogen too? Wigner Jenő (Eugene Wigner) and Hillard Huntington asked this in 1935, and estimated that 25 GPa would be enough.[1] It was far too little. In 2020 a French group saw that solid hydrogen suddenly stops letting infrared light through near 425 GPa, and called this a probable transition to a metal.[2] Others dispute it: a dark sample is not yet a metal, and its conductivity was not measured.[3] More than the pressure at the centre of the Earth is needed, in a speck of a few thousandths of a millimetre. Whether solid metallic hydrogen has been made is still an open question.",
    "hu": "Működne ez a hidrogénnel is? Wigner Jenő és Hillard Huntington 1935-ben tette fel ezt a kérdést, és úgy becsülték, hogy 25 GPa elég lesz.[1] Ez messze kevésnek bizonyult. 2020-ban egy francia csoport azt látta, hogy a szilárd hidrogén 425 GPa körül hirtelen nem engedi át az infravörös fényt, és ezt valószínű fémes átalakulásnak nevezte.[2] Mások vitatják: a sötét minta még nem fém, és a vezetését nem mérték meg.[3] A Föld középpontjában uralkodónál is nagyobb nyomás kell hozzá, egy néhány ezredmilliméteres szemcsében. Nyitott kérdés, hogy szilárd fémes hidrogént sikerült-e már előállítani.",
    "src": [
     "https://inference-review.com/assets/pdf/articles/metallic-hydrogen.pdf",
     "https://www.nature.com/articles/s41586-019-1927-3",
     "https://arxiv.org/pdf/1907.03198"
    ]
   },
   {
    "h": "#antimony&view=ltype&level=higher",
    "en": "Now look at two neighbours in the table. Antimony is in the covalent box, bismuth below it in the metallic one, although their lattices are alike and their ratios equal. Who drew the line there? We did, as most schoolbooks do: antimony is usually counted as a metalloid, bismuth as a metal. Nature draws no such line. Physicists have a strict test: a metal still conducts close to absolute zero, a non-metal does not.[1] But a test of conduction says nothing about the bonds, and a name for the bonds says nothing about conduction. When somebody asks whether an element is a metal, ask back: measured by what, in which form and at what pressure?",
    "hu": "Nézz most meg két szomszédot a táblázatban! Az antimon a kovalens dobozban van, alatta a bizmut a fémesben, pedig a rácsuk hasonló, és az arányuk egyforma. Ki húzta oda a vonalat? Mi, a legtöbb tankönyvhöz hasonlóan: az antimont általában félfémnek, a bizmutot fémnek számítják. A természet nem húz ilyen vonalat. A fizikusoknak van egy szigorú próbájuk: a fém az abszolút nulla közelében is vezeti az áramot, a nemfém nem.[1] A vezetés próbája azonban nem mond semmit a kötésekről, a kötések neve pedig a vezetésről. Ha valaki azt kérdezi, fém-e egy elem, kérdezz vissza: mivel mérve, melyik formában és mekkora nyomáson?",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7435143"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "In a solid the nearest atom is 200 pm away and the next one 340 pm. What does this suggest, and what should you check?",
     "hu": "Egy szilárd anyagban a legközelebbi atom 200 pm-re van, a következő 340 pm-re. Mire utal ez, és mit kell még megnézni?"
    },
    "a": {
     "en": "The ratio is 1.7, so the atoms probably form separate groups: molecules, chains or layers. Check whether the group is closed: in diamond the bonds never end, and the ratio means nothing there.",
     "hu": "Az arány 1,7, ezért az atomok valószínűleg különálló csoportokat alkotnak: molekulákat, láncokat vagy rétegeket. Nézd meg, zárt-e a csoport: a gyémántban a kötéseknek sosincs végük, ott az arány nem mond semmit."
    }
   },
   {
    "q": {
     "en": "Selenium, tellurium, polonium: which distance changes more, the one within the chains or the one between them?",
     "hu": "Szelén, tellúr, polónium: melyik távolság változik jobban, a láncon belüli vagy a láncok közötti?"
    },
    "a": {
     "en": "The one within the chains: 237, 284 and 336 pm. Between the chains it is 344, 349 and 336 pm.",
     "hu": "A láncon belüli: 237, 284 és 336 pm. A láncok között 344, 349 és 336 pm."
    }
   },
   {
    "q": {
     "en": "Gallium has pairs of atoms, and so does iodine. Why is only iodine called a molecular crystal?",
     "hu": "A galliumban is párokban állnak az atomok, a jódban is. Miért csak a jódot nevezzük molekularácsosnak?"
    },
    "a": {
     "en": "In iodine the next atom is much farther than the partner (1.29 times), in gallium hardly (1.09 times), and the electrons that do not hold the pair together are shared by the whole crystal.",
     "hu": "A jódban a következő atom jóval messzebb van a társnál (1,29-szer), a galliumban alig (1,09-szer), és azokon az elektronokon, amelyek nem a párt tartják össze, az egész kristály osztozik."
    }
   },
   {
    "q": {
     "en": "Why does pressure turn iodine into a metal?",
     "hu": "Miért válik fémmé a jód nyomás alatt?"
    },
    "a": {
     "en": "The molecules come closer, their electron clouds overlap more, the bands widen and the gap closes. The electrons can then move through the whole crystal.",
     "hu": "A molekulák közelebb kerülnek, az elektronfelhőik jobban átfednek, a sávok kiszélesednek, és a tiltott sáv bezárul. Az elektronok ezután az egész kristályban mozoghatnak."
    }
   }
  ]
 },
 {
  "id": "outliers",
  "lv": 3,
  "en": "Outliers: one cause or several?",
  "hu": "Kilógó elemek: egy ok vagy több?",
  "pre": [
   "Half-filled and filled subshells",
   "How are the atoms of a crystal arranged?"
  ],
  "steps": [
   {
    "h": "#potassium&view=dens&level=higher",
    "en": "The table is full of trends: down a column the density rises, along a row the melting point climbs and falls. And here and there a value refuses to fit. Such an outlier is a clue. First ask whether the number is right. Then ask whether the rule is. By atomic weight tellurium should come after iodine; the chemistry said the opposite, and it was right. What orders the elements is not the weight but the charge of the nucleus, as Henry Moseley showed by X-rays.[1] If number and rule both hold, a cause is at work that you had left out. Sometimes it is one, sometimes there are several at once. This tour looks for them.",
    "hu": "A táblázat tele van trendekkel: egy oszlopban lefelé nő a sűrűség, egy sorban emelkedik, majd csökken az olvadáspont. Itt-ott pedig egy érték nem hajlandó beilleszkedni. Az ilyen kilógó adat nyom. Előbb kérdezd meg, jó-e a szám. Aztán azt, jó-e a szabály. Az atomsúly szerint a tellúrnak a jód után kellene állnia; a kémiája az ellenkezőjét mutatta, és annak lett igaza. Az elemeket nem a súly rakja sorba, hanem az atommag töltése, ahogy Henry Moseley röntgensugárzással kimutatta.[1] Ha a szám is, a szabály is rendben van, akkor olyan ok működik, amelyet kihagytál. Néha egy, néha egyszerre több. Ez a túra ezeket keresi.",
    "src": [
     "https://periodic-table.rsc.org/about"
    ]
   },
   {
    "h": "#potassium&view=dens&level=higher",
    "on": "Li Na K Rb Cs",
    "en": "The alkali metals get denser down the column, except for potassium: 0.86 g/cm³ after 0.97 for sodium. Do its atoms take up more room? That explains nothing if the room was worked out from the density, as the atomic volume often is: it only says the same thing twice. The room has to come from another measurement. X-rays give it. In both metals a cube of the crystal holds two atoms; its edge is 429 pm in sodium[1] and 533 pm in potassium.[2] So a potassium atom takes up 1.91 times the room but is only 1.70 times as heavy, and the metal is less dense. Why just here? The first two steps, 8 elements long, each add 16 units of mass and nearly double the room. Added to lithium's 7, those 16 are a lot; added to sodium's 23, much less.",
    "hu": "Az alkálifémek lefelé egyre sűrűbbek, kivéve a káliumot: 0,86 g/cm³ a nátrium 0,97-e után. Több helyet foglalnak el az atomjai? Ez semmit sem magyaráz, ha a helyet a sűrűségből számoltuk, ahogy az atomtérfogatot gyakran: csak kétszer mondja ugyanazt. A helyet egy másik mérésből kell venni. A röntgensugárzás megadja. Mindkét fémben egy kockányi kristályban két atom van; a kocka éle a nátriumban 429 pm,[1] a káliumban 533 pm.[2] Egy káliumatom tehát 1,91-szer annyi helyet foglal el, de csak 1,70-szer olyan nehéz, ezért kisebb a fém sűrűsége. Miért éppen itt? Az első két lépés 8-8 elem hosszú, mindkettő 16 egységnyi tömeget ad hozzá, és majdnem megduplázza a helyet. A lítium 7-éhez képest ez a 16 sok, a nátrium 23-ához képest jóval kevesebb.",
    "fig": "kjump",
    "src": [
     "https://webelements.co.uk/sodium/crystal_structure.html",
     "https://winter.group.shef.ac.uk/webelements/potassium/crystal_structure.html"
    ]
   },
   {
    "h": "#calcium&view=dens&level=higher",
    "on": "Be Mg Ca Sr Ba",
    "en": "Now test the idea next door. In group 2 calcium is the least dense, with 1.55 g/cm³. Again the step to it adds 16 units of mass, which makes the atom 1.65 times as heavy, while X-rays show 1.88 times the room. (Here magnesium is already less dense than beryllium.) Below calcium the density leaps, as it does below potassium, because the step gets longer. From magnesium to calcium the table moves on by 8 elements, from calcium to strontium by 18: ten d-block elements come in between. The mass more than doubles. The room grows only 1.29-fold, partly because the added d electrons screen the nucleus poorly, so the outer electrons are held more tightly.[1] So potassium is not an oddity on its own. It stands where the rows of the table change length. An outlier with a partner in the next column usually shares a cause with it.",
    "hu": "Próbáld ki az ötletet a szomszédban. A 2. csoportban a kalcium a legkisebb sűrűségű, 1,55 g/cm³-rel. A hozzá vezető lépés itt is 16 egységnyi tömeget ad, ettől az atom 1,65-szor olyan nehéz, a röntgenmérés szerint viszont 1,88-szor annyi helyet foglal el. (Itt már a magnézium sűrűsége is kisebb a berilliuménál.) A kalcium alatt megugrik a sűrűség, akárcsak a kálium alatt, mert hosszabb lesz a lépés. A magnéziumtól a kalciumig 8 elemet lépünk a táblázatban, a kalciumtól a stronciumig 18-at: közéjük kerül tíz d-mezőbeli elem. A tömeg több mint kétszeresére nő. A hely csak 1,29-szorosára, részben azért, mert a hozzáadott d-elektronok rosszul árnyékolják az atommagot, így az erősebben tartja a külső elektronokat.[1] A kálium tehát nem magányos különc. Ott áll, ahol a táblázat sorainak hossza megváltozik. Ha egy kilógó elemnek a szomszéd oszlopban is van párja, annak rendszerint közös oka van.",
    "fig": "cajump",
    "src": [
     "https://chem.libretexts.org/Courses/Howard_University/General_Chemistry:_An_Atoms_First_Approach/Unit_8:__Materials/Chapter_22:_The_p-Block_Elements/Chapter_22.1:_The_Elements_of_Group_13"
    ]
   },
   {
    "h": "#europium&view=vol&level=higher",
    "on": "La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu",
    "en": "The lanthanides are the most uniform row of the table, so an outlier is easy to see. There are two: europium and ytterbium. They take up more room than their neighbours, and they melt and boil lower. Are these three puzzles? No, one. Each metal keeps its half-filled or full 4f subshell, and so gives only two electrons per atom to the metallic bond, where most of the others give three.[1] Weaker bonding means looser packing, easier melting and easier boiling. When one element stands out in several properties at once, look for one cause behind them all. Do check it, though. The third button shows that boiling is not explained by this alone.",
    "hu": "A lantanoidák sora a táblázat legegyformább sora, ezért könnyű észrevenni benne, ami kilóg. Kettő van: az európium és az itterbium. Több helyet foglalnak el a szomszédaiknál, és alacsonyabb hőmérsékleten olvadnak és forrnak. Három rejtély volna ez? Nem, egy. Mindkét fém megtartja félig, illetve teljesen telt 4f-alhéját, ezért atomonként csak két elektront ad a fémes kötésbe, a többiek zöme hármat.[1] A gyengébb kötés lazább illeszkedést, könnyebb olvadást és könnyebb forrást jelent. Ha egy elem egyszerre több tulajdonságban lóg ki, keress egyetlen okot mögöttük. De ellenőrizd is. A harmadik gomb megmutatja, hogy a forrást ez egymagában nem magyarázza.",
    "fig": "lnout",
    "src": [
     "https://arxiv.org/html/0903.1808v1"
    ]
   },
   {
    "h": "#mercury&view=mp&level=higher",
    "on": "Cu Zn Ag Cd Au Hg",
    "en": "Mercury melts at 234 K (−39 °C), its neighbour gold at 1337 K. Here it pays to split the question in two. First: does the column share the oddity? Yes. Zinc and cadmium also melt far lower than copper and silver beside them. In group 12 the d and the s subshell are both full, and such atoms bind each other weakly. But that does not explain why mercury is so much lower than cadmium. The second cause belongs to heavy atoms: relativity pulls the 6s electrons inward, and they are shared even less. Computer models can switch this effect off. In two such studies mercury then melts about 105 and 160 degrees higher.[1,2] Even so it would stay below cadmium. Two causes, and one of them can be measured, at least in a model.",
    "hu": "A higany 234 K-en (−39 °C) olvad, a szomszédja, az arany 1337 K-en. Itt érdemes kettébontani a kérdést. Először: az egész oszlop különös? Igen. A cink és a kadmium is jóval alacsonyabb hőmérsékleten olvad, mint mellettük a réz és az ezüst. A 12. csoportban a d- és az s-alhéj is tele van, és az ilyen atomok gyengén kötik egymást. Ez azonban nem magyarázza, miért van a higany ennyivel a kadmium alatt. A második ok a nehéz atomoké: a relativitás befelé húzza a 6s-elektronokat, és azok még kevésbé vesznek részt a kötésben. A számítógépes modellekben ez a hatás kikapcsolható. Két ilyen vizsgálatban a higany így nagyjából 105, illetve 160 fokkal magasabban olvad.[1,2] Még így is a kadmium alatt maradna. Két ok, és az egyik meg is mérhető, legalább egy modellben.",
    "fig": "hgcause",
    "src": [
     "https://doi.org/10.1002/anie.201302742",
     "https://doi.org/10.1021/acs.jpclett.7b00354"
    ]
   },
   {
    "h": "#manganese&view=mp&level=higher",
    "on": "Ti V Cr Mn Fe Co Ni",
    "en": "Manganese stands between chromium and iron and resembles neither. It melts some 300 degrees below iron and 660 below chromium, and it boils lower too. It conducts heat about ten times worse than either, and electricity worse than any other metal of its row. The metal is hard but brittle.[1] Is there one cause here, as with europium? Collect the facts first. In its free atom five 3d electrons stand alone with parallel spins, beside a full 4s. The solid is odd as well: other metals of this row are built from simple cells with a few atoms, but the repeating unit of manganese holds 58.[2] And its atoms are magnetic, some strongly, some hardly at all.[2] That makes three suspects.",
    "hu": "A mangán a króm és a vas között áll, és egyikre sem hasonlít. Nagyjából 300 fokkal a vas és 660 fokkal a króm alatt olvad, és alacsonyabb hőmérsékleten is forr. A hőt nagyjából tízszer rosszabbul vezeti bármelyiküknél, az áramot pedig rosszabbul, mint a sorának bármelyik másik féme. A fém kemény, de rideg.[1] Egy ok van emögött, mint az európiumnál? Előbb gyűjtsük össze a tényeket. Szabad atomjában öt 3d-elektron áll egyedül, párhuzamos spinnel, a telt 4s mellett. A szilárd fém is különös: a sor többi féme néhány atomos, egyszerű cellákból épül fel, a mangán ismétlődő egységében viszont 58 atom van.[2] Az atomjai ráadásul mágnesesek, egyesek erősen, mások alig.[2] Ez három gyanúsított.",
    "fig": "mnrow",
    "src": [
     "https://webelements.com/manganese/",
     "https://lup.lub.lu.se/record/47a04b7e-1bf3-4b27-b780-1be19b8b7eba"
    ]
   },
   {
    "h": "#technetium&view=mp&level=higher",
    "on": "Ti V Cr Mn Fe Co Ni Zr Nb Mo Tc Ru Rh Pd Hf Ta W Re Os Ir Pt",
    "en": "Now question them. The five parallel electrons are especially stable in the single atom, so it gains less by joining a metal: the bond is weaker, and melting and boiling points are low.[1] Could the odd crystal be to blame instead? Not for boiling: in the liquid the crystal is long gone. For the poor conduction of heat, though, the big, irregular cell is thought to be the cause,[2] and for electricity the magnetic atoms too, which point in disordered directions and deflect the electrons.[3] The figure adds a surprise: technetium and rhenium below also conduct heat worse than their neighbours, without being magnetic or having such a crystal. The causes are not independent either. Magnetism and the 58-atom cell are both traced to one conflict, between strong bonds and parallel spins.[4] How much each one counts, our sources do not say.",
    "hu": "Most hallgassuk ki őket. Az öt párhuzamos elektron a magányos atomban különösen stabil, ezért az kevesebbet nyer azzal, ha fémmé áll össze: gyengébb a kötés, alacsony az olvadás- és a forráspont.[1] Nem a különös kristály a hibás? A forrásért nem: a folyadékban a kristály már rég nincs meg. A rossz hővezetés okának viszont a nagy, szabálytalan cellát tartják,[2] az áraménál pedig a mágneses atomokat is, amelyek rendezetlenül állnak, és eltérítik az elektronokat.[3] Az ábra meglepetést is tartogat: lejjebb a technécium és a rénium is rosszabbul vezeti a hőt a szomszédainál, pedig se nem mágneses, se ilyen kristálya nincs. Az okok nem is függetlenek. A mágnességet és az 58 atomos cellát egyaránt egyetlen ellentétre vezetik vissza: az erős kötés és a párhuzamos spinek nem férnek össze.[4] Hogy melyik mennyit számít, azt a forrásaink nem mondják meg.",
    "fig": "mncol",
    "src": [
     "https://connectsci.au/ch/article/72/6/407/100663/Element-25-Manganese",
     "https://search.isc.ac/Inventory/49/2214983.htm",
     "https://aj.tubitak.gov.tr/physics/issues/fiz-00-24-6/fiz-24-6-1-97059.pdf",
     "https://lup.lub.lu.se/record/47a04b7e-1bf3-4b27-b780-1be19b8b7eba"
    ]
   },
   {
    "h": "#gallium&view=mp&level=higher",
    "on": "Be Mg Ca Sr Ba Al Ga In Tl",
    "en": "Not every outlier has been explained. Gallium melts at 303 K, in a warm hand,[1] though it stands between aluminium (933 K) and indium (430 K). Put it to the test used for manganese: look at the boiling point. That fits perfectly between its neighbours. So the atoms hold together well enough, and only the solid is odd. In it they stand in pairs, long given as the reason, but a study of 2024 calls for a new explanation.[2] Magnesium fails the same test: it melts and also boils lower than calcium below it. Here a well-known teaching site warns that any simple explanation is likely to be wrong.[3] “We do not know yet” is an answer too, and a better one than a neat story that is not true.",
    "hu": "Nem minden kilógó értéknek van magyarázata. A gallium 303 K-en olvad, akár egy meleg kézben is,[1] pedig az alumínium (933 K) és az indium (430 K) között áll. Vesd alá a próbának, amelyet a mangánnál használtunk: nézd meg a forráspontját. Az tökéletesen beleillik a szomszédai közé. Az atomok tehát elég jól összetartanak, csak a szilárd anyag különös. Abban párokban állnak, és sokáig ezt tartották az oknak, egy 2024-es kutatás szerint azonban új magyarázat kell.[2] A magnézium másképp felel a próbára: az olvadáspontja és a forráspontja is alacsonyabb az alatta álló kalciuménál. Itt egy ismert tananyagoldal arra figyelmeztet, hogy bármilyen egyszerű magyarázat valószínűleg hibás.[3] A „még nem tudjuk” is válasz, és jobb, mint egy kerek történet, amely nem igaz.",
    "fig": "boiltest",
    "src": [
     "https://periodic-table.rsc.org/element/31/gallium",
     "https://www.auckland.ac.nz/en/news/2024/07/01/strange-metal-gallium-s-quirk-revealed-by-research-.html",
     "https://chemguide.co.uk/inorganic/group2/properties.html"
    ]
   },
   {
    "h": "#bismuth&view=tc&level=higher",
    "en": "Look at the cases side by side. Potassium: two ordinary effects compete. Europium and ytterbium: one cause, several symptoms. Mercury: the whole column is odd, and relativity adds to it. Manganese: several causes, tied to each other. Gallium and magnesium: open. The questions were always the same. Is the number right, and the rule? Does the neighbouring column show the same? Do other properties of the element stand out too? What happens in the liquid, where the crystal is gone? And does the explanation rest on another measurement than the one it is to explain? Now go hunting yourself. The table shows thermal conductivity now: compare bismuth with lead beside it. Other good trails are the melting point of plutonium and the electron affinity of fluorine beside chlorine. The Patterns view, which plots one property against another, helps in the search.",
    "hu": "Nézd egymás mellett az eseteket. Kálium: két közönséges hatás verseng. Európium és itterbium: egy ok, több tünet. Higany: az egész oszlop különös, és a relativitás még rátesz egy lapáttal. Mangán: több, egymással is összefüggő ok. Gallium és magnézium: nyitott kérdés. A kérdések mindig ugyanazok voltak. Jó-e a szám, és jó-e a szabály? Ugyanez látszik-e a szomszéd oszlopban? Kilóg-e az elem más tulajdonságaiban is? Mi történik a folyadékban, ahol már nincs kristály? És más mérésre épül-e a magyarázat, mint amit meg akar magyarázni? Most indulj vadászni te. A táblázat most a hővezetést mutatja: hasonlítsd össze a bizmutot a mellette álló ólommal. Jó nyom még a plutónium olvadáspontja és a fluor elektronaffinitása a klóré mellett. A keresésben segít az Összefüggések nézet, amely egy tulajdonságot egy másik függvényében ábrázol.",
    "fig": "outcause"
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Rubidium is almost twice as dense as potassium above it. Why, although its atoms are larger?",
     "hu": "A rubídium majdnem kétszer olyan sűrű, mint a fölötte álló kálium. Miért, ha egyszer nagyobbak az atomjai?"
    },
    "a": {
     "en": "It comes 18 elements later, ten of them in the d block. The atom is 2.19 times as heavy, but by X-ray measurement takes up only 1.23 times the room, so this time the mass wins.",
     "hu": "Mert 18 elemmel később jön, és ebből tíz a d-mezőben áll. Az atomja 2,19-szer olyan nehéz, de a röntgenmérés szerint csak 1,23-szor annyi helyet foglal el, így ezúttal a tömeg nyer."
    }
   },
   {
    "q": {
     "en": "Manganese boils lower than chromium and iron. What does this tell you about the role of its 58-atom crystal cell?",
     "hu": "A mangán alacsonyabb hőmérsékleten forr, mint a króm és a vas. Mit árul ez el az 58 atomos kristálycella szerepéről?"
    },
    "a": {
     "en": "That the cell cannot be the cause of this. A boiling metal is liquid, it has no crystal. The atoms must be bound more weakly.",
     "hu": "Azt, hogy ennek nem a cella az oka. A forrásban lévő fém folyékony, nincs kristálya. Az atomoknak kell gyengébben kötődniük."
    }
   },
   {
    "q": {
     "en": "Zinc, cadmium and mercury all melt much lower than the metals to their left. What would you miss if you explained mercury by relativity alone?",
     "hu": "A cink, a kadmium és a higany is jóval alacsonyabb hőmérsékleten olvad a tőle balra álló fémnél. Mit hagynál ki, ha a higanyt csak a relativitással magyaráznád?"
    },
    "a": {
     "en": "The cause that the whole column shares: full d and s subshells bind weakly. In zinc relativity hardly counts, and yet it melts low.",
     "hu": "Az egész oszlop közös okát: a telt d- és s-alhéj gyengén köt. A cinkben a relativitás alig számít, mégis alacsony az olvadáspontja."
    }
   },
   {
    "q": {
     "en": "You find a value in a table that breaks a trend. What do you check first, and what next?",
     "hu": "Egy táblázatban olyan értéket találsz, amely megtöri a trendet. Mit ellenőrzöl először, és mit utána?"
    },
    "a": {
     "en": "First the number: its source, the temperature, the form of the element, another table. Then the neighbours: the next column, the next row, and the other properties of the same element.",
     "hu": "Először a számot: a forrását, a hőmérsékletet, az elem módosulatát, egy másik táblázatot. Aztán a környezetet: a szomszéd oszlopot és sort, meg ugyanennek az elemnek a többi tulajdonságát."
    }
   },
   {
    "q": {
     "en": "Someone says: potassium has a low density because its atomic volume is large. Does this explain anything? It depends on how the atomic volume was found.",
     "hu": "Valaki azt mondja: a kálium sűrűsége azért kicsi, mert nagy az atomtérfogata. Megmagyaráz ez valamit? Azon múlik, hogyan kapták meg az atomtérfogatot."
    },
    "a": {
     "en": "If it was worked out from the density, it explains nothing: the reasoning runs in a circle. If it comes from the crystal, measured with X-rays, it is a real reason, but only half of it. The mass counts too: compared with sodium, the room taken up by an atom grows more than its mass.",
     "hu": "Ha a sűrűségből számolták, nem magyaráz meg semmit: a gondolatmenet körbejár. Ha a kristály röntgenes méréséből származik, akkor valódi ok, de csak a fele. A tömeg is számít: a nátriumhoz képest az egy atomra jutó hely jobban nő, mint az atom tömege."
    }
   }
  ]
 },
 {
  "id": "potential",
  "lv": 3,
  "en": "What does a redox potential depend on?",
  "hu": "Mitől függ a redoxpotenciál?",
  "pre": [
   "Redox potentials and the galvanic cell"
  ],
  "steps": [
   {
    "h": "#view=scat&level=higher&question=3",
    "en": "The two scales rank the elements almost alike, although one is about bonds and the other about reactions in water. Metals on the left pull weakly and give electrons easily; nonmetals on the right pull hard and take them. A dot also depends on the reaction chosen: iron stands here with Fe²⁺/Fe, −0.44 V, while Fe³⁺/Fe²⁺ would put it at +0.77 V.[1]",
    "hu": "A két skála szinte ugyanúgy rangsorolja az elemeket, pedig az egyik a kötésekről, a másik a vizes reakciókról szól. A bal oldali fémek gyengén húznak, és könnyen adnak elektront; a jobb oldali nemfémek erősen húznak, és elveszik azt. Egy pont helye a választott reakción is múlik: a vas itt a Fe²⁺/Fe párral, −0,44 V-on áll, a Fe³⁺/Fe²⁺ párral +0,77 V-on állna.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials"
    ]
   },
   {
    "h": "#lithium&view=redox&level=higher",
    "en": "But there is a twist. Caesium holds its outer electron more loosely than lithium: removing it from a gas atom costs 376 against 520 kJ/mol. Yet in water lithium edges ahead as a reducing agent (−3.04 V against −3.03 V).[1] The reason is hydration: water molecules crowd around the tiny Li⁺ ion and release a lot of energy, about 520 kJ/mol, against about 276 for the large Cs⁺.[2] That bonus makes up for the harder start.[1]",
    "hu": "Van azonban egy csavar. A cézium lazábban tartja a külső elektronját, mint a lítium: gázállapotú atomjáról eltávolítani 376 kJ/mol-ba kerül, a lítiumnál 520-ba. Vízben mégis a lítium a valamivel erősebb redukálószer (−3,04 V a −3,03 V-tal szemben).[1] Az ok a hidratáció: a vízmolekulák körülveszik a parányi Li⁺-iont, és sok energia szabadul fel, nagyjából 520 kJ/mol, a nagy Cs⁺-nál csak körülbelül 276.[2] Ez a többlet ellensúlyozza a nehezebb kezdést.[1]",
    "src": [
     "https://saylordotorg.github.io/text_general-chemistry-principles-patterns-and-applications-v1.0/s25-03-the-alkali-metals-group-1.html",
     "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Thermodynamics/Energies_and_Potentials/Enthalpy/Hydration"
    ]
   },
   {
    "h": "#copper&view=redox&level=higher&pair=zinc",
    "en": "E° holds for solutions of 1 mol/dm³. In a more dilute solution a metal's potential is lower: at 25 °C each tenfold dilution takes off 0.0592 V divided by the number of electrons. This is what the Nernst equation says.[1] For Cu²⁺, with two electrons, that is about 0.03 V: +0.34 V falls to +0.31 V at 0.1 mol/dm³. So even two strips of the same metal give a small voltage if their solutions differ: this is a concentration cell.[1]",
    "hu": "Az E° 1 mol/dm³-es oldatra érvényes. Hígabb oldatban a fém potenciálja kisebb: 25 °C-on minden tízszeres hígítás 0,0592 V-ot von le, osztva az elektronok számával. Ezt mondja ki a Nernst-egyenlet.[1] A két elektront felvevő Cu²⁺-nál ez nagyjából 0,03 V: a +0,34 V 0,1 mol/dm³-nél +0,31 V-ra csökken. Ezért két azonos fémlemez is ad egy kis feszültséget, ha az oldatuk töménysége eltér: ez a koncentrációs elem.[1]",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium"
    ]
   },
   {
    "h": "#hydrogen&view=redox&level=higher",
    "en": "Where H⁺ ions take part, the pH counts too. The potential of hydrogen is 0 V only at pH 0. Each step of the pH lowers it by 0.0592 V,[1] so in neutral water it is −0.41 V. Iron, at −0.44 V, is then hardly below it. In damp air another partner does the work: oxygen dissolved in the water. Its potential, +1.23 V at pH 0,[2] falls in the same way, but at pH 7 it is still +0.82 V, far above that of iron.",
    "hu": "Ahol H⁺-ionok is részt vesznek, a pH is számít. A hidrogén potenciálja csak 0-s pH-n 0 V. A pH minden egysége 0,0592 V-tal csökkenti,[1] ezért semleges vízben −0,41 V. A −0,44 V-os vas ekkor már alig van alatta. Nedves levegőn egy másik partner végzi a munkát: a vízben oldott oxigén. A potenciálja 0-s pH-n +1,23 V,[2] ez ugyanúgy csökken, de 7-es pH-n még mindig +0,82 V, messze a vasé fölött.",
    "sec": "redox",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium",
     "https://openstax.org/books/chemistry-2e/pages/17-6-corrosion"
    ],
    "fig": "ironph"
   },
   {
    "h": "#aluminium&view=redox&level=higher",
    "en": "What the potential does not tell: how fast a reaction goes. With −1.66 V, aluminium should give off hydrogen from water. Yet a window frame lasts for decades, because a thin, tough oxide layer keeps water and air away from the metal.[1] E° says which way a reaction can go under standard conditions; whether anything is seen of it depends on the surface and on the speed too.",
    "hu": "Amit a potenciál nem árul el: milyen gyors a reakció. A −1,66 V-os alumíniumnak hidrogént kellene fejlesztenie a vízből. Egy ablakkeret mégis évtizedekig megmarad, mert vékony, ellenálló oxidréteg tartja távol a fémtől a vizet és a levegőt.[1] Az E° azt mondja meg, merre mehet végbe egy reakció standard körülmények között; hogy látszik-e belőle valami, az a felületen és a sebességen is múlik.",
    "sec": "redox",
    "src": [
     "https://chem.libretexts.org/Bookshelves/General_Chemistry/Chemistry_2e_(OpenStax)/18%3A_Representative_Metals_Metalloids_and_Nonmetals/18.02%3A_Periodicity"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Which metal in this table is the strongest reducing agent in water, and why is it not caesium?",
     "hu": "A táblázat fémei közül melyik a legerősebb redukálószer vízben, és miért nem a cézium?"
    },
    "a": {
     "en": "Lithium. Its tiny ion attracts water molecules so strongly that the hydration energy outweighs its higher ionisation energy.",
     "hu": "A lítium. Parányi ionja olyan erősen vonzza a vízmolekulákat, hogy a hidratációs energia ellensúlyozza a nagyobb ionizációs energiáját."
    }
   },
   {
    "q": {
     "en": "A copper strip stands in 0.01 mol/dm³ copper sulfate solution. Is its potential higher or lower than +0.34 V, and by about how much?",
     "hu": "Egy rézlemez 0,01 mol/dm³-es réz-szulfát-oldatban áll. Nagyobb vagy kisebb a potenciálja +0,34 V-nál, és nagyjából mennyivel?"
    },
    "a": {
     "en": "Lower by about 0.06 V: two tenfold dilutions, each worth 0.0592 V ÷ 2.",
     "hu": "Nagyjából 0,06 V-tal kisebb: két tízszeres hígítás, mindegyik 0,0592 V ÷ 2."
    }
   },
   {
    "q": {
     "en": "Can two copper strips give a voltage?",
     "hu": "Adhat-e feszültséget két rézlemez?"
    },
    "a": {
     "en": "Yes, if they stand in copper salt solutions of different concentration: this is a concentration cell.",
     "hu": "Igen, ha különböző töménységű rézsóoldatban állnak: ez a koncentrációs elem."
    }
   },
   {
    "q": {
     "en": "Why does an aluminium window frame last, although E° is −1.66 V?",
     "hu": "Miért marad meg az alumínium ablakkeret, pedig az E° −1,66 V?"
    },
    "a": {
     "en": "An oxide layer covers the metal. E° tells what is possible, not how fast it goes.",
     "hu": "Oxidréteg borítja a fémet. Az E° azt mondja meg, mi lehetséges, nem azt, hogy milyen gyorsan."
    }
   }
  ]
 },
 {
  "id": "ioncolours",
  "lv": 3,
  "en": "Colours of transition-metal ions",
  "hu": "Az átmenetifémek ionjainak színe",
  "pre": [
   "Colours in the chemistry of the elements",
   "Orbitals: the quantum atom"
  ],
  "steps": [
   {
    "h": "#copper&view=aq&level=higher",
    "en": "At the core level you saw that copper(II) solutions are blue and sodium solutions colourless. Here is the reason. Many transition-metal ions are coloured because their d subshell is only partly filled. The water molecules around the ion split the d orbitals into two energy levels, and a d electron can jump the gap by absorbing visible light.[1] Cu²⁺ absorbs orange and red light, so its solutions, such as copper(II) sulfate, look blue. Ions with no d electrons or a full d subshell, such as Na⁺, Mg²⁺, Al³⁺ and Zn²⁺, have no such jump, and in water they are colourless.",
    "hu": "Középszinten láttad, hogy a réz(II)-oldat kék, a nátriumé színtelen. Most jön az ok. Sok átmenetifém-ion azért színes, mert a d-alhéja csak részben van betöltve. Az iont körülvevő vízmolekulák a d-pályákat két energiaszintre hasítják, és egy d-elektron látható fény elnyelésével átugorhatja a kettő közötti rést.[1] A Cu²⁺ a narancs és a vörös fényt nyeli el, ezért oldatai, például a réz(II)-szulfát oldata, kéknek látszanak. Azoknak az ionoknak, amelyeknek nincs d-elektronjuk, vagy telített a d-alhéjuk, mint a Na⁺, a Mg²⁺, az Al³⁺ és a Zn²⁺, nincs ilyen ugrásuk, és vízben színtelenek.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds"
    ],
    "fig": "dsplit",
    "go": [
     [
      "colours",
      "At the core level",
      "Középszinten"
     ]
    ]
   },
   {
    "h": "#cobalt&view=aq&level=higher",
    "en": "How wide the gap is depends on what surrounds the ion. Co²⁺ is pink in water; in concentrated hydrochloric acid chloride ions take the place of water, [CoCl₄]²⁻ forms with four neighbours instead of six,[1] the gap becomes smaller,[2] and the solution turns blue. The charge counts as well. Solutions of Fe²⁺ are pale green, those of Fe³⁺ usually yellow-brown, though the latter colour has another origin: the expert tour “Why ions are coloured” tells it.",
    "hu": "Hogy mekkora a rés, az az ion környezetétől függ. A Co²⁺ vízben rózsaszín; tömény sósavban kloridionok lépnek a víz helyére, hat szomszéd helyett néggyel [CoCl₄]²⁻ keletkezik,[1] a rés kisebb lesz,[2] és az oldat megkékül. A töltés is számít. A Fe²⁺ oldata fakózöld, a Fe³⁺-é többnyire sárgásbarna, bár ez utóbbi szín máshonnan ered: a profi szintű „Mitől színes egy ion?” túra elmondja.",
    "src": [
     "https://edu.rsc.org/experiments/the-equilibrium-between-two-coloured-cobalt-species/1.article",
     "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds"
    ],
    "fig": "dsplit2",
    "go": [
     [
      "whycolour",
      "Why ions are coloured",
      "Mitől színes egy ion?"
     ]
    ]
   },
   {
    "h": "#manganese&view=aq&level=higher",
    "en": "Permanganate, MnO₄⁻, is deep purple and dichromate, Cr₂O₇²⁻, orange, although the manganese and chromium in them have no d electrons left at all. Here the light moves an electron from an oxygen onto the metal, and this absorbs far more strongly:[1] a trace of permanganate colours a whole beaker.",
    "hu": "A permanganát (MnO₄⁻) mélylila, a dikromát (Cr₂O₇²⁻) narancssárga, pedig a bennük lévő mangánnak, illetve krómnak egyáltalán nem maradt d-elektronja. Itt a fény egy elektront visz át egy oxigénatomról a fémre, és ez sokkal erősebb elnyelés:[1] nyomnyi permanganát egy egész főzőpoharat megfest.",
    "src": [
     "https://chem.libretexts.org/Courses/Centre_College/CHE_332:_Inorganic_Chemistry/08:_Coordination_Chemistry_-_Electronic_Spectra/8.03:_Electronic_Spectra_of_Coordination_Compounds/8.3.07:_Charge-Transfer_Spectra"
    ]
   },
   {
    "h": "#manganese&view=aq&level=higher",
    "en": "When permanganate oxidises something in acid solution it turns into almost colourless Mn²⁺, so in a titration it shows its own end point[1] (in neutral solution brown MnO₂ forms instead, in strongly alkaline solution green MnO₄²⁻ can); orange dichromate turns green as it becomes Cr³⁺.[2]",
    "hu": "Amikor a permanganát savas oldatban oxidál valamit, szinte színtelen Mn²⁺ lesz belőle, ezért titráláskor maga jelzi a végpontot[1] (semleges oldatban barna MnO₂ keletkezik helyette, erősen lúgosban pedig zöld MnO₄²⁻ is lehet); a narancssárga dikromát pedig zöld lesz, amikor Cr³⁺-má alakul.[2]",
    "src": [
     "https://chemguide.co.uk/inorganic/transition/manganese.html",
     "https://chemguide.co.uk/inorganic/transition/chromium.html"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is a copper(II) sulfate solution blue, while zinc sulfate solution is colourless?",
     "hu": "Miért kék a réz(II)-szulfát oldata, és miért színtelen a cink-szulfáté?"
    },
    "a": {
     "en": "Cu²⁺ has a partly filled d subshell (3d⁹): a d electron absorbs orange and red light, and we see the blue that is left. Zn²⁺ has a full d subshell (3d¹⁰), so no such jump is possible.",
     "hu": "A Cu²⁺ d-alhéja részben betöltött (3d⁹): egy d-elektron elnyeli a narancs és a vörös fényt, és mi a megmaradó kéket látjuk. A Zn²⁺ d-alhéja telített (3d¹⁰), így ilyen ugrás nem lehetséges."
    }
   },
   {
    "q": {
     "en": "Why does a permanganate titration in acid solution need no added indicator?",
     "hu": "Miért nem kell külön indikátor a savas közegű permanganátos titráláshoz?"
    },
    "a": {
     "en": "In acid solution, purple permanganate turns into almost colourless Mn²⁺ as it reacts, so the first drop in excess leaves a lasting pale pink.",
     "hu": "Savas közegben a lila permanganát reakció közben szinte színtelen Mn²⁺-ionná alakul, így az első fölöslegben lévő csepp maradandó halvány rózsaszínt ad."
    }
   },
   {
    "q": {
     "en": "Permanganate contains manganese with no d electrons left. Why is it still coloured?",
     "hu": "A permanganátban a mangánnak nem maradt d-elektronja. Miért színes mégis?"
    },
    "a": {
     "en": "Light moves an electron from an oxygen onto the manganese: this is charge transfer, and it absorbs strongly.",
     "hu": "A fény egy oxigénatomról visz át egy elektront a mangánra: ez a töltésátvitel, és nagyon erős elnyelés."
    }
   }
  ]
 },
 {
  "id": "light",
  "lv": 3,
  "en": "Light from heat and radiation",
  "hu": "Fény hőből és sugárzásból",
  "pre": [
   "Colours in the chemistry of the elements"
  ],
  "steps": [
   {
    "h": "#iron&view=look&t=1000&level=higher",
    "en": "So far colour came from light that a substance absorbs. A hot body makes light itself. In the dark, the eye sees every opaque solid start to glow dull red at about 525 °C (798 K), the Draper point,[1] whatever it is made of. At 1000 K the metals here glow faintly red, while the dotted gases stay dark: a thin gas does not glow like this.",
    "hu": "Eddig a szín abból a fényből jött, amelyet az anyag elnyel. A forró test viszont maga termel fényt. Sötétben a szem minden átlátszatlan szilárd anyagot kb. 525 °C-tól (798 K, Draper-pont)[1] lát tompa vörösen izzani, bármiből áll is. Itt, 1000 K-en a fémek halványan vörösen izzanak, a pöttyözött gázok viszont sötétek maradnak: a ritka gáz nem izzik így.",
    "src": [
     "https://www.scielo.org.mx/scielo.php?script=sci_arttext&pid=S0187-893X2013000200006"
    ]
   },
   {
    "h": "#iron&view=look&t=1500&level=higher",
    "en": "The hotter the body, the more its light shifts from red towards yellow and blue: at 1500 K it glows orange, at 2700 K, the temperature of a light-bulb filament,[1] yellowish white. A smith judges the temperature of iron from this colour. The colour depends on the temperature, hardly on the material,[1] because the light comes from the heat motion of all the particles together. An ideal glowing body is called a black body; Max Planck found the law of its light in 1900.[2]",
    "hu": "Minél forróbb a test, fénye annál inkább a vöröstől a sárga és a kék felé tolódik: 1500 K-en narancssárgán, 2700 K-en, egy izzólámpa izzószálának hőmérsékletén,[1] sárgásfehéren izzik. A kovács ebből a színből becsüli meg a vas hőmérsékletét. A szín a hőmérséklettől függ, az anyagtól alig,[1] mert a fény az összes részecske hőmozgásából együtt ered. Az ideális izzó testet fekete testnek hívjuk; fényének törvényét Max Planck találta meg 1900-ban.[2]",
    "src": [
     "https://scienceinschool.org/article/2015/starlight-inside-light-bulb/",
     "https://www.nobelprize.org/prizes/physics/1918/planck/facts/"
    ],
    "fig": "planck"
   },
   {
    "h": "#tungsten&view=look&t=5772&level=higher",
    "en": "At 5772 K, the temperature of the Sun's surface,[1] the glow is white. Only tungsten and rhenium are still liquid; every other element whose boiling point is known would be a gas (for some heavy elements it is not known). Sunlight is close to the light of a black body at this temperature,[2] which is why it holds every colour.",
    "hu": "5772 K-en, a Nap felszínének hőmérsékletén[1] az izzás fehér. Már csak a volfrám és a rénium folyékony; minden más elem, amelynek ismert a forráspontja, gáz lenne (néhány nehéz elemé nem ismert). A napfény közel áll egy ilyen hőmérsékletű fekete test fényéhez,[2] ezért van benne minden szín.",
    "src": [
     "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
     "https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)/06:_Photons_and_Matter_Waves/6.02:_Blackbody_Radiation"
    ]
   },
   {
    "h": "#sodium&view=flame&level=higher",
    "en": "A glowing solid gives a continuous rainbow of colours; a flame coloured by sodium gives only a few sharp lines. Through a prism the difference is plain. Between 1859 and 1861 Robert Bunsen and Gustav Kirchhoff found two new elements from unknown lines: caesium, named after its sky-blue lines, and rubidium, after its deep red ones.[1] Kirchhoff also showed that dark lines in sunlight, where sodium's yellow would be, mean that there is sodium in the Sun.[2]",
    "hu": "Az izzó szilárd test folytonos szivárványt ad, a nátriummal festett láng csak néhány éles vonalat. Prizmán át a különbség jól látszik. 1859 és 1861 között Robert Bunsen és Gustav Kirchhoff ismeretlen vonalak alapján két új elemet talált: a céziumot, amelyet égszínkék vonalairól, és a rubídiumot, amelyet mélyvörös vonalairól neveztek el.[1] Kirchhoff azt is megmutatta, hogy a napfény sötét vonalai ott, ahol a nátrium sárgája lenne, azt jelentik, hogy a Napban nátrium van.[2]",
    "src": [
     "https://uwaterloo.ca/centre-advanced-science-education/news/spectroscopy",
     "https://www.lindahall.org/about/news/scientist-of-the-day/gustav-kirchhoff"
    ],
    "fig": "spectrum"
   },
   {
    "h": "#neon&view=look&t=298&level=higher",
    "en": "Noble gases do not colour a flame, but an electric current through a thin tube of gas excites their atoms, lifting them to higher energy levels.[1] As they fall back they give off light, each gas in its own colour: neon red-orange, argon violet, krypton pale lavender, xenon blue.[2] This is cold light, made by the current, not by heat. Neon signs of other colours hold other gases, or a coating inside the tube turns the light into another colour.[1]",
    "hu": "A nemesgázok nem festik a lángot, de ha elektromos áram halad át egy vékony, gázzal töltött csövön, gerjeszti az atomjaikat, vagyis magasabb energiaszintre emeli őket.[1] Visszatérve fényt adnak ki, mindegyik gáz a maga színében: a neon vörösesnarancs, az argon ibolya, a kripton halvány levendulaszínű, a xenon kék.[2] Ez hideg fény: nem a hő, hanem az áram kelti. A más színű neonreklámokban más gáz van, vagy a cső belső bevonata alakítja át a fényt más színűvé.[1]",
    "src": [
     "https://www.scientificamerican.com/article/how-do-neon-lights-work/",
     "https://chem.libretexts.org/Ancillary_Materials/Demos_Techniques_and_Experiments/Lecture_Demonstrations/Additional_Demos/Gas_Discharge_Tubes"
    ]
   },
   {
    "h": "#radon&view=look&t=150&level=higher",
    "en": "Radioactive elements can give light without heat or current. Radon freezes at −71 °C; the solid glows from its own alpha radiation: steel-blue just below its freezing point, then yellow, and orange-red as it is cooled towards −180 °C.[1] Even the liquid glows faintly.[2] This is radioluminescence: the energy of the decay excites the atoms of the crystal, which give it off as light. Move the slider below 202 K to watch it change.",
    "hu": "A radioaktív elemek hő és áram nélkül is adhatnak fényt. A radon −71 °C-on fagy meg; a szilárd radon saját alfa-sugárzásától világít: közvetlenül a fagyáspontja alatt acélkéken, aztán sárgán, −180 °C felé hűtve pedig narancsvörösen.[1] Halványan már a folyadék is világít.[2] Ez a radiolumineszcencia: a bomlás energiája gerjeszti a kristály atomjait, amelyek fényként adják le. Mozgasd a csúszkát 202 K alatt, és figyeld a változást.",
    "src": [
     "https://www.webelements.com/radon/",
     "https://doi.org/10.1039/CT9099501073"
    ]
   },
   {
    "h": "#actinium&view=look&t=298&level=higher",
    "en": "Actinium[1] and einsteinium[2] glow pale blue in the dark, polonium too, and radium compounds faintly too. Much of this light comes from the air around them, whose molecules the radiation excites.[1] Radiation also changes colours: glass kept near radium can turn violet,[3] and the brown of smoky quartz comes from natural radiation in the rock.[4] And decay gives heat: a lump of plutonium feels warm,[5] and einsteinium damages its own crystal.[2]",
    "hu": "Az aktínium[1] és az einsteinium[2] sötétben halványkéken dereng, a polónium is, a rádiumvegyületek is halványan. Ennek a fénynek nagy része a körülöttük lévő levegőből jön, amelynek molekuláit a sugárzás gerjeszti.[1] A sugárzás színt is változtat: a rádium közelében tartott üveg lilára színeződhet,[3] a füstkvarc barnáját pedig a kőzet természetes sugárzása okozza.[4] A bomlás hőt is termel: egy darab plutónium tapintásra meleg,[5] az einsteinium pedig a saját kristályát rongálja.[2]",
    "src": [
     "https://periodic-table.rsc.org/element/89/Actinium",
     "https://www.ccdc.cam.ac.uk/elements/einsteinium/",
     "https://chemed.chem.purdue.edu/genchem/demosheets/23.1.html",
     "https://orau.org/health-physics-museum/collection/lichtenberg/gemstones/quartz.html",
     "https://periodic.lanl.gov/94.shtml"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why do hot iron and hot copper glow nearly the same colour at the same temperature?",
     "hu": "Miért izzik a forró vas és a forró réz azonos hőmérsékleten közel azonos színnel?"
    },
    "a": {
     "en": "The glow comes from the heat motion of the particles, and its colour depends on the temperature, hardly on the material: it is close to black-body light.",
     "hu": "Az izzás a részecskék hőmozgásából ered, és színe a hőmérséklettől függ, az anyagtól alig: közel áll a fekete test fényéhez."
    }
   },
   {
    "q": {
     "en": "How does the light of a sodium flame differ from the light of a glowing wire?",
     "hu": "Miben különbözik a nátriummal festett láng fénye egy izzó drót fényétől?"
    },
    "a": {
     "en": "The flame gives a few sharp lines; the wire gives a continuous band of all colours.",
     "hu": "A láng néhány éles vonalat ad, a drót minden szín folytonos sávját."
    }
   },
   {
    "q": {
     "en": "How were caesium and rubidium discovered?",
     "hu": "Hogyan fedezték fel a céziumot és a rubídiumot?"
    },
    "a": {
     "en": "Bunsen and Kirchhoff saw unknown lines with a spectroscope and named the elements after the colours of those lines.",
     "hu": "Bunsen és Kirchhoff színképelemzővel ismeretlen vonalakat láttak, és az elemeket e vonalak színéről nevezték el."
    }
   },
   {
    "q": {
     "en": "Why does solid radon glow even when it is cold?",
     "hu": "Miért világít a szilárd radon akkor is, ha hideg?"
    },
    "a": {
     "en": "Its own alpha decay excites the atoms of the crystal: radioluminescence, not heat.",
     "hu": "Saját alfa-bomlása gerjeszti a kristály atomjait: ez radiolumineszcencia, nem hő."
    }
   }
  ]
 },
 {
  "id": "chains",
  "lv": 3,
  "en": "Decay chains",
  "hu": "Bomlási sorok",
  "pre": [
   "Isotopes and radioactivity"
  ],
  "steps": [
   {
    "h": "#radium&view=iso&level=higher&isotope=226",
    "en": "What is left after a decay is often radioactive itself. Radium-226 gives off an α particle, the nucleus of a helium atom: ²²⁶Ra → ²²²Rn + ⁴He. Top and bottom must balance: mass numbers 226 = 222 + 4, protons 88 = 86 + 2. Marie and Pierre Curie discovered radium in 1898 in uranium ore,[1] where it forms again and again.[2]",
    "hu": "Ami egy bomlás után marad, gyakran maga is radioaktív. A rádium-226 alfa-részecskét, vagyis héliumatommagot bocsát ki: ²²⁶Ra → ²²²Rn + ⁴He. Mindennek egyeznie kell: a tömegszámok 226 = 222 + 4, a protonok 88 = 86 + 2. Marie és Pierre Curie 1898-ban fedezte fel a rádiumot uránércben,[1] ahol folyton újratermelődik.[2]",
    "sec": "iso",
    "src": [
     "https://periodic-table.rsc.org/element/88/radium",
     "https://www.epa.gov/radiation/radionuclide-basics-radium"
    ]
   },
   {
    "h": "#uranium&view=iso&level=higher&isotope=238",
    "sec": "iso",
    "en": "A whole chain starts from uranium-238. An α decay makes thorium-234, two β⁻ decays lead through protactinium-234 to uranium-234, and so on: eight α and six β⁻ decays, fourteen steps in all, until stable lead-206 is reached.[1] The first step has a half-life of billions of years, others of less than a second.[2] The panel lists the chain: tap any member to jump to it.",
    "hu": "Az urán-238-ból egész sor indul. Egy alfa-bomlásból tórium-234 lesz, két béta-mínusz bomlás a protaktínium-234-en át az urán-234-hez vezet, és így tovább: nyolc alfa- és hat béta-mínusz bomlás, összesen tizennégy lépés a stabil ólom-206-ig.[1] Az első lépés felezési ideje évmilliárdokban mérhető, másoké egy másodperc sincs.[2] A panel felsorolja a sort: bármelyik tagjára koppintva odaugorhatsz.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay",
     "https://egqsj.copernicus.org/articles/75/131/2026/egqsj-75-131-2026-f05-high-res.pdf"
    ]
   },
   {
    "h": "#uranium&view=nuc&level=higher",
    "en": "The chart of nuclides is a map of the nuclei: neutrons run across, protons up, and each square is one kind of nucleus from the data set used here. The black squares (white in dark mode) are stable. A decay is a step on this map: α goes two down and two to the left, β⁻ one up and one to the left. Follow uranium-238 this way, and you zigzag down to lead-206. The expert tour “The periodic table of the nucleus” explains why the stable nuclei lie where they do.",
    "hu": "A nuklidtérkép az atommagok térképe: vízszintesen a neutronok, függőlegesen a protonok száma nő, és minden négyzet egy-egy fajta atommag az itt használt adatsorból. A fekete négyzetek (sötét módban fehérek) stabilak. Egy bomlás egy lépés ezen a térképen: az alfa-bomlás kettőt lefelé és kettőt balra, a béta-mínusz egyet felfelé és egyet balra. Kövesd így az urán-238-at, és cikcakkban az ólom-206-hoz jutsz. Hogy a stabil magok miért ott vannak, ahol, azt a profi szintű „Az atommag periódusos rendszere” túra magyarázza meg.",
    "fig": "uchain",
    "go": [
     [
      "nucleus",
      "The periodic table of the nucleus",
      "Az atommag periódusos rendszere"
     ]
    ]
   },
   {
    "h": "#radon&view=iso&level=higher&isotope=222",
    "en": "One member of the chain is a gas. Radon-222, with a half-life of 3.8 days,[1] seeps out of rock and soil and can collect in cellars and ground-floor rooms. It is itself breathed out again, but its solid decay products stay in the lungs. According to the World Health Organization it is one of the leading causes of lung cancer after smoking.[2] Airing and sealing the floor help;[2] how much radon a house has, only a measurement tells.",
    "hu": "A sor egyik tagja gáz. A 3,8 nap felezési idejű radon-222[1] kiszivárog a kőzetből és a talajból, és pincékben, földszinti helyiségekben összegyűlhet. Maga a radon nagyrészt kilélegezhető, de szilárd bomlástermékei a tüdőben maradnak. Az Egészségügyi Világszervezet szerint a dohányzás után a tüdőrák egyik vezető oka.[2] Szellőztetéssel és a padló tömítésével csökkenthető;[2] hogy egy házban mennyi van, azt csak mérés mutatja meg.",
    "sec": "iso",
    "src": [
     "https://www.epa.gov/sites/production/files/2018-12/documents/radon-22-decay-chain.pdf",
     "https://www.who.int/news-room/fact-sheets/detail/radon-and-health"
    ]
   },
   {
    "h": "#lead&view=iso&level=higher&isotope=206",
    "en": "The chain ends at stable lead-206. Two other natural chains, from uranium-235 and thorium-232, end at lead-207 and lead-208.[1] The older a uranium mineral, the more lead has gathered in it: from the ratio of the two its age follows, as long as neither got in or out since. The oldest known zircon crystals, dated this way, are about 4.4 billion years old.[2]",
    "hu": "A sor a stabil ólom-206-nál ér véget. Két másik természetes bomlási sor, az urán-235-é és a tórium-232-é, az ólom-207-nél és az ólom-208-nál végződik.[1] Minél idősebb egy urántartalmú ásvány, annál több ólom gyűlt fel benne: a kettő arányából kiszámítható a kora, ha azóta egyik sem jutott ki vagy be. A legidősebb ismert cirkonkristályok, így mérve, nagyjából 4,4 milliárd évesek.[2]",
    "sec": "iso",
    "src": [
     "https://egqsj.copernicus.org/articles/75/131/2026/egqsj-75-131-2026-f05-high-res.pdf",
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Uranium-238 ends as lead-206. How many α decays are in the chain?",
     "hu": "Az urán-238-ból végül ólom-206 lesz. Hány alfa-bomlás van a sorban?"
    },
    "a": {
     "en": "Eight: only α decay changes the mass number, by four each time, and 238 − 206 = 32 = 8 × 4.",
     "hu": "Nyolc: a tömegszámot csak az alfa-bomlás változtatja, mindig néggyel, és 238 − 206 = 32 = 8 × 4."
    }
   },
   {
    "q": {
     "en": "Why is there still radium in uranium ore, although its half-life is only about 1,600 years?",
     "hu": "Miért van még rádium az uránércben, pedig a felezési ideje csak nagyjából 1600 év?"
    },
    "a": {
     "en": "Because it is formed again all the time from the decaying uranium.",
     "hu": "Mert a bomló uránból folyton újratermelődik."
    }
   },
   {
    "q": {
     "en": "How many β⁻ decays lie between uranium-238 (92 protons) and lead-206 (82 protons), if there are eight α decays?",
     "hu": "Hány béta-mínusz bomlás van az urán-238 (92 proton) és az ólom-206 (82 proton) között, ha nyolc alfa-bomlás van?"
    },
    "a": {
     "en": "Six: eight α decays take away 16 protons, 92 − 16 = 76, and each β⁻ decay adds one: 82 − 76 = 6.",
     "hu": "Hat: a nyolc alfa-bomlás 16 protont visz el, 92 − 16 = 76, és minden béta-mínusz bomlás eggyel növeli: 82 − 76 = 6."
    }
   }
  ]
 },
 {
  "id": "spectra",
  "lv": 4,
  "en": "Spectra and energy levels",
  "hu": "Színképek és energiaszintek",
  "pre": [
   "Orbitals: the quantum atom"
  ],
  "steps": [
   {
    "h": "#hydrogen&view=exc&level=expert",
    "en": "An atom can hold only certain energies. The ladder in the panel shows them for hydrogen, measured: 0, 10.2, 12.09, 12.75 eV …[1] A jump down gives off light that carries the difference. A handy formula: wavelength in nanometres = 1240 divided by the energy in eV. From n = 3 to n = 2 it is 12.09 − 10.20 = 1.89 eV, so 656 nm: the red line of every hydrogen lamp.[2]",
    "hu": "Egy atomnak csak meghatározott energiái lehetnek. A panel létrája a hidrogénét mutatja, mérések alapján: 0; 10,2; 12,09; 12,75 eV …[1] Lefelé ugorva az atom olyan fényt ad ki, amely a különbséget viszi el. Egy hasznos képlet: a hullámhossz nanométerben = 1240 osztva az eV-ban mért energiával. Az n = 3-ról az n = 2-re 12,09 − 10,20 = 1,89 eV, vagyis 656 nm: ez minden hidrogénlámpa vörös vonala.[2]",
    "sec": "quantum",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable5.htm",
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm"
    ]
   },
   {
    "h": "#sodium&view=exc&level=expert",
    "en": "In hydrogen 2s and 2p have practically the same energy.[1] In sodium 3s and 3p are 2.10 eV apart.[2] The reason is the inner electrons: a 3s electron spends more time inside their cloud, close to the nucleus, so it is bound more tightly than a 3p electron.[3] The jump 3p → 3s gives the yellow light of 589 nm. The panel has selected this level.",
    "hu": "A hidrogénben a 2s és a 2p energiája gyakorlatilag azonos.[1] A nátriumban a 3s és a 3p között 2,10 eV van.[2] Az ok a belső elektronokban rejlik: a 3s elektron több időt tölt a felhőjükön belül, a mag közelében, ezért erősebben kötődik, mint a 3p.[3] A 3p → 3s ugrás adja az 589 nm-es sárga fényt. A panelen ez a szint van kiválasztva.",
    "sec": "quantum",
    "act": "#ql1",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable5.htm",
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable3.htm",
     "https://chem.libretexts.org/Courses/Saint_Marys_College_Notre_Dame_IN/CHEM_342%3A_Bio-inorganic_Chemistry/Readings/Week_1%3A_Analysis_of_Periodic_Trends/1.1%3A_Concepts_and_principles_that_explain_periodic_trends/1.1.3%3A_Shielding_and_Penetration"
    ]
   },
   {
    "h": "#carbon&view=exc&level=expert",
    "en": "One configuration can give several states. Carbon's 2s² 2p² has three groups of them, called terms: ³P at 0, ¹D at 1.26 and ¹S at 2.68 eV.[1] Read such a term symbol like this: the letter gives the total orbital angular momentum L (S, P, D, F for 0, 1, 2, 3), and the number in front is 2S + 1, one more than twice the total spin.[2] Two parallel spins give S = 1, so 3. The highest spin lies lowest: this is Hund's rule, measured.",
    "hu": "Egyetlen elektronszerkezethez több állapot is tartozhat. A szén 2s² 2p² szerkezetéhez három csoport, úgynevezett term tartozik: ³P 0-nál, ¹D 1,26 és ¹S 2,68 eV-nál.[1] Egy ilyen termszimbólumot így olvass: a betű a teljes pályaimpulzusmomentum, L (S, P, D, F a 0, 1, 2, 3 értékre), az elöl álló szám pedig 2S + 1, a teljes spin kétszeresénél eggyel több.[2] Két párhuzamos spinre S = 1, a szám tehát 3. A legnagyobb spinű term van legalul: ez a Hund-szabály, mérve.",
    "sec": "quantum",
    "act": "#ql1",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/carbontable5.htm",
     "https://www.nist.gov/node/1110456"
    ]
   },
   {
    "h": "#sodium&view=exc&level=expert",
    "en": "The small number after the letter is J: orbital motion and spin combined. In sodium's 3p level they can add up in two ways, J = 1/2 and J = 3/2, and the two differ slightly in energy. This is spin–orbit coupling. So the yellow light is really two lines, at 589.0 and 589.6 nm.[1] Carbon's ³P splits as well, into J = 0, 1 and 2, spread over only 0.005 eV: its three terms make five levels.[2] The splitting grows steeply with the nuclear charge; in lead it already influences the chemistry.",
    "hu": "A betű utáni kis szám a J: a pályamozgás és a spin együtt. A nátrium 3p szintjén kétféleképpen adódhatnak össze, J = 1/2 és J = 3/2, és a kettő energiája kissé eltér. Ez a spin–pálya csatolás. A sárga fény tehát valójában két vonal, 589,0 és 589,6 nm-nél.[1] A szén ³P termje is felhasad, J = 0, 1 és 2 szerint, mindössze 0,005 eV-on belül: a három termből így öt szint lesz.[2] A felhasadás a magtöltéssel meredeken nő; az ólomnál már a kémiát is befolyásolja.",
    "sec": "quantum",
    "act": "#ql1",
    "src": [
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable3.htm",
     "https://physics.nist.gov/PhysRefData/Handbook/Tables/carbontable5.htm"
    ]
   },
   {
    "h": "#iron&view=exc&level=expert",
    "sec": "quantum",
    "fig": "hundrules",
    "en": "Which term lies lowest? Hund’s three rules tell, and they work on paper. First: as many parallel spins as possible (largest S). Second: among those, the largest L. Third: the smallest J if the subshell is less than half full, the largest if it is more than half full.[1] The rules were read from spectra in 1925 and are very reliable for the lowest term, but not for the order of the higher ones.[2] Compare each result with the term symbol in the panel.",
    "hu": "Melyik term van legalul? Ezt Hund három szabálya mondja meg, papíron is. Az első: a lehető legtöbb párhuzamos spin (legnagyobb S). A második: ezek közül a legnagyobb L. A harmadik: a legkisebb J, ha az alhéj félignél kevésbé telt, a legnagyobb, ha félignél jobban.[1] A szabályokat 1925-ben színképekből olvasták ki; a legalsó termre nagyon megbízhatók, a magasabbak sorrendjére nem.[2] Vesd össze az eredményeket a panel termszimbólumaival.",
    "src": [
     "https://en.citizendium.org/wiki/Hund%27s_rules",
     "https://doi.org/10.1016/S0065-3276(08)60580-8"
    ],
    "side": 1
   },
   {
    "h": "#helium&view=exc&level=expert",
    "en": "Not every jump is allowed. Light normally moves one electron between orbitals whose ℓ differs by one, such as s and p, and leaves the spin alone.[1] The parity must change with it: a state is odd if the ℓ values of its electrons add up to an odd number, and even otherwise. The panel marks odd states with a small circle, as in ²P° for sodium’s 3p. Helium's lowest excited state, ³S (1s 2s, 19.82 eV), breaks both rules. An undisturbed atom stays there for over two hours on average, 7870 seconds;[2] most excited states last nanoseconds. The panel tells for each level whether light can reach it.",
    "hu": "Nem minden ugrás megengedett. A fény rendszerint olyan pályák között mozdít el egy elektront, amelyek ℓ-je eggyel különbözik, például s és p között, és a spint nem változtatja.[1] Ezzel a paritásnak is változnia kell: egy állapot páratlan, ha az elektronjai ℓ-jének összege páratlan, különben páros. A panel kis körrel jelöli a páratlan állapotokat, például a nátrium 3p szintjénél: ²P°. A hélium legalsó gerjesztett állapota, a ³S (1s 2s, 19,82 eV) mindkét szabályba ütközik. Egy zavartalan atom átlagosan több mint két óráig, 7870 másodpercig marad ott;[2] a legtöbb gerjesztett állapot nanoszekundumokig él. A panel minden szintnél megmondja, eléri-e a fény.",
    "sec": "quantum",
    "act": "#ql1",
    "src": [
     "https://physics.nist.gov/Pubs/AtSpec/node17.html",
     "https://doi.org/10.1103/PhysRevLett.103.053002"
    ]
   },
   {
    "h": "#mercury&view=exc&level=expert",
    "en": "In heavy atoms the spin rule weakens, because spin–orbit coupling mixes states of different spin. Mercury's ³P° level has a component with J = 1 at 4.89 eV. Its jump to the ground state ¹S should be forbidden, yet it gives the strong ultraviolet line at 254 nm.[1] Fluorescent tubes use it: a coating on the glass turns this ultraviolet into white light. Germicidal lamps use it directly, and it harms eyes and skin.[2]",
    "hu": "A nehéz atomokban a spinszabály gyengül, mert a spin–pálya csatolás összekeveri a különböző spinű állapotokat. A higany ³P° szintjének van egy J = 1 összetevője 4,89 eV-nál. Innen az ¹S alapállapotba tiltott volna az ugrás, mégis ez adja az erős, 254 nm-es ultraibolya vonalat.[1] A fénycsövek ezt használják: az üveg bevonata fehér fénnyé alakítja. A csíraölő lámpák közvetlenül ezt a sugárzást adják, amely a szemnek és a bőrnek is árt.[2]",
    "sec": "quantum",
    "act": "#ql1",
    "src": [
     "https://www.physics.nist.gov/PhysRefData/Handbook/Tables/mercurytable3.htm",
     "https://stacks.cdc.gov/view/cdc/205820/cdc_205820_DS1.pdf"
    ]
   },
   {
    "h": "#view=exc&level=expert",
    "en": "Across the table the first excited state follows the shells. Noble gases need the most, helium 19.8 eV, because the electron has to go to a new shell. In the transition metals many states crowd together, and nickel's first lies at only 0.03 eV. The lines tell us what stars are made of: in 1868 a yellow line in sunlight matched no known element, and it was named helium, after the Sun, long before it was found on the Earth.[1]",
    "hu": "A táblázaton végignézve az első gerjesztett állapot a héjakat követi. A nemesgázoknak kell a legtöbb, a héliumnak 19,8 eV, mert az elektronnak új héjra kell lépnie. Az átmenetifémekben sok állapot zsúfolódik össze, a nikkelé már 0,03 eV-nál van. A vonalak elárulják, miből vannak a csillagok: 1868-ban a napfény egyik sárga vonala egyetlen ismert elemhez sem illett, és a Napról héliumnak nevezték el, jóval azelőtt, hogy a Földön megtalálták.[1]",
    "src": [
     "https://www.aps.org/apsnews/2014/08/discovery-of-helium-1868"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "What wavelength has the light of a 2.10 eV jump?",
     "hu": "Mekkora a hullámhossza egy 2,10 eV-os ugrás fényének?"
    },
    "a": {
     "en": "About 1240 ÷ 2.10 ≈ 590 nm: sodium's yellow.",
     "hu": "Nagyjából 1240 ÷ 2,10 ≈ 590 nm: a nátrium sárgája."
    }
   },
   {
    "q": {
     "en": "What does ³P mean?",
     "hu": "Mit jelent a ³P?"
    },
    "a": {
     "en": "P: L = 1. The 3 is 2S + 1, so the total spin is S = 1. In carbon two unpaired electrons with parallel spins give it.",
     "hu": "P: L = 1. A 3 a 2S + 1, tehát a teljes spin S = 1. A szénben ezt két párosítatlan elektron adja, párhuzamos spinnel."
    }
   },
   {
    "q": {
     "en": "Why does helium stay so long in its lowest excited state?",
     "hu": "Miért marad a hélium olyan sokáig a legalsó gerjesztett állapotában?"
    },
    "a": {
     "en": "The jump to the ground state would lead from s to s and would have to flip a spin; both are forbidden for ordinary light.",
     "hu": "Az alapállapotba vezető ugrás s-ről s-re menne, és egy spinnek is meg kellene fordulnia; a szokásos fénykibocsátásnál mindkettő tiltott."
    }
   },
   {
    "q": {
     "en": "Why is mercury's 254 nm line strong although the total spin changes?",
     "hu": "Miért erős a higany 254 nm-es vonala, pedig a teljes spin megváltozik?"
    },
    "a": {
     "en": "In so heavy an atom spin–orbit coupling mixes singlet and triplet states, so the spin rule no longer holds strictly.",
     "hu": "Ilyen nehéz atomban a spin–pálya csatolás összekeveri a szingulett és a triplett állapotokat, ezért a spinszabály már nem érvényes szigorúan."
    }
   }
  ]
 },
 {
  "id": "whycolour",
  "lv": 4,
  "en": "Why ions are coloured",
  "hu": "Mitől színes egy ion?",
  "pre": [
   "Colours of transition-metal ions",
   "Spectra and energy levels"
  ],
  "steps": [
   {
    "h": "#copper&view=aq&level=expert",
    "en": "Light can move an electron in an ion in two main ways. In a d–d transition it jumps between two d orbitals of the metal. In an ion with a centre of symmetry, such as [Cu(H₂O)₆]²⁺, the rules of quantum mechanics nearly forbid this (the Laporte rule), so the absorption is weak,[1] and a Cu²⁺ solution is a strong blue only when fairly concentrated. In a charge transfer the electron moves between a ligand and the metal: in the ions here from the ligand, such as an oxide ion, onto the metal, in some other complexes the other way. This is allowed and absorbs hundreds of times more strongly:[1] a trace of MnO₄⁻ colours a whole beaker.",
    "hu": "A fény két fő módon mozdíthat el egy elektront egy ionban. A d–d átmenetben a fém két d-pályája között ugrik. Szimmetriaközépponttal rendelkező ionban, például a [Cu(H₂O)₆]²⁺-ban, ezt a kvantummechanika szabályai szinte tiltják (Laporte-szabály), ezért az elnyelés gyenge,[1] és a Cu²⁺-oldat csak elég töményen élénkkék. A töltésátvitelben az elektron a ligandum és a fém között lép át: az itteni ionokban a ligandumról, például egy oxidionról a fémre, egyes más komplexekben fordítva. Ez megengedett, és több százszor erősebb elnyelés:[1] nyomnyi MnO₄⁻ egy egész főzőpoharat megfest.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Spectroscopy/Electronic_Spectroscopy/Selection_Rules_for_Electronic_Spectra_of_Transition_Metal_Complexes"
    ]
   },
   {
    "h": "#manganese&view=aq&level=expert",
    "en": "A second rule forbids the total spin to change as an electron jumps, so the electron may not flip its spin. In Mn²⁺ each of the five d orbitals holds one electron, all with parallel spins (3d⁵, high spin). Any d–d jump would have to pair two electrons and so flip a spin, so every such absorption is forbidden twice over: Mn²⁺ is only a very pale pink.[1] Fe³⁺ is 3d⁵ too. Its yellow-brown comes from charge transfer: Fe³⁺ pulls so hard on its water molecules that some of them give up a proton, [Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅(OH)]²⁺ + H⁺ (which is why iron(III) solutions are acidic),[2] and light moves an electron from the hydroxide onto the iron.",
    "hu": "Egy második szabály tiltja, hogy ugráskor megváltozzon a teljes spin, így az elektron nem fordíthatja meg a spinjét. A Mn²⁺ öt d-pályáján egy-egy elektron ül, mind párhuzamos spinnel (3d⁵, nagy spinű). Bármely d–d ugráshoz két elektronnak párba kellene állnia, vagyis egy spinnek meg kellene fordulnia, így minden ilyen elnyelés kétszeresen tiltott: a Mn²⁺ csak nagyon halvány rózsaszín.[1] A Fe³⁺ is 3d⁵. Sárgásbarna színe töltésátvitelből ered: a Fe³⁺ olyan erősen vonzza a vízmolekuláit, hogy némelyikük protont ad le, [Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅(OH)]²⁺ + H⁺ (ezért savas a vas(III)-sók oldata),[2] és a fény a hidroxidionról visz át egy elektront a vasra.",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_(Physical_and_Theoretical_Chemistry)/Spectroscopy/Electronic_Spectroscopy/Selection_Rules_for_Electronic_Spectra_of_Transition_Metal_Complexes",
     "https://chemguide.co.uk/inorganic/complexions/acidity.html"
    ]
   },
   {
    "h": "#neodymium&view=aq&level=expert&ions=all",
    "en": "In lanthanide ions the light moves an electron between 4f orbitals. These lie deep inside the atom, shielded by the filled 5s and 5p shells, so the ligands hardly touch them: the bands are narrow, weak and almost the same in every compound.[1] Some colours look like mirror images around Gd³⁺, whose seven 4f electrons half-fill the subshell: Pr³⁺ (4f²) and Tm³⁺ (4f¹²) are green,[2] Nd³⁺ (4f³) and Er³⁺ (4f¹¹) lilac and pink. There is something behind it, because n electrons and n missing electrons (holes) give the same set of terms. But their levels lie in a different order and at other distances, ³H₄ lowest in Pr³⁺ and ³H₆ in Tm³⁺,[3] so the bands do not match, and part of the likeness is chance. Glassblowers wear neodymium–praseodymium (didymium) glasses because a narrow band absorbs the glare of sodium's yellow.[4]",
    "hu": "A lantanoidaionokban a fény egy elektront 4f-pályák között mozgat. Ezek mélyen az atom belsejében vannak, a betöltött 5s- és 5p-alhéj árnyékolja őket, így a ligandumok alig hatnak rájuk: a sávok keskenyek, gyengék, és szinte minden vegyületben ugyanazok.[1] Néhány szín mintha tükrözné egymást a Gd³⁺ körül, amelynek hét 4f-elektronja félig tölti be az alhéjat: a Pr³⁺ (4f²) és a Tm³⁺ (4f¹²) zöld,[2] a Nd³⁺ (4f³) és az Er³⁺ (4f¹¹) lila, illetve rózsaszín. Van is mögötte valami, mert n elektron és n hiányzó elektron (lyuk) ugyanazokat a termeket adja. A szintjeik viszont más sorrendben és más távolságra vannak, a Pr³⁺-ban a ³H₄, a Tm³⁺-ban a ³H₆ a legalsó,[3] ezért a sávok nem egyeznek, és a hasonlóság részben véletlen. Az üvegfúvók neodímium–prazeodímium (didímium) szemüveget hordanak, mert egy keskeny sávja elnyeli a nátrium vakító sárgáját.[4]",
    "src": [
     "https://chem.libretexts.org/Courses/Providence_College/CHM_331_Advanced_Analytical_Chemistry_1/09%3A_Applications_of_Ultraviolet-Visable_Molecular_Absorption_Spectrometry/9.02%3A_Absorbing_Species/9.2.04%3A_Electronic_Spectra_-_Ultraviolet_and_Visible_Spectroscopy_-_Lanthanides_and_Actinides",
     "https://mycourses.aalto.fi/mod/resource/view.php?id=956839",
     "https://srd.nist.gov/jpcrdreprint/1.3253147.pdf",
     "https://www.chemistryworld.com/opinion/weiderts-and-tillyers-glasses-the-didymium-lens-story-part-2/4024037.article"
    ]
   },
   {
    "h": "#uranium&view=aq&level=expert&ions=all",
    "en": "The uranyl ion, UO₂²⁺, is yellow through charge transfer, like chromate. It also gives light back: under ultraviolet light uranium glass glows bright green,[1] and so do many uranyl salts. The ion absorbs the ultraviolet,[2] the excited electron falls back, and the energy comes out as visible light. This is photoluminescence, light made from absorbed light, unlike the radioluminescence of radon. It is often called fluorescence, but it fades unusually slowly: in about 2 millionths of a second in water and a thousandth of a second in solids, because the way back is partly spin-forbidden. In this it is closer to phosphorescence.[3]",
    "hu": "Az uranilion (UO₂²⁺) töltésátvitel miatt sárga, mint a kromát. Fényt is ad vissza: ultraibolya fényben az uránüveg élénkzölden világít,[1] és sok uranilsó is. Az ion elnyeli az ultraibolyát,[2] a gerjesztett elektron visszaesik, és az energia látható fényként távozik. Ez a fotolumineszcencia, elnyelt fényből keletkező fény, szemben a radon radiolumineszcenciájával. Gyakran fluoreszcenciának hívják, de szokatlanul lassan cseng le: vízben kb. 2 milliomod, szilárd anyagban kb. ezred másodperc alatt, mert a visszaút részben spintiltott. Ebben inkább a foszforeszcenciára hasonlít.[3]",
    "src": [
     "https://www.epa.gov/node/214529",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC5811152",
     "https://baes.uc.pt/bitstream/10316/10732/1/Deactivation%20processes%20of%20the%20lowest%20excited%20state.pdf"
    ]
   },
   {
    "h": "#gold&view=rel&level=expert",
    "en": "Gold's colour also comes from an electron jump: light lifts electrons from the filled 5d band into the empty levels above it, which come mostly from the 6s orbitals (in a metal the orbitals of all the atoms merge into such bands of energy). In silver this takes about 4 eV, ultraviolet light,[1] so silver reflects all visible light and looks white. In gold, relativity pulls the 6s orbital in and lowers it and pushes the 5d up,[2] so the gap narrows to about 2.4 eV: gold absorbs blue light and reflects yellow. Osmium shows the reverse: its 5d electrons absorb more red and orange, its reflectivity dips near 2.0 eV (orange) and peaks near 3.0 eV (blue-violet), so it looks bluish.[1] This map shows how much the outermost s orbital shrinks across the table.",
    "hu": "Az arany színét is egy elektronugrás adja: a fény a betöltött 5d-sávból a fölötte lévő üres szintekre emel elektronokat, amelyek főleg a 6s-pályákból származnak (a fémben az összes atom pályái olvadnak össze ilyen energiasávokká). Az ezüstben ehhez kb. 4 eV kell, ez ultraibolya fény,[1] így az ezüst minden látható fényt visszaver, és fehérnek látszik. Az aranyban a relativitás összehúzza és lesüllyeszti a 6s-pályát, az 5d-t pedig feljebb tolja,[2] így a rés kb. 2,4 eV-ra szűkül: az arany elnyeli a kék fényt, és sárgát ver vissza. Az ozmium fordított eset: 5d-elektronjai több vörös és narancs fényt nyelnek el, visszaverőképessége 2,0 eV (narancs) körül mélypontra süllyed, 3,0 eV (kékesibolya) körül csúcsra ér, ezért kékes.[1] Ez a térkép azt mutatja, mennyire húzódik össze a legkülső s-pálya a táblázatban.",
    "src": [
     "https://arxiv.org/pdf/1906.06942",
     "https://math.ucr.edu/home/baez/physics/Relativity/SR/gold_color.html"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is a permanganate solution far more intensely coloured than a Cu²⁺ solution?",
     "hu": "Miért sokkal mélyebb színű a permanganát oldata, mint a Cu²⁺-oldat?"
    },
    "a": {
     "en": "Permanganate absorbs by charge transfer, which is allowed; the d–d absorption of Cu²⁺ is nearly forbidden by the Laporte rule.",
     "hu": "A permanganát töltésátvitellel nyel el, ami megengedett; a Cu²⁺ d–d elnyelését a Laporte-szabály szinte tiltja."
    }
   },
   {
    "q": {
     "en": "Why is Mn²⁺ almost colourless?",
     "hu": "Miért szinte színtelen a Mn²⁺?"
    },
    "a": {
     "en": "It is high-spin 3d⁵: every d–d jump would have to flip a spin, so all are spin-forbidden as well.",
     "hu": "Nagy spinű 3d⁵: minden d–d ugráshoz egy spinnek meg kellene fordulnia, így mind spintiltott is."
    }
   },
   {
    "q": {
     "en": "Why do the colours of lanthanide ions hardly depend on what surrounds them?",
     "hu": "Miért alig függ a lantanoidaionok színe a környezetüktől?"
    },
    "a": {
     "en": "The 4f orbitals are shielded by the filled 5s and 5p shells, so the ligands barely affect them.",
     "hu": "A 4f-pályákat a betöltött 5s- és 5p-alhéj árnyékolja, így a ligandumok alig hatnak rájuk."
    }
   },
   {
    "q": {
     "en": "Why is silver white but gold yellow?",
     "hu": "Miért fehér az ezüst, és miért sárga az arany?"
    },
    "a": {
     "en": "In silver the jump from the 4d band to the 5s band needs ultraviolet light; in gold relativity narrows the 5d-to-6s gap until blue light is absorbed.",
     "hu": "Az ezüstben a d→s ugráshoz ultraibolya fény kell; az aranyban a relativitás annyira szűkíti a rést, hogy a kék fényt nyeli el."
    }
   }
  ]
 },
 {
  "id": "complexes",
  "lv": 4,
  "en": "Complexes",
  "hu": "Komplexek",
  "pre": [
   "Half-filled and filled subshells",
   "Colours of transition-metal ions"
  ],
  "steps": [
   {
    "h": "#copper&view=aq&level=expert",
    "en": "Around a metal ion in solution there are always neighbours. Molecules or ions that bind to it through a lone pair are called ligands, and the whole is a complex: [Cu(H₂O)₆]²⁺. Add ammonia, and it takes the place of water; the blue turns deep violet-blue.[1] Alfred Werner worked out in 1893 that a metal binds a definite number of neighbouring atoms, often six or four, in fixed directions.[2]",
    "hu": "Az oldott fémion körül mindig vannak szomszédok. Ligandumnak hívjuk azt a molekulát vagy iont, amely nemkötő elektronpárjával kötődik hozzá, az egész pedig komplex: [Cu(H₂O)₆]²⁺. Ha ammóniát adsz hozzá, az a víz helyére lép, és a kék mély ibolyáskékre vált.[1] Alfred Werner 1893-ban jött rá, hogy a fém meghatározott számú, gyakran hat vagy négy szomszédos atomot köt meg, megszabott irányokban.[2]",
    "src": [
     "https://chemguide.co.uk/inorganic/complexions/ligandexch.html",
     "https://nobelprize.org/prizes/chemistry/1913/werner/biographical"
    ]
   },
   {
    "h": "#iron&view=blk&level=expert&orbital=3d",
    "sec": "quantum",
    "act": "#qlg6",
    "fig": "dclouds",
    "en": "Put six ligands on the x, y and z axes: an octahedron. Of the five 3d orbitals, z² and x²−y² point straight at them; xy, xz and yz point in between. Electrons in the first two are repelled more, so the level splits in two, by the energy Δ.[1] The model that explains this with charges alone is crystal field theory. In the panel the same orbital stands among its ligands: turn it with a finger or the mouse, and go through all five. With four ligands, in a tetrahedron, the order is reversed and the gap smaller.[1]",
    "hu": "Tégy hat ligandumot az x, y és z tengelyre: ez az oktaéder. Az öt 3d-pálya közül a z² és az x²−y² egyenesen feléjük mutat, az xy, az xz és a yz közéjük. Az első kettőn lévő elektronokat erősebb taszítás éri, ezért a szint kettéhasad, a különbség Δ.[1] A modell, amely ezt pusztán töltésekkel magyarázza, a kristálytér-elmélet. A panelen ugyanez a pálya áll a ligandumai között: forgasd ujjal vagy egérrel, és nézd végig mind az ötöt. Négy ligandumnál, tetraéderben a sorrend fordított, és a rés kisebb.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds"
    ],
    "side": 1
   },
   {
    "h": "#iron&view=blk&level=expert&orbital=3d",
    "sec": "quantum",
    "act": "#qlg6",
    "fig": "symlab",
    "en": "The upper two are called e_g, the lower three t₂g. These names tell how the orbitals behave when the octahedron is turned or mirrored onto itself; they say nothing about spin. The letter is the size of the set: e two, t three orbitals of equal energy. The g means that the wave has the same sign on opposite sides of the centre.[1] The 2 marks a sign that changes in a quarter turn, where it would stay the same for a 1.[2] Go through the four signs with the buttons. Spin comes in only when electrons are put into the orbitals.",
    "hu": "A felső kettő neve e_g, az alsó háromé t₂g. Ezek a nevek arról szólnak, hogyan viselkednek a pályák, amikor az oktaédert önmagába forgatjuk vagy tükrözzük; a spinről semmit sem mondanak. A betű a csoport mérete: az e kettő, a t három egyforma energiájú pálya. A g azt jelenti, hogy a hullám előjele a középpont két átellenes oldalán azonos.[1] A 2 olyan előjelet jelöl, amely negyedfordulatra megváltozik; 1-esnél megmaradna.[2] Nézd végig a gombokkal a négy jelet. A spin csak akkor jön szóba, amikor elektronokat teszünk a pályákra.",
    "src": [
     "https://xuv.scs.illinois.edu/516/handouts/Mulliken%20Symbols%20for%20Irreducible%20Representations.pdf",
     "https://mcgrady.chem.ox.ac.uk/lectures/Group%20Theory%202024.pdf"
    ],
    "side": 1
   },
   {
    "h": "#iron&view=spin&level=expert&charge=2",
    "en": "Now the electrons. Hund’s rule is about orbitals of equal energy: there a free box costs nothing. Here e_g lies higher by Δ, so two costs compete: the climb, Δ, and the pair, P.[1,2] In Fe²⁺, P is about 2.2 eV, while with water Δ is only about 1.2 eV:[2] climbing is cheaper, and four electrons stay unpaired. This is high spin, [Fe(H₂O)₆]²⁺. With cyanide Δ is larger than P: all six crowd into t₂g. This is low spin, [Fe(CN)₆]⁴⁻.[1] A magnet attracts the first but not the second. P has two parts: the two electrons repel each other, and the advantage of parallel spins is lost.[2]",
    "hu": "Most jönnek az elektronok. A Hund-szabály egyforma energiájú pályákról szól: ott az üres doboz ingyen van. Itt az e_g Δ-val magasabban fekszik, ezért két ár versenyez: a felugrásé, Δ, és a párba állásé, P.[1,2] A Fe²⁺-ban a P kb. 2,2 eV, a Δ vízzel csak kb. 1,2 eV:[2] felugrani olcsóbb, és négy elektron párosítatlan marad. Ez a nagy spinű [Fe(H₂O)₆]²⁺. Cianiddal a Δ nagyobb, mint a P: mind a hat elektron a t₂g-n zsúfolódik össze. Ez a kis spinű [Fe(CN)₆]⁴⁻.[1] Az elsőt vonzza a mágnes, a másodikat nem. A P két részből áll: a pár két tagja taszítja egymást, és elvész a párhuzamos spinek előnye.[2]",
    "sec": "quantum",
    "act": "#cfstrong",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)/10:_Coordination_Chemistry_II_-_Bonding/10.03:_Ligand_Field_Theory/10.3.02:_Orbital_Splitting_and_Electron_Spin"
    ],
    "fig": "hilo",
    "side": 1
   },
   {
    "h": "#cobalt&view=spin&level=expert&charge=3",
    "en": "Which ligand splits how much? Measured from colours, the order is I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < CN⁻ < CO, the spectrochemical series.[1] A higher charge on the metal widens the gap too, and so does going down a group.[2] So Co³⁺ is high spin with fluoride, [CoF₆]³⁻,[3] but already low spin with ammonia. In an octahedron the choice exists only for four to seven d electrons:[4] with fewer or more, both ways of filling give the same.",
    "hu": "Melyik ligandum mekkora felhasadást okoz? A színekből mérve a sorrend I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < CN⁻ < CO: ez a spektrokémiai sor.[1] A fém nagyobb töltése is tágítja a rést, és a csoportban lefelé haladva is nő.[2] A Co³⁺ ezért fluoridionnal nagy spinű, [CoF₆]³⁻,[3] ammóniával viszont már kis spinű. Oktaéderben választás csak négy-hét d-elektronnál van:[4] ha kevesebb vagy több, a kétféle betöltés ugyanazt adja.",
    "sec": "quantum",
    "act": "#cfstrong",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Introduction_to_Inorganic_Chemistry_(Wikibook)/05:_Coordination_Chemistry_and_Crystal_Field_Theory/5.04:_Spectrochemical_Series",
     "https://chem.libretexts.org/Courses/Centre_College/CHE_332%3A_Inorganic_Chemistry/06%3A_Coordination_Chemistry-_Bonding/6.03%3A_Factors_That_Affect_Crystal_Field_Splitting",
     "https://pubs.rsc.org/en/content/articlepdf/2020/dt/d0dt00993h",
     "https://openstax.org/books/chemistry-2e/pages/19-3-spectroscopic-and-magnetic-properties-of-coordination-compounds"
    ]
   },
   {
    "h": "#iron&view=life&level=expert",
    "en": "You breathe with such a switch. In haemoglobin an Fe²⁺ ion sits in a flat ring of four nitrogen atoms, with a fifth below. Without oxygen it is high spin and stands a little out of the ring.[1] When O₂ binds as the sixth ligand, in the simple picture the iron becomes low spin, shrinks and slips into the plane.[1] How iron and O₂ really share the electrons has been debated for decades.[2] Carbon monoxide binds to the same place far more strongly:[3] that is why it is so poisonous.",
    "hu": "Egy ilyen kapcsolóval lélegzel. A hemoglobinban egy Fe²⁺-ion ül egy lapos gyűrűben, négy nitrogénatom között, alatta az ötödikkel. Oxigén nélkül nagy spinű, és kissé kiáll a gyűrűből.[1] Amikor hatodik ligandumként O₂ kötődik hozzá, az egyszerű kép szerint a vas kis spinűvé válik, összemegy, és becsúszik a síkba.[1] Hogy a vas és az O₂ valójában hogyan osztozik az elektronokon, arról évtizedek óta vitatkoznak.[2] A szén-monoxid ugyanide sokkal erősebben kötődik:[3] ezért olyan mérgező.",
    "src": [
     "https://ubcoapps.elearning.ubc.ca/~wsmcneil/bio/O2transJS.htm",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6386657",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014120"
    ]
   },
   {
    "h": "#platinum&view=ox&level=expert",
    "en": "Six is not the only number. Many ions with eight d electrons, above all Pt²⁺, prefer four ligands in a flat square.[1] Then the order counts: in [PtCl₂(NH₃)₂] the two chlorides can be neighbours (cis) or opposite each other (trans). The cis form, cisplatin, blocks the division of cells and has been a cancer drug since 1978; the trans form does not work.[1] [CoCl₄]²⁻ and [Ni(CO)₄] are tetrahedra.",
    "hu": "Nem a hat az egyetlen szám. Sok nyolc d-elektronos ion, mindenekelőtt a Pt²⁺, négy ligandumot szeret, lapos négyzetben.[1] Ilyenkor a sorrend is számít: a [PtCl₂(NH₃)₂]-ben a két klorid lehet szomszédos (cisz) vagy szemben álló (transz). A cisz alak, a ciszplatin, gátolja a sejtek osztódását, és 1978 óta rákgyógyszer; a transz alak nem hatásos.[1] A [CoCl₄]²⁻ és a [Ni(CO)₄] tetraéder.",
    "sec": "oxid",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC3999256"
    ]
   },
   {
    "h": "#chromium&view=ox&level=expert",
    "en": "Carbonyls and their relatives have a counting rule of their own. For main-group atoms chemists count to eight; around a transition metal they often count to 18, since s, p and d together hold 2 + 6 + 10. The panel shows chromium at oxidation state 0: in Cr(CO)₆, chromium's six valence electrons (3d⁵ 4s¹) and two from each of the six CO molecules make 18.[1] Like the octet rule it has limits:[1] most coloured complexes with water, such as [Cu(H₂O)₆]²⁺, do not follow it.",
    "hu": "A fém-karboniloknak és rokonaiknak saját számolási szabályuk van. A főcsoportbeli atomoknál nyolcig számolunk, egy átmenetifém körül gyakran 18-ig, mert az s, a p és a d együtt 2 + 6 + 10 elektront fogad. A panel a 0 oxidációs számú krómot mutatja: a Cr(CO)₆-ban a króm hat vegyértékelektronjához (3d⁵ 4s¹) a hat CO-molekula 2-2 elektront ad, így összesen 18.[1] Az oktettszabályhoz hasonlóan ennek is vannak határai:[1] a legtöbb színes, vízzel alkotott komplex, például a [Cu(H₂O)₆]²⁺, nem követi.",
    "sec": "oxid",
    "act": "#ox0",
    "src": [
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_(Inorganic_Chemistry)/Advanced_Inorganic_Chemistry_(Wikibook)/01%3A_Chapters/1.19%3A_Electron_Counting_and_the_18_Electron_Rule"
    ]
   },
   {
    "h": "#nickel&view=aq&level=expert",
    "en": "How far does the model go? Crystal field theory treats ligands as points of charge. Then CO, which is neutral, should hardly split the levels, yet it splits them more than almost any other ligand. In reality metal and ligand orbitals overlap: the ligand gives electrons, and CO also takes some back from the metal, which lowers t₂g further.[1] Ligand field theory adds this. The simple picture still predicts spins and trends well.",
    "hu": "Meddig jó a modell? A kristálytér-elmélet a ligandumokat töltött pontoknak veszi. Eszerint a semleges CO alig hasítaná fel a szinteket, mégis erősebben hasítja szinte minden más ligandumnál. A valóságban a fém és a ligandum pályái átfednek: a ligandum elektront ad, a CO pedig vissza is vesz a fémtől, és ez tovább süllyeszti a t₂g-t.[1] Ezt a ligandumtér-elmélet teszi hozzá. A spint és a tendenciákat az egyszerű kép is jól megjósolja.",
    "src": [
     "https://faculty.csbsju.edu/cschaller/Reactivity/coordchem/coordchem%20spectrochem.htm"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "How many unpaired electrons has [Fe(CN)₆]³⁻, a low-spin d⁵ complex?",
     "hu": "Hány párosítatlan elektronja van a [Fe(CN)₆]³⁻-nak, egy kis spinű d⁵-komplexnek?"
    },
    "a": {
     "en": "One: five electrons in the three t₂g orbitals make two pairs and one alone.",
     "hu": "Egy: öt elektron a három t₂g-pályán két párt és egy magányosat ad."
    }
   },
   {
    "q": {
     "en": "What do the letters and the number say in t₂g?",
     "hu": "Mit mond a t₂g-ben a két betű és a szám?"
    },
    "a": {
     "en": "t: a set of three orbitals of equal energy. 2: the sign of the wave changes in a quarter turn. g: it is the same on opposite sides of the centre. None of them is about spin.",
     "hu": "t: három egyforma energiájú pálya. 2: a hullám előjele negyedfordulatra megváltozik. g: a középpont két átellenes oldalán azonos. Egyik sem a spinről szól."
    }
   },
   {
    "q": {
     "en": "Why is there no high-spin and low-spin choice for Cr³⁺ (3d³)?",
     "hu": "Miért nincs választás nagy és kis spin között a Cr³⁺ (3d³) esetében?"
    },
    "a": {
     "en": "The three electrons fit one by one into the three t₂g orbitals, whatever the splitting.",
     "hu": "A három elektron egyenként elfér a három t₂g-pályán, bármekkora is a felhasadás."
    }
   },
   {
    "q": {
     "en": "How can a magnet tell [Fe(H₂O)₆]²⁺ from [Fe(CN)₆]⁴⁻?",
     "hu": "Hogyan különbözteti meg a mágnes a [Fe(H₂O)₆]²⁺-t a [Fe(CN)₆]⁴⁻-tól?"
    },
    "a": {
     "en": "The first has four unpaired electrons and is attracted; the second has none and is weakly repelled.",
     "hu": "Az elsőnek négy párosítatlan elektronja van, ezért vonzza; a másodiknak egy sincs, azt gyengén taszítja."
    }
   },
   {
    "q": {
     "en": "What happens to the iron in haemoglobin when oxygen binds?",
     "hu": "Mi történik a hemoglobin vasával, amikor az oxigén megkötődik?"
    },
    "a": {
     "en": "In the simple picture it changes from high spin to low spin, becomes smaller and moves into the plane of the ring.",
     "hu": "Az egyszerű kép szerint nagy spinűből kis spinűvé válik, kisebb lesz, és becsúszik a gyűrű síkjába."
    }
   },
   {
    "q": {
     "en": "Does Ni(CO)₄ follow the 18-electron rule?",
     "hu": "Követi-e a Ni(CO)₄ a 18 elektronos szabályt?"
    },
    "a": {
     "en": "Yes: nickel(0) brings ten electrons and four CO molecules eight.",
     "hu": "Igen: a nikkel(0) tíz elektront hoz, a négy CO-molekula nyolcat."
    }
   }
  ]
 },
 {
  "id": "relativity",
  "lv": 4,
  "en": "Relativity in heavy atoms",
  "hu": "Relativitás a nehéz atomokban",
  "pre": [
   "Orbitals: the quantum atom"
  ],
  "steps": [
   {
    "h": "#gold&view=rel&level=expert",
    "en": "In a heavy atom the nucleus pulls so hard that the innermost electrons move at a large fraction of the speed of light. By Einstein's relativity they behave as if heavier, and the s orbitals shrink.[1] The outermost one shrinks too, because its electrons also spend some time close to the nucleus. The tiles show by how much the mean radius of the outermost s orbital shrinks compared with a calculation without relativity, both done for this page: about 14% for gold.",
    "hu": "Egy nehéz atomban az atommag olyan erősen vonz, hogy a legbelső elektronok a fénysebesség jelentős részével mozognak. Einstein relativitáselmélete szerint úgy viselkednek, mintha nehezebbek lennének, és az s-pályák összehúzódnak.[1] A legkülső is, mert az elektronjai néha szintén az atommag közelében járnak. A csempék azt mutatják, mennyivel kisebb a legkülső s-pálya átlagos sugara, mint relativitás nélkül számolva, az oldal saját számítása szerint: az aranynál nagyjából 14%-kal.",
    "src": [
     "https://link.springer.com/10.1007/BF03215471"
    ]
   },
   {
    "h": "#silver&view=rel&level=expert",
    "en": "Why does that make gold yellow? A metal's colour comes from the light it absorbs. In the metal the atomic levels spread into bands. In gold, relativity pulls the 6s level down. The shrunken s and p orbitals also screen the nucleus better, so the 5d electrons are held less tightly, and the 5d band rises.[1,2] Light can now lift electrons from the filled 5d band into the empty levels above it more easily: strong absorption starts at about 2.4 eV, near 520 nm, at the green-blue edge. Gold absorbs much of the blue and violet and reflects the rest, which looks yellow. In silver, one row up, the contraction is only about 5%, and the same absorption needs more energy than violet light carries, so it lies in the ultraviolet;[3] silver reflects visible light evenly and looks white.",
    "hu": "Miért lesz ettől sárga az arany? Egy fém színe attól függ, milyen fényt nyel el. A fémben az atomi energiaszintek sávokká szélesednek. Az aranyban a relativitás lejjebb húzza a 6s-szintet. Az összehúzódott s- és p-pályák ráadásul jobban árnyékolják az atommagot, így az gyengébben tartja az 5d-elektronokat, és az 5d-sáv feljebb kerül.[1,2] A fény így könnyebben emel elektronokat a betöltött 5d-sávból a fölötte lévő üres szintekre: az erős elnyelés nagyjából 2,4 eV-nál, 520 nm körül, a zöld és a kék határán kezdődik. Az arany elnyeli a kék és az ibolya fény nagy részét, és visszaveri a többit, ami sárgának látszik. Az egy sorral feljebb álló ezüstben az összehúzódás csak nagyjából 5%, és ugyanez az elnyelés az ibolyaszínű fénynél is több energiát igényel, vagyis az ultraibolyába esik;[3] az ezüst egyenletesen veri vissza a látható fényt, ezért fehérnek látszik.",
    "src": [
     "https://math.ucr.edu/home/baez/physics/Relativity/SR/gold_color.html",
     "https://edu.rsc.org/feature/is-relativity-creating-cracks-in-the-periodic-table/2000091.article",
     "https://arxiv.org/pdf/1906.06942"
    ]
   },
   {
    "h": "#copper&view=rel&level=expert",
    "en": "Copper is reddish too, but not mainly because of relativity: its contraction is small. In copper the filled 3d band already lies close below the empty 4s states, even a little closer than in gold, so absorption starts at a lower energy:[1] copper absorbs blue and much of the green and reflects red and orange. Gold reaches a similar gap only with the help of relativity; without it, gold would look much like silver.[2]",
    "hu": "A réz is vöröses, de főként nem a relativitás miatt: nála az összehúzódás kicsi. A rézben a betöltött 3d-sáv eleve közel van az üres 4s-állapotok alatt, még valamivel közelebb is, mint az aranyban, ezért az elnyelés kisebb energiánál kezdődik:[1] a réz elnyeli a kéket és a zöld nagy részét, a vöröset és a narancsot pedig visszaveri. Az arany csak a relativitás segítségével jut hasonló résig; nélküle nagyjából olyan lenne, mint az ezüst.[2]",
    "src": [
     "https://arxiv.org/pdf/1906.06942",
     "https://math.ucr.edu/home/baez/physics/Relativity/SR/gold_color.html"
    ]
   },
   {
    "h": "#mercury&view=rel&level=expert",
    "en": "Mercury, gold's neighbour, has a full 6s pair that relativity has pulled in and holds very tightly. Its atoms hardly share these electrons, so the metallic bond between them is weak, almost as if mercury were a noble gas. Computer simulations published in 2013 and 2017 found that relativity lowers mercury's melting point by about 105 and 160 degrees:[1,2] the size of the effect depends on the model, its direction does not. Mercury melts at −39 °C and is liquid at room temperature.",
    "hu": "A higanynak, az arany szomszédjának telített 6s-elektronpárja van, amelyet a relativitás behúzott, és nagyon erősen tart. Atomjai alig osztoznak ezeken az elektronokon, ezért a köztük lévő fémes kötés gyenge, mintha a higany majdnem nemesgáz volna. Egy 2013-as és egy 2017-es számítógépes szimuláció szerint a relativitás nagyjából 105, illetve 160 fokkal csökkenti a higany olvadáspontját:[1,2] a hatás nagysága a modelltől függ, az iránya nem. A higany −39 °C-on olvad, és szobahőmérsékleten folyékony.",
    "src": [
     "https://doi.org/10.1002/anie.201302742",
     "https://doi.org/10.1021/acs.jpclett.7b00354"
    ]
   },
   {
    "h": "#view=rel&level=expert",
    "en": "The effect grows roughly with the square of the atomic number.[1] It is small in the first rows and large in the sixth and seventh. Along a row, though, it does not simply grow. In this calculation it climbs while the d subshell fills, and falls back once the new electrons go into p: in row 6 from 8% at hafnium to a peak of 14% at gold,[2] then down to 11% at radon. In row 7 the peak is 26%, at copernicium. The calculation is a simplified one for free atoms; more exact methods give slightly different numbers.",
    "hu": "A hatás nagyjából a rendszám négyzetével nő.[1] Az első sorokban kicsi, a hatodikban és a hetedikben nagy. Egy soron belül viszont nem egyszerűen nő. Számításunkban addig emelkedik, amíg a d-alhéj töltődik, és visszaesik, amikor az új elektronok már a p-re kerülnek: a 6. sorban a hafnium 8%-ától az arany 14%-os csúcsáig,[2] majd a radonnál 11%-ra. A 7. sor csúcsa 26%, a koperníciumnál. Ez egyszerűsített számítás szabad atomokra; a pontosabb módszerek kissé más számokat adnak.",
    "src": [
     "https://link.springer.com/10.1007/BF03215471",
     "https://edu.rsc.org/feature/is-relativity-creating-cracks-in-the-periodic-table/2000091.article"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is gold yellow but silver white?",
     "hu": "Miért sárga az arany, és miért fehér az ezüst?"
    },
    "a": {
     "en": "Relativity brings gold's 5d and 6s orbitals close enough in energy to absorb blue light. In silver the effect is much weaker, and absorption stays in the ultraviolet.",
     "hu": "A relativitás az arany 5d- és 6s-pályáit energiában annyira közel hozza, hogy elnyeli a kék fényt. Az ezüstben a hatás sokkal gyengébb, és az elnyelés az ultraibolyában marad."
    }
   },
   {
    "q": {
     "en": "Why is the effect largest at the bottom of the table?",
     "hu": "Miért a táblázat alján a legnagyobb a hatás?"
    },
    "a": {
     "en": "The heavier the nucleus, the faster the inner electrons move, and the effect grows roughly with the square of the atomic number.",
     "hu": "Minél nehezebb az atommag, annál gyorsabban mozognak a belső elektronok, és a hatás nagyjából a rendszám négyzetével nő."
    }
   },
   {
    "q": {
     "en": "Copper is reddish as well. Is that relativistic too?",
     "hu": "A réz is vöröses. Az is a relativitás miatt van?"
    },
    "a": {
     "en": "Not mainly. In copper the 3d and 4s levels are close anyway, so it absorbs green and blue light almost without help from relativity.",
     "hu": "Főként nem. A rézben a 3d- és a 4s-szint eleve közel van egymáshoz, ezért szinte a relativitás segítsége nélkül is elnyeli a zöld és a kék fényt."
    }
   },
   {
    "q": {
     "en": "Why is mercury liquid at room temperature?",
     "hu": "Miért folyékony a higany szobahőmérsékleten?"
    },
    "a": {
     "en": "Relativity pulls its 6s electron pair in and holds it so tightly that the atoms hardly bond to one another.",
     "hu": "A relativitás annyira behúzza és olyan erősen tartja a 6s-elektronpárját, hogy az atomok alig kötődnek egymáshoz."
    }
   }
  ]
 },
 {
  "id": "inout",
  "lv": 4,
  "en": "Electrons in and out",
  "hu": "Elektronok be és ki",
  "pre": [
   "What do the ionisation jumps tell?"
  ],
  "steps": [
   {
    "h": "#view=ea&level=expert",
    "en": "You met electron affinity in the advanced tour on ionisation jumps: the energy released when a free atom takes up an electron. Where it is negative here, it costs energy instead. The finer points: helium to radon release nothing,[1] because the electron would have to start a new shell. Only oganesson is predicted to release a little: relativity lowers its empty 8s level so far that an electron can just stay there.[2]",
    "hu": "Az elektronaffinitással az ionizációs ugrásokról szóló haladó szintű túrában találkoztál: ez az energia szabadul fel, ha egy szabad atom elektront vesz fel. Ahol itt negatív, ott energiába kerül. A részletek: a héliumtól a radonig semmi nem szabadul fel,[1] mert az elektronnak új héjat kellene kezdenie. Egyedül az oganeszonnál várható egy kevés: a relativitás annyira lejjebb viszi az üres 8s szintjét, hogy egy elektron éppen megmaradhat rajta.[2]",
    "src": [
     "https://hyperphysics.gsu.edu/hbase/Chemical/eleaff.html",
     "https://arxiv.org/pdf/2107.02164"
    ],
    "go": [
     [
      "jumps",
      "advanced tour on ionisation jumps",
      "ionizációs ugrásokról szóló haladó szintű túrában"
     ]
    ]
   },
   {
    "h": "#view=eta&level=expert",
    "en": "Chemical hardness measures how strongly an atom resists a change in its number of electrons. A common estimate is half the difference between ionisation energy and electron affinity, (I − A)/2;[1] this page counts a negative electron affinity as zero and gives the result in eV. A hard atom keeps its electron cloud firm; a soft one gives and takes electrons more easily.",
    "hu": "A kémiai keménység azt méri, mennyire áll ellen egy atom az elektronszáma megváltozásának. Gyakori közelítése az ionizációs energia és az elektronaffinitás különbségének fele, (I − A)/2;[1] ez az oldal a negatív elektronaffinitást nullának veszi, és az eredményt eV-ban adja meg. A kemény atom szilárdan tartja az elektronfelhőjét, a puha könnyebben ad le és vesz fel elektront.",
    "src": [
     "https://www.osti.gov/biblio/6972000"
    ]
   },
   {
    "h": "#view=pol&level=expert",
    "en": "Polarisability measures how easily an electric field distorts the electron cloud. Large, loosely held atoms are the most polarisable: caesium leads, and helium is the stiffest.[1] Polarisability strengthens the weak attraction between molecules.",
    "hu": "A polarizálhatóság azt méri, mennyire könnyen torzítja el egy elektromos tér az elektronfelhőt. A nagy, lazán kötött atomok a legpolarizálhatóbbak: a cézium vezet, a hélium a legmerevebb.[1] A polarizálhatóság erősíti a molekulák közötti gyenge vonzást.",
    "src": [
     "https://arxiv.org/html/2408.10513v2"
    ]
   },
   {
    "h": "#view=scat&level=expert&x=eta&y=pol",
    "en": "Plotted against each other, hardness and polarisability run in opposite directions, with a rank correlation of −0.90: hard atoms are hard to polarise, soft ones easy. The two are not the same thing, one is about the number of electrons and the other about the shape of the cloud, but both depend on how firmly the electrons are held.",
    "hu": "Egymás függvényében ábrázolva a keménység és a polarizálhatóság ellentétes irányba halad, −0,90-es rangkorrelációval: a kemény atomot nehéz polarizálni, a puhát könnyű. A kettő nem ugyanaz, az egyik az elektronok számáról szól, a másik a felhő alakjáról, de mindkettő azon múlik, milyen erősen kötődnek az elektronok."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why does chlorine release more energy than fluorine when it takes up an electron?",
     "hu": "Miért szabadul fel több energia, amikor a klór vesz fel egy elektront, mint amikor a fluor?"
    },
    "a": {
     "en": "Fluorine's atom is very small, so its electrons are crowded and repel the newcomer more strongly.",
     "hu": "A fluoratom nagyon kicsi, ezért az elektronjai zsúfoltak, és erősebben taszítják az újonnan érkezőt."
    }
   },
   {
    "q": {
     "en": "How does this page estimate chemical hardness?",
     "hu": "Hogyan becsüli ez az oldal a kémiai keménységet?"
    },
    "a": {
     "en": "As (ionisation energy − electron affinity) / 2, with a negative electron affinity counted as zero.",
     "hu": "(ionizációs energia − elektronaffinitás) / 2 alapján, a negatív elektronaffinitást nullának véve."
    }
   },
   {
    "q": {
     "en": "Which is more polarisable, caesium or helium, and why?",
     "hu": "Melyik polarizálhatóbb, a cézium vagy a hélium, és miért?"
    },
    "a": {
     "en": "Caesium: its single outer electron is far from the nucleus and loosely held. Helium's two electrons sit tight against the nucleus.",
     "hu": "A cézium: egyetlen külső elektronja messze van az atommagtól, és lazán kötődik. A hélium két elektronja szorosan az atommaghoz simul."
    }
   }
  ]
 },
 {
  "id": "nucleus",
  "lv": 4,
  "en": "The periodic table of the nucleus",
  "hu": "Az atommag periódusos rendszere",
  "pre": [
   "Decay chains"
  ],
  "steps": [
   {
    "h": "#lead&view=nuc&level=expert",
    "en": "The periodic table sorts atoms by their protons alone, because the electrons, and so the chemistry, follow from them. The chart of nuclides adds the neutrons: protons up, neutrons across, one square for each of the 3088 nuclei in this table (stable or with a measured half-life; about 250 more were known in 2020[1]). 251 of them are marked stable, which means that no half-life of theirs has been measured; some of them could in principle still decay[1]: the black squares (white in dark mode), which trace the valley of stability. Light stable nuclei have about as many neutrons as protons; heavy ones need more, because neutrons add to the strong force that holds the nucleus together without adding electric repulsion.[2] Lead-208 has 82 protons and 126 neutrons.",
    "hu": "A periódusos rendszer csak a protonok szerint rendezi az atomokat, mert az elektronok, és így a kémia, ezekből következnek. A nuklidtérkép a neutronokat is hozzáveszi: felfelé a protonok, vízszintesen a neutronok, egy négyzet a táblázat mind a 3088 atommagjának (ezek stabilak, vagy megmérték a felezési idejüket; 2020-ban további mintegy 250 volt ismert[1]). Közülük 251-et jelölünk stabilnak: ez azt jelenti, hogy felezési időt nem mértek rájuk, elvileg némelyikük még bomolhat[1]; ezek a fekete négyzetek (sötét módban fehérek), és ezek rajzolják ki a stabilitási völgyet. A könnyű stabil atommagokban nagyjából ugyanannyi neutron van, mint proton; a nehezekben több kell, mert a neutronok erősítik az atommagot összetartó erős kölcsönhatást, de elektromos taszítást nem okoznak.[2] Az ólom-208-ban 82 proton és 126 neutron van.",
    "src": [
     "https://www-nds.iaea.org/amdc/ame2020/NUBASE2020.pdf",
     "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability"
    ]
   },
   {
    "h": "#helium&view=nuc&level=expert",
    "en": "Electrons fill shells, and a full shell makes a noble gas. Protons and neutrons fill shells in the nucleus too, separately. The full shells come at the magic numbers 2, 8, 20, 28, 50, 82 and 126,[1] the dashed lines; Maria Goeppert Mayer and J. Hans D. Jensen explained them in 1949[2] and shared half of the 1963 Nobel Prize in Physics for it (the other half went to Eugene Wigner).[3] A nucleus magic in both protons and neutrons is doubly magic, the noble gas of nuclei: helium-4, oxygen-16, calcium-40 and -48, lead-208. Not all are stable, though: doubly magic nickel-56 has a half-life of about six days. As it decays to cobalt-56 and then iron-56, the energy released helps keep many supernovae bright for weeks.[4]",
    "hu": "Az elektronok héjakat töltenek fel, és a telített héj adja a nemesgázt. A protonok és a neutronok is héjakat töltenek fel az atommagban, egymástól külön. A telített héjak a 2, 8, 20, 28, 50, 82 és 126 mágikus számoknál vannak,[1] ezek a szaggatott vonalak; Maria Goeppert Mayer és J. Hans D. Jensen 1949-ben magyarázta meg őket,[2] és ezért megosztva megkapták az 1963-as fizikai Nobel-díj felét (a másik felét Wigner Jenő kapta).[3] Ha egy atommag protonszáma és neutronszáma is mágikus, kétszeresen mágikus: ez az atommagok nemesgáza, például a hélium-4, az oxigén-16, a kalcium-40 és -48, az ólom-208. Nem mind stabil azonban: a kétszeresen mágikus nikkel-56 felezési ideje nagyjából hat nap. Előbb kobalt-56, majd vas-56 keletkezik belőle, és a felszabaduló energia sok szupernóva fényét hetekig fenntartja.[4]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability",
     "https://www.nobelprize.org/prizes/physics/1963/mayer/facts/",
     "https://www.nobelprize.org/prizes/physics/1963/summary/",
     "https://arxiv.org/abs/astro-ph/0304112"
    ]
   },
   {
    "h": "#tin&view=iso&level=expert",
    "en": "Magic numbers show in the table too. Tin, with 50 protons, has ten stable isotopes, more than any other element.[1] Nothing beyond lead, with 82, is stable: even bismuth-209, long thought to be, turned out in 2003 to decay, extremely slowly.[2] Pairs matter as well: protons and neutrons are bound more tightly two by two, so elements with an even atomic number tend to have more stable isotopes[3] and are often more abundant than their odd neighbours.[4]",
    "hu": "A mágikus számok a táblázatban is megmutatkoznak. Az ónnak, amelyben 50 proton van, tíz stabil izotópja van, több, mint bármely más elemnek.[1] Az ólmon (82 proton) túl semmi sem stabil: 2003-ban a sokáig stabilnak hitt bizmut-209-ről is kiderült, hogy bomlik, csak rendkívül lassan.[2] A párok is számítanak: a protonok és a neutronok kettesével erősebben kötődnek, ezért a páros rendszámú elemeknek általában több stabil izotópjuk van,[3] és gyakran nagyobb mennyiségben fordulnak elő, mint páratlan szomszédaik.[4]",
    "sec": "iso",
    "src": [
     "https://www.lanl.gov/science-engineering/periodic-table/element/tin",
     "https://www.sciencenews.org/article/not-even-bismuth-209-lasts-forever",
     "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability",
     "https://www.oxfordreference.com/display/10.1093/oi/authority.20110803100245510"
    ]
   },
   {
    "h": "#view=scat&level=expert&question=17",
    "en": "How tightly a nucleus holds together, per nucleon, peaks near iron and nickel.[1] Fusing light nuclei moves up the curve from the left and releases energy, which is how stars shine; splitting uranium moves up from the right.[2] Fusion can power a star up to about the iron region; building much heavier nuclei by successive fusion no longer supplies net energy. Many heavy nuclei form instead by neutron capture in dying stars, supernovae and neutron-star mergers,[3] as the colours of cosmic origin show.",
    "hu": "Hogy egy atommag nukleononként mennyire erősen tart össze, az a vas és a nikkel táján tetőzik.[1] A könnyű atommagok egyesülése balról lép felfelé a görbén, és energiát szabadít fel: így ragyognak a csillagok; az urán hasadása jobbról lép felfelé.[2] A fúzió nagyjából a vas tájáig szolgáltathat energiát a csillagnak; sokkal nehezebb atommagok felépítése egymást követő fúziókkal már nem jár nettó energianyereséggel. Sok nehéz atommag ehelyett neutronbefogással keletkezik haldokló csillagokban, szupernóvákban és neutroncsillagok ütközésében,[3] ahogy a kozmikus eredet színei mutatják.",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-1-nuclear-structure-and-stability",
     "https://openstax.org/books/chemistry-2e/pages/21-4-transmutation-and-nuclear-energy",
     "https://doi.org/10.1098/rsta.2019.0301"
    ]
   },
   {
    "h": "#uranium&view=nuc&level=expert",
    "en": "Unstable nuclei decay towards the valley. On the chart, α decay moves two squares down and two to the left (two protons and two neutrons fewer); β⁻ decay moves one up and one to the left, as a neutron turns into a proton; β⁺ decay and electron capture move one down and one to the right.[1] Nuclei with too many neutrons, in blue, decay mainly by β⁻; those with too few, in red, by β⁺ or electron capture;[1] many heavy ones, in yellow, by α. Each square shows the main mode recorded here. Uranium-238 zigzags this way through fourteen steps to lead-206.[1]",
    "hu": "Az instabil atommagok a völgy felé bomlanak. A térképen az alfa-bomlás két négyzettel lefelé és kettővel balra visz (két protonnal és két neutronnal kevesebb); a béta-mínusz bomlás eggyel felfelé és eggyel balra, mert egy neutron protonná alakul; a béta-plusz bomlás és az elektronbefogás eggyel lefelé és eggyel jobbra.[1] A túl sok neutront tartalmazó atommagok, kékkel, főként béta-mínusz bomlással alakulnak át, a túl kevés neutronúak, pirossal, béta-plusz bomlással vagy elektronbefogással,[1] sok nehéz atommag, sárgával, alfa-bomlással. Minden négyzet az itt megadott fő bomlásmódot mutatja. Az urán-238 így cikcakkozik tizennégy lépésen át az ólom-206-ig.[1]",
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay"
    ]
   },
   {
    "h": "#oganesson&view=nuc&level=expert&colour=halflife",
    "en": "Coloured by half-life, the chart darkens towards the edges and at the top. Beyond lead, half-lives mostly shrink: oganesson-294, the heaviest nucleus made more than once, has a half-life of roughly 0.7 ms[1] (oganesson-295 may live longer, but its value is very uncertain[2]). Some models predict longer half-lives further on, near 114 to 126 protons and 184 neutrons, where closed shells might help: an island of stability. No one has reached it yet: it would need nuclei with more neutrons than we can make.[3]",
    "hu": "Felezési idő szerint színezve a térkép a szélek felé és a tetején sötétedik. Az ólmon túl a felezési idők többnyire csökkennek: a többször is előállított legnehezebb atommag, az oganeszon-294 felezési ideje nagyjából 0,7 ms[1] (az oganeszon-295 talán tovább él, de az értéke nagyon bizonytalan[2]). Egyes modellek ennél tovább, 114–126 proton és 184 neutron táján hosszabb felezési időket jósolnak, ahol a telített héjak segíthetnek: ez a stabilitás szigete. Még senki sem jutott el oda: ehhez több neutront tartalmazó atommagok kellenének, mint amilyeneket elő tudunk állítani.[3]",
    "src": [
     "https://www-nds.iaea.org/amdc/ame2020/NUBASE2020.pdf",
     "https://doi.org/10.1140/epja/i2016-16180-4",
     "https://arxiv.org/abs/1812.05805"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is helium-4 so stable?",
     "hu": "Miért olyan stabil a hélium-4?"
    },
    "a": {
     "en": "It is doubly magic: 2 protons and 2 neutrons each fill the first shell.",
     "hu": "Kétszeresen mágikus: a 2 proton és a 2 neutron is betölti az első héjat."
    }
   },
   {
    "q": {
     "en": "Why do heavy nuclei have more neutrons than protons?",
     "hu": "Miért van a nehéz atommagokban több neutron, mint proton?"
    },
    "a": {
     "en": "Neutrons add to the strong force without adding electric repulsion, which grows with every proton.",
     "hu": "A neutronok erősítik az erős kölcsönhatást, de nem növelik az elektromos taszítást, amely minden újabb protonnal nő."
    }
   },
   {
    "q": {
     "en": "In which direction does β⁻ decay move a nucleus on the chart?",
     "hu": "Merre mozdítja el a béta-mínusz bomlás az atommagot a térképen?"
    },
    "a": {
     "en": "One square up (one more proton) and one to the left (one neutron fewer).",
     "hu": "Egy négyzettel felfelé (eggyel több proton) és eggyel balra (eggyel kevesebb neutron)."
    }
   },
   {
    "q": {
     "en": "Why does steady, energy-producing fusion in stars stop near iron?",
     "hu": "Miért ér véget a csillagok tartós, energiatermelő fúziója a vas környékén?"
    },
    "a": {
     "en": "Beyond that region, building much heavier nuclei such as gold by fusion no longer releases energy overall. Gold forms by rapid neutron capture, for example in neutron-star mergers.",
     "hu": "Ezen túl a jóval nehezebb atommagok, például az arany felépítése fúzióval összességében már nem szabadít fel energiát. Az arany gyors neutronbefogással keletkezik, például neutroncsillagok ütközésében."
    }
   }
  ]
 },
 {
  "id": "phases",
  "lv": 4,
  "en": "Phase diagrams: a map of temperature and pressure",
  "hu": "Fázisdiagramok: a hőmérséklet és a nyomás térképe",
  "pre": [
   "Solid, liquid or gas",
   "How are the atoms of a crystal arranged?"
  ],
  "steps": [
   {
    "h": "#nitrogen&view=state&level=expert&dot=77:101325",
    "en": "A phase diagram is a map: temperature to the right, pressure upwards, and every area belongs to one phase. On a line two phases are in equilibrium with each other.[1] Tables of melting and boiling points walk along one level of this map, the dotted line of 1 atm. Follow it here for nitrogen: solid up to 63.2 K, liquid up to 77.4 K, and gas beyond. The pressure scale is logarithmic, because what matters is spread over many powers of ten. Move the dot with the sliders, or tap the figure: the text below it says what nitrogen is like there.",
    "hu": "A fázisdiagram egy térkép: jobbra a hőmérséklet, felfelé a nyomás nő, és minden terület egy-egy fázisé. A vonalakon két fázis van egyensúlyban egymással.[1] Az olvadás- és forráspontok táblázatai ennek a térképnek egyetlen szintjén járnak végig, az 1 atm pontozott vonalán. Kövesd a nitrogénnél: 63,2 K-ig szilárd, 77,4 K-ig folyékony, azon túl gáz. A nyomás skálája logaritmikus, mert az érdekes részek sok nagyságrenden oszlanak el. Mozgasd a pontot a csúszkákkal, vagy koppints az ábrára: az alatta lévő szöveg leírja, milyen ott a nitrogén.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams"
    ]
   },
   {
    "h": "#nitrogen&view=state&level=expert&dot=63.151:12520",
    "en": "Three lines meet at the triple point: here solid, liquid and gas exist side by side.[1] Gibbs’ phase rule tells why this is a single point. For one pure substance, 3 minus the number of phases in equilibrium gives how many quantities you can still choose freely. Inside an area there are two, temperature and pressure. On a line there is one: choose the temperature, and the pressure is settled. At the triple point there is none.[2] For nitrogen it lies at 63.15 K and 12.5 kPa, about an eighth of normal pressure. Below this pressure nitrogen has no liquid: the solid sublimes, turning straight into gas.",
    "hu": "A hármaspontban három vonal találkozik: itt a szilárd anyag, a folyadék és a gáz egymás mellett létezik.[1] Hogy ez miért egyetlen pont, azt a Gibbs-féle fázisszabály mondja meg. Egyetlen tiszta anyagnál 3-ból kivonva az egyensúlyban lévő fázisok számát megkapjuk, hány mennyiséget választhatunk még szabadon. Egy terület belsejében kettőt: a hőmérsékletet és a nyomást. Egy vonalon egyet: ha megválasztjuk a hőmérsékletet, a nyomás már adott. A hármaspontban egyet sem.[2] A nitrogéné 63,15 K-en és 12,5 kPa-on van, ez a normál nyomás nagyjából nyolcada. Ennél kisebb nyomáson a nitrogénnek nincs folyadéka: a szilárd anyag szublimál, vagyis egyenesen gázzá válik.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams",
     "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/The_Live_Textbook_of_Physical_Chemistry_(Peverati)/12%3A_Phase_Equilibrium/12.03%3A_PT_Phase_Diagrams"
    ]
   },
   {
    "h": "#chlorine&view=state&level=expert&dot=298:900000",
    "en": "The line between liquid and gas can be read in two ways. It gives the boiling point at each pressure; and at each temperature it gives the vapour pressure, the pressure of the gas that is in equilibrium with its liquid.[1] Chlorine is a gas in a room, but at 25 °C a pressure of about 0.77 MPa, not quite eight times the normal, makes it liquid. This is how this poisonous gas is transported: as a liquid in steel cylinders.[2] While there is any liquid left in the cylinder, the gauge shows the same pressure at the same temperature, however much has been used.",
    "hu": "A folyadék és a gáz közötti vonalat kétféleképpen olvashatjuk. Megadja minden nyomáshoz a forráspontot, és minden hőmérséklethez a gőznyomást, vagyis a folyadékával egyensúlyban lévő gáz nyomását.[1] A klór egy szobában gáz, de 25 °C-on nagyjából 0,77 MPa, a normál nyomás nem egészen nyolcszorosa már cseppfolyósítja. Így szállítják ezt a mérgező gázt: folyadékként, acélpalackban.[2] Amíg marad folyadék a palackban, a nyomásmérő azonos hőmérsékleten ugyanannyit mutat, akármennyi fogyott már belőle.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams",
     "https://cdc.gov/niosh/ershdb/emergencyresponsecard_29750024.html"
    ]
   },
   {
    "h": "#argon&view=state&level=expert&dot=88:50000000",
    "en": "Why is the melting line so steep? The Clapeyron equation gives the slope of every line: dp/dT = ΔH/(T·ΔV), the heat of the change divided by the temperature and by the change of volume. Evaporation makes the volume grow enormously, so a small change of pressure already shifts the boiling point. Melting hardly changes the volume, so it takes a huge pressure to shift the melting point.[1] Argon melts at 83.8 K under 1 atm; under 100 MPa, a thousand times as much, at 107 K. Most solids are denser than their liquid, so pressure favours the solid, and the line leans to the right. Water is the well-known exception: its ice is less dense, and pressure lowers its melting point.[2] Some elements do the same.",
    "hu": "Miért ilyen meredek az olvadás vonala? Minden vonal meredekségét a Clapeyron-egyenlet adja meg: dp/dT = ΔH/(T·ΔV), azaz az átalakulás hője osztva a hőmérséklettel és a térfogat változásával. Párolgáskor a térfogat óriásira nő, ezért már kis nyomásváltozás is eltolja a forráspontot. Olvadáskor a térfogat alig változik, ezért az olvadáspont eltolásához hatalmas nyomás kell.[1] Az argon 1 atm nyomáson 83,8 K-en olvad, ennek ezerszeresén, 100 MPa-on 107 K-en. A legtöbb szilárd anyag sűrűbb a folyadékánál, ezért a nyomás a szilárd fázisnak kedvez, és a vonal jobbra dől. Az ismert kivétel a víz: jege kisebb sűrűségű, és olvadáspontját a nyomás csökkenti.[2] Van néhány elem is, amely így viselkedik.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/The_Live_Textbook_of_Physical_Chemistry_(Peverati)/12%3A_Phase_Equilibrium/12.03%3A_PT_Phase_Diagrams",
     "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams"
    ]
   },
   {
    "h": "#gallium&view=state&level=expert&dot=298:101325",
    "en": "Gallium is such an element. In most metals the atoms of the solid are packed closely, and melting loosens them. The crystal of gallium is an open one: each atom has a single near neighbour, held by a partly covalent bond, and six others further away. When it melts, this order collapses, each atom gets about eleven neighbours, and the liquid is some 3% denser than the solid.[1] So ΔV is negative in the Clapeyron equation, and the line leans to the left: the melting point falls from 303 K to about 277 K at 1.24 GPa. Above that another, denser crystal form melts.[2] Our diagram ends at 10 atm, where the shift is only about 0.02 K, so the line looks vertical.",
    "hu": "Ilyen elem a gallium. A legtöbb fém atomjai szilárd állapotban szorosan illeszkednek, és az olvadás lazít rajtuk. A gallium kristálya viszont laza szerkezetű: minden atomnak egyetlen közeli szomszédja van, amelyhez részben kovalens kötés fűzi, és hat távolabbi. Olvadáskor ez a rend összeomlik, minden atom körül nagyjából tizenegy szomszéd lesz, és a folyadék mintegy 3%-kal sűrűbb a szilárd anyagnál.[1] A Clapeyron-egyenletben tehát ΔV negatív, és a vonal balra dől: az olvadáspont 303 K-ről 1,24 GPa-ig nagyjából 277 K-re csökken. Efölött már egy másik, sűrűbb kristályforma olvad meg.[2] A mi ábránk 10 atm-ig tart, ott az eltolódás csak 0,02 K körüli, ezért látszik a vonal függőlegesnek.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10461300/",
     "https://link.springer.com/10.1134/S1063776108110125"
    ]
   },
   {
    "h": "#xenon&view=state&level=expert&dot=289.733:5841900",
    "en": "The line between liquid and gas ends at the critical point. Towards it the liquid gets thinner and the vapour denser, until the boundary between them disappears; beyond it lies the supercritical fluid. Above the critical temperature no pressure can liquefy a gas.[1] For xenon this is 289.7 K, just 16.6 °C: under pressure xenon is liquid in a cool cellar but not in a warm room. Nitrogen’s is 126 K, so a nitrogen cylinder at room temperature never holds liquid. There is also a way round the point: if you first warm, then compress and then cool, gas becomes liquid without ever crossing a line.",
    "hu": "A folyadék és a gáz közötti vonal a kritikus pontban véget ér. Felé haladva a folyadék egyre ritkább, a gőz egyre sűrűbb, míg a határ el nem tűnik közöttük; azon túl a szuperkritikus fluidum következik. A kritikus hőmérséklet fölött egy gázt semekkora nyomás nem cseppfolyósít.[1] A xenonnál ez 289,7 K, mindössze 16,6 °C: nyomás alatt a xenon egy hűvös pincében folyékony, egy meleg szobában nem. A nitrogéné 126 K, ezért egy szobahőmérsékletű nitrogénpalackban sosincs folyadék. A pontot meg is lehet kerülni: ha a gázt előbb melegítjük, aztán összenyomjuk, végül lehűtjük, úgy lesz belőle folyadék, hogy közben egyetlen vonalat sem lépünk át.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams"
    ]
   },
   {
    "h": "#carbon&view=state&level=expert&dot=1600:6000000000",
    "en": "Two solid forms can have a line between them too. At 1600 K diamond is the stable form of carbon above about 5.3 GPa, some 52,000 times normal pressure.[1] Go down to 1 atm, and a diamond lies in the area of graphite. It does not change, because the rearrangement of its bonds is immeasurably slow at room temperature: diamond is metastable. A phase diagram says which form is stable, never how fast the change goes. In the making of diamonds molten iron, cobalt or nickel helps: it dissolves the carbon and lets it crystallise as diamond at 5–6 GPa and at least 1300 °C.[2]",
    "hu": "Két szilárd módosulat között is húzódhat vonal. 1600 K-en nagyjából 5,3 GPa fölött, a normál nyomás mintegy 52 000-szeresén a gyémánt a szén stabil formája.[1] Menj le 1 atm-re, és a gyémánt a grafit területére kerül. Mégsem alakul át, mert szobahőmérsékleten a kötései mérhetetlenül lassan rendeződnek át: a gyémánt metastabil. A fázisdiagram azt mondja meg, melyik forma stabil, azt sosem, hogy milyen gyors az átalakulás. A gyémántgyártásban olvadt vas, kobalt vagy nikkel segít: feloldja a szenet, amely 5–6 GPa-on és legalább 1300 °C-on gyémántként kristályosodik ki belőle.[2]",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://doi.org/10.1029/JB081i014p02467",
     "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/10556211"
    ]
   },
   {
    "h": "#helium&view=state&level=expert&dot=1.8:101325",
    "en": "In the coldest corner of the map we expect a solid. Helium is different. Its atoms hardly attract one another, and being light they keep moving even close to absolute zero, as quantum mechanics demands. So at normal pressure it stays liquid however cold it is; the solid needs more than 25 bar.[1,2] Instead it has two liquids. On cooling through the λ line, at about 2.17 K, it becomes superfluid helium II, which flows through the finest channels as if it had no viscosity.[3] No point of this map belongs to solid, liquid and gas together. Below the diagram you can read more about it.",
    "hu": "A térkép leghidegebb sarkában szilárd anyagot várnánk. A hélium más. Atomjai alig vonzzák egymást, és mivel könnyűek, a kvantummechanika szerint az abszolút nulla közelében is mozgásban maradnak. Ezért normál nyomáson akármilyen hidegben folyékony marad; a szilárd héliumhoz több mint 25 bar kell.[1,2] Van viszont két folyadéka. A λ-vonalon áthűtve, nagyjából 2,17 K-en szuperfolyékony hélium II lesz belőle, amely a legszűkebb csatornákon is úgy folyik át, mintha nem volna viszkozitása.[3] Ezen a térképen nincs olyan pont, amely egyszerre a szilárd anyagé, a folyadéké és a gázé. Az ábra alatt többet is olvashatsz róla.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://arxiv.org/pdf/1605.09580",
     "https://uebungen.physik.uni-heidelberg.de/c/image/d/vorlesung/20221/1528/material/LT2022_01.pdf",
     "https://phys.libretexts.org/Courses/Prince_Georges_Community_College/General_Physics_I:_Classical_Mechanics/52:_Fluid_Dynamics/52.11:_Superfluids"
    ]
   },
   {
    "h": "#tungsten&view=state&level=expert&dot=2500:101325",
    "en": "Metals evaporate too, even as solids. At 2500 K tungsten is solid and its vapour pressure is only about 8 µPa. Yet in a light bulb atoms keep leaving the hot filament and slowly blacken the glass; a filling of argon or nitrogen holds them back.[1] The vapour pressure of zinc is already about 11 Pa at 400 °C, more than a million times as much, though tungsten was some 1800 degrees hotter. Zinc, cadmium and magnesium therefore count among the metals with a high vapour pressure, which matters in vacuum equipment.[2] On our figures a solid line follows equations fitted to measurements; a dashed one is interpolated up to the boiling point.",
    "hu": "A fémek is párolognak, még szilárdan is. A volfrám 2500 K-en szilárd, és a gőznyomása csak nagyjából 8 µPa. Egy izzólámpában mégis folyton távoznak atomok a forró izzószálról, és lassan megfeketítik az üveget; az argon- vagy nitrogéntöltés ezt fékezi.[1] A cink gőznyomása már 400 °C-on 11 Pa körül van, több mint egymilliószor ekkora, pedig a volfrám nagyjából 1800 fokkal forróbb volt. A cink, a kadmium és a magnézium ezért a nagy gőznyomású fémek közé számít, ami vákuumberendezésekben fontos.[2] Az ábráinkon a folytonos vonal mérésekre illesztett egyenletet követ, a szaggatottat a forráspontig interpoláltuk.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5432408",
     "https://www.cnfusers.cornell.edu/samples/high_vapor"
    ]
   },
   {
    "h": "#iron&view=state&level=expert&dot=6000:340000000000",
    "en": "Iron takes the map furthest, almost to the centre of the Earth. At normal pressure it is body-centred α up to 1185 K, face-centred γ up to 1667 K, body-centred again as δ, and it melts at 1811 K.[1] Under high pressure a fourth form appears, the densely packed ε. Pressure also raises the melting point: at 330 GPa, at the edge of the inner core, the measured curve extrapolates to about 6230 K, give or take 500.[2] That is why the inner core can be solid, while the outer core around it, under less pressure, is liquid.[3]",
    "hu": "A legmesszebbre a vas térképe vezet, szinte a Föld közepéig. Normál nyomáson 1185 K-ig tércentrált α, 1667 K-ig lapcentrált γ, aztán újra tércentrált δ, és 1811 K-en olvad meg.[1] Nagy nyomáson megjelenik a negyedik forma, a szoros illeszkedésű ε. A nyomás az olvadáspontot is emeli: 330 GPa-on, a belső mag határán a mért görbe meghosszabbítása 6230 K körüli értéket ad, 500 K bizonytalansággal.[2] Ezért lehet szilárd a belső mag, miközben a körülötte lévő, kisebb nyomású külső mag folyékony.[3]",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC5338021/",
     "https://igppweb.ucsd.edu/~guy/sio224/anzellini_2013.pdf",
     "https://physics.aps.org/articles/pdf/10.1103/Physics.17.s139"
    ]
   },
   {
    "h": "#iron&view=state&level=expert&dot=500:10000000000",
    "en": "Between α and ε the map shows a band instead of a line. Squeezed at room temperature, α changed to ε from 14.9 GPa on, while on release ε began to change back at 12 GPa.[1] This lag is called hysteresis: in the band the form that we find depends on the past of the sample. The dotted frames mark triple points on which the sources disagree. Grey stripes, on other maps, mean that our curves do not reach there, and we do not guess. A phase diagram is only as good as the measurements behind it.",
    "hu": "Az α és az ε között a térkép vonal helyett sávot mutat. Szobahőmérsékleten összenyomva az α 14,9 GPa-tól kezdett ε-ná alakulni, a nyomás csökkentésekor viszont az ε csak 12 GPa-nál kezdett visszaalakulni.[1] Ezt a késést hiszterézisnek hívják: a sávban a minta előélete dönti el, melyik formát találjuk. A pontozott keretek olyan hármaspontokat jelölnek, amelyekről a források eltérő értéket adnak. A többi térképen a szürke csíkozás azt jelenti, hogy odáig nem érnek el a görbéink, és nem találgatunk. Egy fázisdiagram csak annyira jó, amennyire a mögötte álló mérések.",
    "sec": "phx",
    "side": 1,
    "src": [
     "https://www.researchgate.net/publication/277898152_Mechanism_of_the_a-e_Phase_transformation_in_iron"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "A vessel of liquid nitrogen is connected to a vacuum pump. The nitrogen boils and gets colder. What happens when the pressure falls to 12.5 kPa?",
     "hu": "Folyékony nitrogént tartalmazó edényt vákuumszivattyúra kötünk. A nitrogén forr, és egyre hidegebb lesz. Mi történik, amikor a nyomás 12,5 kPa-ra csökken?"
    },
    "a": {
     "en": "It reaches the triple point at 63.15 K and begins to freeze while it is still boiling.",
     "hu": "Eléri a 63,15 K-es hármaspontot, és forrás közben elkezd megfagyni."
    }
   },
   {
    "q": {
     "en": "Why can a chlorine cylinder hold liquid at room temperature, while a nitrogen cylinder cannot?",
     "hu": "Miért lehet szobahőmérsékleten folyadék egy klórpalackban, egy nitrogénpalackban pedig miért nem?"
    },
    "a": {
     "en": "The critical temperature of chlorine, 417 K, is above room temperature; that of nitrogen, 126 K, is far below it.",
     "hu": "A klór kritikus hőmérséklete, 417 K, a szobahőmérséklet fölött van, a nitrogéné, 126 K, messze alatta."
    }
   },
   {
    "q": {
     "en": "How many phases of one pure element can be in equilibrium at the same time at most?",
     "hu": "Egyetlen tiszta elemnek legfeljebb hány fázisa lehet egyszerre egyensúlyban?"
    },
    "a": {
     "en": "Three. With a fourth, the phase rule would give a negative number of free choices.",
     "hu": "Három. Negyedik fázisnál a fázisszabály már negatív számú szabad választást adna."
    }
   },
   {
    "q": {
     "en": "By the phase diagram graphite is the stable form of carbon at 1 atm. Why do diamonds last?",
     "hu": "A fázisdiagram szerint 1 atm nyomáson a grafit a szén stabil formája. Miért maradnak meg mégis a gyémántok?"
    },
    "a": {
     "en": "Because the change is immeasurably slow at room temperature. The diagram tells what is stable, not how fast it forms.",
     "hu": "Mert az átalakulás szobahőmérsékleten mérhetetlenül lassú. A diagram azt mondja meg, mi stabil, nem azt, hogy milyen gyorsan alakul ki."
    }
   },
   {
    "q": {
     "en": "Why does helium not freeze at normal pressure?",
     "hu": "Miért nem fagy meg a hélium normál nyomáson?"
    },
    "a": {
     "en": "Its atoms attract each other very weakly and, being light, keep moving even close to absolute zero. Only more than 25 bar makes them settle into a solid.",
     "hu": "Atomjai nagyon gyengén vonzzák egymást, és mivel könnyűek, az abszolút nulla közelében is mozgásban maradnak. Csak 25 barnál nagyobb nyomáson állnak össze szilárd anyaggá."
    }
   }
  ]
 },
 {
  "id": "uncertain",
  "lv": 4,
  "en": "How sure are we? Uncertainty in the data",
  "hu": "Mennyire biztos? Az adatok bizonytalansága",
  "pre": [
   "One element, many forms",
   "Isotopes and radioactivity"
  ],
  "steps": [
   {
    "h": "#gallium&view=mp&level=expert",
    "en": "Every measured number is a best estimate with a margin around it, though a tile has no room to show the margin. This tour asks how wide the margins are and what causes them. Start with one of the best-known values here. Gallium melts at 29.7646 °C. The melt settles at that temperature so reliably that the International Temperature Scale of 1990 uses it as a fixed point:[1] thermometers are checked against gallium, not the other way round.",
    "hu": "Minden mért szám a legjobb becslés, amelyhez hibahatár tartozik, csak a csempén ez nem fér el. Ez a túra azt nézi meg, mekkorák ezek a hibahatárok, és mi okozza őket. Kezdjük az egyik legpontosabban ismert értékkel! A gallium 29,7646 °C-on olvad. Az olvadék olyan megbízhatóan áll be erre a hőmérsékletre, hogy az 1990-es Nemzetközi Hőmérsékleti Skála (ITS-90) rögzített pontként használja:[1] a hőmérőket ellenőrzik a galliummal, nem pedig fordítva.",
    "src": [
     "https://tsapps.nist.gov/srmext/certificates/8174.pdf"
    ]
   },
   {
    "h": "#gallium&view=bp&level=expert",
    "en": "Now the boiling point of the same element. NIST's JANAF tables give 2477 K,[1] the CRC Handbook 2502 K, the value on this tile, and Zhang and co-workers (2011) 2673 K:[2] a spread of almost 200 degrees, about 8%. JANAF's value is for 1 bar and not 1 atm, but that explains only about 3 degrees. The main cause is extrapolation. One careful study, for example, measured the vapour pressure of gallium between about 1170 and 1600 K; the temperature at which it reaches 1 atm is then calculated, some 900 degrees further up. Chemistry interferes too: hot gallium reacts with quartz vessels and gives off Ga₂O vapour, so some early pressures came out too high.[3] We show the CRC value because the measured pressures point to about 2500 K.",
    "hu": "Most nézzük ugyanennek az elemnek a forráspontját! A NIST JANAF-táblázata 2477 K-t ad meg,[1] a CRC-kézikönyv 2502 K-t (ez áll a csempén), Zhang és munkatársai (2011) 2673 K-t:[2] az eltérés majdnem 200 fok, nagyjából 8%. A JANAF értéke 1 bar nyomásra szól, nem 1 atm-ra, de ez csak kb. 3 fokot magyaráz. A fő ok az extrapoláció. Egy gondos vizsgálat például körülbelül 1170 és 1600 K között mérte meg a gallium gőznyomását; azt, hogy hol éri el az 1 atm-t, ebből számolják ki, mintegy 900 fokkal feljebb. A kémia is közbeszól: a forró gallium reagál a kvarcedénnyel, és Ga₂O-gőz keletkezik, ezért néhány korai mérés túl nagy nyomást adott.[3] Azért a CRC értékét mutatjuk, mert a mért nyomásokból kb. 2500 K adódik.",
    "src": [
     "https://janaf.nist.gov/tables/Ga-001.html",
     "https://doi.org/10.1021/je1011086",
     "https://escholarship.org/content/qt5wb8r1r3/qt5wb8r1r3_noSplash_d11701ccc6a6865b5c2bc1e88c812b6f.pdf"
    ]
   },
   {
    "h": "#tungsten&view=bp&level=expert",
    "en": "Surely tungsten is better known? Its melting point is: 3687 K, with an uncertainty of only about 7 K, or 0.2%,[1] although many tables still print 3695 K. Its boiling point is not: the CRC Handbook has 5828 K, Zhang and co-workers 6203 K,[2] a gap of 375 degrees, wider than for gallium. The tile shows the second value. No vessel stays solid at such temperatures, so this value too is worked out from measurements made far below. A number printed to four digits is not automatically known to four digits.",
    "hu": "A volfrámot biztosan jobban ismerjük? Az olvadáspontját igen: 3687 K, mindössze kb. 7 K, vagyis 0,2% bizonytalansággal,[1] bár sok táblázatban még 3695 K áll. A forráspontját nem: a CRC-kézikönyvben 5828 K, Zhang és munkatársainál 6203 K szerepel,[2] a különbség 375 fok, nagyobb, mint a galliumnál. A csempén a második érték áll. Ilyen hőmérsékleten semmilyen edény nem marad szilárd, ezért ezt az értéket is jóval hidegebben végzett mérésekből számolják ki. Attól, hogy egy számot négy jegyre írnak ki, még nem ismerjük négy jegyre.",
    "src": [
     "https://www.researchgate.net/publication/44062540_Recommended_Values_of_Temperature_on_the_International_Temperature_Scale_of_1990_for_a_Selected_Set_of_Secondary_Reference_Points",
     "https://doi.org/10.1021/je1011086"
    ]
   },
   {
    "h": "#plutonium&view=tc&level=expert",
    "en": "Good tables state their margins. In the source of this view, the uncertainty is about 2% for silver, 15% for many lanthanides and 25% for plutonium;[1] the striped tiles are rough estimates, good to about 50%. How well heat flows depends on the sample: impurities, tiny cracks and the direction of the crystal all count, and pure samples of radioactive metals are small and rare. So copper and gold (401 and 317) really differ, but praseodymium and samarium (12.5 and 13.3) may not.",
    "hu": "A jó táblázatok a hibahatárt is megadják. Ennek a nézetnek a forrásában a bizonytalanság az ezüstnél kb. 2%, sok lantanoidánál 15%, a plutóniumnál 25%;[1] a csíkos csempék durva becslések, ezek nagyjából 50%-ra jók. A hővezetés a mintától is függ: számít a szennyezés, az apró repedések és a kristály iránya, a radioaktív fémekből pedig kevés és kicsi a tiszta minta. A réz és az arany értéke (401 és 317) tehát valóban különbözik, a prazeodímiumé és a szamáriumé (12,5 és 13,3) viszont talán nem.",
    "src": [
     "https://srd.nist.gov/jpcrdreprint/1.3253100.pdf"
    ]
   },
   {
    "h": "#phosphorus&view=dens&level=expert",
    "en": "Sometimes the question is which substance was measured. Even everyday allotropes leave gaps. The density of red phosphorus is quoted from about 2.2 to 2.34 g/cm³, because its structure depends on how it was made. Heat flows about 300 times better along the layers of well-ordered graphite than across them.[1] For rhombic and monoclinic sulfur the melting points lie several degrees apart, and one form turns into the other during the measurement. For the thermal conductivity of grey tin we found no measured value at all. A number is complete only together with the form, the sample and the conditions.",
    "hu": "Van, amikor az a kérdés, hogy melyik anyagot mérték meg. Még a hétköznapi allotrópoknál is maradnak hézagok. A vörösfoszfor sűrűségére kb. 2,2 és 2,34 g/cm³ közötti értékeket közölnek, mert a szerkezete attól függ, hogyan készült. A jól rendezett grafitban a hő a rétegek mentén nagyjából 300-szor jobban terjed, mint rájuk merőlegesen.[1] A rombos és a monoklin kén olvadáspontja több fokkal eltér, és mérés közben az egyik átalakul a másikká. A szürke ón hővezetésére egyáltalán nem találtunk mért értéket. Egy szám csak a módosulattal, a mintával és a körülményekkel együtt teljes.",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC10301785/"
    ]
   },
   {
    "h": "#lithium&view=mass&level=expert",
    "en": "Here the instruments are excellent, and the material itself varies. The mass of a single lithium isotope is known to about nine digits, yet the relative atomic mass of lithium is officially a range, 6.938 to 6.997. In natural samples the proportions of lithium-6 and lithium-7 differ little, and the value stays between about 6.939 and 6.944. The range is so wide because lithium on sale may have had part of its lithium-6 removed: that isotope is used in nuclear technology.[1] A better balance would not narrow this range. Fluorine has only one natural isotope, so its value is known to a few parts in ten billion: 18.998403162.[2]",
    "hu": "Itt a műszerek kiválóak, maga az anyag változatos. Egy-egy lítiumizotóp tömegét nagyjából kilenc jegyre ismerjük, a lítium relatív atomtömege mégis hivatalosan egy tartomány, 6,938–6,997. A természetes mintákban a lítium-6 és a lítium-7 aránya csak kissé tér el, az érték nagyjából 6,939 és 6,944 között marad. A tartomány azért ilyen széles, mert a kereskedelemben kapható lítiumból kivonhatták a lítium-6 egy részét: ezt az izotópot a nukleáris technikában használják.[1] Ezt a tartományt pontosabb mérleg sem szűkítené. A fluornak csak egy természetes izotópja van, ezért az ő értékét néhány tízmilliárdod pontossággal ismerjük: 18,998403162.[2]",
    "src": [
     "https://ciaaw.org/lithium.htm",
     "https://ciaaw.org/fluorine.htm"
    ]
   },
   {
    "h": "#hydrogen&view=en&level=expert",
    "en": "Electronegativity sounds simple: how strongly an atom pulls shared electrons. But it is not a quantity you can read off an instrument; it is defined by a calculation, and there are several. Pauling worked from bond energies and gave hydrogen 2.1; Allred repeated this in 1961 with better data[1] and got 2.20, the value shown here.[2] Allen's scale, from the energies of the outer electrons, gives 2.30.[2] Mulliken's is half the sum of ionisation energy and electron affinity: 7.18 eV for hydrogen (see Quantum, Calculation in the panel), or about 2.85 when a textbook formula converts it to Pauling's scale;[3] other conversion formulas give other numbers.[2] None of these is a mistake. Compare values only within one scale.",
    "hu": "Az elektronegativitás egyszerűnek hangzik: milyen erősen vonzza az atom a közös elektronokat. Csakhogy ezt nem lehet műszerről leolvasni: egy számítás határozza meg, és ilyen számításból több is van. Pauling a kötési energiákból indult ki, és a hidrogénnek 2,1-et adott; Allred 1961-ben jobb adatokkal megismételte,[1] és 2,20-at kapott, ez áll itt.[2] Allen skálája, amely a külső elektronok energiájára épül, 2,30-at ad.[2] Mullikené az ionizációs energia és az elektronaffinitás összegének a fele: a hidrogénre 7,18 eV (a panelen: Kvantum, Számítás), egy tankönyvi képlettel Pauling skálájára átszámolva kb. 2,85;[3] más átszámító képletek más számot adnak.[2] Egyik sem hiba. Csak azonos skálán belül hasonlíts össze értékeket!",
    "src": [
     "https://ri.conicet.gov.ar/bitstream/handle/11336/77420/CONICET_Digital_Nro.dfa66314-22e8-4558-896d-cd12631d4169_A.pdf?sequence=2&isAllowed=n",
     "https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Atomic_and_Molecular_Properties/A2:_Electronegativity_Values",
     "https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Map%3A_Inorganic_Chemistry_(Housecroft)/02%3A_Basic_Concepts-_Molecules/2.05%3A_Electronegativity_Values/2.5B%3A_Mulliken_Electronegativity_Values"
    ]
   },
   {
    "h": "#radon&view=look&t=205&level=expert",
    "en": "Some values are old because the substance fights back. What we know of liquid and solid radon goes back mostly to about 1909, when Whytlaw-Gray and Ramsay worked with roughly 0.1 mm³ of the gas, about a microgram.[1] They described a clear liquid that glowed and a solid whose glow turned from yellow to orange-red on cooling. Half of any sample is gone in 3.8 days. One gram with its decay products would give off about 20 kilowatts by our estimate, enough to boil itself away, and their gamma rays would soon ruin a nearby camera. So the density of the liquid is quoted as 4.4[2] or as 5.7 g/cm³, and the crystal structure is only predicted.",
    "hu": "Van olyan érték, amely azért régi, mert maga az anyag áll ellen. Amit a folyékony és a szilárd radonról tudunk, többnyire 1909 körülről való: Whytlaw-Gray és Ramsay nagyjából 0,1 mm³ gázzal, körülbelül egy mikrogrammal dolgozott.[1] Átlátszó, világító folyadékot írtak le, és szilárd anyagot, amelynek fénye hűtéskor sárgából narancsvörösbe váltott. A radon fele 3,8 nap alatt elbomlik. Egy gramm a bomlástermékeivel együtt becslésünk szerint kb. 20 kilowattot adna le, ettől elforrna, a gamma-sugárzás pedig hamar tönkretenné a közeli kamerát. A folyadék sűrűségére ezért 4,4[2] és 5,7 g/cm³ is olvasható, a kristályszerkezetét pedig csak számításból ismerjük.",
    "src": [
     "https://zenodo.org/records/1529110",
     "https://pubchem.ncbi.nlm.nih.gov/compound/Radon"
    ]
   },
   {
    "h": "#lawrencium&view=ie&level=expert",
    "en": "Rare does not always mean uncertain. A property of a single atom can be measured on single atoms. The ionisation energy of lawrencium was measured in 2015 with atoms that have a half-life of 27 seconds: 4.96 eV, good to about 0.08 eV, or 1.6%.[1] For astatine, which no one has seen as a solid piece, lasers gave 9.31751 eV in 2013, with an uncertainty of only 0.00008 eV, about one part in a hundred thousand.[2]",
    "hu": "Ami ritka, az nem mindig bizonytalan. Egyetlen atom tulajdonságát egyes atomokon is meg lehet mérni. A laurencium ionizációs energiáját 2015-ben 27 másodperc felezési idejű atomokkal mérték meg: 4,96 eV, kb. 0,08 eV, vagyis 1,6% bizonytalansággal.[1] Az asztáciumra, amelyet szilárd darabban még senki sem látott, lézerekkel 9,31751 eV-ot kaptak 2013-ban, mindössze 0,00008 eV, azaz nagyjából százezred rész bizonytalansággal.[2]",
    "src": [
     "https://doi.org/10.1038/nature14342",
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC3674244"
    ]
   },
   {
    "h": "#copernicium&view=state&t=298&level=expert",
    "en": "A boiling point, a density or a colour is different: it belongs to a huge number of atoms together, and nobody has ever had that much copernicium. Its few atoms were led over gold, and from how firmly they stuck, a boiling point was estimated: 357 K, but anywhere from about 250 to 470 K fits.[1] A computer simulation of 2019 gives a melting point of 283 ± 11 K and a boiling point of 340 ± 10 K,[1] so a liquid at room temperature, but those small margins do not count what the method itself may miss. The experiment alone cannot tell, so this page shows the state as unknown. For the heaviest elements, the bulk properties in tables are estimates at best.",
    "hu": "A forráspont, a sűrűség vagy a szín más: ezek rengeteg atom közös tulajdonságai, és ennyi koperníciuma még soha senkinek nem volt. Néhány atomját arany fölött vezették el, és abból, hogy milyen erősen tapadtak meg, megbecsülték a forráspontot: 357 K, de kb. 250 és 470 K között bármi belefér.[1] Egy 2019-es számítógépes szimuláció 283 ± 11 K olvadáspontot és 340 ± 10 K forráspontot ad,[1] vagyis szobahőmérsékleten folyadékot, de ezekben a szűk hibahatárokban nincs benne, amit maga a módszer hagy figyelmen kívül. A kísérlet egyedül nem dönti el, ezért az oldal ismeretlennek mutatja a halmazállapotot. A legnehezebb elemek táblázatokban álló anyagi tulajdonságai legfeljebb becslések.",
    "src": [
     "https://pmc.ncbi.nlm.nih.gov/articles/PMC6916354/"
    ]
   },
   {
    "h": "#view=bp&level=expert",
    "en": "So before trusting a digit, ask where the doubt comes from: the instrument, an extrapolation, the sample, nature's own variety, the definition, or simply too few atoms. Only the first shrinks with a better instrument alone. Then ask three things of any table: which form and conditions, which source, and what margin. If two values differ by less than their margins, do not build a trend on the difference. This page marks estimates with a question mark, stripes or hollow dots, and lists where its values come from under About this page.",
    "hu": "Mielőtt tehát megbíznál egy számjegyben, kérdezd meg, honnan jön a kétely: a műszerből, az extrapolációból, a mintából, a természet változatosságából, a meghatározásból, vagy egyszerűen abból, hogy túl kevés az atom. Pusztán jobb műszerrel csak az első csökken. Utána három dolgot kérdezz bármelyik táblázattól: melyik módosulatra és milyen körülményekre szól, mi a forrása, és mekkora a hibahatára. Ha két érték kisebb mértékben tér el, mint a hibahatáruk, ne építs trendet a különbségre! Ez az oldal kérdőjellel, csíkozással vagy üres karikával jelöli a becsléseket, az értékek forrásait pedig a lap alján, az oldalról szóló részben sorolja fel."
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Why is tungsten's melting point known far better than its boiling point?",
     "hu": "Miért ismerjük a volfrám olvadáspontját sokkal jobban, mint a forráspontját?"
    },
    "a": {
     "en": "Melting can be observed directly. The boiling point is calculated from vapour pressures measured at much lower temperatures, and small errors grow over such a long extrapolation.",
     "hu": "Az olvadás közvetlenül megfigyelhető. A forráspontot jóval alacsonyabb hőmérsékleten mért gőznyomásokból számolják ki, és ilyen hosszú extrapoláció során a kis hibák megnőnek."
    }
   },
   {
    "q": {
     "en": "One book gives hydrogen an electronegativity of 2.1, another 2.20. Which one is wrong?",
     "hu": "Az egyik könyvben a hidrogén elektronegativitása 2,1, a másikban 2,20. Melyik a hibás?"
    },
    "a": {
     "en": "Neither. 2.1 is Pauling's original value; 2.20 is Allred's revision of the same scale from 1961, with better bond energies. Other definitions give other numbers again.",
     "hu": "Egyik sem. A 2,1 Pauling eredeti értéke; a 2,20 ugyanennek a skálának az 1961-es, Allred-féle felülvizsgálata, jobb kötési energiákkal. Más meghatározások megint más számot adnak."
    }
   },
   {
    "q": {
     "en": "Would a more precise instrument give lithium a single, sharper relative atomic mass?",
     "hu": "Adna-e egy pontosabb műszer egyetlen, élesebb relatív atomtömeget a lítiumnak?"
    },
    "a": {
     "en": "Only for one particular sample. The official range reflects real differences in the isotope mixture from sample to sample.",
     "hu": "Csak egy adott mintára. A hivatalos tartomány azt tükrözi, hogy az izotópok aránya valóban mintáról mintára változik."
    }
   },
   {
    "q": {
     "en": "Why can we measure the ionisation energy of lawrencium but only estimate the boiling point of copernicium?",
     "hu": "Miért tudjuk megmérni a laurencium ionizációs energiáját, a kopernícium forráspontját viszont csak megbecsülni?"
    },
    "a": {
     "en": "Ionisation energy belongs to a single atom, so a few atoms, one at a time, are enough. A boiling point belongs to a liquid made of very many atoms, and that much copernicium has never been made.",
     "hu": "Az ionizációs energia egyetlen atom tulajdonsága, ezért elég hozzá néhány atom, egyesével. A forráspont nagyon sok atomból álló folyadéké, és ennyi koperníciumot még sosem állítottak elő."
    }
   },
   {
    "q": {
     "en": "How would you write down the boiling point of gallium honestly?",
     "hu": "Hogyan írnád le őszintén a gallium forráspontját?"
    },
    "a": {
     "en": "With its spread or its source: for example “about 2480 to 2670 K, depending on the source”, or “2502 K (CRC Handbook)”. “2502 K” alone suggests a certainty nobody has.",
     "hu": "A szórásával vagy a forrásával együtt: például „forrástól függően kb. 2480–2670 K” vagy „2502 K (CRC-kézikönyv)”. A puszta „2502 K” olyan bizonyosságot sugall, amely senkinek sincs meg."
    }
   }
  ]
 },
 {
  "id": "wrong",
  "lv": 4,
  "en": "Wrong for good reasons",
  "hu": "Jó okkal tévedtek",
  "pre": [
   "How the periodic table was found",
   "Isotopes and radioactivity"
  ],
  "steps": [
   {
    "h": "#gold&view=cat&level=expert",
    "on": "Fe Cu Ag Sn Au Hg Pb",
    "en": "Lead into gold? It sounds foolish today, but the idea had good reasons. Metals were thought to be compounds, mercury and sulfur in varying proportions.[1] Mines seemed to confirm it: lead ore often contains some silver, and silver ore some gold, as if metals ripened underground.[1] The mistake was in the starting point. Metals are elements, and no fire or acid reaches the nucleus. In 1980 an accelerator did: fast nuclei knocked protons out of bismuth, and a trace of gold was left, at an absurd price.[2] This tour asks three things of seven ideas. Why were they believed? What broke them? What was left?",
    "hu": "Ólomból arany? Ma butaságnak hangzik, pedig jó okuk volt rá. A fémeket vegyületnek hitték: higany és kén, változó arányban.[1] A bányák ezt látszottak igazolni: az ólomércben gyakran van egy kis ezüst, az ezüstércben egy kis arany, mintha a fémek a föld alatt érnének.[1] A hiba a kiindulásban volt. A fémek elemek, és sem tűz, sem sav nem ér el az atommagig. 1980-ban egy gyorsító elért: gyors atommagok protonokat ütöttek ki a bizmutból, és nyomnyi arany maradt, képtelen áron.[2] A túra hét ötlettől kérdezi ugyanazt a hármat. Miért hitték el? Mi döntötte meg? Mi maradt belőle?",
    "src": [
     "https://www.sciencehistory.org/distillations/magazine/gold-secrecy-and-prestige",
     "https://www.scientificamerican.com/article/fact-or-fiction-lead-can-be-turned-into-gold/"
    ]
   },
   {
    "h": "#oxygen&view=year&year=1774&level=expert",
    "fig": "flog",
    "en": "What leaves a burning log? In the early 1700s Georg Ernst Stahl answered: phlogiston, the stuff of fire. One idea explained a lot. Metals lose it too and become powder; charcoal, which is rich in it, gives it back, and the powder is metal again. A flame under a jar goes out because the air is full.[1] One thing did not fit: the powder is heavier than the metal. Some gave phlogiston a negative weight.[1] Antoine Lavoisier turned the picture round: nothing leaves, oxygen joins. What was left is the insight that burning, the change of metals to powder and breathing belong together.[1]",
    "hu": "Mi távozik az égő fából? Georg Ernst Stahl válasza az 1700-as évek elején: a flogiszton, a tűz anyaga. Egyetlen ötlet sok mindent megmagyarázott. A fémek is ezt vesztik el, amikor porrá alakulnak; a flogisztonban gazdag faszén visszaadja, és a porból újra fém lesz. A bura alatt azért alszik el a láng, mert megtelt a levegő.[1] Valami nem illett bele: a por nehezebb a fémnél. Volt, aki negatív súlyt adott a flogisztonnak.[1] Antoine Lavoisier megfordította a képet: nem távozik semmi, hanem oxigén kapcsolódik hozzá. Megmaradt a felismerés, hogy az égés, a fémek elporladása és a légzés összetartozik.[1]",
    "src": [
     "https://www.ebsco.com/research-starters/history/stahls-phlogiston-theory"
    ]
   },
   {
    "h": "#oxygen&view=mass&level=expert",
    "en": "John Dalton could measure how much oxygen joins with how much hydrogen, but not how many atoms. So he took the simplest rule: if only one compound of two elements is known, count one atom of each. Water became HO, and oxygen got the atomic weight 7, later 8, instead of 16.[1] The rule was honest, because there was nothing better, but simplicity is not evidence. The volumes of gases were: two of hydrogen use up one of oxygen. It still took about half a century until H₂O and a consistent set of atomic weights were accepted.[1,2] What was left is the main thing: atoms with definite weights. The measurements are in the tour “Atoms on the scales: how do we know water is H₂O?”.",
    "hu": "John Dalton meg tudta mérni, mennyi oxigén mennyi hidrogénnel egyesül, de azt nem, hogy hány atom. Ezért a legegyszerűbb szabályt választotta: ha két elemnek csak egy vegyülete ismert, mindegyikből egy atomot számolunk. A víz így HO lett, az oxigén atomtömege pedig 7, később 8, a 16 helyett.[1] A szabály becsületes volt, mert jobb nem akadt, de az egyszerűség nem bizonyíték. A gázok térfogata már az: két térfogat hidrogénhez egy térfogat oxigén kell. Mégis nagyjából fél évszázadba telt, mire a H₂O-t és az egységes atomtömegeket elfogadták.[1,2] Megmaradt a lényeg: az atomoknak meghatározott tömegük van. A mérések az „Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?” túrában vannak.",
    "src": [
     "https://chimia.ch/chimia/article/download/2021_1052/37/10594",
     "https://sites.pitt.edu/~jdnorton/papers/material_large/11_Atomic_weights.pdf"
    ],
    "go": [
     [
      "weights",
      "Atoms on the scales: how do we know water is H₂O?",
      "Atomok mérlegen: honnan tudjuk, hogy a víz H₂O?"
     ]
    ]
   },
   {
    "h": "#helium&view=exc&level=expert",
    "fig": "nebul",
    "en": "In 1868 a yellow line in sunlight matched no known element. A new element was proposed, helium, and in 1895 it turned up on the Earth. A triumph.[1] Glowing nebulae had two green lines that matched nothing either, seen by William Huggins in 1864. The same reasoning gave a new element, nebulium.[2] This time it was wrong. In 1927 Ira Bowen showed that the lines come from oxygen that has lost two electrons.[2] The jumps are “forbidden”, so rare that in ordinary gases a collision comes first; in the nebulae, thinner than any vacuum made on Earth, there is time for them. The method was sound. It had one blind spot: a known element under unknown conditions.",
    "hu": "1868-ban a napfény egyik sárga vonala egyetlen ismert elemhez sem illett. Új elemet javasoltak, a héliumot, és 1895-ben a Földön is megtalálták. Diadal.[1] A világító ködökben is volt két zöld vonal, amely semmihez sem illett; William Huggins látta meg őket 1864-ben. Ugyanez a gondolatmenet új elemhez vezetett, a nebuliumhoz.[2] Ezúttal tévedtek. 1927-ben Ira Bowen megmutatta, hogy a vonalak két elektronját elvesztett oxigéntől erednek.[2] Ezek az ugrások „tiltottak”, olyan ritkák, hogy közönséges gázban előbb jön egy ütközés; a ködökben, amelyek minden földi vákuumnál ritkábbak, van rájuk idő. A módszer jó volt. Egyetlen vakfoltja akadt: az ismert elem ismeretlen körülmények között.",
    "src": [
     "https://www.aps.org/apsnews/2014/08/discovery-of-helium-1868",
     "https://aas.org/posts/news/2019/02/month-astronomical-history-march"
    ]
   },
   {
    "h": "#hydrogen&view=mass&level=expert",
    "on": "H He Ne Ar Kr Xe",
    "en": "Dmitri Mendeleev had predicted unknown elements from the gaps of his table, and been right. When the noble gases added a new column, he extended it upwards as well. In the early 1900s he proposed two gases lighter than hydrogen: one, at most 0.4, for an unexplained green line of the solar corona, the other, at most 0.17, for the ether that was thought to carry light.[1] But a pattern need not go on beyond the place where it was found. Atomic numbers settled it: hydrogen has one proton, and nothing can come before one. The green line turned out to be iron that has lost thirteen electrons.[2] What was left is a surprise: the corona is over a million degrees hot.",
    "hu": "Dmitrij Mengyelejev a táblázata hézagaiból ismeretlen elemeket jósolt meg, és igaza lett. Amikor a nemesgázok új oszlopot adtak hozzá, felfelé is meghosszabbította. Az 1900-as évek elején két, a hidrogénnél könnyebb gázt javasolt: az egyiket, legfeljebb 0,4-es atomtömeggel, a napkorona megmagyarázatlan zöld vonalára, a másikat, legfeljebb 0,17-dal, az éterre, amelyről azt hitték, hogy a fényt hordozza.[1] Egy mintázat azonban nem folytatódik szükségképpen ott, ahol már nem vizsgálták. A rendszám döntött: a hidrogénnek egy protonja van, az egy előtt pedig nincs semmi. A zöld vonalról kiderült, hogy tizenhárom elektronját elvesztett vasé.[2] Maradt egy meglepetés: a korona több mint egymillió fokos.",
    "src": [
     "https://d-nb.info/1203969031/34",
     "https://aas.org/posts/news/2019/02/month-astronomical-history-march"
    ]
   },
   {
    "h": "#uranium&view=cat&level=expert",
    "on": "U Ba Kr",
    "en": "In 1934 Enrico Fermi’s group fired neutrons at uranium and got new radioactive substances. They behaved like none of the elements just below uranium, so they had to be 93 and beyond.[1] The step seemed safe, because nobody believed that a neutron could knock out anything bigger than an alpha particle.[1] Ida Noddack objected in the same year: the nucleus might have broken into large pieces.[1] Nobody followed it up. In December 1938 Fermi received the Nobel Prize, in part for new radioactive elements;[2] days later Otto Hahn and Fritz Strassmann reported barium from uranium.[1] It had been fission. Slow neutrons, the other half of the prize, stood firm, and the real element 93 was made in 1940.",
    "hu": "1934-ben Enrico Fermi csoportja neutronokkal lőtte az uránt, és új radioaktív anyagokat kapott. Egyikük sem úgy viselkedett, mint az urán előtti elemek, tehát a 93-as vagy még nagyobb rendszámúak lehettek.[1] A lépés biztosnak látszott, mert senki sem hitte, hogy egy neutron alfa-részecskénél nagyobbat is ki tud ütni.[1] Ida Noddack még abban az évben ellenvetette: az atommag nagy darabokra is törhetett.[1] Nem járt utána senki. 1938 decemberében Fermi Nobel-díjat kapott, részben új radioaktív elemekért;[2] napokkal később Otto Hahn és Fritz Strassmann báriumot jelentett az uránból.[1] Maghasadás volt. A lassú neutronok, a díj másik fele, megálltak a helyükön, a valódi 93-as elemet pedig 1940-ben állították elő.",
    "src": [
     "https://physicstoday.aip.org/features/on-the-belated-discovery-of-fission",
     "https://www.nobelprize.org/prizes/physics/1938/fermi/facts/"
    ]
   },
   {
    "h": "#uranium&view=ox&level=expert",
    "on": "Th Pa U Np Pu Am Cm Hf Ta W Re Os Ir Pt",
    "fig": "oldtable",
    "en": "Even the periodic table misled chemists. Until the 1940s it had no actinide row: in a table of 1925 thorium stands under hafnium.[1] The chemistry agreed: thorium is +4 like hafnium, protactinium +5 like tantalum, uranium +6 like tungsten. So 93 to 96 should have followed rhenium, osmium, iridium and platinum.[2] Neptunium and plutonium turned out to resemble uranium instead. A second guess, a new row starting at uranium, failed as well.[2] Only when Glenn Seaborg let the row begin right after actinium, in 1944, were 95 and 96 found.[2] Well-known chemists had advised him not to publish it.[2] What was left is the table itself, with a second row below it.",
    "hu": "Még a periódusos rendszer is félrevezette a vegyészeket. Az 1940-es évekig nem volt benne aktinoidasor: egy 1925-ös táblázatban a tórium a hafnium alatt áll.[1] A kémia is ezt mutatta: a tórium +4-es, mint a hafnium, a protaktínium +5-ös, mint a tantál, az urán +6-os, mint a volfrám. A 93–96-os elemeknek tehát a réniumot, az ozmiumot, az irídiumot és a platinát kellett volna követniük.[2] A neptúnium és a plutónium viszont az uránra hasonlított. A második ötlet, egy uránnal kezdődő új sor, szintén kudarcot vallott.[2] Csak akkor találták meg a 95-öst és a 96-ost, amikor Glenn Seaborg 1944-ben közvetlenül az aktínium után kezdte a sort.[2] Neves vegyészek azt tanácsolták neki, hogy ne közölje.[2] Megmaradt maga a táblázat, alatta egy második sorral.",
    "src": [
     "https://meta-synthesis.com/webbook/35_pt/pt_database.php?PT_id=460",
     "https://www.lanl.gov/media/publications/actinide-research-quarterly/0521-source-of-the-actinide-concept"
    ]
   },
   {
    "h": "#view=blk&level=expert",
    "on": "Sc Y La Ac Lu Lr",
    "en": "And today? Which of our certainties will look like this in a hundred years? Nobody knows, but weak points have signs. An exception is patched up, like the negative weight. The only argument is simplicity, as in HO. A pattern is stretched beyond where it was tested. An objection goes unanswered. The table has an open question too. Which elements belong under scandium and yttrium: lanthanum and actinium, or lutetium and lawrencium? A working group of IUPAC wrote in 2021 that part of the answer is convention.[1] Being wrong for good reasons is no shame. It is how the better reasons were found.",
    "hu": "És ma? Melyik bizonyosságunk fest majd így száz év múlva? Senki sem tudja, de a gyenge pontoknak vannak jelei. Foltozni kell egy kivételt, mint a negatív súllyal. Az egyetlen érv az egyszerűség, mint a HO-nál. Egy mintázatot olyan helyre is kiterjesztenek, ahol nem vizsgálták. Egy ellenvetés válasz nélkül marad. A táblázatnak is van nyitott kérdése. Mely elemek valók a szkandium és az ittrium alá: a lantán és az aktínium, vagy a lutécium és a laurencium? Az IUPAC egyik munkacsoportja 2021-ben azt írta, hogy a válasz részben megállapodás kérdése.[1] Jó okkal tévedni nem szégyen. Így találták meg a jobb okokat.",
    "src": [
     "https://www.degruyterbrill.com/document/doi/10.1515/ci-2021-0115/html?lang=en"
    ]
   }
  ],
  "qs": [
   {
    "q": {
     "en": "Phlogiston and oxygen explain the same fires. Which measurement decides between them?",
     "hu": "A flogiszton és az oxigén ugyanazt a tüzet magyarázza. Melyik mérés dönt köztük?"
    },
    "a": {
     "en": "The mass. If something leaves the metal, the powder should be lighter; it is heavier, because oxygen has joined.",
     "hu": "A tömeg. Ha valami távozik a fémből, a pornak könnyebbnek kellene lennie; nehezebb, mert oxigén kapcsolódott hozzá."
    }
   },
   {
    "q": {
     "en": "Helium was a success, nebulium a failure. Was the reasoning different?",
     "hu": "A hélium siker volt, a nebulium kudarc. Más volt a gondolatmenet?"
    },
    "a": {
     "en": "No. Both times an unknown line was taken for a new element. For the nebulae the other possibility was true: a known element, oxygen, in a state nobody had seen on Earth.",
     "hu": "Nem. Mindkétszer új elemnek tulajdonítottak egy ismeretlen vonalat. A ködöknél a másik lehetőség volt igaz: ismert elem, az oxigén, olyan állapotban, amelyet a Földön még senki sem látott."
    }
   },
   {
    "q": {
     "en": "Why was uranium placed under tungsten, and what spoke against it later?",
     "hu": "Miért tették az uránt a volfrám alá, és mi szólt később ellene?"
    },
    "a": {
     "en": "Its highest oxidation state is +6, like that of tungsten. But neptunium and plutonium did not resemble rhenium and osmium; they resembled uranium.",
     "hu": "A legnagyobb oxidációs száma +6, mint a volfrámé. A neptúnium és a plutónium viszont nem a réniumra és az ozmiumra hasonlított, hanem az uránra."
    }
   },
   {
    "q": {
     "en": "Why can chemistry not turn lead into gold, although an accelerator can change nuclei?",
     "hu": "Miért nem tud a kémia ólomból aranyat csinálni, ha egy gyorsító meg tudja változtatni az atommagot?"
    },
    "a": {
     "en": "Chemical reactions rearrange only the outer electrons. The element is decided by the protons in the nucleus, and changing them takes about a million times more energy.",
     "hu": "A kémiai reakció csak a külső elektronokat rendezi át. Az elemet az atommag protonjai döntik el, és a megváltoztatásukhoz nagyjából milliószor több energia kell."
    }
   },
   {
    "q": {
     "en": "Choose one idea of the tour. What was left of it?",
     "hu": "Válassz egyet a túra ötletei közül. Mi maradt meg belőle?"
    },
    "a": {
     "en": "For example: from phlogiston, that burning and breathing are related; from HO, that atoms have definite weights; from Fermi’s experiment, slow neutrons and, once understood, fission.",
     "hu": "Például a flogisztonból az, hogy az égés és a légzés rokon; a HO-ból az, hogy az atomoknak meghatározott tömegük van; Fermi kísérletéből a lassú neutronok és, amikor megértették, a maghasadás."
    }
   }
  ]
 }
];
