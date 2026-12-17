// Sources of the "Today" chapter in the stories, sentence by sentence: the names point to the list U. 0 means general knowledge, not confirmed yet.
// Elements that are missing here have not been sourced yet. The texts are in stories-en.js and stories-hu.js and must keep the same order of sentences.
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
 vw:'https://en.wikipedia.org/wiki/Vanadium',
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
 ozn:'https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/'};
const S=`
H r1 / r1
He r2 / r2
Li r3 / r3
Be jw r4 / r4
B r5 / bo
C r6 / r6
N r7 / r7 / r7 map
O r8 / r8
F r9 / flu
Ne r10 / chip
Na r11 salt / lamp
Mg omg r12 / r12
Al r13 / r13
Si r14 / sib
P op / r15
S thi / r16 sul / r16
Cl r17 / r17
Ar r18 / r18 / co2 arw
K ok / r19
Ca oca / caw cco
Sc alsc scw / 0
Ti tio / tiw / tio
V vw / 0
Cr crw cor
Mn mnw / omn
Fe few / ofe / 0
Co cow / cow chl
Ni niw str / 0
Cu cuw / ocu
Zn znw zno / ozn`;
return Object.fromEntries(S.trim().split('\n').map(l=>{const i=l.indexOf(' ');return[l.slice(0,i),l.slice(i+1).split(' / ').map(x=>x==='0'?[]:x.split(' ').map(k=>U[k]))]}))})();
