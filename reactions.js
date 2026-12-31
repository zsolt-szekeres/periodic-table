// Two views of the Reactions tab: rx, how an element reacts with water, air and acids (one of them at a time), and make, how it is obtained.
// Used by index.html: const RX=window.REACTIONS({...helpers}). The texts are in reactdata.js, loaded when one of the two views opens first
window.REACTIONS=A=>{
const{E,tr,esc}=A,L2=(en,hu)=>A.lang()==='hu'?hu:en,lv=()=>A.level();
let med='w',only=null,busy=false,bad=false,hot=null; // the medium shown; the group picked in the legend; loading; loading failed; the row to point out after a jump
const MED={w:'Water',a:'Air',d:'Dilute hydrochloric acid',nitric:'Dilute nitric acid',ncon:'Concentrated nitric acid',scold:'Cold concentrated sulfuric acid',shot:'Hot concentrated sulfuric acid'};
// the two oxidising acids come at the Core level; each has a second switch
const ACID=[['Nitric acid',{nitric:'Dilute',ncon:'Concentrated'}],['Sulfuric acid',{scold:'Concentrated, cold',shot:'Concentrated, hot'}]],acid=()=>ACID.find(a=>a[1][cur()]),cur=()=>A.level()<2&&!'wad'.includes(med)?'w':med;
const LINK={a:'air',d:'acid',nitric:'nitric-dilute',ncon:'nitric-conc',scold:'sulfuric-cold',shot:'sulfuric-hot'};
// state: name in the legend, word on the tile, colour
const ST={v:['Vigorous','vigorous','#fa9978'],r:['Reacts','reacts','#efc074'],s:['Slow','slow','#f7e5a5'],e:['Partly','partly','#d7c6f4'],m:['In moist air','if moist','#99d6d3'],p:['Protected by a layer','shielded','#96c1ef'],t:['Only when heated or lit','if heated','#efb1cc'],x:['Depends on its form','varies','#e9dcc3'],n:['Does not react','no','#d5e0e5']};
const KD={lab:['Laboratory reaction','laboratory','#94dccc'],hist:['Historical experiment','historical','#e5c4ed'],research:['Research laboratory','research','#bedb9e'],sep:['Physical separation','separation','#f7d795'],ind:['Industrial process','industry','#a9c8f4']};
const NOTE={w:'What happens in cold water with little oxygen in it. Steam often reacts with metals that cold water leaves alone.',a:'What happens in air at room temperature. Many metals cover themselves with a thin layer of oxide that keeps the air away from the rest.',d:'What happens in cold dilute hydrochloric acid. Metals that dissolve give off hydrogen. “Does not react” holds for this acid only: others may still attack the metal.',nitric:'What happens in dilute nitric acid. Its nitrate ion takes electrons more strongly than the hydrogen ion does, so it also dissolves copper and silver. The gas is mostly nitrogen monoxide, not hydrogen.',ncon:'What happens in concentrated nitric acid. The gas is mostly brown, poisonous nitrogen dioxide. In the cold acid a thin layer protects iron, aluminium and chromium.',scold:'What happens in cold concentrated sulfuric acid. A thin layer protects iron, aluminium and lead, so the reaction almost stops.',shot:'What happens in hot concentrated sulfuric acid. Here the sulfur of the acid takes the electrons, so the gas is poisonous sulfur dioxide, not hydrogen.'};
const on=()=>A.mode()==='rx'||A.mode()==='make',D=()=>window.REACT;
function load(){if(D()||busy)return;busy=true;const s=document.createElement('script');s.src='reactdata.js?v=4030d0ca';s.onload=()=>{busy=false;bad=false;if(on())A.again()};s.onerror=()=>{busy=false;bad=true;s.remove();if(on())A.again()};document.head.append(s)}
const rows=s=>D()&&D()[s]?D()[s].rows.filter(r=>r.lv<=lv()):[],make=s=>rows(s).filter(r=>r.k==='make'),of=(s,k)=>rows(s).find(r=>r.k===k);
// the group an element belongs to in the view: how it behaves in the medium, or the kind of its first example
const grp=e=>A.mode()==='make'?(make(e.s)[0]||{}).kind:(of(e.s,cur())||{}).st,G=()=>A.mode()==='make'?KD:ST;
const text=r=>A.level()<2&&r.sen?L2(r.sen,r.shu):L2(r.ten,r.thu),title=r=>A.level()<2&&r.ben?L2(r.ben,r.bhu):r.en?L2(r.en,r.hu):'';
const sup='⁰¹²³⁴⁵⁶⁷⁸⁹',sub='₀₁₂₃₄₅₆₇₈₉';
const eqT=s=>s.replace(/\^(\d*)([+-])/g,(_,n,c)=>[...n].map(d=>sup[d]).join('')+(c==='+'?'⁺':'⁻')).replace(/([A-Za-z)\]])(\d+)/g,(_,a,n)=>a+[...n].map(d=>sub[d]).join(''));
const waits=()=>`<p class="note">${tr(bad?'The reactions could not be loaded. Check your connection and open the view again.':'The reactions are loading…')}</p>`;
const seg=(k,t,on)=>`<button type="button" data-rm="${k}" aria-pressed="${on}">${tr(t)}</button>`;
function key(){
  if(!D())load();
  const mk=A.mode()==='make',K=G(),n={};let all=0;E.forEach(e=>{const g=grp(e);if(!g)return;all++;for(const x of mk?new Set(make(e.s).map(r=>r.kind)):[g])n[x]=(n[x]||0)+1});
  return`<h2>${tr(mk?'How is it obtained?':'How does it react?')}</h2>${mk?'':`<div class="seg rxm" role="group" aria-label="${tr('With what')}">${['w','a','d'].map(k=>seg(k,k==='d'&&A.level()>1?'Dilute HCl':MED[k],k===cur())).join('')}${A.level()<2?'':ACID.map(a=>seg(Object.keys(a[1])[0],a[0],a===acid())).join('')}</div>${acid()?`<div class="seg rxm" role="group" aria-label="${tr(acid()[0])}">${Object.entries(acid()[1]).map(([k,t])=>seg(k,t,k===cur())).join('')}</div>`:''}`}
  ${D()?`<div class="chips">${Object.keys(K).filter(k=>n[k]).map(k=>`<button type="button" class="chip" data-rk="${k}" aria-pressed="${only===k}" style="background:${K[k][2]}">${tr(K[k][0])} ${n[k]}</button>`).join('')}</div>`:waits()}
  <p class="note">${tr(mk?(A.level()<2?'The colour shows the first example in the panel, not how most of the element is made.':'The colour shows the first example in the panel. It may be a school experiment, a famous old one or an industrial process, so it does not say how most of the element is made. The numbers in the legend count every example.'):NOTE[cur()])}</p>
  <p class="note">${D()?tr(A.level()<2?'{0} well-known elements; more of them come at the Core level.':'{0} elements have an example here; grey tiles have none.',all):''} ${tr('These are descriptions, not instructions: many of the reactions are dangerous or give off poisonous gas. Do not try them at home.')}</p>`}
