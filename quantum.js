// The Quantum section: ground state, orbitals, excited states, and notes for calculations.
// Data: quantum-data.js (levels, spectra, energies) and orbitals.js (radial functions, loaded when first needed).
window.QUANTUM=A=>{
const{tr,E,dec,fmt,fill,esc,hex,info,again}=A,D=window.QDATA||{L:{},S:{},R:{},O:{},X:{}},HA=27.211386,A0=52.9177,HC=1239.84198,CM=1.239841984e-4;
const BC={s:'#ff9b8a',p:'#ffc84a',d:'#6fa8ff',f:'#7fd6a0'},LN='spdf',NG=[2,10,18,36,54,86],SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',SUB='₀₁₂₃₄₅₆₇₈₉';
const supN=n=>String(n).replace(/\d/g,c=>SUP[c]),CAP=k=>2*(2*LN.indexOf(k[1])+1),key=(a,b)=>a[0]-b[0]||LN.indexOf(a[1])-LN.indexOf(b[1]);
let tab='ground',orb=null,ang=0,lev=0,cv=[.6,-.35],noRel=false,pts=null,last=0,ionq=0,cf='free',lig=0;

// --- reading the spectroscopic labels
const occOf=c=>{const o={};for(const t of c.replace(/\([^)]*\)|<[^>]*>|\?/g,'').split(/[.\s]+/)){const m=/^(\d+)([spdf])(\d*)$/.exec(t);if(m&&+m[1]<10)o[m[1]+m[2]]=(o[m[1]+m[2]]||0)+(+m[3]||1);else if(t&&/\d/.test(t))return null}return o};
const cfgS=c=>{const o=occOf(c);return o?Object.entries(o).map(([k,n])=>k+(n>1?supN(n):'')).join(' '):esc(c.replace(/\.?\([^)]*\)|<[^>]*>/g,'').replace(/\./g,' '))};
const ls=t=>{const m=/^(\d+)([A-Z])(\*?)$/.exec(t);return m&&{S:(m[1]-1)/2,m:+m[1],L:'SPDFGHIKLMNOQ'.indexOf(m[2]),l:m[2],odd:!!m[3]}};
const termH=(t,J)=>{const m=/^(\d+)(\[.*\]|[A-Z])(\*?)$/.exec(t),j=J!=null?`<sub>${J}</sub>`:'';return m?`<sup>${m[1]}</sup>${m[2]}${m[3]?'°':''}${j}`:t.replace('*','°')+j};
const termT=t=>{const m=/^(\d+)(\[.*\]|[A-Z])(\*?)$/.exec(t);return m?supN(m[1])+m[2]+(m[3]?'°':''):t.replace('*','°')};
const levels=e=>D.L[e.s]||[];
const ground=e=>levels(e)[0]||null;
const eV=v=>dec(v<.01?+v.toPrecision(2):v<10?+v.toFixed(3):+v.toFixed(2));
// all electrons of a state: the ground state's configuration with the shells named in the label replaced
function full(e,i){
  const g=fill(e.z);if(!i)return{...g};
  const l=levels(e),a=occOf(l[0][0]),b=occOf(l[i][0]);if(!a||!b)return null;
  // some labels leave out a closed shell that the ground state's label names, so try again with it kept
  for(const keep of[0,1]){
    const o={...g};let ok=true;for(const k in a)if(!(keep&&!(k in b)&&a[k]===CAP(k)))o[k]=(o[k]||0)-a[k];for(const k in b)o[k]=(o[k]||0)+b[k];
    for(const k in o){if(o[k]<0||o[k]>CAP(k))ok=false;if(!o[k])delete o[k]}
    if(ok&&Object.values(o).reduce((x,y)=>x+y,0)===e.z)return o;
  }
  return null;
}
// how many electrons sit alone in their orbital when every subshell follows Hund's rule
const single=o=>Object.entries(o).reduce((s,[k,n])=>s+Math.min(n,CAP(k)-n),0);
// Fl and Mc: spin–orbit coupling is stronger than Hund's rule, so two 7p electrons pair up in 7p1/2 (quasi-closed shell: Yakushev et al. 2014, 10.1021/ic4026766).
// Livermorium (two) and tennessine (one) come out the same either way.
const JJ={114:0,115:1},unp=e=>JJ[e.z]??single(fill(e.z));
const jjGap=e=>{const p=D.O[e.z]&&D.O[e.z]['7p'];return p?(p.e[1]-p.e[0])*HA:null};
const gap=e=>{const l=levels(e);return l.length>1?l[1][2][0][1]:null};
const blockSub=e=>{const o=fill(e.z),k=(e.block==='s'||e.block==='p'?e.per:e.block==='d'?e.per-1:e.per-2)+e.block;return o[k]?k:Object.keys(o).filter(x=>x[0]>=4&&'df'.includes(x[1])&&o[x]<CAP(x)).sort(key).pop()||Object.keys(o).pop()};
const eta=e=>e.ie==null||e.ea==null?null:(e.ie-Math.max(0,e.ea))/2/96.48533;
// valence shell as written in school: ns np for main-group elements, (n-1)d ns for the d block, (n-2)f (n-1)d ns for the f block; empty subshells left out
const valence=e=>{const o=fill(e.z),n=e.per,k=e.block==='f'?[(n-2)+'f',(n-1)+'d',n+'s',n+'p']:e.block==='d'?[(n-1)+'d',n+'s',n+'p']:[n+'s',n+'p'];return k.filter(x=>o[x]).map(x=>[x,o[x]])};
const outerS=e=>Object.keys(fill(e.z)).filter(k=>k[1]==='s').sort(key).pop();
// palladium: 5s is empty in the ground state (4d10); value for 4d9 5s1 from tools/atom.py: <r> 3.184 against 3.332 bohr
const contr=e=>{if(e.z===46)return-4.47;const s=D.O[e.z]&&D.O[e.z][outerS(e)];return!s?null:(s.r[0]/s.n-1)*100};

// --- orbital boxes
function boxes(e,i){
  const o=full(e,i);if(!o)return'';
  const core=[...NG].reverse().find(n=>{if(n>=e.z)return false;const c=fill(n);return Object.keys(c).every(k=>o[k]===c[k])}),cf=core?fill(core):{};
  let K=Object.keys(o).filter(k=>!cf[k]).sort(key);
  const sh=K.filter(k=>o[k]===CAP(k)&&K.length>3&&k[0]<e.per-('f'===k[1]?2:1)),q=ls((levels(e)[i]||[0,''])[1]);
  K=K.filter(k=>!sh.includes(k));
  // turn over as many lone spins as the total spin asks for, starting from the outermost
  let flip=0;const lone=K.reduce((s,k)=>s+Math.min(o[k],CAP(k)-o[k]),0);if(q)flip=Math.max(0,Math.round((lone-2*q.S)/2));
  const plan={};let f=flip;for(const k of [...K].sort((a,b)=>Math.min(o[a],CAP(a)-o[a])-Math.min(o[b],CAP(b)-o[b])||key(b,a))){const n=Math.min(o[k],CAP(k)-o[k]);plan[k]=Math.min(f,n);f-=plan[k]}
  const say=K.map(k=>`${k}: ${o[k]}`).join(', ');
  return`<div class="qb" role="img" aria-label="${tr('Orbital boxes')}: ${say}"><div class="qc">${core?`[${E[core-1].s}]`:''}${sh.map(k=>` ${k}${supN(o[k])}`).join('')}</div>${K.reverse().map(k=>{
    const w=CAP(k)/2,n=o[k],pair=!i&&k==='7p'&&e.z in JJ?1:Math.max(0,n-w),solo=n-2*pair;let c='';
    for(let j=0;j<w;j++){const two=j<pair,one=!two&&j<pair+solo,dn=one&&j>=pair+solo-plan[k];c+=`<i><svg viewBox="0 0 30 26">${two||(one&&!dn)?`<path d="M${two?10:15} 22V5m-4 5l4-5 4 5"/>`:''}${two||(one&&dn)?`<path d="M${two?20:15} 4V21m-4-5l4 5 4-5"/>`:''}</svg></i>`}
    return`<div class="qr"><span>${k}</span><div style="--c:${BC[k[1]]}">${c}</div></div>`}).join('')}</div>`;
}

