// Sources of the "First bonds" chapter in the stories, sentence by sentence: the names point to the list U. 0 means general knowledge, not confirmed yet.
// Elements that are missing here have not been sourced yet. The texts are in stories-en.js and stories-hu.js and must keep the same order of sentences.
window.BONDS_SRC=(()=>{const U={
 heh:'https://irsa.ipac.caltech.edu/data/SOFIA/docs/sites/default/files/Public/HEH.pdf',
 mpi:'https://www.mpifr-bonn.mpg.de/pressreleases/2019/5',
 star1:'https://doi.org/10.1088/0034-4885/76/11/112901',
 ice:'https://doi.org/10.1126/science.1258055',
 peg:'https://en.wikipedia.org/wiki/Pegmatite',
 lct:'https://www.usgs.gov/publications/mineral-deposit-model-lithium-cesium-tantalum-pegmatites',
 grew:'https://link.springer.com/content/pdf/10.1007/s11084-010-9233-y.pdf',
 isua:'https://pubmed.ncbi.nlm.nih.gov/26631409/',
 co:'https://en.wikipedia.org/wiki/Carbon_monoxide',
 dust:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3228455',
 plu:'https://science.nasa.gov/?p=485166',
 nh3:'https://en.wikipedia.org/wiki/Ammonia',
 nfix:'https://doi.org/10.1038/nature14180',
 qso:'https://www.jpl.nasa.gov/news/astronomers-find-largest-most-distant-reservoir-of-water/',
 fors:'https://arxiv.org/pdf/0902.2744',
 goe:'https://en.wikipedia.org/wiki/Great_Oxidation_Event',
 hf:'https://elt.eso.org/public/news/eso2115',
 yel:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7322010',
 salt:'https://public.nrao.edu/news/2019-alma-salt-star/',
 fsp:'https://en.wikipedia.org/wiki/Feldspar',
 sea:'https://en.wikipedia.org/wiki/Marine_biogeochemical_cycles',
 brid:'https://www.caltech.edu/news/earth-building-bridgmanite-43020',
 cai:'https://earthsciences.anu.edu.au/research/research-projects/refractory-inclusions',
 cond:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7787488',
 clay:'https://en.wikipedia.org/wiki/Clay_mineral',
 zoo:'https://arxiv.org/pdf/astro-ph/0501430',
 sil:'https://en.wikipedia.org/wiki/Silicate_mineral',
 zir:'https://doi.org/10.1038/35051550',
 pn:'https://en.wikipedia.org/wiki/Phosphorus_mononitride',
 po:'https://en.wikipedia.org/wiki/Phosphorus_monoxide',
 schr:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3690879',
 vent:'https://www.sciencenews.org/article/rocky-start',
 hcl:'https://arxiv.org/pdf/1005.4220',
 hal:'https://en.wikipedia.org/wiki/Halite',
 crab:'https://www.ucl.ac.uk/news/2013/dec/astronomers-discover-first-noble-gas-molecules-space',
 lime:'https://en.wikipedia.org/wiki/Limestone',
 g3:'https://en.wikipedia.org/wiki/Group_3_element',
 tio:'https://arxiv.org/pdf/0707.2652',
 tic:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9839320',
 moon:'https://en.wikipedia.org/wiki/Geology_of_the_Moon',
 vnd:'https://en.wikipedia.org/wiki/Vanadinite',
 crn:'https://en.wikipedia.org/wiki/Carnotite',
 chr:'https://geology.com/minerals/chromite.shtml',
 chm:'https://uwaterloo.ca/earth-sciences-museum/resources/detailed-rocks-and-minerals-articles/chromite',
 mn:'https://thesis.caltech.edu/8864/',
 mn4:'https://newscenter.lbl.gov/?p=1464',
 core:'https://www.nature.com/articles/nature00982',
 hfw:'https://ui.adsabs.harvard.edu/abs/2006Natur.441..825W/abstract',
 bif:'https://en.wikipedia.org/wiki/Banded_iron_formation',
 cob:'https://en.wikipedia.org/wiki/Cobaltite',
 wid:'https://en.wikipedia.org/wiki/Widmanst%C3%A4tten_pattern',
 sud:'https://en.wikipedia.org/wiki/Sudbury_Basin',
 sudn:'https://science.nasa.gov/earth/earth-observatory/sudbury-impact-structure-148844/',
 azu:'https://en.wikipedia.org/wiki/Azurite',
 cuw:'https://en.wikipedia.org/wiki/Copper',
 ncu:'https://en.wikipedia.org/wiki/Native_copper',
 vol:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6597353',
 smk:'https://amnh.org/exhibitions/permanent/planet-earth/why-is-the-earth-habitable/life-that-lives-off-the-earths-energy/life-at-the-hydrothermal-vents/ancient-black-smokers',
 gold:'https://en.wikipedia.org/wiki/Goldschmidt_classification'};
const S=`
H heh / star1 / ice
He heh mpi / mpi / 0
Li 0 / peg lct / 0
Be 0 / peg lct
B 0 / grew / grew isua
C co / dust / 0
N 0 / plu / nh3 / nfix
O 0 / qso / fors / goe
F hf / 0
Ne 0 / yel
Na salt / fsp / sea
Mg fors / brid
Al cai cond / fsp clay
Si zoo / sil / zir
P pn po / schr / 0
S 0 / 0 / vent
Cl hcl / 0 / hal
Ar crab / 0
K 0 / fsp / 0
Ca cai / lime
Sc 0 / g3
Ti tio / tic / moon
V tio / 0 / vnd crn
Cr chr chm / chr
Mn 0 / mn / mn4
Fe core hfw / bif
Co 0 / cob
Ni wid / sud sudn
Cu 0 / azu cuw / ncu
Zn vol / smk
Ga 0 / gold`;
return Object.fromEntries(S.trim().split('\n').map(l=>{const i=l.indexOf(' ');return[l.slice(0,i),l.slice(i+1).split(' / ').map(x=>x==='0'?[]:x.split(' ').map(k=>U[k]))]}))})();
