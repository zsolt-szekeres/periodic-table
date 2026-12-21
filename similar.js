// Similar elements: which elements come closest to a chosen one, judged by measured properties only.
// Group, period and category are deliberately left out of the comparison. Estimated values are not counted.
// Used by analysis.js: const SM=window.SIMILAR({...helpers, show, name})
window.SIMILAR=A=>{
const{E,tr,esc}=A,L2=(en,h)=>A.lang()==='hu'?h:en,lg=v=>v>0?Math.log10(v):null;
// key: value used for comparing (null = unknown or only estimated)
// noble gases bind no extra electron and have no redox potential because they hardly react: that is knowledge, not a gap. Helium, neon and argon have no electronegativity for the same reason
// carbon and nitrogen: only their most typical states; with the whole organic range carbon would resemble almost every nonmetal
const OXT={C:[-4,2,4],N:[-3,3,5]},oxS=e=>OXT[e.s]||e.oxC;
const ng=e=>e.cat==='g'&&e.z<87,inert=e=>ng(e)&&!e.oxC.some(v=>v),NR=2; // NR: difference between an element that does not react and one that does
// state, colour (CIELAB; a colourless gas is "clear") and name of the colour at 25 °C
const seen=e=>e.cs!=='?'&&A.state(e,298)!=='unknown';
const lab=h=>{const c=[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92}),g=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=g((.4124*c[0]+.3576*c[1]+.1805*c[2])/.9505),y=g(.2126*c[0]+.7152*c[1]+.0722*c[2]),z=g((.0193*c[0]+.1192*c[1]+.9505*c[2])/1.089);return[116*y-16,500*(x-y),200*(y-z)]};
const hexOf=e=>{const p=A.state(e,298);return p==='solid'?e.cs:p==='liquid'?e.cl:e.cg},tone=e=>{const h=hexOf(e);return h?lab(h):'clear'};
const CN={B:['brownish black','barnásfekete'],C:['black','fekete'],F:['pale yellow','halványsárga'],P:['waxy white','viaszfehér'],S:['yellow','sárga'],Cl:['yellow-green','sárgászöld'],Cu:['red','vörös'],Se:['grey','szürke'],Br:['red-brown','vörösbarna'],I:['violet-black','ibolyásfekete'],Cs:['pale gold','halványarany'],Au:['gold','aranysárga'],Bi:['pinkish silver','rózsaszínes ezüst'],Si:['bluish grey','kékesszürke']};
const PD={gasliquid:1.4,liquidsolid:1.4,gassolid:2.4};
const F={
 en:e=>A.est('en',e)?null:e.en,ie:e=>lg(e.ie),ea:e=>ng(e)?0:e.ea==null||e.eaEst?null:Math.max(0,e.ea),rad:e=>e.rad,redox:e=>e.E0,ox:e=>oxS(e).length?oxS(e):null,
 phase:e=>seen(e)?A.state(e,298):null,col:e=>seen(e)?tone(e):null,shine:e=>seen(e)?+e.metal:null,haz:e=>A.hz(e)?A.hzK[A.hz(e).c][3]:null,
 dens:e=>lg(e.d),mp:e=>A.est('mp',e)?null:lg(e.mp),mohs:e=>e.mohs,
 // semiconductors and insulators get fixed places below the poorest metal
 cond:e=>e.rhoF==='~'?null:e.rho?lg(1000/e.rho):e.rhoF==='s'?-2.5:e.rhoF==='i'?-4:null};