// --- ions: take electrons off the outermost shell first (4s before 3d), add them to the next open subshell
const ORD=[[1,0],[2,0],[2,1],[3,0],[3,1],[4,0],[3,2],[4,1],[5,0],[4,2],[5,1]];
// free 3d-metal cations: +1 ground configurations (NIST), from +2 on all outer electrons sit in 3d
const ION1={21:[1,1],22:[2,1],23:[4,0],24:[5,0],25:[5,1],26:[6,1],27:[8,0],28:[9,0],29:[10,0],30:[10,1]};
function ionCfg(z,q){
  if(z>=21&&z<=30&&q>0){const o={...fill(18)},[d,s]=q===1?ION1[z]:[z-18-q,0];if(d<0)return null;if(d)o['3d']=d;if(s)o['4s']=s;return o}
  const o={...fill(z)};
  for(let i=0;i<q;i++){const k=Object.keys(o).filter(k=>o[k]).sort((a,b)=>b[0]-a[0]||LN.indexOf(b[1])-LN.indexOf(a[1]))[0];if(!k)return null;if(!--o[k])delete o[k]}
  for(let i=0;i<-q;i++){const s=ORD.map(([n,l])=>n+LN[l]).find(k=>(o[k]||0)<CAP(k));o[s]=(o[s]||0)+1}
  return o;
}
const ionName=(e,q)=>e.s+(q?(Math.abs(q)>1?supN(Math.abs(q)):'')+(q>0?'⁺':'⁻'):'');
// common ions, for the list of species with the same number of electrons
const CION={H:[-1],Li:[1],Be:[2],N:[-3],O:[-2],F:[-1],Na:[1],Mg:[2],Al:[3],P:[-3],S:[-2],Cl:[-1],K:[1],Ca:[2],Sc:[3],Ti:[2,4],V:[2,3],Cr:[2,3],Mn:[2],Fe:[2,3],Co:[2,3],Ni:[2],Cu:[1,2],Zn:[2],Ga:[3],Se:[-2],Br:[-1],Rb:[1],Sr:[2],Y:[3],Ag:[1],Cd:[2],Te:[-2],I:[-1],Cs:[1],Ba:[2],La:[3]};
function isoMark(Z){document.querySelectorAll('.tile.isoe').forEach(t=>t.classList.remove('isoe'));Z.forEach(z=>{const t=document.querySelector(`.tile[data-z="${z}"]`);if(t)t.classList.add('isoe')})}
// up to krypton any ion can be built; beyond it only the usual ions of CION, in one step, because the electron configurations in between are irregular
const ionAt=e=>e.z<=36||!!CION[e.s];
function ionPart(e){
  if(!ionAt(e))return[curM==='ion'||curM==='spin'?`<p class="note">${tr('Ions can be built here up to krypton, and beyond it these: {0}.',Object.keys(CION).filter(s=>E.find(x=>x.s===s).z>36).map(s=>ionName(E.find(x=>x.s===s),CION[s][0])).join(', '))}</p>`:'',''];const q=ionq,n=e.z-q,o=q?ionCfg(e.z,q):null;
  const P=[];if(q){if(n>0&&n<=118)P.push([n,0]);for(const[s,L]of Object.entries(CION)){const x=E.find(y=>y.s===s);for(const c of L)if(x.z-c===n&&!(x.z===e.z&&c===q))P.push([x.z,c])}}
  isoMark(P.map(p=>p[0]).concat(q?[e.z]:[]));
  const lone=o?Object.entries(o).reduce((s,[k,m])=>s+Math.min(m,CAP(k)-m),0):0;
  // up to the core level the buttons stop at the element's usual ions; from the advanced level they go to ±3, and an ion that does not form is flagged
  const C=CION[e.s]||[],free=A.level()>2&&e.z<=36,hi=free?3:Math.max(0,...C),lo=free?-3:Math.min(0,...C),stable=!q||C.includes(q),NG=[2,10,18,36],
    broken=q>0&&n<Math.max(0,...NG.filter(x=>x<=e.z)),over=q<0&&n>NG.find(x=>x>=e.z); // electrons missing from the noble-gas shell, or too many for it
  const why=stable?'':broken?tr('Not a stable ion: it lacks at least one electron of a full noble-gas shell. Taking out such an electron needs several times more energy, so this ion does not form in chemistry.'):over?tr('Not a stable ion: at least one extra electron would have to start a new shell, so it does not form in chemistry.'):tr('Not among the common simple ions listed here for this element: {0}.',C.length?C.map(c=>ionName(e,c)).join(', '):tr('none'));
  const S=[...C,0].sort((a,b)=>a-b),up=e.z>36?(S.find(v=>v>q)??q+1)-q:1,dn=e.z>36?q-(S.findLast(v=>v<q)??q-1):1;
  const row=`<div class="row qi" role="group" aria-label="${tr('Make an ion')}"><button class="sm" id="qim" data-qi="${up}" ${q>=hi||n<=0?'disabled':''} aria-label="${up>1?tr('Remove {0} electrons',up):tr('Remove an electron')}">− ${up>1?up+' ':''}e⁻</button><b>${ionName(e,q)}</b>${stable?'':`<span class="qwarn">${tr(broken||over?'not a stable ion':'not a common ion')}</span>`}<span>${tr('{0} electrons',n)}</span><button class="sm" id="qip" data-qi="${-dn}" ${q<=lo?'disabled':''} aria-label="${dn>1?tr('Add {0} electrons',dn):tr('Add an electron')}">+ ${dn>1?dn+' ':''}e⁻</button></div>${why?`<p class="note qwn">⚠ ${why}</p>`:''}${!free&&lo===0&&hi===0?`<p class="note">${tr('This element does not usually form simple ions; from the advanced level you can still try.')}</p>`:''}`;
  return[row,`${q?`<dl>${A.level()>2?`<dt>${tr('Unpaired electrons')}</dt><dd>${lone}</dd>`:''}${A.level()>3&&!(q>0&&e.z>=21&&e.z<=30)?`<dt>${tr('Magnetic moment (spin only)')}</dt><dd>μ = √(${lone}·${lone+2}) = ${A.dec(Math.sqrt(lone*(lone+2)).toFixed(2))} BM</dd>`:''}</dl>
  ${q>0&&e.z>=21&&e.z<=30&&A.level()>3?cfPart(e.z-18-q,lone,o['4s']):''}${q>0&&e.z>=21&&e.z<=30?`<p class="note">${tr('The 4s electrons leave first, before any 3d electron, although 4s filled first.')}</p>`:''}
  <p>${P.length?tr('Same number of electrons (isoelectronic), marked on the table: {0}.',P.map(([z,c])=>ionName(E[z-1],c)).join(', ')):''} <a href="#${e.nameEn.toLowerCase()}&view=ion&level=${['starter','core','higher','expert'][Math.max(A.level(),2)-1]}">${tr('Compare ion sizes')}</a></p>`:''}`];
}
// octahedral complex: the five 3d orbitals split into three lower (t₂g) and two higher (e_g)
function cfFill(d,strong){const t=[0,0,0],g=[0,0];const L=strong?[...[0,1,2].map(i=>[t,i]),...[0,1,2].map(i=>[t,i]),...[0,1].map(i=>[g,i]),...[0,1].map(i=>[g,i])]:[...[0,1,2].map(i=>[t,i]),...[0,1].map(i=>[g,i]),...[0,1,2].map(i=>[t,i]),...[0,1].map(i=>[g,i])];for(let k=0;k<d;k++){const[a,i]=L[k];a[i]++}return[t,g]}
function cfPart(d,lone,s4){ // d: electrons of the ion beyond argon; the free ion may keep one of them in 4s
  const row=(lab,A)=>`<div class="qr"><span>${lab}</span><div style="--c:#7a5cc9">${A.map(n=>`<i><svg viewBox="0 0 30 26">${n?`<path d="M${n>1?10:15} 22V5m-4 5l4-5 4 5"/>`:''}${n>1?`<path d="M20 4V21m-4-5l4 5 4-5"/>`:''}</svg></i>`).join('')}</div></div>`;
  let s=`<div class="row" role="group" aria-label="${tr('In a complex')}"><button class="sm" data-cf="free" id="cffree" aria-pressed="${cf==='free'}">${tr('Free ion')}</button><button class="sm" data-cf="weak" id="cfweak" aria-pressed="${cf==='weak'}">${tr('Octahedral, small splitting')}</button><button class="sm" data-cf="strong" id="cfstrong" aria-pressed="${cf==='strong'}">${tr('Octahedral, large splitting')}</button></div>`;
  const[t,g]=cf==='free'?[null,null]:cfFill(d,cf==='strong'),un=cf==='free'?lone:[...t,...g].filter(n=>n===1).length,mu=Math.sqrt(un*(un+2));
  if(cf!=='free')s+=`<div class="qb" role="img" aria-label="e_g: ${g.join(' ')}, t₂g: ${t.join(' ')}">${row('e<sub>g</sub>',g)}<p class="note" style="margin:2px 0 2px 40px">↕ Δ</p>${row('t<sub>2g</sub>',t)}</div>`;
  if(cf!=='free'&&s4)s+=`<p class="note">${tr('In a complex the neighbours raise the 4s orbital above the 3d ones, so all the outer electrons of this ion sit in 3d.')}</p>`;
  return s+`<dl>${cf==='free'?'':`<dt>${tr('Unpaired in the complex')}</dt><dd>${un}</dd>`}<dt>${tr('Magnetic moment (spin only)')}</dt><dd>μ = √(${un}·${un+2}) = ${A.dec(mu.toFixed(2))} BM</dd></dl><p class="note">${tr(cf==='free'?'In an octahedral complex, six neighbours split the five 3d orbitals into three lower (t₂g) and two higher (e_g) ones. The letters describe shape, not spin: t is a set of three, e a set of two, and g means the same sign on opposite sides of the centre. Pick a splitting.':cf==='weak'?'Small splitting Δ: electrons spread out first and pair up later (high spin). How large Δ is depends on the metal, its charge and the ligands: for Fe²⁺, water gives a small splitting, and [Fe(H₂O)₆]²⁺ has 4 unpaired electrons. That is 4.90 BM from the spins alone; the measured value is a little larger.':'Large splitting Δ: electrons pair up in t₂g first (low spin). For Fe²⁺, cyanide gives a large splitting, and [Fe(CN)₆]⁴⁻ has no unpaired electrons and is diamagnetic. Even water gives a large splitting for some ions, such as Co³⁺.').replace(/\be_g/g,'e<sub>g</sub>')}</p>`;
}
function boxesOf(e,o){
  const tot=Object.values(o).reduce((a,b)=>a+b,0),core=[...NG].reverse().find(n=>{const c=fill(n);return n<tot&&Object.keys(c).every(k=>o[k]===c[k])}),cf=core?fill(core):{};
  const g=fill(e.z),K=[...new Set([...Object.keys(o),...Object.keys(g)])].filter(k=>!cf[k]).sort(key);
  return`<div class="qb" role="img" aria-label="${tr('Orbital boxes')}: ${K.map(k=>`${k}: ${o[k]||0}`).join(', ')}"><div class="qc">${core?`[${E[core-1].s}]`:''}</div>${[...K].reverse().map(k=>{
    const w=CAP(k)/2,n=o[k]||0,pair=Math.max(0,n-w),solo=n-2*pair;let c='';
    for(let j=0;j<w;j++){const two=j<pair,one=!two&&j<pair+solo;c+=`<i><svg viewBox="0 0 30 26">${two||one?`<path d="M${two?10:15} 22V5m-4 5l4-5 4 5"/>`:''}${two?`<path d="M20 4V21m-4-5l4 5 4-5"/>`:''}</svg></i>`}
    return`<div class="qr"><span>${k}</span><div style="--c:${BC[k[1]]}">${c}</div></div>`}).join('')}</div>`;
}