// the sources are numbered in the order in which the panel shows them
let num=[];const nr=i=>{if(!num.includes(i))num.push(i);return num.indexOf(i)+1};
const cites=(e,r)=>r.src.length?`<sup class="rf0">${r.src.map(i=>{const u=D()[e.s].src[i];return`<a href="${esc(u)}" target="_blank" rel="noopener" title="${esc(new URL(u).hostname.replace(/^www\./,''))}" aria-label="${tr('Source')} ${nr(i)}">${nr(i)}</a>`}).join(', ')}</sup>`:'';
function row(e,r){
  const mk=r.k==='make',K=mk?KD[r.kind]:ST[r.st],t=title(r),peers=(r.o||[]).filter(s=>rows(s).some(x=>x.eq===r.eq));
  return`<li tabindex="-1" data-ri="${D()[e.s].rows.indexOf(r)}"${!mk&&r.k===cur()?' class="now"':''}><b>${t||tr(K[0])}</b>${K&&t?` <span class="rb" style="background:${K[2]}">${tr(K[0])}</span>`:''}<p>${esc(text(r))} ${cites(e,r)}</p>${r.eq&&r.elv<=lv()?`<p class="req">${esc(eqT(r.eq))}</p>`:''}${peers.length?`<p class="rj">${tr('The same reaction from the other side:')} ${peers.map(s=>`<button type="button" class="lk" data-rj="${s}" data-re="${esc(r.eq)}">${E.find(x=>x.s===s).name}</button>`).join(', ')}</p>`:''}</li>`}