const CH=['en','ie','ea','rad','redox','ox'],MA=['phase','col','shine','haz','dens','mp','cond','mohs'],WT={ox:2,phase:2,haz:2},MIN=3,MISS=1; // oxidation states count double; MISS: a property unknown for one of the two counts as an average difference
const V={chem:['Chemistry: how it reacts','Kémia: hogyan reagál',[CH]],mat:['Material: what it is like up close','Anyag: milyen közelről',[MA]],all:['Everything','Minden',[CH,MA]]};
const val={},sd={};
const prep=()=>{for(const k in F){val[k]=E.map(F[k]);if(['ox','phase','col','shine','haz'].includes(k))continue;const x=val[k].filter(v=>v!=null),m=x.reduce((a,b)=>a+b)/x.length;sd[k]=Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/x.length)}};
// difference of two elements in one property, in standard deviations (at most 3); oxidation states: share of common states not shared
function diff(k,i,j){const no=k==='redox'?ng:k==='en'||k==='ox'?inert:null;if(no){const x=no(E[i]),y=no(E[j]);if(x&&y)return 0;const r=x?j:i;if(x!==y)return val[k][r]!=null||k==='ox'&&val.ox[r]?NR:null}
  const a=val[k][i],b=val[k][j];if(k==='mohs'&&[a,b].every(x=>x==null)&&[i,j].every(x=>['gas','liquid'].includes(val.phase[x])))return 0; // neither has a hardness
  if(a==null||b==null)return null;
  if(k==='phase')return a===b?0:PD[[a,b].sort().join('')];if(k==='shine')return a===b?0:1.6;if(k==='haz')return a===b?0:Math.min(3,Math.abs(a-b)+(a===3||b===3?1:0)); // radiation is a danger of its own kind
  if(k==='col')return a===b?0:a==='clear'||b==='clear'?1.8:Math.min(3,Math.hypot(...a.map((v,n)=>v-b[n]))/25);
  if(k!=='ox')return Math.min(3,Math.abs(a-b)/sd[k]);
  const p=a.filter(v=>v),q=b.filter(v=>v);if(!p.length&&!q.length)return 0;const s=p.filter(v=>q.includes(v)).length;
  return 1.6*(1-(s/(p.length+q.length-s)+(s?s/Math.min(p.length,q.length):0))/2)} // mean of: shared among all states, shared among those of the choosier element
const part=(K,i,j)=>{let n=0,s=0,w=0;for(const k of K){const d=diff(k,i,j),g=WT[k]||1;w+=g;if(val[k][i]!=null&&val[k][j]!=null||d!=null&&ng(E[i])&&ng(E[j]))n++;s+=g*(d??MISS)**2}return n<(K===CH?MIN+1:MIN+2)?null:s/w};
const dist=(v,i,j)=>{let s=0,w=0;for(const K of V[v][2]){const d=part(K,i,j),g=K===CH?2:1;if(d==null)return null;s+=g*d;w+=g}return Math.sqrt(s/w)} // chemistry counts double;
// table of all pairs, made once per point of view: distance and the share of pairs that are less alike
const T={};
function tab(v){if(T[v])return T[v];if(!val.en)prep();const D=E.map(()=>[]),all=[];
  for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){const d=dist(v,i,j);if(d!=null){D[i][j]=D[j][i]=d;all.push(d)}}
  all.sort((a,b)=>a-b);const P=D.map(r=>{const o=[];r.forEach((d,j)=>{let a=0,b=all.length;while(a<b){const m=a+b>>1;if(all[m]<d)a=m+1;else b=m}o[j]=1-a/all.length});return o});
  const near=D.map(r=>{let b=-1;r.forEach((d,j)=>{if(b<0||d<r[b])b=j});return b});
  return T[v]={D,P,near,n:all.length}}
