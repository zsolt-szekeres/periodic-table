// The map of the guided tours: seven threads (rows), four levels (columns), what builds on what, and what comes next.
// The strong links are the `pre` of tours.js; here stand the places, the weaker links and the planned tours.
window.TOURMAP={
threads:[['found','Discovery and measurement','Felfedezés és mérés','#7a6a58',1],['nucl','Nucleus and origin','Atommag és eredet','#b45309',2],['atom','The atom','Az atom','#1d4ed8',4],['light','Light and colour','Fény és szín','#a21caf',2],['bond','Bonds and matter','Kötés és anyag','#15803d',4],['react','Reactions','Reakciók','#b91c1c',3],['fam','The table and its families','A táblázat és az elemcsaládok','#0f766e',7]],
// columns 0–4 Starter, 5–11 Core, 12–14 Advanced, 15–17 Expert
cols:[0,5,12,15,18],
// tour: [thread, row in it, column]
at:{read:['fam',0,0],disc:['found',0,1],weights:['found',0,5],tablehist:['found',0,6],xray:['found',0,13],avogadro:['found',0,14],uncertain:['found',0,15],wrong:['found',0,16],origin:['nucl',0,2],isotopes:['nucl',0,5],chains:['nucl',0,12],nucleus:['nucl',0,15],body:['nucl',1,3],
atom:['atom',1,1],atomhist:['atom',0,5],mole:['atom',2,5],shells:['atom',1,6],shape:['atom',0,7],sizes:['atom',2,8],spdf:['atom',0,12],radii:['atom',0,13],orbitals:['atom',1,12],halffull:['atom',1,13],jumps:['atom',2,13],relativity:['atom',0,15],inout:['atom',3,15],
colours:['light',0,8],light:['light',0,12],ioncolours:['light',1,13],spectra:['light',0,15],whycolour:['light',0,16],complexes:['light',1,17],
join:['bond',1,2],states:['bond',3,1],mix:['bond',2,3],ions:['bond',1,5],octet:['bond',1,6],bonds:['bond',1,7],forms:['bond',2,8],forces:['bond',0,12],crystals:['bond',2,12],conductors:['bond',3,13],border:['bond',3,14],magnets:['bond',2,14],mos:['bond',1,13],electroneg:['bond',0,13],phases:['bond',0,15],
react:['react',1,4],oxstates:['react',1,8],acids:['react',1,9],activity:['react',2,3],whyreact:['react',0,9],redox:['react',2,8],rates:['react',0,10],electrolysis:['react',2,10],potential:['react',2,12],
metals:['fam',1,1],ident:['fam',2,1],dmetals:['fam',1,10],halogens:['fam',2,10],oxygens:['fam',3,10],nitrogens:['fam',4,10],nobles:['fam',5,10],hydrogen:['fam',1,11],alkali:['fam',2,11],alkearth:['fam',3,11],borons:['fam',4,11],carbons:['fam',5,11],period3:['fam',6.2,10],fblock:['fam',1,14],outliers:['fam',2,14]},
// tours of one family that stand side by side: they share their gates and can be taken in any order
box:['dmetals','hydrogen','halogens','alkali','oxygens','alkearth','nitrogens','borons','carbons','nobles'],gates:['mole','acids','activity'],
// weaker links: related, a side path, not needed
rel:'xray-radii xray-outliers xray-uncertain avogadro-weights avogadro-electrolysis avogadro-uncertain avogadro-radii radii-forces radii-outliers radii-uncertain radii-weights weights-tablehist weights-mole weights-wrong weights-atomhist weights-uncertain states-mix states-forms states-uncertain join-metals metals-ident react-mole mix-body origin-body atom-disc origin-isotopes origin-nucleus ident-colours atomhist-isotopes tablehist-shape shape-period3 shape-fblock sizes-jumps sizes-inout oxstates-redox react-activity activity-metals acids-activity bonds-colours halogens-alkali halogens-nobles halogens-forces oxygens-forms oxygens-forces oxygens-nitrogens alkali-alkearth alkali-colours alkali-potential alkearth-colours alkearth-react alkearth-body borons-carbons carbons-forms carbons-conductors nitrogens-forces nitrogens-whyreact nobles-light hydrogen-isotopes hydrogen-forces dmetals-ioncolours dmetals-halffull whyreact-redox rates-acids rates-nitrogens rates-dmetals rates-alkali rates-halogens rates-forms electrolysis-borons electrolysis-hydrogen electrolysis-potential mos-magnets mos-conductors mos-complexes mos-colours whyreact-jumps forms-crystals spdf-light spdf-spectra spdf-orbitals orbitals-jumps halffull-magnets light-spectra light-chains whycolour-complexes whycolour-relativity whycolour-fblock forces-inout chains-fblock magnets-conductors jumps-potential wrong-react wrong-spectra wrong-fblock wrong-uncertain wrong-shape outliers-fblock outliers-dmetals outliers-alkali outliers-magnets outliers-relativity electroneg-outliers electroneg-uncertain electroneg-mos electroneg-sizes electroneg-jumps electroneg-inout electroneg-forces phases-forces nobles-mole xray-oxstates phases-forms phases-nobles phases-outliers phases-uncertain border-forms border-forces border-phases border-outliers border-oxygens border-nitrogens border-hydrogen'.split(' ').map(x=>x.split('-')),
// planned tours, shown on the preview only: level, name, what they build on
plan:[]};
// A: {tr, esc, lang(), level(), LV, go(i,step), opener()}. Gives open(i), next(i), done(i), finish(i)
window.TOURMAPUI=A=>{
const M=window.TOURMAP,{tr,esc}=A,T=window.TOURS,dev=/^(dev\.|localhost$|127\.)/.test(location.hostname);
const N={},by=Object.fromEntries(T.map(t=>[t.en,t.id]));
T.forEach((t,i)=>{N[t.id]={id:t.id,i,lv:t.lv,en:t.en,hu:t.hu,n:t.steps.length,pre:t.pre.map(p=>by[p])}});
if(dev)M.plan.forEach(p=>{N[p.id]={...p,i:-1}});
const ID=Object.keys(N).filter(k=>M.at[k]).sort((a,b)=>M.at[a][2]-M.at[b][2]||N[a].i-N[b].i),rel={};ID.forEach(k=>rel[k]=[]);
const REL=M.rel.filter(([a,b])=>N[a]&&N[b]);REL.forEach(([a,b])=>{rel[a].push(b);rel[b].push(a)});
const kids=k=>ID.filter(x=>N[x].pre.includes(k)),memo={},anc=k=>memo[k]||(memo[k]=new Set(N[k].pre.flatMap(p=>[p,...anc(p)])));
// tours read to the end, kept in this browser only
let D=new Set();try{D=new Set(JSON.parse(localStorage.getItem('pt-tours')||'[]').filter(k=>N[k]))}catch(x){}
const save=()=>{try{D.size?localStorage.setItem('pt-tours',JSON.stringify([...D])):localStorage.removeItem('pt-tours')}catch(x){}};
const known=k=>D.has(k)||N[k].lv<A.level(),open_=k=>N[k].pre.every(known),state=k=>N[k].i<0?'plan':D.has(k)?'done':open_(k)?'ready':'later';
const name=k=>N[k][A.lang()],short=k=>name(k).replace(/([?:]) .*/,(m,c)=>c==='?'?c:''),miss=k=>ID.filter(x=>anc(k).has(x)&&!known(x));
// what to take after tour i: onwards on the same thread, a branch it opens, a related one; only tours whose foundations are there
function next(i){
  const k=T[i].id,have=new Set([...D,k,...anc(k)]),L=T[i].lv,th=x=>M.at[x][0]===M.at[k][0],ok=x=>N[x].i>=0&&!have.has(x)&&N[x].lv<=L+1&&N[x].pre.every(p=>have.has(p)||N[p].lv<Math.min(L,N[x].lv)),R=[],add=l=>{const x=l.find(y=>ok(y)&&!R.includes(y));if(x)R.push(x)};
  const near=(a,b)=>N[a].lv-N[b].lv||N[a].i-N[b].i,B=M.box.includes(k)?M.box.filter(x=>x!==k&&N[x]&&N[x].i>=0).sort((a,b)=>(N[a].i<i)-(N[b].i<i)||N[a].i-N[b].i):[],K=kids(k).sort(near),W=rel[k].filter(x=>N[x].lv>=L).sort(near),far=x=>(N[x].i-i+T.length)%T.length,rest=ID.filter(x=>N[x].i>=0&&N[x].lv>=L).sort((a,b)=>N[a].lv-N[b].lv||far(a)-far(b));
  add(B);add(K.filter(th));add(K);add(W);for(const l of[K,W,rest.filter(th),rest])while(R.length<3){const n=R.length;add(l);if(R.length===n)break}
  return R.slice(0,3).map(x=>N[x].i);
}
const PX=168,PY=60,NW=142,NH=50,LX=132,GAP=22;
const X=c=>LX+14+c*PX+M.cols.slice(1,4).filter(v=>c>=v).length*GAP;
let dlg=null,sel=null,all=false,thr='fam',qry='';
const F={},find=()=>{const l=A.lang();return(F[l]||(F[l]=window.TOURFIND(T,l)))(qry,A.level()).slice(0,8)};
const small=()=>matchMedia('(max-width:700px)').matches,$$=s=>dlg.querySelector(s);
const chip=k=>`<button type="button" class="tkc" data-n="${k}" style="--c:${col(k)}">${D.has(k)?'✓ ':''}${esc(name(k))}</button>`,col=k=>M.threads.find(t=>t[0]===M.at[k][0])[3];
const says={done:'done',ready:'you can start it',later:'better after some others',plan:'planned'};
const node=(k,st='')=>{const s=state(k);return`<button type="button" class="tkn ${s}" data-n="${k}" aria-pressed="${k===sel}" title="${esc(name(k))}" style="--c:${col(k)};${st}"><span>${s==='done'?'<b>✓</b> ':''}${esc(small()?name(k):short(k))}</span><i class="sr">, ${tr(A.LV[N[k].lv-1])}, ${tr(says[s])}</i></button>`};
function canvas(){
  const Y={};let y=44;M.threads.forEach(([k,,,,r])=>{Y[k]=y;y+=r*PY+22});const W=X(17)+NW+18,H=y,pos=k=>{const[t,r,c]=M.at[k];return[X(c),Y[t]+10+r*PY]};
  const cur=(x,y0,u,v)=>{const d=Math.max(20,Math.min(100,(u-x)/2));return`M${x} ${y0}C${x+d} ${y0} ${u-d} ${v} ${u-7} ${v}`};
  // a line that would run behind another tour looks as if it came from there: it goes round, in the gap between two rows
  const P=ID.map(k=>[k,...pos(k)]),used={};
  const hid=(a,b,x,y0,u,v)=>{const d=Math.max(20,Math.min(100,(u-x)/2));let n=0;for(let i=1;i<60;i++){const t=i/60,q=1-t,c=(a,b,c,d)=>q*q*q*a+3*q*q*t*b+3*q*t*t*c+t*t*t*d,X0=c(x,x+d,u-7-d,u-7),Y0=c(y0,y0,v,v);if(P.some(([k,l,t0])=>k!==a&&k!==b&&X0>l&&X0<l+NW&&Y0>t0&&Y0<t0+NH))n++}return n*(u-x)/60};
  const way=(a,b,x,y0,u,v)=>{if(u-x<60||hid(a,b,x,y0,u,v)<45)return cur(x,y0,u,v);
    const L=[];for(const y1 of[y0,v])for(const o of[-PY/2,PY/2])L.push(y1+o);
    const free=y1=>!P.some(([k,l,t0])=>k!==a&&k!==b&&l+NW>x+4&&l<u-4&&y1>t0-2&&y1<t0+NH+2),l=L.filter(free).sort((p,q)=>(used[p]||0)-(used[q]||0)||Math.abs(p-y0)+Math.abs(p-v)-Math.abs(q-y0)-Math.abs(q-v))[0];
    if(l==null)return cur(x,y0,u,v);const n=used[l]=(used[l]||0)+1,y=l+[0,3,-3][(n-1)%3],e=u-7;
    return`M${x} ${y0}C${x+15} ${y0} ${x+9} ${y} ${x+24} ${y}H${u-26}C${u-13} ${y} ${u-20} ${v} ${e} ${v}`};
  const B=M.box.filter(k=>N[k]).map(pos),bx=Math.min(...B.map(p=>p[0]))-8,by0=Math.min(...B.map(p=>p[1]))-8,bw=Math.max(...B.map(p=>p[0]))+NW+8-bx,bh=Math.max(...B.map(p=>p[1]))+NH+8-by0;
  let g='';
  REL.forEach(([a,b])=>{let[p,q]=[pos(a),pos(b)];if(p[0]>q[0])[p,q]=[q,p];g+=`<path class="w" data-a="${a}" data-b="${b}" d="${p[0]===q[0]?`M${p[0]+NW} ${p[1]+NH/2}C${p[0]+NW+24} ${p[1]+NH/2} ${q[0]+NW+24} ${q[1]+NH/2} ${q[0]+NW} ${q[1]+NH/2}`:cur(p[0]+NW,p[1]+NH/2,q[0]+7,q[1]+NH/2)}"/>`});
  ID.forEach(k=>N[k].pre.forEach(p=>{if(M.box.includes(k)&&M.gates.includes(p)&&k!=='nobles')return;const a=pos(p),b=pos(k);g+=`<path class="s" data-a="${p}" data-b="${k}" style="--c:${col(p)}" marker-end="url(#tka)" d="${way(p,k,a[0]+NW,a[1]+NH/2,b[0],b[1]+NH/2)}"/>`}));
  M.gates.forEach((p,i)=>{const a=pos(p);g+=`<path class="s gate" data-a="${p}" data-b="box" style="--c:${col(p)}" marker-end="url(#tka)" d="${cur(a[0]+NW,a[1]+NH/2,bx,by0+90+i*22)}"/>`});
  return`<div class="tkv" tabindex="-1"><div class="tkw" style="width:${W}px;height:${H}px">
  <div class="tkh" style="width:${W}px">${A.LV.map((n,i)=>{const a=X(M.cols[i])-6,b=X(M.cols[i+1]-1)+NW+6;return`<span style="left:${a}px;width:${b-a}px"><b>${tr(n)}</b></span>`}).join('')}</div>
  ${M.threads.map(([k,en,hu,c,r])=>`<div class="tkl" style="top:${Y[k]}px;width:${W}px;height:${r*PY+12}px;--c:${c}"><span>${A.lang()==='hu'?hu:en}</span></div>`).join('')}
  <div class="tkb" style="left:${bx}px;top:${by0}px;width:${bw}px;height:${bh}px"></div>
  <svg width="${W}" height="${H}" aria-hidden="true"><defs><marker id="tka" viewBox="0 0 8 8" refX="1" refY="4" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="context-stroke"/></marker></defs>${g}</svg>
  ${ID.map(k=>{const p=pos(k);return node(k,`left:${p[0]}px;top:${p[1]}px`)}).join('')}</div></div>`;
}
const list=()=>`<div class="tkt" role="group" aria-label="${tr('Threads')}">${M.threads.map(([k,en,hu,c])=>`<button type="button" data-th="${k}" aria-pressed="${k===thr}" style="--c:${c}">${A.lang()==='hu'?hu:en}</button>`).join('')}</div><div class="tkv">${A.LV.map((n,i)=>{const K=ID.filter(k=>M.at[k][0]===thr&&N[k].lv===i+1);return K.length?`<h3>${tr(n)}</h3>${K.map(k=>node(k)).join('')}`:''}).join('')}</div>`;
// how far the reader is: always under the map, whether or not a tour is chosen
const prog=()=>`<p class="tn tkg"><span>${tr('{0} of {1} tours done',[...D].length,T.length)} · ${tr('Kept only in this browser.')}</span>${D.size?`<button type="button" class="sm" id="tmR">${tr('Clear my progress')}</button>`:''}</p>`;
function info(){
  if(!sel)return`<p>${tr('Choose a tour to see what it builds on and where it leads. Nothing is locked: you can start any tour.')}</p>`;
  const n=N[sel],m=miss(sel),row=(t,K)=>K.length?`<div class="tkr"><span class="tn">${tr(t)}</span> ${K.map(chip).join('')}</div>`:'',st=T.filter(t=>m.includes(t.id)).reduce((s,t)=>s+t.steps.length,0),first=m.find(open_);
  return`<div class="tki"><div><h3>${esc(name(sel))}</h3><p class="tn">${tr(A.LV[n.lv-1])}${n.i<0?` · ${tr('planned')}`:` · ${n.n} ${tr('steps')}${D.has(sel)?` · ✓ ${tr('done')}`:''}`}</p>
  ${m.length&&n.i>=0?`<p>${m.length===1?tr('Better after one other tour.'):tr('Better after {0} other tours, {1} steps in all.',m.length,st)}${first&&m.length>1?' '+tr('Begin with:')+' '+chip(first):''}</p>`:''}</div>
  <div class="tka">${n.i<0?'':`<button type="button" class="pri" id="tmG">${tr('Start')}</button><button type="button" class="sm" id="tmD" aria-pressed="${D.has(sel)}">${tr(D.has(sel)?'Not done yet':'Mark as done')}</button>`}</div></div>
  ${row('Builds on:',n.pre)}${row('Leads to:',kids(sel))}${row('Related:',rel[sel])}`;
}
function mark(){ // what the chosen tour builds on stands out, with the tours it leads to and its related ones
  const on=sel?new Set([sel,...anc(sel)]):null,near=sel?new Set([...kids(sel),...rel[sel]]):null,w=$$('.tkw');
  dlg.querySelectorAll('.tkn').forEach(b=>{const k=b.dataset.n;b.setAttribute('aria-pressed',k===sel);b.classList.toggle('on',!!sel&&on.has(k));b.classList.toggle('dim',!!sel&&!on.has(k)&&!near.has(k))});
  if(!w)return;w.classList.toggle('has',!!sel);
  const inBox=k=>M.box.includes(k);
  w.querySelectorAll('path[data-a]').forEach(p=>{const{a,b}=p.dataset,x=b==='box'?sel&&(a===sel||inBox(sel)&&N[sel].pre.length>2&&on.has(a)):p.classList.contains('w')?a===sel||b===sel:sel&&on.has(a)&&(on.has(b)||a===sel);p.classList.toggle('on',!!x)});
}
function choose(k,move){
  sel=k;if(k&&small()&&M.at[k][0]!==thr){thr=M.at[k][0];draw()}
  else{$$('.tkf').innerHTML=info();mark();wire($$('.tkf'))}
  if(move&&k){const b=$$(`.tkn[data-n=${k}]`);if(b)b.scrollIntoView({block:'nearest',inline:'center'})}
}
function wire(root){
  root.querySelectorAll('.tkc').forEach(b=>b.onclick=()=>{const k=b.dataset.n;choose(k,true);const n=$$(`.tkn[data-n=${k}]`);if(n)n.focus({preventScroll:true})});
  const on=(id,f)=>{const b=root.querySelector(id);if(b)b.onclick=f};
  on('#tmG',()=>{const i=N[sel].i;dlg.close('go');A.go(i)});
  on('#tmD',()=>{D.has(sel)?D.delete(sel):D.add(sel);save();draw();$$('#tmD').focus()});
}
// the search above the map: the list opens under the field, a choice closes it and shows the tour on the map
function hits(){
  const o=$$('.tks ul'),n=$$('.tks [role=status]'),R=qry.trim().length>1?find():null;
  o.hidden=!R||!R.length;o.innerHTML=(R||[]).map(({id,step})=>`<li><button type="button" data-h="${id}" style="--c:${col(id)}"><b>${esc(name(id))}</b> <span class="tn">${tr(A.LV[N[id].lv-1])}${D.has(id)?` · ✓ ${tr('done')}`:''}</span></button>${step==null?'':`<button type="button" class="sm" data-h="${id}" data-s="${step}" title="${tr('Open the tour at this step')}">${tr('Step {0}',step+1)}</button>`}</li>`).join('');
  n.textContent=!R?'':R.length?tr('Tours found: {0}',R.length):tr('No tour found. Try another word.');n.classList.toggle('sr',!R||!!R.length);
  $$('.tks .cl').hidden=!qry;
  o.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.h;if(b.dataset.s){dlg.close('go');A.go(N[k].i,+b.dataset.s);return}shut();$$('.tks input').blur();choose(k,true);const t=$$(`.tkn[data-n=${k}]`);if(t)t.focus({preventScroll:true})});
}
const shut=()=>{const o=$$('.tks ul');if(o)o.hidden=true};
function seek(){
  const f=$$('.tks input'),box=$$('.tks');f.value=qry;$$('.tks .cl').hidden=!qry;
  f.oninput=()=>{qry=f.value;hits()};f.onfocus=()=>{if(qry)hits()};
  $$('.tks .cl').onclick=()=>{qry=f.value='';hits();f.focus()};
  box.onkeydown=e=>{
    const B=[f,...box.querySelectorAll('ul:not([hidden]) button[data-h]:not([data-s])')],i=B.indexOf(e.target.closest('li')?e.target.closest('li').firstChild:f);
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const b=B[i+(e.key==='ArrowDown'?1:-1)];if(b)b.focus()}
    else if(e.key==='Enter'&&e.target===f){e.preventDefault();if(B[1])B[1].click()}
    else if(e.key==='Escape'&&(qry||e.target!==f)){e.preventDefault();e.stopPropagation();qry=f.value='';hits();f.focus()}
  };
  // leaving with the Tab key closes the list. Not every loss of focus may: Safari gives a tapped button no focus, and a list closed at the touch would swallow the tap
  let tab=false;box.addEventListener('keydown',e=>{tab=e.key==='Tab'},true);box.addEventListener('pointerdown',()=>{tab=false},true);
  box.addEventListener('focusout',e=>{if(tab&&e.relatedTarget&&!box.contains(e.relatedTarget))shut();if(!box.contains(e.relatedTarget))tab=false});
}
function fit(){const v=$$('.tkv'),w=$$('.tkw');if(w)w.style.zoom=all?Math.min(1,(v.clientWidth-4)/w.offsetWidth):''}
function draw(){
  const v0=$$('.tkv'),at=v0?[v0.scrollLeft,v0.scrollTop]:null,s=small();
  dlg.innerHTML=`<div class="tkx"><h2>${tr('Map of the tours')}</h2><div class="tks" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="text" enterkeyhint="search" placeholder="${tr('Search the tours')}" aria-label="${tr('Search the tours')}" autocomplete="off" maxlength="80"><button type="button" class="cl" aria-label="${tr('Clear the search')}" hidden>✕</button><ul hidden></ul><p role="status" class="sr"></p></div>${s?'':`<button type="button" class="sm" id="tmZ" aria-pressed="${all}">${tr('Whole map')}</button>`}<button type="button" class="sm" id="tmX" aria-label="${tr('Close')}">✕</button></div>
  ${s?list():canvas()}<div class="tkf" aria-live="polite">${info()}</div>${prog()}
  ${s?'':`<p class="tkk tn"><span class="k ready"></span>${tr('you can start it')} <span class="k done">✓</span>${tr('done')} <span class="k later"></span>${tr('better after some others')}${dev&&M.plan.length?` <span class="k plan"></span>${tr('planned')}`:''} <span class="k ln"></span>${tr('builds on')} <span class="k lw"></span>${tr('related, shown for the chosen tour')}</p>`}`;
  // clearing takes two taps: the first only asks
  const r=$$('#tmR');if(r)r.onclick=()=>{if(r.dataset.sure){D.clear();save();draw();$$('#tmX').focus()}else{r.dataset.sure=1;r.textContent=tr('Really clear? Tap again')}};
  seek();$$('#tmX').onclick=()=>dlg.close();
  const z=$$('#tmZ');if(z)z.onclick=()=>{all=!all;z.setAttribute('aria-pressed',all);fit()};
  dlg.querySelectorAll('.tkn').forEach(b=>b.onclick=()=>choose(sel===b.dataset.n?null:b.dataset.n));
  dlg.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{thr=b.dataset.th;sel=null;draw();$$(`[data-th=${thr}]`).focus()});
  const tb=$$('.tkt [aria-pressed=true]');if(tb)tb.scrollIntoView({block:'nearest',inline:'center'});
  wire($$('.tkf'));mark();fit();
  const v=$$('.tkv');if(at&&!s){v.scrollLeft=at[0];v.scrollTop=at[1]}
  // the map can be pulled with the mouse
  if(!s)v.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.button||e.target.closest('button'))return;const x=e.clientX+v.scrollLeft,y=e.clientY+v.scrollTop;v.setPointerCapture(e.pointerId);v.classList.add('drag');v.onpointermove=m=>{v.scrollLeft=x-m.clientX;v.scrollTop=y-m.clientY};v.onpointerup=v.onpointercancel=()=>{v.onpointermove=null;v.classList.remove('drag')}};
}
function open(i){
  if(dlg)dlg.remove();dlg=document.createElement('dialog');dlg.id='tmap';dlg.setAttribute('aria-label',tr('Map of the tours'));document.body.append(dlg);qry='';
  sel=i>=0?T[i].id:null;if(sel)thr=M.at[sel][0];draw();
  const rs=()=>{if(dlg&&small()!==!$$('.tkw'))draw();else fit()};addEventListener('resize',rs);
  dlg.onpointerdown=e=>{if(!e.target.closest('.tks'))shut()};
  dlg.onclose=()=>{removeEventListener('resize',rs);const go=dlg.returnValue==='go';dlg.remove();dlg=null;if(!go)A.opener()};
  dlg.showModal();fit();const v=$$('.tkv');
  if(sel){const b=$$(`.tkn[data-n=${sel}]`);b.scrollIntoView({block:'center',inline:'center'});b.focus({preventScroll:true})}
  else{if($$('.tkw')){v.scrollLeft=X(M.cols[A.level()-1])-LX-14;v.scrollTop=A.level()===1?Math.max(0,$$('.tkn[data-n=read]').offsetTop-v.clientHeight*.72):0}const f=$$('.tkn.ready');if(f)f.focus({preventScroll:true})}
}
return{open,next,done:i=>D.has(T[i].id),finish:i=>{const k=T[i].id;if(!D.has(k)){D.add(k);save()}},N,anc,rel};
};
