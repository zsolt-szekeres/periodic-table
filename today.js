// Sources of the "Today" chapter in the stories, sentence by sentence: the names point to the list U. 0 means general knowledge, not confirmed yet.
// The texts are in stories-en.js and stories-hu.js and must keep the same order of sentences.
window.TODAY_SRC=(()=>{const U={
 r1:'https://periodic-table.rsc.org/element/1/hydrogen',
 r2:'https://periodic-table.rsc.org/element/2/helium',
 r3:'https://periodic-table.rsc.org/element/3/lithium',
 r4:'https://periodic-table.rsc.org/element/4/beryllium',
 r5:'https://periodic-table.rsc.org/element/5/boron',
 r6:'https://periodic-table.rsc.org/element/6/carbon',
 r7:'https://periodic-table.rsc.org/element/7/nitrogen',
 r8:'https://periodic-table.rsc.org/element/8/oxygen',
 r9:'https://periodic-table.rsc.org/element/9/fluorine',
 r10:'https://periodic-table.rsc.org/element/10/neon',
 r11:'https://periodic-table.rsc.org/element/11/sodium',
 r12:'https://periodic-table.rsc.org/element/12/magnesium',
 r13:'https://periodic-table.rsc.org/element/13/aluminium',
 r14:'https://periodic-table.rsc.org/element/14/silicon',
 r15:'https://periodic-table.rsc.org/element/15/phosphorus',
 r16:'https://periodic-table.rsc.org/element/16/sulfur',
 r17:'https://periodic-table.rsc.org/element/17/chlorine',
 r18:'https://periodic-table.rsc.org/element/18/argon',
 r19:'https://periodic-table.rsc.org/element/19/potassium',
 r31:'https://periodic-table.rsc.org/element/31/gallium',
 r32:'https://periodic-table.rsc.org/element/32/germanium',
 r33:'https://periodic-table.rsc.org/element/33/arsenic',
 r34:'https://periodic-table.rsc.org/element/34/selenium',
 r35:'https://periodic-table.rsc.org/element/35/bromine',
 r36:'https://periodic-table.rsc.org/element/36/krypton',
 r37:'https://periodic-table.rsc.org/element/37/rubidium',
 r38:'https://periodic-table.rsc.org/element/38/strontium',
 r39:'https://periodic-table.rsc.org/element/39/yttrium',
 r40:'https://periodic-table.rsc.org/element/40/zirconium',
 r41:'https://periodic-table.rsc.org/element/41/niobium',
 r42:'https://periodic-table.rsc.org/element/42/molybdenum',
 r43:'https://periodic-table.rsc.org/element/43/technetium',
 r44:'https://periodic-table.rsc.org/element/44/ruthenium',
 r45:'https://periodic-table.rsc.org/element/45/rhodium',
 r46:'https://periodic-table.rsc.org/element/46/palladium',
 r47:'https://periodic-table.rsc.org/element/47/silver',
 r48:'https://periodic-table.rsc.org/element/48/cadmium',
 r49:'https://periodic-table.rsc.org/element/49/indium',
 r50:'https://periodic-table.rsc.org/element/50/tin',
 r81:'https://periodic-table.rsc.org/element/81/thallium',
 r82:'https://periodic-table.rsc.org/element/82/lead',
 r83:'https://periodic-table.rsc.org/element/83/bismuth',
 r84:'https://periodic-table.rsc.org/element/84/polonium',
 r85:'https://periodic-table.rsc.org/element/85/astatine',
 r86:'https://periodic-table.rsc.org/element/86/radon',
 r87:'https://periodic-table.rsc.org/element/87/francium',
 r88:'https://periodic-table.rsc.org/element/88/radium',
 r89:'https://periodic-table.rsc.org/element/89/actinium',
 r90:'https://periodic-table.rsc.org/element/90/thorium',
 r91:'https://periodic-table.rsc.org/element/91/protactinium',
 r93:'https://periodic-table.rsc.org/element/93/neptunium',
 r94:'https://periodic-table.rsc.org/element/94/plutonium',
 r95:'https://periodic-table.rsc.org/element/95/americium',
 r98:'https://periodic-table.rsc.org/element/98/californium',
 r55:'https://periodic-table.rsc.org/element/55/caesium',
 r56:'https://periodic-table.rsc.org/element/56/barium',
 r57:'https://periodic-table.rsc.org/element/57/lanthanum',
 r58:'https://periodic-table.rsc.org/element/58/cerium',
 r59:'https://periodic-table.rsc.org/element/59/praseodymium',
 r60:'https://periodic-table.rsc.org/element/60/neodymium',
 r61:'https://periodic-table.rsc.org/element/61/promethium',
 r62:'https://periodic-table.rsc.org/element/62/samarium',
 r63:'https://periodic-table.rsc.org/element/63/europium',
 r64:'https://periodic-table.rsc.org/element/64/gadolinium',
 r65:'https://periodic-table.rsc.org/element/65/terbium',
 r66:'https://periodic-table.rsc.org/element/66/dysprosium',
 r68:'https://periodic-table.rsc.org/element/68/erbium',
 r72:'https://periodic-table.rsc.org/element/72/hafnium',
 r73:'https://periodic-table.rsc.org/element/73/tantalum',
 r74:'https://periodic-table.rsc.org/element/74/tungsten',
 r78:'https://periodic-table.rsc.org/element/78/platinum',
 r79:'https://periodic-table.rsc.org/element/79/gold',
 r80:'https://periodic-table.rsc.org/element/80/mercury',
 r21:'https://periodic-table.rsc.org/element/21/scandium',
 jw:'https://en.wikipedia.org/wiki/James_Webb_Space_Telescope',
 bo:'https://ods.od.nih.gov/factsheets/Boron-HealthProfessional/',
 map:'https://en.wikipedia.org/wiki/Modified_atmosphere',
 flu:'https://ods.od.nih.gov/factsheets/Fluoride-Consumer/',
 chip:'https://en.wikipedia.org/wiki/2020–2023_global_chip_shortage',
 salt:'https://www.who.int/news-room/fact-sheets/detail/salt-reduction',
 lamp:'https://en.wikipedia.org/wiki/Sodium-vapor_lamp',
 omg:'https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/',
 sib:'https://pmc.ncbi.nlm.nih.gov/articles/PMC2658806/',
 op:'https://ods.od.nih.gov/factsheets/Phosphorus-HealthProfessional/',
 thi:'https://en.wikipedia.org/wiki/Thiol',
 sul:'https://my.clevelandclinic.org/health/articles/sulfite-sensitivity',
 co2:'https://en.wikipedia.org/wiki/Carbon_dioxide',
 arw:'https://en.wikipedia.org/wiki/Argon',
 ok:'https://ods.od.nih.gov/factsheets/Potassium-Consumer/',
 oca:'https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/',
 caw:'https://en.wikipedia.org/wiki/Calcium',
 cco:'https://en.wikipedia.org/wiki/Calcium_carbonate',
 alsc:'https://en.wikipedia.org/wiki/Aluminium–scandium_alloys',
 scw:'https://en.wikipedia.org/wiki/Scandium',
 tio:'https://en.wikipedia.org/wiki/Titanium_dioxide',
 tiw:'https://en.wikipedia.org/wiki/Titanium',
 vw:'https://en.wikipedia.org/wiki/Vanadium',tcg:'https://en.wikipedia.org/wiki/Technetium-99m_generator',ceo:'https://en.wikipedia.org/wiki/Cerium(IV)_oxide',amb:'https://en.wikipedia.org/wiki/Ammonia_borane',
 crw:'https://en.wikipedia.org/wiki/Chromium',
 cor:'https://en.wikipedia.org/wiki/Corundum',
 mnw:'https://en.wikipedia.org/wiki/Manganese',
 omn:'https://ods.od.nih.gov/factsheets/Manganese-HealthProfessional/',
 few:'https://en.wikipedia.org/wiki/Iron',
 ofe:'https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/',
 cow:'https://en.wikipedia.org/wiki/Cobalt',
 chl:'https://en.wikipedia.org/wiki/Child_labour_in_Africa',
 niw:'https://en.wikipedia.org/wiki/Nickel',
 str:'https://en.wikipedia.org/wiki/String_(music)',
 cuw:'https://en.wikipedia.org/wiki/Copper',
 ocu:'https://ods.od.nih.gov/factsheets/Copper-Consumer/',
 znw:'https://en.wikipedia.org/wiki/Zinc',
 zno:'https://en.wikipedia.org/wiki/Zinc_oxide',
 ozn:'https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/',
 asp:'https://en.wikipedia.org/wiki/Arsenic_poisoning',
 ose:'https://ods.od.nih.gov/factsheets/Selenium-Consumer/',
 pool:'https://en.wikipedia.org/wiki/Swimming_pool_sanitation',
 glz:'https://en.wikipedia.org/wiki/Insulated_glazing',
 bro:'https://en.wikipedia.org/wiki/Imre_Bródy',
 inc:'https://en.wikipedia.org/wiki/Incandescent_light_bulb',
 clk:'https://en.wikipedia.org/wiki/Atomic_clock',
 spk:'https://en.wikipedia.org/wiki/Loudspeaker',
 crn:'https://en.wikipedia.org/wiki/Crown_(dental_restoration)',
 bod:'https://en.wikipedia.org/wiki/Body_jewelry_materials',
 lmo:'https://lpi.oregonstate.edu/infocenter/minerals/molybdenum/',
 bik:'https://en.wikipedia.org/wiki/Bicycle_frame',
 pla:'https://en.wikipedia.org/wiki/Plating',
 sbw:'https://en.wikipedia.org/wiki/Antimony',
 tew:'https://en.wikipedia.org/wiki/Tellurium',
 oio:'https://ods.od.nih.gov/factsheets/Iodine-Consumer/',
 iow:'https://en.wikipedia.org/wiki/Iodine',
 xew:'https://en.wikipedia.org/wiki/Xenon',
 xal:'https://en.wikipedia.org/wiki/Xenon_arc_lamp',
 agr:'https://doi.org/10.1016/j.wasman.2025.114867',
 cdt:'https://www.atsdr.cdc.gov/toxfaqs/tfacts5.pdf',
 sbp:'https://doi.org/10.1016/j.watres.2007.07.048',
 gst:'https://en.wikipedia.org/wiki/GeSbTe',
 ban:'https://doi.org/10.1016/j.scitotenv.2010.05.022',
 smm:'https://en.wikipedia.org/wiki/Samarium–cobalt_magnet',
 smd:'https://en.wikipedia.org/wiki/Samarium–neodymium_dating',
 hol:'https://doi.org/10.1016/j.eururo.2024.01.011',
 how:'https://en.wikipedia.org/wiki/Holmium',
 tmw:'https://en.wikipedia.org/wiki/Thulium',
 ybw:'https://en.wikipedia.org/wiki/Ytterbium',
 olc:'https://en.wikipedia.org/wiki/Optical_lattice_clock',
 lso:'https://doi.org/10.1088/0031-9155/49/18/008',
 luw:'https://en.wikipedia.org/wiki/Lutetium',
 col:'https://en.wikipedia.org/wiki/Coltan',
 cml:'https://en.wikipedia.org/wiki/Conflict_minerals_law',
 rew:'https://en.wikipedia.org/wiki/Rhenium',
 osw:'https://en.wikipedia.org/wiki/Osmium',
 irw:'https://en.wikipedia.org/wiki/Iridium',
 hgf:'https://en.wikipedia.org/wiki/Mercury_in_fish',
 vph:'https://wwwn.cdc.gov/TSp/PHS/PHS.aspx?phsid=274&toxid=50',
 nif:'https://doi.org/10.1007/BF01043419',
 pbw:'https://www.who.int/news-room/fact-sheets/detail/lead-poisoning-and-health',
 biw:'https://en.wikipedia.org/wiki/Bismuth',
 pot:'https://doi.org/10.1016/S0265-931X(03)00118-8',
 atw:'https://en.wikipedia.org/wiki/Astatine',
 frw:'https://en.wikipedia.org/wiki/Francium',
 ram:'https://doi.org/10.1097/01.hp.0000154007.12917.88',
 ran:'https://doi.org/10.1111/nbu.12717',
 ac5:'https://en.wikipedia.org/wiki/Actinium-225',
 paw:'https://en.wikipedia.org/wiki/Protactinium',
 wna:'https://world-nuclear.org/information-library/current-and-future-generation/nuclear-power-in-the-world-today',
 wnh:'https://world-nuclear.org/our-association/publications/world-nuclear-performance-report/hungary-world-nuclear-performance-report',
 bfr:'https://www.bfr.bund.de/en/service/frequently-asked-questions/topic/uranium-useful-information-on-sources-of-exposure-effects-on-the-body-and-legal-regulations/',
 npw:'https://en.wikipedia.org/wiki/Neptunium',
 rps:'https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/radioisotope-power-systems-faq/',
 rtg:'https://en.wikipedia.org/wiki/Radioisotope_thermoelectric_generator',
 apx:'https://www.scientificamerican.com/article/touchy-feely-curiosity-rover-prepares-to-make-first-contact-with-mars-rock/',
 apm:'https://en.wikipedia.org/wiki/Alpha_particle_X-ray_spectrometer',
 bkw:'https://en.wikipedia.org/wiki/Berkelium',
 cfs:'https://doi.org/10.1016/s0969-8043(00)00214-1',
 esw:'https://en.wikipedia.org/wiki/Einsteinium',
 fmw:'https://en.wikipedia.org/wiki/Fermium',
 mdw:'https://en.wikipedia.org/wiki/Mendelevium',
 now:'https://en.wikipedia.org/wiki/Nobelium',
 lrw:'https://en.wikipedia.org/wiki/Lawrencium',
 shw:'https://en.wikipedia.org/wiki/Superheavy_element',
 hsp:'https://en.wikipedia.org/wiki/Splint_(laboratory_equipment)',
 cgo:'https://www.chemguide.co.uk/14to16/air/making.html',
 nao:'https://chem.libretexts.org/Ancillary_Materials/Demos_Techniques_and_Experiments/Chemical_Safety/Reagent_Specific_Hazards/Sodium',
 nas:'https://ehs.stonybrook.edu/Sodium%20Handling%20and%20Disposal.pdf',
 hwu:'https://www.usgs.gov/water-science-school/science/hardness-water',
 hww:'https://en.wikipedia.org/wiki/Hard_water',nps:'https://www.nps.gov/subjects/caves/speleothems.htm'};
const S=`
H r1 / r1 / hsp cgo
He r2 / r2
Li r3 / r3
Be jw r4 / r4
B r5 / bo / amb
C r6 / r6
N r7 / r7 / r7 map
O r8 / r8 / cgo hsp
F r9 / flu
Ne r10 / chip
Na r11 salt / lamp / nao nas
Mg omg r12 / r12
Al r13 / r13
Si r14 / sib
P op / r15
S thi / r16 sul / r16
Cl r17 / r17
Ar r18 / r18 / arw
K ok / r19
Ca oca / caw cco / hwu hww / hww nps
Sc alsc scw / r21
Ti tio / tiw / tio
V vw / vph / vw
Cr crw cor
Mn mnw / omn
Fe few / ofe / ofe
Co cow / cow chl
Ni niw str / nif
Cu cuw / ocu
Zn znw zno / ozn
Ga r31 / r31
Ge r32 / r32
As r33 / r33 asp
Se ose / r34
Br r35 pool / r35
Kr r36 glz / bro inc
Rb clk / r37
Sr r38 spk / r38
Y r39 crn / r39
Zr r40 crn / r40
Nb r41 bod
Mo lmo / r42 bik / tcg
Tc r43
Ru r44 / r44
Rh r45 / pla
Pd r46
Ag r47 / agr
Cd r48 / cdt
In r49 / r49
Sn r50 / r50
Sb sbw / sbp
Te tew / gst
I oio / iow
Xe xew xal
Cs r55 / r55
Ba r56 / ban
La r57
Ce r58 / r58 / ceo
Pr r59
Nd r60 / r60
Pm r61
Sm r62 smm / r62 / smd
Eu r63 / r63
Gd r64 / r64
Tb r65 / r65
Dy r66 / r66
Ho hol how / how
Er r68 / r68
Tm tmw
Yb ybw / olc
Lu lso luw / luw
Hf r72 / r72
Ta r73 / col cml
W r74 / r74
Re rew
Os osw
Ir irw
Pt r78 / r78
Au r79 / r79 / r79
Hg r80 / hgf
Tl r81 / r81
Pb r82 / pbw
Bi r83 / biw
Po r84 / pot
At r85 atw
Rn r86 / r86
Fr r87 / r87 frw
Ra r88 / ram ran
Ac r89 / ac5
Th r90 / r90
Pa r91 / paw
U wna wnh / bfr
Np r93 / npw
Pu r94 / rps / rtg
Am r95 / r95
Cm apx apm
Bk bkw
Cf cfs r98
Es esw / esw
Fm fmw
Md mdw / mdw
No now / now
Lr lrw / lrw
Rf shw / shw
Db shw / shw
Sg shw / shw
Bh shw / shw
Hs shw / shw
Mt shw / shw
Ds shw / shw
Rg shw / shw
Cn shw / shw
Nh shw / shw
Fl shw / shw
Mc shw / shw
Lv shw / shw
Ts shw / shw
Og shw / shw`;
return Object.fromEntries(S.trim().split('\n').map(l=>{const i=l.indexOf(' ');return[l.slice(0,i),l.slice(i+1).split(' / ').map(x=>x==='0'?[]:x.split(' ').map(k=>U[k]))]}))})();