const kin=(a,b)=>a.block==='f'||b.block==='f'?a.y===b.y:a.grp===b.grp;
// famous pairs: English, Hungarian
const N={
'Li Mg':['Neighbours on the diagonal. Both burn in nitrogen to a nitride, which no other alkali metal does.','Átlós szomszédok. Mindkettő a nitrogénnel is nitriddé ég el, ezt más alkálifém nem teszi.'],
'Be Al':['Neighbours on the diagonal. Both protect themselves with a hard oxide skin and dissolve in acids as well as in alkalis.','Átlós szomszédok. Mindkettőt kemény oxidréteg védi, és savban is, lúgban is oldódnak.'],
'B Si':['Neighbours on the diagonal. Both are semiconductors, and their oxides form glass.','Átlós szomszédok. Mindkettő félvezető, és az oxidjuk üveget alkot.'],
'Zr Hf':['Almost twins: their atoms are equally large, because the 14 lanthanides in between shrink the atom. Hafnium hid in zirconium ores until 1923.','Majdnem ikrek: atomjaik egyforma nagyok, mert a közbeeső 14 lantanoida során az atom összehúzódik. A hafnium 1923-ig rejtőzött a cirkóniumércekben.'],
'Nb Ta':['So alike that for decades they were taken for one element. Their names say it too: Niobe was the daughter of Tantalus.','Annyira hasonlók, hogy évtizedekig egy elemnek hitték őket. A nevük is erről árulkodik: Niobé Tantalosz lánya volt.'],
'Mo W':['Both stay strong when glowing hot, and tool steels use one in place of the other.','Mindkettő izzva is szilárd, és a szerszámacélokban egymást helyettesítik.'],
'Tc Re':['Rhenium was used to guess how technetium would behave before there was enough of it to test.','A réniumból következtettek arra, hogyan viselkedik a technécium, amíg nem volt belőle elég a vizsgálathoz.'],
'Fe Co':['Next-door neighbours, both magnetic at room temperature.','Közvetlen szomszédok, szobahőmérsékleten mindkettő mágneses.'],
'Fe Ni':['Both are magnetic, and together they make up most of the Earth’s core and of iron meteorites.','Mindkettő mágneses, és együtt alkotják a Föld magjának és a vasmeteoritoknak a javát.'],
'Co Ni':['Next-door neighbours, both magnetic, and often found in the same ore.','Közvetlen szomszédok, mindkettő mágneses, és sokszor ugyanabban az ércben fordulnak elő.'],
'K Rb':['Cells can hardly tell them apart: plants and animals take up rubidium as if it were potassium.','A sejtek alig tudják megkülönböztetni őket: a növények és az állatok káliumként veszik fel a rubídiumot.'],
'Ca Sr':['Bones take up strontium as if it were calcium.','A csont úgy építi be a stronciumot, mintha kalcium volna.'],
'Ba Ra':['When Marie and Pierre Curie looked for radium, it always went along with barium. Separating the two took years.','Amikor Marie és Pierre Curie a rádiumot keresték, az mindig a báriummal tartott. Évekig tartott szétválasztani őket.'],
'Pr Nd':['Until 1885 they were thought to be one element, didymium, the "twin".','1885-ig egyetlen elemnek, a didímiumnak, vagyis az „ikernek” hitték őket.'],
'Y Ho':['Yttrium is no lanthanide, but its ion is as large as holmium’s, so the two always occur together.','Az ittrium nem lantanoida, de az ionja akkora, mint a holmiumé, ezért mindig együtt fordulnak elő.'],
'Y Er':['Yttrium is no lanthanide, but its ion is almost as large as erbium’s. Both names come from the village of Ytterby.','Az ittrium nem lantanoida, de az ionja majdnem akkora, mint az erbiumé. Mindkettő Ytterby faluról kapta a nevét.'],
'Eu Yb':['The two lanthanides that most readily give up only two electrons: that leaves a half-filled or a full f subshell.','Az a két lantanoida, amelyik a legszívesebben csak két elektront ad le: így félig töltött, illetve teli f-alhéj marad.'],
'Sr Eu':['Europium likes the +2 state, and in minerals it then takes the place of strontium.','Az európium kedveli a +2-es állapotot, és az ásványokban ilyenkor a stroncium helyére ül.'],
'Cu Ag':['Two of the three coinage metals, and the two best conductors of electricity.','A három pénzverő fém közül kettő, és a két legjobb elektromos vezető.'],
'Ag Au':['Soft, shiny and slow to react: both have been made into coins and jewellery for thousands of years.','Puhák, fényesek, lassan reagálnak: évezredek óta készül belőlük pénz és ékszer.'],
'Zn Cd':['Cadmium hides in zinc ores and is won as a by-product of zinc.','A kadmium a cinkércekben rejtőzik, a cinkgyártás melléktermékeként nyerik.'],
'Al Ga':['Gallium sits in the same ores as aluminium. Mendeleev predicted it as "eka-aluminium".','A gallium ugyanazokban az ércekben van, mint az alumínium. Mengyelejev „eka-alumíniumként” jósolta meg.'],
'Si Ge':['Both are semiconductors. Mendeleev predicted germanium as "eka-silicon", and the first transistor was made of it.','Mindkettő félvezető. A germániumot Mengyelejev „eka-szilíciumként” jósolta meg, és az első tranzisztor ebből készült.'],
'S Se':['Selenium replaces sulfur in minerals and even in proteins.','A szelén az ásványokban, sőt a fehérjékben is a kén helyére léphet.'],
'Se Te':['Both are semiconductors and are won from the sludge of copper refining.','Mindkettő félvezető, és a réz finomításának iszapjából nyerik őket.'],
'As Sb':['Both were known to the alchemists, both are brittle and poisonous.','Mindkettőt ismerték az alkimisták, mindkettő rideg és mérgező.'],
'F Cl':['Both take up one electron eagerly and form salts with metals. Fluorine, with its tiny atom, is far more violent, so they are relatives rather than twins.','Mindkettő mohón felvesz egy elektront, és a fémekkel sót alkot. A fluor a parányi atomjával jóval hevesebb, ezért inkább rokonok, mint ikrek.'],
'Cl Br':['Two halogens with the same habits; chlorine drives bromine out of its salts.','Két azonos szokású halogén; a klór kiszorítja a brómot a sóiból.'],
'Na K':['Both are so soft that a knife cuts them, and both react violently with water. Humphry Davy isolated them within days of each other in 1807.','Mindkettő késsel vágható, és hevesen reagál a vízzel. Humphry Davy 1807-ben napok különbségével állította elő őket.'],
'Tl Pb':['Neighbours that feel alike: heavy, soft, easily melted and poisonous. Chemically they differ.','Kézbe véve hasonló szomszédok: nehezek, puhák, könnyen olvadnak és mérgezők. Kémiailag különböznek.'],
'N Ar':['Both are colourless gases that hardly react, so both are used to keep air away. Chemically nitrogen is far more versatile.','Mindkettő alig reagáló gáz, ezért mindkettővel ki lehet zárni a levegőt. Kémiailag a nitrogén jóval sokoldalúbb.']};
const PN={};for(const k in N){const[a,b]=k.split(' ');(PN[a]=PN[a]||{})[b]=N[k];(PN[b]=PN[b]||{})[a]=N[k]}
let v='chem',pk=null;
const pct=p=>{const x=Math.min(99.9,Math.floor(p*1000)/10);return(x>=99?x.toFixed(1):String(Math.floor(x))).replace('.',A.lang()==='hu'?',':'.')+'%'};
const NM={phase:['State at 25 °C','Halmazállapot 25 °C-on'],col:['Colour','Szín'],shine:['Metallic shine','Fémes fény'],haz:['Hazard','Veszélyesség']};
const nm=k=>NM[k]?L2(...NM[k]):k==='ox'?tr('Oxidation states'):A.name(k),low=s=>s.startsWith('Mohs')?s:s[0].toLowerCase()+s.slice(1),az=s=>(/^[aáeéiíoóöőuúüű]/i.test(s)?'az ':'a ')+low(s);
const oxT=a=>a.map(n=>(n>0?'+':n<0?'−':'')+Math.abs(n)).join(', ');
const show=(k,e)=>k==='phase'?(seen(e)?tr(A.state(e,298)):'—'):k==='shine'?(seen(e)?e.metal?L2('yes','van'):L2('no','nincs'):'—'):k==='haz'?(A.hz(e)?A.hzK[A.hz(e).c][A.lang()==='hu'?1:0]:'—'):k==='col'?(!seen(e)?'—':`${hexOf(e)?`<i class="cw" style="background:${hexOf(e)}"></i>`:''}${CN[e.s]?L2(...CN[e.s]):hexOf(e)?L2('silvery','ezüstös'):L2('colourless','színtelen')}`):k==='ox'?(oxS(e).length?oxT(oxS(e)):'—'):k==='cond'&&!e.rho?(e.rhoF==='s'?tr('Semiconductor'):e.rhoF==='i'?tr('Insulator'):'—'):k==='dens'&&e.d!=null?`${A.show(k,e)} <small class="mu">${A.at(e)}</small>`:A.show(k,e);
const noR=(k,a,b)=>{const f=k==='redox'?ng:k==='en'?inert:null;return!f?'':f(a)&&f(b)?L2('neither reacts readily','egyik sem reagál könnyen'):f(a)||f(b)?L2('only one of them reacts readily','csak az egyik reagál könnyen'):''};
const list=(i,n=6)=>{const{D}=tab(v);return D[i].map((d,j)=>[d,j]).filter(Boolean).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])};
const keys=()=>V[v][2].flat();
function why(i,j){const r=keys().map(k=>[k,diff(k,i,j)]).filter(x=>x[1]!=null).sort((a,b)=>a[1]-b[1]),a=r.filter(x=>x[1]<=.4).slice(0,3),b=r.filter(x=>x[1]>=.8).slice(-2).reverse(),t=q=>q.map(x=>low(nm(x[0]))).join(', ');
  return[a.length?L2('alike: ','hasonló: ')+t(a):'',b.length?L2('differs: ','eltér: ')+t(b):''].filter(Boolean).join('; ')}