// school model of promotion (advanced level): moving paired electrons into empty p or d orbitals shows why S can be 2-, 4- or 6-valent
const PEX={Be:['','BeCl₂'],B:['','BF₃'],C:['','CH₄'],Al:['','AlCl₃'],Si:['','SiCl₄'],P:['PCl₃','PCl₅'],S:['H₂S','SO₂','SF₆'],Cl:['HCl','HClO₂','HClO₃','HClO₄'],Br:['HBr','BrF₃','BrF₅','HBrO₄'],I:['HI','IF₃','IF₅','IF₇']};
function promoPart(e){
  if(!PEX[e.s]||A.level()<3)return'';const o={...fill(e.z)},n=e.per,s=n+'s',p=n+'p',d=(n-1+(n>=4?1:0))+'d',dd=n>=3?n+'d':null;
  // for period 3 the empty d subshell is 3d; for periods 4 and 5 it is the n d shell above the filled (n-1)d
  const D=n===3?'3d':dd,L=[{...o}];
  for(let k=0;k<4;k++){const c={...L[L.length-1]},sp=c[s]||0,pp=c[p]||0;
    if(pp>3&&D){c[p]--;c[D]=(c[D]||0)+1}else if(sp===2&&pp<3){c[s]--;c[p]=pp+1}else if(sp===2&&D){c[s]--;c[D]=(c[D]||0)+1}else break;L.push(c)}
  if(L.length<2)return'';
  const un=c=>Object.entries(c).reduce((t,[k,m])=>t+Math.min(m,CAP(k)-m),0);
  return`<h4>${tr('Promotion: how many bonds can it form?')}</h4><div class="qpr">${L.map((c,i)=>`<div><small>${i?tr('excited state {0}',i):tr('ground state')} · ${tr('{0} unpaired',un(c))}${PEX[e.s][i]?' · '+PEX[e.s][i]:''}</small>${boxesOf(e,c)}</div>`).join('')}</div>
  <p class="note">${tr('Moving an electron from a pair into an empty orbital of the same shell costs energy, which forming extra bonds pays back. This school model explains the changing valence; calculations show that d orbitals take little real part in molecules like SF₆.')}</p>`}
