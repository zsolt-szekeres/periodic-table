// Sources of the "Birth" chapter in the stories, sentence by sentence: the names point to the list U. 0 means general knowledge, not confirmed yet.
// The texts are in stories-en.js and stories-hu.js and must keep the same order of sentences.
window.BIRTH_SRC=(()=>{const U={
 rbs:'https://en.wikipedia.org/wiki/Rubidium%E2%80%93strontium_dating',
 r95:'https://periodic-table.rsc.org/element/95/americium',
 r94:'https://periodic-table.rsc.org/element/94/plutonium',
 r93:'https://periodic-table.rsc.org/element/93/neptunium',
 r89:'https://periodic-table.rsc.org/element/89/actinium',
 r88:'https://periodic-table.rsc.org/element/88/radium',
 r86:'https://periodic-table.rsc.org/element/86/radon',
 r76:'https://periodic-table.rsc.org/element/76/osmium',
 niw:'https://en.wikipedia.org/wiki/Nickel',
 arw:'https://en.wikipedia.org/wiki/Argon',
 r8:'https://periodic-table.rsc.org/element/8/oxygen',
 cno:'https://en.wikipedia.org/wiki/CNO_cycle',
 taw:'https://en.wikipedia.org/wiki/Triple-alpha_process',
 P:'https://ar5iv.labs.arxiv.org/html/1911.02545#Sx1.T4',
 P0:'https://ar5iv.labs.arxiv.org/html/1911.02545',
 K:'https://arxiv.org/pdf/2008.04660',
 J:'https://blog.sdss.org/2017/01/09/origin-of-the-elements-in-the-solar-system/',
 M:'https://www.monash.edu/science/news-events/news/2020/elements-of-surprise-neutron-stars-contribute-little,-but-somethings-making-gold,-research-finds',
 ast:'https://www.astronomy.com/science/the-beginning-to-the-end-of-the-universe-the-emergence-of-matter/',
 nasa:'https://science.nasa.gov/universe/overview/',
 uwa:'https://www.uwa.edu.au/science/-/media/Faculties/Science/Docs/Timeline-of-the-Universe.pdf',
 dec:'https://pages.uoregon.edu/imamura/121/lecture-8/rad_decay.html',
 half:'https://www.physics.unlv.edu/~jeffery/astro/earth/radiogenic_heat.html',
 heat:'https://theconversation.com/where-is-the-earths-heat-coming-from-2670',
 big:'https://bigthink.com/?p=152884',
 lbb:'https://ar5iv.arxiv.org/html/astro-ph/9907171',
 spal:'https://arxiv.org/pdf/astro-ph/0410418',
 alma:'https://www.astronomy.com/science/the-first-stars-formed-when-the-universe-was-less-than-2-its-current-age/',
 al26:'https://uhra.herts.ac.uk/id/eprint/10162/',
 ti44:'https://www.aanda.org/10.1051/0004-6361/201525877',
 sn:'https://astrobites.org/?p=110420',
 usgs:'https://pubs.usgs.gov/gip/geotime/age.html',
 zir:'https://www.smithsonianmag.com/smart-news/little-gem-oldest-piece-earth-weve-ever-found-180949869/',
 mo:'https://phys.org/news/2008-03-scientists-clue-billion-year-life.pdf',
 tc:'https://frib.msu.edu/news/2018/theconversation-elements',
 tcr:'https://edu.rsc.org/elements/technetium/2020026.article',
 te:'https://science.nasa.gov/missions/webb/nasas-webb-makes-first-detection-of-heavy-element-from-star-merger',
 cru:'https://en.wikipedia.org/wiki/Abundance_of_elements_in_Earth%27s_crust',
 pm:'https://app2.fnc.mindat.org/element/Promethium',
 lbl:'https://newscenter.lbl.gov/2010/03/09/alvarez-theory-on-dinosaur/',
 pat:'https://mag.uchicago.edu/science-medicine/immeasurable',
 bi:'https://physicsworld.com/a/bismuth-breaks-half-life-record-for-alpha-decay/',
 po:'https://www.iaea.org/sites/default/files/faqs_2006_-_polonium-210.pdf',
 at:'https://winter.group.shef.ac.uk/webelements/astatine/geology.html',
 fr:'https://winter.group.shef.ac.uk/webelements/francium/geology.html',
 who:'https://www.who.int/news-room/fact-sheets/detail/radon-and-health',
 pa:'https://periodic-table.rsc.org/element/91/protactinium',
 cf:'https://www.ornl.gov/?p=185921',
 es:'https://ahf.nuclearmuseum.org/ahf/history/discovery-mendelevium',
 md:'https://periodic-table.rsc.org/element/101/mendelevium',
 W:'https://en.wikipedia.org/wiki/Discovery_of_chemical_elements',
 G:'https://gsi.de/en/researchaccelerators/research_an_overview/new_elements',
 nh:'https://www.scientificamerican.com/article/element-113-at-last/',
 ts:'https://en.wikipedia.org/wiki/Discovery_of_chemical_elements'};
const S=`
H ast / ast nasa
He uwa / dec
Li nasa / J big
Be lbb / spal
B spal
C taw / K
N cno / K
O K / alma / r8
F K / K
Ne K
Na K
Mg K
Al K / al26
Si K
P K / 0
S K
Cl K
Ar K / arw
K K / heat
Ca K / 0
Sc K
Ti K / ti44
V K
Cr K
Mn K
Fe sn / K
Co K / sn
Ni K / sn / niw
Cu K
Zn K
Ga P
Ge P
As P
Se P
Br P
Kr P
Rb P / rbs
Sr P / P0
Y P K
Zr P K / zir
Nb P
Mo P / mo
Tc tcr / tcr / tcr
Ru P
Rh P
Pd P
Ag P / P
Cd P
In P
Sn P
Sb P
Te P / te
I P
Xe P
Cs P
Ba P K
La P
Ce P / cru
Pr P
Nd P
Pm pm / pm
Sm P
Eu P / K M
Gd P
Tb P
Dy P
Ho P
Er P
Tm P / cru
Yb P
Lu P / 0
Hf P
Ta P
W P
Re P / cru
Os P / r76
Ir P / lbl
Pt P
Au P / K M / M
Hg P
Tl P
Pb P dec / pat
Bi P / bi
Po po
At at / at
Rn who / r86
Fr fr / fr
Ra r88
Ac r89
Th P half / heat
Pa pa
U P / half
Np 0 / r93
Pu 0 / r94
Am r95
Cm 0
Bk cf
Cf cf / cf
Es es
Fm es
Md md
No W
Lr W
Rf W
Db W
Sg W
Bh G
Hs G
Mt G
Ds G
Rg G
Cn G
Nh nh
Fl W
Mc W
Lv W
Ts ts
Og W / W`;
return Object.fromEntries(S.trim().split('\n').map(l=>{const i=l.indexOf(' ');return[l.slice(0,i),l.slice(i+1).split(' / ').map(x=>x==='0'?[]:x.split(' ').map(k=>U[k]))]}))})();