const WORD=d=>d===0?['the same','azonos']:d<=.15?['nearly the same','szinte azonos']:d<=.4?['close','közeli']:d<=.8?['somewhat different','kissé eltér']:d<=1.5?['different','eltér']:['very different','nagyon eltér'];
function cmp(i,j){const a=E[i],b=E[j],n=(PN[a.s]||{})[b.s],p=tab(v).P[i][j];
  const rows=keys().map(k=>{const d=diff(k,i,j),w=d==null?null:WORD(d);return`<tr><th scope="row">${nm(k)}</th><td>${show(k,a)}</td><td>${show(k,b)}</td><td>${d==null?`<span class="mu">${L2('not counted','nem számít bele')}</span>`:`<i class="mt" style="--w:${Math.round(100*(1-d/3))}%"></i><span>${(k==='mohs'&&a.mohs==null&&b.mohs==null?L2('neither is solid','egyik sem szilárd'):noR(k,a,b))||L2(...w)}</span>`}</td></tr>`}).join('');
  return`<h3>${L2(`${a.name} and ${low(b.name)}`,`${a.name} és ${low(b.name)}`)}</h3>${n?`<p>${L2(...n)}</p>`:''}${p==null?`<p>${L2('Too few measured values to compare the two from this point of view.','Túl kevés a mért érték ahhoz, hogy ebből a szempontból összevessük őket.')}</p>`:''}
  <div class="tw"><table><thead><tr><th scope="col">${L2('Property','Tulajdonság')}</th><th scope="col">${a.name}</th><th scope="col">${b.name}</th><th scope="col">${L2('How close','Mennyire közeli')}</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${keys().includes('dens')?`<p class="note">${L2('Melting points are at normal pressure (1 atm).','Az olvadáspont normál légköri nyomásra (1 atm) vonatkozik.')}</p>`:''}
  <p><button class="sm" data-go="${b.z}">${L2(`What is ${low(b.name)} most like?`,`Mire hasonlít a legjobban ${az(b.name)}?`)}</button></p>`}