// --- tab 1: ground state
const LW=['S','P','D','F','G','H','I','K','L'];
const measNote=e=>e.z===101?'Calculated: no spectrum of mendelevium has been measured yet; its chemistry matches a late actinide.':e.z===102?'Measured: laser spectroscopy on single nobelium atoms (2016) confirmed the 7s² ground state.':e.z===103?'Calculated: no spectrum has been measured. The ionisation energy measured in 2015 is the lowest among the actinides, as a weakly bound 7p electron predicts.':e.z>103?'Calculated, not measured: these elements are made a few atoms at a time and live too briefly for spectroscopy so far.':'';
function groundTab(e){
  const neutralPart=()=>`${e.z>105?`<p class="note">${tr('Predicted, never measured.')}</p>`:''}${A.level()>2&&e.z in JJ&&jjGap(e)?`<p>${tr('The usual rule, one electron in each orbital before any pairs, fails here. In so heavy an atom spin–orbit coupling splits 7p: room for two electrons (7p₁/₂) lies {0} eV below the rest (7p₃/₂) in this page’s calculation, so the first two 7p electrons pair up.',dec(jjGap(e).toFixed(1)))}</p>`:''}
    ${odd?`<p>${tr('An exception: the simple filling order would give {0}, not {1}.',diff.map(k=>std[k]?k+supN(std[k]):'').filter(Boolean).join(' '),diff.map(k=>o[k]?k+supN(o[k]):'').filter(Boolean).join(' '))}</p>`:''}
    ${A.level()<3?`<p>${tr(e.z in JJ?'Each box has room for two electrons.':'Each box has room for two electrons, and each arrow is one electron. The two in one box always point opposite ways; the advanced level explains why. In a subshell the electrons first spread out over the boxes, one in each with the arrows the same way, and pair up only afterwards.')}</p>`:!adv()?`<p>${tr(e.z in JJ?'Each box is an orbital, a home for at most two electrons; the arrows are their spins.':'Each box is an orbital, a home for at most two electrons; each arrow is an electron, and its direction is the spin, up or down. Two in one box must have opposite spins. A lone electron is drawn upwards only by custom; what counts is which arrows point the same way. Electrons first spread out with parallel spins and pair up only afterwards: Hund’s rule.')}</p>`:q?`<div class="qt"><b>${termH(g[1],J)}</b><p>${tr('The term symbol, read from the spectrum. Spin: {0}, so {1} spin directions. Orbital motion: L = {2} (letter {3}). Both together: J = {4}.',dec(q.S),q.m,q.L,q.l,J)}${e.z===58?' '+tr('Cerium is unusual: its two lone electrons have opposite spins.'):''}</p></div>`:g&&g[1][0]==='('?`<div class="qt"><b>${termH(g[1],J)}</b><p>${tr('The term symbol, read from the spectrum. In lead the spin and the orbital motion are coupled so strongly that they have no totals of their own. Each of the two 6p electrons has its own j = 1/2; both together give J = {0}.',J)}</p></div>`:`<p class="note">${tr('No term symbol has been assigned.')}</p>`}
    <dl>${A.level()>2?`<dt>${tr('Unpaired electrons')}</dt><dd>${u}</dd>`:''}
    ${so&&adv()?`<dt>${tr('Spin–orbit splitting')}</dt><dd>${eV(so[1])} eV<small>${tr('between J = {0} and J = {1} of the ground term',J,so[0])}</small></dd>`:''}
    ${x.z&&A.level()>2?`<dt>${tr('Charge felt by the outermost electrons')}</dt><dd>${dec(x.z.toFixed(2))}<small>${tr('of the {0} protons; inner electrons screen the rest (Clementi)',e.z)}</small></dd>`:''}</dl>`;
  const g=ground(e),q=g&&ls(g[1]),u=unp(e),x=D.X[e.z]||{},J=g&&g[2][0][0],so=g&&g[2].length>1?g[2].reduce((a,b)=>b[1]>a[1]?b:a):null;
  const std=E[e.z-1]&&A.plainFill(e.z),o=fill(e.z),odd=Object.keys({...std,...o}).some(k=>(std[k]||0)!==(o[k]||0));
  const diff=odd?Object.keys({...std,...o}).filter(k=>(std[k]||0)!==(o[k]||0)).sort(key):[];
  const ip=ionPart(e);
  // which ground states of the heaviest elements are measured and which are calculated
  const meas=measNote(e);
  const steps=A.level()>2?ionFig(e,x.i||[]):'',first=curM==='ie'; // in the view of ionisation energy the chart of its steps comes first
  return`${first?steps:''}${ip[0]}${ionq&&ionAt(e)?boxesOf(e,ionCfg(e.z,ionq)):boxes(e,0)}${ip[1]}${meas&&!ionq?`<p class="note">${tr(meas)}</p>`:''}${ionq?'':promoPart(e)}
  ${ionq&&ionAt(e)?'':neutralPart()}
  ${first?'':steps}`;
}
let curM=''; // the view shown, so that the panel can open with what belongs to it
function ionFig(e,I){
  if(I.length<2)return'';
  const n=I.length,W=364,H=120,L=44,B=20,hi=Math.log10(Math.max(...I))+.1,lo=Math.log10(Math.min(...I))-.15,w=(W-L-4)/n,y=v=>6+(hi-Math.log10(v))/(hi-lo)*(H-6-B);
  const T=[];for(let k=Math.ceil(lo);k<=hi;k++)T.push(k);
  return`<h4>${tr('Taking the electrons off one by one')}</h4><svg class="qs" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr('Energy to remove each electron in turn, from {0} to {1} eV',eV(I[0]),Math.round(I[n-1]))}">
  ${T.map(k=>`<path d="M${L} ${y(10**k).toFixed(1)}H${W-4}" class="g"/><text x="${L-5}" y="${(y(10**k)+4).toFixed(1)}" text-anchor="end">${k<4?10**k:'10'+supN(k)}</text>`).join('')}
  ${I.map((v,k)=>{const left=e.z-k;return`<rect x="${(L+k*w+w*.12).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(w*.76).toFixed(1)}" height="${(H-B-y(v)).toFixed(1)}" fill="${left<=2?'#ff9b8a':left<=10?'#ffc84a':'#8fa3bf'}"><title>${k+1}: ${eV(v)} eV</title></rect>`}).join('')}
  <text x="${L}" y="${H-5}">1</text><text x="${W-4}" y="${H-5}" text-anchor="end">${n}</text><text x="${(W+L)/2}" y="${H-5}" text-anchor="middle">${tr('electron removed')}</text></svg>
  <p class="note">${tr('Energy of each step in eV, logarithmic scale (NIST; partly estimated for heavy atoms).')} ${e.z>10?tr('Yellow: second shell; red: the two innermost electrons. Each new shell is a step up.'):e.z>2?tr('Red: the two innermost electrons, much harder to remove.'):''}</p>`;
}

// --- tab 2: orbitals
const SH={s:[['',()=>1]],p:[['z',(x,y,z)=>z],['x',x=>x],['y',(x,y)=>y]],
 d:[['z²',(x,y,z)=>(3*z*z-1)/2],['x²−y²',(x,y)=>.866*(x*x-y*y)],['xy',(x,y)=>1.732*x*y],['xz',(x,y,z)=>1.732*x*z],['yz',(x,y,z)=>1.732*y*z]],
 f:[['z³',(x,y,z)=>z*(5*z*z-3)/2],['xz²',(x,y,z)=>.612*x*(5*z*z-1)],['yz²',(x,y,z)=>.612*y*(5*z*z-1)],['xyz',(x,y,z)=>3.873*x*y*z],['z(x²−y²)',(x,y,z)=>1.936*z*(x*x-y*y)],['x(x²−3y²)',(x,y)=>.79*x*(x*x-3*y*y)],['y(3x²−y²)',(x,y)=>.79*y*(3*x*x-y*y)]]};