function fig(e){
  const mk=A.mode()==='make',H=`<h3>${tr(mk?'How is it obtained?':'How does it react?')}</h3>`,box=b=>`<section class="full rxs">${H}${b}</section>`;
  if(!D())return box(waits());num=[];
  const R=rows(e.s).filter(r=>(r.k==='make')===mk);if(!R.length)return box(`<p class="note">${tr(D()[e.s]&&D()[e.s].rows.some(r=>(r.k==='make')===mk)?'There is no example for this element at this level. Go up a level to see some.':'There is no example for this element yet.')}</p>`);
  if(mk)return box(`<ul class="rl">${make(e.s).map(r=>row(e,r)).join('')}</ul>`);
  const m=cur(),three=[...new Set([m,...(acid()?ACID.flatMap(a=>Object.keys(a[1])):['w','a','d'])])].map(k=>of(e.s,k)).filter(Boolean),rest=R.filter(r=>!three.includes(r)),open=hot&&hot[0]===e.s&&rest.some(r=>r.eq===hot[1]);
  const none=of(e.s,m)?'':`<p class="note">${tr('{0}: no data here for this element.',tr(MED[m]))}</p>`;
  if(!three.length)return box(none+`<ul class="rl">${rest.map(r=>row(e,r)).join('')}</ul>`);
  return box(none+`<ul class="rl">${three.map(r=>row(e,r)).join('')}</ul>${rest.length?`<details${open?' open':''}><summary>${tr('More reactions')} (${rest.length})</summary><ul class="rl">${rest.map(r=>row(e,r)).join('')}</ul></details>`:''}`)}
// the same reaction at another element: change the view if it stands there under the other heading, then point the row out
function jump(s,eq){
  const r=rows(s).find(x=>x.eq===eq);if(!r)return;hot=[s,eq];const m=r.k==='make'?'make':'rx';if(A.mode()!==m){only=null;A.setMode(m)}A.pick(E.find(x=>x.s===s).z);
  const n=document.querySelector(`.rxs [data-ri="${D()[s].rows.indexOf(r)}"]`);if(n){n.classList.add('hit');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})}hot=null}
document.addEventListener('click',ev=>{if(!on())return;const b=ev.target.closest('[data-rm],[data-rk],[data-rj]');if(!b)return;const d=b.dataset;
  if(d.rj)return jump(d.rj,d.re);
  if(d.rm){if(d.rm===cur())return;med=d.rm;only=null}else only=only===d.rk?null:d.rk;
  A.again();const n=document.querySelector(d.rm?`[data-rm="${d.rm}"]`:`[data-rk="${d.rk}"]`);if(n)n.focus({preventScroll:true})});
const spec={key,tile:e=>{const g=grp(e);return{bg:g?G()[g][2]:'var(--u)',cls:''}},val:e=>{const g=grp(e);return g?tr(G()[g][1]):D()?'—':''},dim:e=>!!D()&&(!grp(e)||!!only&&(A.mode()==='make'?!make(e.s).some(r=>r.kind===only):grp(e)!==only))};
return{spec,fig,on:m=>m==='rx'||m==='make',
  text:e=>{const g=grp(e);return g?(A.mode()==='make'?'':tr(MED[cur()])+': ')+tr(G()[g][0]).toLowerCase():'—'},
  tip:e=>{if(!on()||!D())return'';const r=A.mode()==='make'?make(e.s)[0]:of(e.s,cur());return r?`<span class="fm"><span>${esc(text(r))}</span></span>`:''},
  hash:m=>m==='rx'?[...(cur()!=='w'?['in='+LINK[cur()]]:[]),...(only?['group='+only]:[])]:m==='make'&&only?['group='+only]:[],
  from:(m,P)=>{if(m==='rx')med=Object.keys(LINK).find(k=>LINK[k]===P.in)||'w';if(m==='rx'||m==='make')only=Object.hasOwn(m==='make'?KD:ST,P.group||'')?P.group:null},
  reset:()=>{med='w';only=null},leave:()=>{only=null}}};