function html(){
  const i=A.sel()-1,a=E[i],L=list(i),t=tab(v),cand=E.filter((e,k)=>t.near[k]>=0),good=cand.filter(e=>kin(e,E[t.near[e.z-1]])).length;
  if(pk==null||pk===i)pk=L.length?L[0]:null;
  const rel=Object.keys(PN[a.s]||{}).map(s=>E.findIndex(e=>e.s===s)).filter(j=>!L.includes(j));
  const opts=E.slice().sort((x,y)=>x.name.localeCompare(y.name,A.lang())).map(e=>`<option value="${e.z}"${e.z===a.z?' selected':''}>${e.name} (${e.s})</option>`).join('');
  return`<div class="ac"><label class="af"><span>${L2('Element','Elem')}</span><select id="sie">${opts}</select></label><div class="row" role="group" aria-label="${L2('Compare by','Szempont')}">${Object.keys(V).map(k=>`<button class="sm" data-v="${k}" aria-pressed="${v===k}">${L2(V[k][0],V[k][1])}</button>`).join('')}</div></div>
  ${L.length?`<div class="si"><div><h3>${L2(`Most like ${low(a.name)}`,`Mire hasonlít a legjobban ${az(a.name)}?`)}</h3><ol>${L.map(j=>`<li><button data-p="${j}" aria-pressed="${j===pk}"><b class="siy" style="background:var(--${E[j].cat})">${E[j].s}</b><span class="sin"><b>${E[j].name}</b><small>${why(i,j)}</small></span><span class="sip">${pct(t.P[i][j])}</span></button></li>`).join('')}</ol>
   ${rel.length?`<p class="note">${L2('Chemists also compare it with: ','A vegyészek ezzel is össze szokták vetni: ')}${rel.map(j=>`<button class="lk" data-p="${j}" aria-pressed="${j===pk}">${E[j].name}</button>`).join(', ')}</p>`:''}</div><div class="sc" aria-live="polite">${pk!=null?cmp(i,pk):''}</div></div>`
   :`<p>${L2(`Too few values of ${low(a.name)} have been measured to compare it${v==='all'?' in every respect. Try one of the other points of view':''}.`,`${a.name}: túl kevés a mért érték az összevetéshez${v==='all'?' minden szempontból. Próbáld ki a másik két szempontot':''}.`)}</p>`}
  <p class="note">${L2(`99% means: more alike than 99% of the ${t.n} pairs of elements that can be compared in this view. Values are measured, except for hazard, which is a classification; that noble gases hardly react is counted. Group and period are left out on purpose. Even so, the closest partner is from the same column, or the same row of lanthanides or actinides, for ${good} of ${cand.length} elements: that is the periodic law. The result depends on which properties we choose, so there is no single right order.`,`A 99% azt jelenti: jobban hasonlítanak egymásra, mint az ebben a nézetben összevethető ${t.n} elempár 99%-a. Mért értékeket vetünk össze, a veszélyesség viszont besorolás; azt viszont beszámítjuk, hogy a nemesgázok alig reagálnak. A csoportot és a periódust szándékosan kihagytuk. A legközelebbi pár ${cand.length} elem közül ${good} esetében mégis ugyanabból az oszlopból, illetve a lantanoidák vagy az aktinoidák azonos sorából kerül ki: ez a periódusos törvény. Az eredmény azon is múlik, mely tulajdonságokat választjuk, ezért nincs egyetlen helyes sorrend.`)}</p>`}