const GN=96,GA=Math.log(1e-3),GS=(Math.log(40)-GA)/(GN-1),AB='!#%&()*+,-./0123456789<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{}~',AN=AB.length;
const memo={};
function radial(z,k){ // P(r)=r·R(r) on a logarithmic grid, in units where the largest value is 1
  const id=z+k;if(memo[id])return memo[id];
  const t=(window.ORBITALS||[])[z-1];if(!t)return null;
  const s=t.split(' ').find(x=>x.startsWith(k+':'));if(!s)return null;
  const[,a,d]=s.split(':'),P=new Float64Array(GN);
  for(let i=0;i*2<d.length;i++)P[+a+i]=(AB.indexOf(d[2*i])*AN+AB.indexOf(d[2*i+1]))/((AN*AN-1)/2)-1;
  return memo[id]=P;
}
const rAt=i=>Math.exp(GA+GS*i);
function at(P,r){const u=(Math.log(Math.max(r,1e-9))-GA)/GS;if(u<=0)return P[0]*r/1e-3;if(u>=GN-1)return 0;const i=Math.floor(u),f=u-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(GN-1,i+2)];return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))}
function cum(P){const c=[0];for(let i=1;i<GN;i++)c.push(c[i-1]+(P[i]**2*rAt(i)+P[i-1]**2*rAt(i-1))/2*GS);const t=c[GN-1];return c.map(v=>v/t)}
function rOf(c,u){let i=c.findIndex(v=>v>=u);if(i<1)i=1;const f=(u-c[i-1])/((c[i]-c[i-1])||1);return Math.exp(GA+GS*(i-1+f))}
const subs=e=>Object.keys(D.O[e.z]||{}).sort(key);
let loading=false;
function need(){if(window.ORBITALS||loading)return;loading=true;const s=document.createElement('script');s.src='orbitals.js?v=19898700';s.onload=()=>{loading=false;again()};s.onerror=()=>{loading=false;s.remove();const c=document.getElementById('qerr');if(c)c.textContent=tr('The orbitals could not be loaded.')};document.head.append(s)}
const pm=v=>{const p=v*A0;return(p<1?dec(p.toFixed(2)):p<10?dec(p.toFixed(1)):Math.round(p))+' pm'};
// 7p of Nh to Og: the j = 1/2 level is filled first and has a spherical density
const P12=['₁/₂',()=>1],shapes=e=>orb==='7p'&&e.z>112?[P12,...SH.p]:SH[orb[1]];
function orbTab(e){
  const K=subs(e);if(!orb||!K.includes(orb))orb=e.z===1?'1s':blockSub(e);if(!K.includes(orb))orb=K[K.length-1];
  const o=D.O[e.z][orb],l=LN.indexOf(orb[1]),n=+orb[0],S=shapes(e),sph=S[0]===P12;if(ang>=S.length)ang=0;
  const mean=(o.r[0]*2*l+(o.r[1]??o.r[0])*(2*l+2))/(4*l+2),en=o.e.map(x=>x*HA),rel=o.n?(mean/o.n-1)*100:0,split=en.length>1?en[1]-en[0]:0;
  const E1=v=>'−'+dec(Math.abs(v)<100?Math.abs(v).toFixed(2):String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+$)/g,'\u00a0'))+' eV';
  return`${measNote(e)?`<p class="note">${tr(measNote(e))}</p>`:''}<div class="row qo" role="group" aria-label="${tr('Orbital')}">${K.map(k=>`<button class="sm" id="qo${k}" data-qo="${k}" aria-pressed="${k===orb}" style="--c:${BC[k[1]]}">${k}</button>`).join('')}</div>
  ${window.ORBITALS?`<canvas id="qcv" tabindex="0" role="img" aria-label="${tr('Cloud picture of the {0} orbital. Drag or use the arrow keys to turn it.',orb+(S[ang][0]?' '+S[ang][0]:''))}"></canvas>`:`<div class="qw" id="qerr">${tr('Loading…')}</div>`}
  ${S.length>1?`<div class="row" role="group" aria-label="${tr('Direction')}">${S.map(([t],i)=>`<button class="sm" id="qa${i}" data-qa="${i}" aria-pressed="${i===ang}">${t}</button>`).join('')}</div>`:''}
  ${orb[1]==='d'&&adv()?`<div class="row" role="group" aria-label="${tr('Neighbours in a complex')}">${[[0,'No neighbours'],[6,'Six ligands: octahedron'],[4,'Four ligands: tetrahedron']].map(([n,t])=>`<button class="sm" id="qlg${n}" data-lg="${n}" aria-pressed="${n===lig}">${tr(t)}</button>`).join('')}</div>${lig?`<p id="qlgt">${ligT()}</p>`:''}`:''}
  <p class="note">${tr('Each dot is one place where the electron could be found; dense means likely. Orange and blue: the wave is positive or negative. Where they meet, the electron is never found.')}</p>
  ${sph?`<p>${tr('With spin–orbit coupling this strong, 7p splits in two. The lower level, 7p₁/₂, takes the first two electrons, and its cloud is a sphere, not a dumbbell. The z, x and y pictures leave the coupling out.')}</p>`:''}<p>${tr('Nodes, where the wave is zero: {0} through the nucleus (flat or cone-shaped) and {1} spherical.',sph&&!ang?0:l,n-l-1)}${sph&&!ang?' '+tr('The spherical ones are only approximate here: the wave of such a fast electron has two parts, and they do not vanish at the same distance.'):''}${e.z===1&&orb!=='1s'?' '+tr('In hydrogen this orbital is empty unless the atom is excited.'):''}</p>
  ${window.ORBITALS?radFig(e):''}
  <dl><dt>${tr('Electrons in it')}</dt><dd>${e.z===1?(orb==='1s'?'1':'0'):fill(e.z)[orb]} / ${CAP(orb)}<small>${tr('in the whole {0} subshell',orb)}</small></dd>
  <dt>${tr('Energy')}</dt><dd>${E1(en.length>1?(en[0]*l+en[1]*(l+1))/(2*l+1):en[0])}${split>.02&&adv()?`<small>${tr('split by spin–orbit coupling into {0} and {1}',E1(en[0]),E1(en[1]))}</small>`:''}</dd>
  <dt>${tr('Average distance from the nucleus')}</dt><dd>${pm(mean)}${sph?`<small>${tr('7p₁/₂: {0}, {1}% closer; 7p₃/₂: {2}, {3}% farther because of relativity',pm(o.r[0]),Math.round((1-o.r[0]/o.n)*100),pm(o.r[1]),Math.round((o.r[1]/o.n-1)*100))}</small>`:Math.abs(rel)>=1?`<small>${tr(rel<0?'{0}% closer because of relativity':'{0}% farther because of relativity',dec(Math.abs(rel).toFixed(Math.abs(rel)<10?1:0)))}</small>`:''}</dd></dl>
  ${ladFig(e)}
  <p class="note">${e.z===1?tr('Hydrogen is solved exactly.'):tr('Calculated for this page with a relativistic average-field method (LDA), checked against NIST reference values for H to U. Energies of the outer electrons come out smaller than the measured ionisation energies.')}${split>1.5&&l&&adv()?' '+tr('With splitting this strong, the simple shapes are only a guide.'):''}</p>`;
}
// a d orbital among the ligands of a complex: to which set it belongs
function ligT(){
  const n=SH.d[ang][0],ax=ang<2,s=x=>x.replace(/\be_g/g,'e<sub>g</sub>');
  return s(lig===6?tr(ax?'{0} belongs to e_g: its lobes run into the ligands on the axes, so its energy is higher.':'{0} belongs to t₂g: its lobes pass between the ligands, so its energy is lower.',n):tr(ax?'{0} belongs to e: its lobes keep farther from the four ligands, so its energy is lower.':'{0} belongs to t₂: its lobes come closer to the four ligands, so its energy is higher.',n));
}
const LGP={6:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],4:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(c=>c/Math.sqrt(3)))};
function radFig(e){
  const P=radial(e.z,orb);if(!P)return'';
  const W=364,H=130,B=20,c=cum(P),R=rOf(c,.995)*1.12,X=r=>r/R*W,N=180,K=subs(e).filter(k=>e.z>1||k===orb);
  const dens=k=>{const p=radial(e.z,k),q=cum(p),f=[];let a=0;for(let i=1;i<GN;i++)a+=(p[i]**2*rAt(i)+p[i-1]**2*rAt(i-1))/2*GS;for(let i=0;i<=N;i++)f.push(at(p,R*i/N)**2/a);return f};
  const me=dens(orb),mx=Math.max(...me)*1.15,path=f=>f.map((v,i)=>`${i?'L':'M'}${(W*i/N).toFixed(1)} ${(H-B-Math.min(1.2,v/mx)*(H-B-8)).toFixed(1)}`).join('');
  const hasN=orb===outerS(e)&&e.z>20&&radial(e.z,'n'),st=[10,20,25,50,100,200,250,500,1000].find(s=>R*A0/s<5.5)||1000,small=R*A0<30?(R*A0<3?.5:R*A0<8?1:5):st,T=[];for(let v=0;v<=R*A0;v+=small)T.push(v);
  return`<h4>${tr('How far out: chance of finding the electron at each distance')}</h4><svg class="qs" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr('Radial distribution of the {0} orbital',orb)}"><defs><clipPath id="qclip"><rect width="${W}" height="${H-B}"/></clipPath></defs>
  <g clip-path="url(#qclip)">${K.filter(k=>k!==orb).map(k=>`<path d="${path(dens(k))}" class="o" style="stroke:${BC[k[1]]}"/>`).join('')}${hasN?`<path d="${path(dens('n'))}" class="nr"/>`:''}<path d="${path(me)}L${W} ${H-B}L0 ${H-B}Z" style="fill:${BC[orb[1]]};fill-opacity:.28"/><path d="${path(me)}" class="m" style="stroke:${BC[orb[1]]}"/></g><path d="M0 ${H-B}H${W}" class="g"/>
  ${T.map((v,i)=>X(v/A0)<W-26?`<text x="${X(v/A0).toFixed(1)}" y="${H-5}" text-anchor="${i?'middle':'start'}">${i?dec(+v.toFixed(1)):0}</text>`:'').join('')}<text x="${W}" y="${H-5}" text-anchor="end">pm</text></svg>
  <p class="note">${tr('Filled: {0}.',orb)} ${K.length>1?tr('Thin lines: the other orbitals.'):''} ${hasN?tr('Dashed: the same orbital if relativity is left out.'):''}</p>`;
}
function ladFig(e){
  const K=subs(e),W=364,H=e.z===1?150:190,v=k=>{const o=D.O[e.z][k],l=LN.indexOf(k[1]);return(o.e.length>1?(o.e[0]*l+o.e[1]*(l+1))/(2*l+1):o.e[0])*-HA},V=K.map(v),lo=Math.log10(Math.min(...V))-.12,hi=Math.log10(Math.max(...V))+.12,y=x=>8+(Math.log10(x)-lo)/(hi-lo)*(H-34),cw=(W-50)/4,T=[];
  for(let k=Math.ceil(lo);k<=hi;k++)T.push(k);
  const lab=[];return`<h4>${tr('Orbital energies')}</h4><svg class="qs qlad" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr('Orbital energies of {0}',e.name)}">
  ${T.map(k=>`<path d="M46 ${y(10**k).toFixed(1)}H${W}" class="g"/><text x="41" y="${(y(10**k)+4).toFixed(1)}" text-anchor="end">−${k<0?dec(10**k):k<4?10**k:'10'+supN(k)}</text>`).join('')}
  ${K.map((k,i)=>{const c=LN.indexOf(k[1]),x=50+c*cw,Y=y(V[i]),near=lab.find(q=>q[0]===c&&Math.abs(q[1]-Y)<11);lab.push([c,Y]);return`<g data-qo="${k}" class="${k===orb?'on':''}"><rect x="${x}" y="${(Y-7).toFixed(1)}" width="${cw-6}" height="14" fill="transparent"/><path d="M${x} ${Y.toFixed(1)}h${cw-34}" style="stroke:${BC[k[1]]}"/><text x="${x+cw-29+(near?0:0)}" y="${(Y+(near&&near[1]<Y?8:near?-1:4)).toFixed(1)}">${k}</text></g>`}).join('')}
  ${[...LN].map((s,c)=>K.some(k=>k[1]===s)?`<text x="${50+c*cw+(cw-34)/2}" y="${H-6}" text-anchor="middle">${s}</text>`:'').join('')}</svg><p class="note">${tr('In eV below a free electron, logarithmic scale. Deepest at the bottom; tap one to see it.')}</p>`;
}
function cloud(e){
  const P=radial(e.z,orb),f=shapes(e)[ang][1],c=cum(P),id=e.z+orb+ang,O=D.O[e.z][orb],sc=f===P12[1]?O.r[0]/((2*O.r[0]+4*O.r[1])/6):1; // sc: the stored function is the average of the two levels
  if(pts&&pts.id===id)return;
  let mx=0;const dir=()=>{const z=2*Math.random()-1,a=Math.random()*2*Math.PI,s=Math.sqrt(1-z*z);return[s*Math.cos(a),s*Math.sin(a),z]};
  for(let i=0;i<3000;i++){const d=dir();mx=Math.max(mx,f(...d)**2)}
  const N=5200,q=new Float32Array(N*4);
  for(let i=0;i<N;){const d=dir(),v=f(...d);if(Math.random()*mx>v*v)continue;const r=rOf(c,Math.random());q.set([d[0]*r*sc,d[1]*r*sc,d[2]*r*sc,v*at(P,r)>0?1:-1],4*i++)}
  pts={id,q,R:rOf(c,.97)*sc};
}
function paintCloud(){
  const el=document.getElementById('qcv');if(!el||!pts)return;
  const w=el.clientWidth,h=el.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;el.width=w*d;el.height=h*d;
  const g=el.getContext('2d');g.scale(d,d);const s=(Math.min(w,h)/2-14)/pts.R,[a,b]=cv,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
  const pr=(x,y,z)=>{const u=x*ca-y*sa,v=x*sa+y*ca;return[w/2+u*s,h/2-(z*cb+v*sb)*s,v*cb-z*sb]};
  const ink=getComputedStyle(el).color;g.strokeStyle=ink;g.fillStyle=ink;g.globalAlpha=.35;g.lineWidth=1;g.font='600 12px Figtree,sans-serif';
  for(const[n,x,y,z]of[['x',1,0,0],['y',0,1,0],['z',0,0,1]]){const k=pts.R*1.02,p=pr(x*k,y*k,z*k),m=pr(-x*k,-y*k,-z*k);g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(p[0],p[1]);g.stroke();g.fillText(n,p[0]+4,p[1]-3)}
  // ligands: those behind the atom first, those in front of it last; the distance is only indicated
  const LP=lig&&orb[1]==='d'&&adv()?LGP[lig].map(v=>pr(...v.map(c=>c*pts.R))):[],ball=p=>{g.globalAlpha=1;g.fillStyle='#9aa4b2';g.strokeStyle=ink;g.lineWidth=1.2;g.beginPath();g.arc(p[0],p[1],11,0,7);g.fill();g.stroke()};
  LP.filter(p=>p[2]>0).forEach(ball);
  const q=pts.q,B=[[[],[]],[[],[]]];for(let i=0;i<q.length;i+=4){const p=pr(q[i],q[i+1],q[i+2]);B[p[2]>0?0:1][q[i+3]>0?0:1].push(p[0],p[1])}
  B.forEach((r,far)=>r.forEach((L,sg)=>{g.globalAlpha=far?.85:.5;g.fillStyle=sg?'#3f86ff':'#f2743a';for(let i=0;i<L.length;i+=2)g.fillRect(L[i]-.8,L[i+1]-.8,1.7,1.7)}));
  LP.filter(p=>p[2]<=0).forEach(ball);
  g.globalAlpha=.8;g.fillStyle=ink;const W=pts.R*A0,u=[.1,.2,.5,1,2,5,10,20,50,100,200,500].filter(x=>x<W*.75).pop()||.1,px=u/A0*s;g.fillRect(12,h-14,px,2);g.fillText(dec(u)+' pm',12,h-20);
}

// --- tab 3: excited states
const air=v=>v>200?v/(1+2.735182e-4+131.4182/(v*10)**2+2.76249e8/(v*10)**4):v;
function wl(nm){ // approximate screen colour of a wavelength
  let r=0,g=0,b=0;nm=Math.max(380,Math.min(780,nm));if(nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else r=1;
  const f=nm<420?.35+.65*(nm-380)/40:nm>700?.35+.65*(780-nm)/80:1;return`rgb(${[r,g,b].map(c=>Math.round(255*(c*f)**.8)).join(',')})`}
function rule(e,i){ // can ordinary light reach this state directly from the ground state?
  const l=levels(e),a=l[0],b=l[i],p=ls(a[1]),q=ls(b[1]),oa=a[1].endsWith('*'),ob=b[1].endsWith('*');
  const f=s=>/\//.test(s)?s.split('/')[0]/2:+s,J0=f(a[2][0][0]);
  if(oa===ob)return['no',tr('Light cannot cause this jump directly from the ground state: it would have to change the symmetry (parity) of the atom, and these two states have the same.')];
  // the rule belongs to the level shown, the lowest of the state; a neighbour with another J may be within reach (mercury: J = 0 is not, J = 1 is, at 254 nm)
  const can=J=>Math.abs(f(J)-J0)<=1&&f(J)+J0>0,hard=p&&q&&(p.S!==q.S||Math.abs(p.L-q.L)>1);
  if(!can(b[2][0][0])){const o=b[2].find(([J])=>can(J));return['no',tr('Light cannot cause this jump directly from the ground state: J may change by at most 1, and never from 0 to 0.')+(o?' '+tr(hard?'The level of this state with J = {0}, at {1} eV, can be reached by light, but only weakly.':'The level of this state with J = {0}, at {1} eV, can be reached by light.',o[0],eV(o[1])):'')]}
  if(p&&q){if(p.S!==q.S)return['weak',tr('A direct jump by light is hard: a spin would have to flip. In heavy atoms it happens weakly.')];if(Math.abs(p.L-q.L)>1)return['weak',tr('A direct jump by light is weak: L would have to change by more than 1.')];return['yes',tr('Light of the right wavelength can cause this jump directly from the ground state.')]}
  return['yes',tr('Parity and J allow a direct jump by light from the ground state.')];
}
function excTab(e){
  const l=levels(e);if(l.length<2)return`<p>${tr(e.z>99?'No excited state has been listed by NIST. Only single atoms are available to measure.':'NIST lists no excited states for this atom.')}</p>`;
  if(lev>=l.length)lev=0;
  const W=364,n=l.length,H=Math.max(190,n*25+16),top=l[n-1][2][0][1]*1.05,y=v=>H-14-v/top*(H-28);
  let Y=l.map(t=>y(t[2][0][1]));const ly=[...Y];for(let i=1;i<n;i++)ly[i]=Math.min(ly[i],ly[i-1]-24);const over=12-ly[n-1];if(over>0){ly[n-1]=12;for(let i=n-2;i>=0;i--)ly[i]=Math.max(ly[i],ly[i+1]+24)}
  const g=l[lev],v=g[2][0][1],nm=v?air(HC/v):0,r=lev?rule(e,lev):null,b=boxes(e,lev),q=ls(g[1]);
  return`<svg class="qs lev" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="M44 8V${H-10}" class="g"/>
  ${l.map((t,i)=>{const c=rule0(e,i);return`<g data-ql="${i}" id="ql${i}" class="${i===lev?'on':''}"><rect x="40" y="${(ly[i]-12).toFixed(1)}" width="${W-44}" height="24" rx="6" class="h"/>${t[2].map(([J,x])=>x<=top?`<path d="M48 ${y(x).toFixed(1)}h62" class="f"/>`:'').join('')}<path d="M48 ${Y[i].toFixed(1)}h62" class="l ${c}"/><path d="M110 ${Y[i].toFixed(1)}L134 ${ly[i].toFixed(1)}" class="c"/><text x="138" y="${(ly[i]+4.5).toFixed(1)}" class="t">${termT(t[1])}</text><text x="${W-8}" y="${(ly[i]+4.5).toFixed(1)}" text-anchor="end">${eV(t[2][0][1])}</text><text x="196" y="${(ly[i]+4.5).toFixed(1)}">${cfgS(t[0])}</text></g>`}).join('')}
  <text x="38" y="${H-10}" text-anchor="end">0</text><text x="38" y="14" text-anchor="end">eV</text></svg>
  <label for="qls">${tr('State of the atom')}</label><select id="qls">${l.map((t,i)=>`<option value="${i}"${i===lev?' selected':''}>${i?'':tr('Ground state')+': '}${termT(t[1])} · ${cfgS(t[0])} · ${eV(t[2][0][1])} eV</option>`).join('')}</select>
  <div class="qx"><div class="qt"><b>${termH(g[1],g[2][0][0])}</b><p>${lev?tr('{0} eV above the ground state.',eV(v))+' '+(nm<1e4?tr('That is the energy of light at {0} nm ({1}).',dec(nm<1e3?nm.toFixed(0):Math.round(nm)),tr(nm<380?'ultraviolet':nm>780?'infrared':'visible')):tr('That is the energy of far infrared light.')):tr('The ground state: where the atom sits when nothing disturbs it.')}${nm>380&&nm<780?` <i class="sw" style="background:${wl(nm)}"></i>`:''}</p></div>
  ${r?`<p><b class="qk ${r[0]}">${tr({yes:'allowed',weak:'weak',no:'forbidden'}[r[0]])}</b> ${r[1]}</p>`:''}
  ${b}${b?`<p class="note">${q||!lev?tr('One possible arrangement of the spins.'):tr('This state has no single total spin, so the arrows are only schematic.')}</p>`:''}
  ${g[2].length>1?`<p class="note">${tr('Fine structure')}: ${g[2].map(([J,x])=>`J = ${J}: ${eV(x)} eV`).join('; ')}</p>`:''}</div>
  <p class="note">${tr('The lowest states of the single atom, measured (NIST). Higher up, some are left out.')}</p>
  ${specFig(e)}`;
}
const rule0=(e,i)=>i?rule(e,i)[0]:'yes';
function specFig(e){
  const s=D.S[e.s],r=D.R[e.s];if(!s&&!r)return'';
  const W=364,X=w=>(w-380)/405*W;
  return`${s?`<h4>${tr('The light it gives off')}</h4><svg class="qs spec" viewBox="0 0 ${W} 62" role="img" aria-label="${tr('Visible spectral lines of {0}, strongest: {1} nm',e.name,s.slice(0,3).map(x=>dec(x[0])).join(', '))}"><rect width="${W}" height="44" rx="6" fill="#0b0d12"/>${[...s].reverse().map(([w,a])=>`<path d="M${X(w).toFixed(1)} 2V42" style="stroke:${wl(w)};stroke-width:${(1+a*1.4).toFixed(1)};stroke-opacity:${a}"/>`).join('')}${[400,500,600,700].map(w=>`<text x="${X(w)}" y="58" text-anchor="middle">${w}</text>`).join('')}<text x="${W}" y="58" text-anchor="end">nm</text></svg>
  <p class="note">${tr('Its strongest visible lines as a glowing gas. Each line is a jump from a higher state to a lower one.')}</p>`:''}
  ${r?`<p>${tr('It absorbs light best at {0} nm, jumping to {1}.',dec(r[0]),`<b>${cfgS(r[2])}${r[3]?' '+termH(r[3],r[4]||null):''}</b>`)} ${tr('Oscillator strength: {0}.',dec(r[1]))}</p>`:''}`;
}

// --- tab 4: for calculations
function calcTab(e){
  const g=ground(e),q=g&&ls(g[1]),u=unp(e),x=D.X[e.z]||{},c=contr(e),d=gap(e),s=outerS(e),I=e.ie?e.ie/96.48533:null,a=e.ea==null?null:Math.max(0,e.ea)/96.48533,m=q?q.m:u+1;
  return`<dl>
  <dt>${tr('Spin multiplicity')}</dt><dd>${m}${!q?' '+tr('(expected)'):''}<small>${e.z===82?tr('mostly a triplet, ³P₀; strong spin–orbit coupling mixes some singlet into it')+'; ':''}${e.z===58?tr('an open-shell singlet: two lone electrons with opposite spins'):u?tr('open shell: {0} unpaired, so use an unrestricted or open-shell method',u):e.z>112&&e.z<118?tr('closed shell'):tr('closed shell: a restricted method will do')}${e.z>112&&e.z<118?'; '+tr('with spin–orbit coupling this strong, spin alone is a poor label; use a method that includes the coupling'):''}</small></dd>
  ${d!=null?`<dt>${tr('Gap to the next state')}</dt><dd>${eV(d)} eV<small>${tr(d<1?'small: several states compete, so one configuration may not describe the atom well; check with a multireference method':d<3?'moderate':'large: one configuration describes the atom well')}</small></dd>`:''}
  ${c!=null?`<dt>${tr('Relativity')}</dt><dd>${c>-.05?tr('negligible'):tr('{0} shrinks by {1}%',e.z===46?'5s':s,dec(Math.abs(c).toFixed(1)))}<small>${e.z===46?tr('its 5s orbital is empty in the ground state; calculated with one electron moved there from 4d')+'; ':''}${tr(e.z<=18?'can be left out for most purposes':e.z<=36?'small but worth including for accurate energies':e.z<=86?'must be included, through a core potential or a relativistic Hamiltonian':'dominant, spin–orbit coupling included')}</small></dd>`:''}
  ${I&&a!=null?`<dt>${tr('Chemical hardness')}</dt><dd>${dec(eta(e).toFixed(2))} eV<small>${tr('half of ionisation energy minus electron affinity; hard atoms hold their electrons tightly')}</small></dd><dt>${tr('Mulliken electronegativity')}</dt><dd>${dec(((I+a)/2).toFixed(2))} eV${e.eaEst?`<small>${tr('estimate')}</small>`:''}</dd>`:''}
  ${x.p?`<dt>${tr('Polarisability')}</dt><dd>${dec(x.p)}${x.u?' ± '+dec(x.u):''} ${tr('atomic units')}<small>${tr('how easily an electric field distorts the atom; helium has 1.4, caesium 401')}</small></dd>`:''}</dl>
  ${c!=null&&c<-3&&e.z!==46&&window.ORBITALS?(o=>{orb=s;const f=radFig(e);orb=o;return f})(orb):''}
  <p class="note">${tr('All of this is for the single, neutral atom. In a molecule or crystal the spin and the charge differ, so treat it as a starting point.')}</p>`;
}

const adv=()=>A.level()>3,tabs=()=>adv()?TABS:TABS.slice(0,A.level()>2?2:1); // core: shells and boxes only, advanced: the orbital clouds too
const TABS=[['ground','Ground state',groundTab],['orbitals','Orbitals',orbTab],['excited','Excited states',excTab],['calc','Calculation',calcTab]];
function fig(e){
  if(last!==e.z){last=e.z;orb=null;lev=0;ang=0;ionq=0;cf='free';lig=0;isoMark([])}
  if(!tabs().some(t=>t[0]===tab))tab='ground';
  const g=adv()&&ground(e);
  return`<section class="full quantum"><h3>${tr(A.level()>2?'Quantum':'Electrons')} ${g?`<small>${A.config(e.z)}, ${termH(g[1],g[2][0][0])}</small>`:`<small>${A.config(e.z)}</small>`}</h3>
  ${tabs().length>1?`<div class="row qn" role="group" aria-label="${tr('Quantum')}">${tabs().map(([k,n])=>`<button class="sm" id="qn${k}" data-qn="${k}" aria-pressed="${k===tab}">${tr(n)}</button>`).join('')}</div>`:''}
  <div class="qbody" id="qbody">${TABS.find(t=>t[0]===tab)[2](e)}</div></section>`;
}
function draw(e){const b=document.getElementById('qbody');if(!b)return;isoMark([]);const f=document.activeElement&&b.contains(document.activeElement)?document.activeElement.id:null;b.innerHTML=TABS.find(t=>t[0]===tab)[2](e);bind(e);if(f&&document.getElementById(f))document.getElementById(f).focus()}
function bind(e){
  const b=document.getElementById('qbody');if(!b)return;
  if(tab==='orbitals'||tab==='calc')need();
  b.querySelectorAll('[data-qo]').forEach(x=>x.onclick=()=>{orb=x.dataset.qo;ang=0;draw(e);A.sync()});
  b.querySelectorAll('[data-qa]').forEach(x=>x.onclick=()=>{ang=+x.dataset.qa;draw(e)});
  b.querySelectorAll('[data-ql]').forEach(x=>x.onclick=()=>{lev=+x.dataset.ql;draw(e)});
  b.querySelectorAll('[data-qi]').forEach(x=>x.onclick=()=>{ionq+=+x.dataset.qi;draw(e);A.sync()});
  b.querySelectorAll('[data-lg]').forEach(x=>x.onclick=()=>{lig=+x.dataset.lg;draw(e)});
  b.querySelectorAll('[data-cf]').forEach(x=>x.onclick=()=>{cf=x.dataset.cf;draw(e)});
  const s=document.getElementById('qls');if(s)s.onchange=()=>{lev=+s.value;draw(e)};
  const c=document.getElementById('qcv');if(!c)return;
  cloud(e);paintCloud();let p=null;const turn=(x,y)=>{cv=[cv[0]+x,Math.max(-1.57,Math.min(1.57,cv[1]+y))];paintCloud()};
  c.onpointerdown=v=>{p=[v.clientX,v.clientY];c.setPointerCapture(v.pointerId)};
  c.onpointermove=v=>{if(!p)return;turn((v.clientX-p[0])*.01,(v.clientY-p[1])*-.01);p=[v.clientX,v.clientY]};
  c.onpointerup=c.onpointercancel=()=>{p=null};
  c.onkeydown=v=>{const d={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[v.key];if(d){v.preventDefault();turn(...d)}};
}
function wire(e){
  info.querySelectorAll('[data-qn]').forEach(b=>b.onclick=()=>{tab=b.dataset.qn;info.querySelectorAll('[data-qn]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(e);A.sync()});
  bind(e);
}
addEventListener('resize',()=>paintCloud());matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>paintCloud());
const TAB={spin:'ground',ion:'ground',ie:'ground',blk:'orbitals',exc:'excited',rel:'calc',pol:'calc',eta:'calc'};
return{wl,fig,wire,eta,unp,gap,contr,blockSub,valence,
  // electrons per shell n, and how many subshells hold electrons
  shells:e=>{const o=fill(e.z),s=[];for(const k in o){const n=+k[0];s[n-1]=(s[n-1]||0)+o[k]}return[...s].map(x=>x||0)},subs:e=>Object.keys(fill(e.z)).length,
  ies:e=>((D.X[e.z]||{}).i||[]).map(v=>v*96.485),ground,termT,BC,eV,
  pol:e=>(D.X[e.z]||{}).p??null,
  mode:m=>{curM=m;if(TAB[m])tab=TAB[m]},on:m=>!!TAB[m],
  hash:m=>TAB[m]?[...(tab!==TAB[m]&&A.level()>2?['quantum='+tab]:[]),...(tab==='orbitals'&&orb&&A.level()>2?['orbital='+orb]:[]),...(tab==='ground'&&ionq?['charge='+ionq]:[])]:[],
  from:(m,P,z)=>{curM=m;if(!TAB[m])return;tab=TABS.some(t=>t[0]===P.quantum)?P.quantum:TAB[m];if(/^[1-7][spdf]$/.test(P.orbital||'')){last=z;orb=P.orbital;lev=0;ang=0}if(z<=36||E[z-1]&&ionAt(E[z-1])){last=z;ionq=/^-?[1-3]$/.test(P.charge||'')?+P.charge:0;{const C=(E[z-1]&&CION[E[z-1].s])||[];if(A.level()<=2)ionq=Math.max(Math.min(0,...C),Math.min(Math.max(0,...C),ionq));if(z>36&&!C.includes(ionq))ionq=0}}}};
};