function draw(box){
  const f=document.activeElement,id=f&&box.contains(f)?f.id?'#'+f.id:f.dataset.v?`[data-v="${f.dataset.v}"]`:f.dataset.p?`[data-p="${f.dataset.p}"]`:null:null;
  box.innerHTML=html();const n=id&&box.querySelector(id);if(n)n.focus({preventScroll:true});
  box.querySelector('#sie').onchange=e=>A.pick(+e.target.value);
  box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{v=b.dataset.v;A.redraw()});
  box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{pk=+b.dataset.p;A.redraw()});
  box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{pk=A.sel()-1;A.pick(+b.dataset.go)})}
let last=0;
return{draw:box=>{const s=A.sel();if(last&&last!==s&&pk!==last-1)pk=null;last=s;draw(box)},
  key:()=>`<p class="note">${L2(`The darker, the more like ${low(E[A.sel()-1].name)}. Tap another element to compare with that one.`,`Minél sötétebb, annál hasonlóbb ehhez: ${low(E[A.sel()-1].name)}. Koppints egy másik elemre, és azzal vetjük össze a többit.`)}</p>`,
  tile:e=>{const i=A.sel()-1;if(e.z-1===i)return{bg:'#4b7bff',cls:'lt'};const p=tab(v).P[i][e.z-1];return p==null?{bg:'var(--u)',cls:''}:A.heat(Math.max(0,(p-.35)/.65)**2)},
  val:e=>{const p=tab(v).P[A.sel()-1][e.z-1];return e.z===A.sel()?'':p==null?'—':pct(p)},
  text:e=>{const p=tab(v).P[A.sel()-1][e.z-1];return p==null?'':pct(p)},
  hash:()=>(v==='chem'?[]:['by='+v]).concat(pk!=null&&pk!==list(A.sel()-1)[0]&&pk!==A.sel()-1?['with='+E[pk].nameEn.toLowerCase()]:[]),
  from:P=>{v=Object.hasOwn(V,P.by||'')?P.by:'chem';const e=A.find(P.with);pk=e?e.z-1:null;last=0;return 2},
  tab,V};
};
