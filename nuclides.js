// Chart of nuclides: every known nucleus as a square, neutrons across and protons up, coloured by its main decay or by half-life.
// Data: the isotope table of the page (NUBASE2020). Magic numbers of the nuclear shell model: 2, 8, 20, 28, 50, 82, 126.
// Used by analysis.js: const NC=window.NUCLIDES({...helpers})
window.NUCLIDES=A=>{
const{E,tr,ISO,DEC}=A,L2=(en,h)=>A.lang()==='hu'?h:en;
const MAGIC=[2,8,20,28,50,82,126];
let by='decay',hover=null,mk='',pin=null;
// the nucleus that isotopes, isobars or isotones are marked around: the one last tapped, else a stable (or the first) isotope of the chosen element
const pinOf=()=>pin&&(!A.sel()||pin.z===A.sel())?pin:all.find(x=>x.z===A.sel()&&x.s.t==null)||all.find(x=>x.z===A.sel())||null;
const same=(x,p)=>mk==='iso'?x.z===p.z:mk==='bar'?x.z+x.n===p.z+p.n:mk==='ton'?x.n===p.n:false;
const all=[];ISO.forEach((L,i)=>L.forEach(s=>all.push({z:i+1,n:s.a-i-1,s})));
const maxN=Math.max(...all.map(x=>x.n)),maxZ=E.length;
const HL=[[-6,'#3b1f6e'],[0,'#7a3ea8'],[4,'#c4528a'],[8,'#f08a4b'],[12,'#f6c85f'],[18,'#f9f1b5']];
const hlCol=t=>{const v=Math.max(-6,Math.min(18,Math.log10(t)));let i=0;while(i<HL.length-2&&v>HL[i+1][0])i++;const[a,ca]=HL[i],[b,cb]=HL[i+1],f=(v-a)/(b-a),h=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)),p=h(ca),q=h(cb);return`rgb(${p.map((x,k)=>Math.round(x+(q[k]-x)*f)).join(',')})`};
const col=x=>by==='sn'?(v=>v==null?'var(--line)':snCol(v))(S2n(x)):x.s.t==null?'var(--ink)':by==='hl'?hlCol(x.s.t):(DEC[(x.s.d[0]||['?'])[0]]||[0,'#a9b0bd'])[1];
// two-neutron separation energy S2n = B(Z,N) − B(Z,N−2), from the binding energies per nucleon (AME2020): the energy needed to pull out the last two neutrons.
// It drops sharply just after a magic neutron number, as the ionisation energy drops after a noble gas
const BE=(z,n)=>{const b=A.nuc(z,z+n)[0];return b==null?null:b*(z+n)},S2n=x=>{const a=BE(x.z,x.n),b=BE(x.z,x.n-2);return a==null||b==null?null:a-b};
const SN=[[0,'#3b1f6e'],[8,'#7a3ea8'],[14,'#c4528a'],[20,'#f08a4b'],[28,'#f6c85f'],[40,'#f9f1b5']];
const snCol=v=>{v=Math.max(0,Math.min(40,v));let i=0;while(i<SN.length-2&&v>SN[i+1][0])i++;const[a,ca]=SN[i],[b,cb]=SN[i+1],f=(v-a)/(b-a),h=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)),p=h(ca),q=h(cb);return`rgb(${p.map((x,k)=>Math.round(x+(q[k]-x)*f)).join(',')})`};
const kind=x=>x.s.t==null?tr('stable'):x.s.d.length?tr(DEC[x.s.d[0][0]][0]):tr('decay not given');
let geo=null;
function chart(box){
  const W=Math.max(320,box.clientWidth),l=34,b=30,t=8,r=8,cs=Math.min((W-l-r)/(maxN+1),6.2),H=Math.round(t+b+cs*(maxZ+1)),X=n=>l+n*cs,Y=z=>t+(maxZ-z)*cs;
  geo={l,t,cs,maxZ};const sel=A.sel();
  let o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr('Chart of nuclides: {0} known nuclei, {1} of them stable',all.length,all.filter(x=>x.s.t==null).length)}" style="cursor:crosshair">`;
  if(sel)o+=`<rect x="${l}" y="${(Y(sel)-cs*.5).toFixed(1)}" width="${W-l-r}" height="${(cs*2).toFixed(1)}" class="nsel"/>`;
  for(const m of MAGIC){if(m<=maxZ)o+=`<path d="M${l} ${(Y(m)+cs/2).toFixed(1)}H${W-r}" class="nmg"/><text x="${l-4}" y="${(Y(m)+cs/2+4).toFixed(1)}" text-anchor="end" class="nml">${m}</text>`;if(m<=maxN)o+=`<path d="M${(X(m)+cs/2).toFixed(1)} ${t}V${H-b}" class="nmg"/><text x="${(X(m)+cs/2).toFixed(1)}" y="${H-b+13}" text-anchor="middle" class="nml">${m}</text>`}
  o+=`<path d="M${X(0)} ${Y(0)+cs}L${X(maxZ)+cs} ${Y(maxZ)}" class="neq"/><text x="${X(40)}" y="${Y(46)}" class="nml">N = Z</text>`;
  o+=all.map(x=>`<rect x="${X(x.n).toFixed(1)}" y="${Y(x.z).toFixed(1)}" width="${cs.toFixed(2)}" height="${cs.toFixed(2)}" fill="${col(x)}"${x.z===sel?' class="nrow"':''}/>`).join('');
  const p=mk&&pinOf();if(p)o+=all.filter(x=>same(x,p)).map(x=>`<rect x="${(X(x.n)-.6).toFixed(1)}" y="${(Y(x.z)-.6).toFixed(1)}" width="${(cs+1.2).toFixed(2)}" height="${(cs+1.2).toFixed(2)}" class="nhl"/>`).join('')+`<rect x="${(X(p.n)-1.5).toFixed(1)}" y="${(Y(p.z)-1.5).toFixed(1)}" width="${(cs+3).toFixed(2)}" height="${(cs+3).toFixed(2)}" class="npin"/>`;
  o+=`<text x="${(l+W-r)/2}" y="${H-3}" text-anchor="middle" class="nax">${tr('Neutrons, N')}</text><text x="10" y="${t+(H-b-t)/2}" transform="rotate(-90 10 ${t+(H-b-t)/2})" text-anchor="middle" class="nax">${tr('Protons, Z')}</text></svg>`;
  return o;
}
function legend(){
  const D=[['var(--ink)',tr('stable')],...['b','c','a','f'].map(k=>[DEC[k][1],tr(DEC[k][0])]),['#c7a6ff',tr('loses protons or neutrons')]];
  if(by==='sn')return`<div class="tk">${[[0,'0'],[10,'10'],[20,'20'],[30,'30 MeV']].map(([v,n])=>`<span><i style="background:${snCol(v)}"></i>${n}</span>`).join('')}</div>${snGraph()}`;
  return by==='hl'?`<div class="tk"><span><i style="background:var(--ink)"></i>${tr('stable')}</span>${[[-6,'1 µs'],[0,'1 s'],[7.5,tr('1 year')],[16.5,tr('1 billion years')]].map(([v,n])=>`<span><i style="background:${hlCol(10**v)}"></i>${n}</span>`).join('')}</div>`
   :`<div class="tk">${D.map(([c,n])=>`<span><i style="background:${c}"></i>${n}</span>`).join('')}</div>`;
}
function mkNote(){
  const p=pinOf();if(!mk)return'';if(!p)return`<p class="note">${tr('Choose an element or tap a square first.')}</p>`;
  const L=all.filter(x=>same(x,p)),nm=x=>A.isoN(x.z,x.z+x.n),list=L.length>8?L.slice(0,8).map(nm).join(', ')+', …':L.map(nm).join(', ');
  return`<p class="note"><b>${tr(mk==='iso'?'Isotopes of {0}':mk==='bar'?'Isobars of {0}':'Isotones of {0}',nm(p))}</b> (${L.length}): ${list}. ${tr(mk==='iso'?'Isotopes have the same number of protons, so they are the same element: one row of the chart.':mk==='bar'?'Isobars have the same mass number A = Z + N but are different elements: a diagonal line. Beta decay moves a nucleus along its isobar, so A stays the same while Z changes by one.':'Isotones have the same number of neutrons but different numbers of protons: one column of the chart.')}</p>`}
// S2n against N for the chosen element: the steps at the magic numbers
function snGraph(){
  const z=A.sel();if(!z)return`<p class="note">${tr('Choose an element to see its separation energies as a graph.')}</p>`;
  const P=all.filter(x=>x.z===z).map(x=>[x.n,S2n(x)]).filter(p=>p[1]!=null&&p[1]>0);if(P.length<3)return'';
  const W=360,H=130,l=30,b=20,n0=Math.min(...P.map(p=>p[0])),n1=Math.max(...P.map(p=>p[0])),v1=Math.max(...P.map(p=>p[1])),X=n=>l+(n-n0)/Math.max(1,n1-n0)*(W-l-8),Y=v=>H-b-v/v1*(H-b-8);
  const mg=MAGIC.filter(m=>m>n0&&m<n1).map(m=>`<path d="M${X(m+.5).toFixed(1)} 4V${H-b}" class="nmg"/><text x="${X(m+.5).toFixed(1)}" y="${H-b+13}" text-anchor="middle" class="nml">${m}</text>`).join('');
  const ev=P.filter(p=>p[0]%2===0),od=P.filter(p=>p[0]%2);
  const ln=L=>L.length>1?`<path d="${L.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="currentColor" stroke-width="1.6"/>`:'';
  return`<h4>${tr('Two-neutron separation energy of {0}',A.E[z-1].name)}</h4><svg viewBox="0 0 ${W} ${H}" class="sng" role="img" aria-label="${tr('Two-neutron separation energy against neutron number')}">${mg}${ln(P)}${P.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="2.6"${p[0]%2?' class="odd"':''}/>`).join('')}<text x="${l}" y="${H-3}" class="nax">N ${n0}–${n1}</text><text x="2" y="12" class="nax">${Math.round(v1)} MeV</text></svg>
  <p class="note">${tr('The energy needed to remove the last two neutrons falls as neutrons are added, and drops sharply just after a magic number: the next neutrons start a new shell, as the ionisation energy drops after a noble gas. Filled dots: even neutron numbers; orange: odd. Both lie on nearly the same curve: the two nuclei compared, N and N − 2, are both even or both odd, so the extra binding of neutron pairs mostly cancels.')}</p>`}
function info(){
  if(!hover)return`<p class="note">${tr('Point at or tap a square. The {0} squares are the nuclei marked stable, the valley of stability; grey ones have no main decay given; it bends away from the N = Z line because heavy nuclei need extra neutrons. The lines mark the magic numbers 2, 8, 20, 28, 50, 82 and 126, closed shells of protons or neutrons: tin (Z = 50) has the most stable isotopes, and nothing beyond lead (Z = 82) is stable.',tr(window.isDark&&window.isDark()?'white':'black'))} ${tr('Why a valley? For each mass number, the stable nuclei have the lowest energy and so the smallest mass; nuclei with too many neutrons roll down towards them by β⁻ decay, those with too few by β⁺ decay or electron capture. Heavy nuclei need extra neutrons because the electric repulsion of the protons grows faster than the strong force that holds the nucleons together.')}</p>`;
  const x=hover;return`<p><b>${A.isoN(x.z,x.z+x.n)}</b>: ${tr('{0} protons, {1} neutrons',x.z,x.n)}; ${x.s.t==null?tr('stable'):`${tr('half-life')} ${A.isoT(x.s.t)}, ${kind(x)}`}${(([B,sp])=>(B!=null&&x.z+x.n>1?` · ${A.dec(B.toFixed(2))} MeV/${tr('nucleon')}`:'')+(sp?` · ${tr('spin')} ${sp}`:''))(A.nuc(x.z,x.z+x.n))}${MAGIC.includes(x.z)||MAGIC.includes(x.n)?` · <b>${tr(MAGIC.includes(x.z)&&MAGIC.includes(x.n)?'doubly magic':'magic')}</b>`:''}</p>`;
}
function at(svg,v){const r=svg.getBoundingClientRect(),b=svg.viewBox.baseVal,k=r.width/b.width,px=b.x+(v.clientX-r.left)/k,py=b.y+(v.clientY-r.top)/k,n=Math.floor((px-geo.l)/geo.cs),z=geo.maxZ-Math.floor((py-geo.t)/geo.cs);return all.find(x=>x.n===n&&x.z===z)||null}
// zoom and pan: the view is a window (vb) onto the whole chart, kept between redraws; past a certain size each square is labelled like ²³⁸₉₂U
let vb=null;
function zoomable(s0,box){
  const S=()=>box.querySelector('.nuc svg')||s0,s=s0;
  const H0=+s.getAttribute('viewBox').split(' ')[3],W0=+s.getAttribute('viewBox').split(' ')[2];
  if(!vb||vb.W0!==W0)vb={x:0,y:0,w:W0,W0,H0};
  const h=()=>vb.w*H0/W0,toSvg=(cx,cy)=>{const r=S().getBoundingClientRect(),k=vb.w/r.width;return[vb.x+(cx-r.left)*k,vb.y+(cy-r.top)*k]};
  const set=()=>{vb.w=Math.min(W0,Math.max(W0/40,vb.w));vb.x=Math.min(Math.max(0,vb.x),W0-vb.w);vb.y=Math.min(Math.max(0,vb.y),H0-h());
    const s=S();s.setAttribute('viewBox',`${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${h().toFixed(2)}`);const z=vb.w<W0-.5;s.style.touchAction=z?'none':'pan-y';s.style.cursor=z?'grab':'crosshair';labels()};
  const zoom=(f,cx,cy)=>{const nw=Math.min(W0,Math.max(W0/40,vb.w/f)),k=nw/vb.w;vb.x=cx-(cx-vb.x)*k;vb.y=cy-(cy-vb.y)*k;vb.w=nw;set()};
  // when zoomed, the axes stay on the left and bottom edges of the view: proton and neutron numbers, with the element symbol once rows are tall enough
  function axes(){
    const s=S();s.querySelector('.nzax')?.remove();if(vb.w>=W0-.5)return;
    const r=s.getBoundingClientRect(),k=vb.w/r.width,{l,t,cs,maxZ}=geo,px=cs/k,hh=h(),st=[1,2,5,10,20,50].find(v=>v*px>=(px>=14?16:26))||50;
    const z0=Math.max(0,Math.ceil(maxZ-(vb.y+hh-t)/cs)),z1=Math.min(maxZ,Math.floor(maxZ-(vb.y-t)/cs)),n0=Math.max(0,Math.ceil((vb.x-l)/cs)),n1=Math.floor((vb.x+vb.w-l)/cs);
    const fs=11*k,L=(px>=14?44:30)*k,B=18*k;let o=`<rect x="${vb.x}" y="${vb.y}" width="${L}" height="${hh}" class="nzb"/><rect x="${vb.x}" y="${vb.y+hh-B}" width="${vb.w}" height="${B}" class="nzb"/>`;
    for(let z=Math.ceil(z0/st)*st;z<=z1;z+=st)if(z>0)o+=`<text x="${vb.x+L-4*k}" y="${t+(maxZ-z)*cs+cs/2+fs*.35}" text-anchor="end" style="font-size:${fs}px">${px>=14?A.E[z-1].s+' ':''}${z}</text>`;
    for(let n=Math.ceil(n0/st)*st;n<=n1;n+=st)if(l+n*cs+cs/2>vb.x+L)o+=`<text x="${l+n*cs+cs/2}" y="${vb.y+hh-5*k}" text-anchor="middle" style="font-size:${fs}px">${n}</text>`;
    o+=`<text x="${vb.x+4*k}" y="${vb.y+hh-5*k}" style="font-size:${fs}px;font-weight:700">N →</text><text x="${vb.x+4*k}" y="${vb.y+fs*1.2}" style="font-size:${fs}px;font-weight:700">Z ↑</text>`;
    s.insertAdjacentHTML('beforeend',`<g class="nzax" aria-hidden="true">${o}</g>`)}
  function labels(){
    const s=S();s.querySelector('.nlab')?.remove();const r=s.getBoundingClientRect(),px=geo.cs*r.width/vb.w;if(px<24){axes();return}
    const{l,t,cs,maxZ}=geo,n0=Math.floor((vb.x-l)/cs)-1,n1=Math.ceil((vb.x+vb.w-l)/cs)+1,z1=maxZ-Math.floor((vb.y-t)/cs)+1,z0=maxZ-Math.ceil((vb.y+h()-t)/cs)-1;
    const dark=x=>by==='sn'?((v=>v!=null&&v<16)(S2n(x))?'lw':''):x.s.t==null&&by!=='sn'?'lb':'';
    const g=all.filter(x=>x.n>=n0&&x.n<=n1&&x.z>=z0&&x.z<=z1).map(x=>{const X=l+x.n*cs,Y=t+(maxZ-x.z)*cs,c=dark(x)?` class="${dark(x)}"`:'';
      return`<text${c} x="${(X+cs*.1).toFixed(2)}" y="${(Y+cs*.62).toFixed(2)}" style="font-size:${(cs*.18).toFixed(2)}px"><tspan dy="${(-cs*.2).toFixed(2)}">${x.z+x.n}${x.z===73&&x.n===107?"m":""}</tspan><tspan x="${(X+cs*.1).toFixed(2)}" dy="${(cs*.4).toFixed(2)}">${x.z}</tspan></text><text x="${(X+cs*.62).toFixed(2)}" y="${(Y+cs*.63).toFixed(2)}" text-anchor="middle"${c} style="font-size:${(cs*.34).toFixed(2)}px;font-weight:700">${A.E[x.z-1].s}</text>`}).join('');
    s.insertAdjacentHTML('beforeend',`<g class="nlab" aria-hidden="true">${g}</g>`);axes()}
  s.addEventListener('wheel',v=>{if(!v.ctrlKey&&!v.metaKey)return;v.preventDefault();zoom(Math.exp(-v.deltaY*.004),...toSvg(v.clientX,v.clientY))},{passive:false});
  s.ondblclick=v=>{v.preventDefault();zoom(2.5,...toSvg(v.clientX,v.clientY))};
  // pointers: one drags the view (once zoomed), two pinch
  const P=new Map();let moved=0,pinch=0;
  s.onpointerdown=v=>{if(v.pointerType==='touch'&&vb.w>=W0-.5&&!P.size&&!v.isPrimary)return;P.set(v.pointerId,[v.clientX,v.clientY]);moved=0;if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}};
  s.onpointermove=v=>{if(!P.has(v.pointerId))return;const o=P.get(v.pointerId),n=[v.clientX,v.clientY];P.set(v.pointerId,n);
    if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){zoom(d/pinch,...toSvg((a[0]+b[0])/2,(a[1]+b[1])/2))}pinch=d;moved=99;return}
    if(vb.w<W0-.5){const r=S().getBoundingClientRect(),k=vb.w/r.width;vb.x-=(n[0]-o[0])*k;vb.y-=(n[1]-o[1])*k;moved+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);if(moved>4){s.setPointerCapture(v.pointerId);s.style.cursor='grabbing'}set()}};
  const up=v=>{P.delete(v.pointerId);if(P.size<2)pinch=0;if(!P.size&&vb.w<W0-.5)s.style.cursor='grab'};s.onpointerup=up;s.onpointercancel=up;
  s.addEventListener('click',v=>{if(moved>4){v.stopImmediatePropagation();moved=0}},true);
  box.querySelector('.nzin').onclick=()=>zoom(2,vb.x+vb.w/2,vb.y+h()/2);box.querySelector('.nzout').onclick=()=>zoom(.5,vb.x+vb.w/2,vb.y+h()/2);box.querySelector('.nz0').onclick=()=>{vb.x=vb.y=0;vb.w=W0;set()};
  set()}
function draw(box){
  box.innerHTML=`<div class="ac"><div class="row" role="group" aria-label="${tr('Colour')}"><button class="sm" data-nb="decay" aria-pressed="${by==='decay'}">${tr('Main decay')}</button><button class="sm" data-nb="hl" aria-pressed="${by==='hl'}">${tr('Half-life')}</button><button class="sm" data-nb="sn" aria-pressed="${by==='sn'}">${tr('Separation energy')}</button></div><div class="row" role="group" aria-label="${tr('Mark')}">${[['iso','Isotopes'],['bar','Isobars'],['ton','Isotones']].map(([k,n])=>`<button class="sm" data-nm="${k}" aria-pressed="${mk===k}">${tr(n)}</button>`).join('')}</div></div><div class="row nzr"><button class="sm nzin" aria-label="${tr('Zoom in')}">+</button><button class="sm nzout" aria-label="${tr('Zoom out')}">−</button><button class="sm nz0">${tr('Whole chart')}</button><small class="note">${tr('Zoom: pinch, double-click or Ctrl + wheel; drag to move. Close up, each square shows its nuclide.')}</small></div><div class="av nuc">${chart(box)}</div>${legend()}<div class="nmk">${mkNote()}</div><div class="ai" aria-live="polite">${info()}</div>`;
  box.querySelectorAll('[data-nm]').forEach(b=>b.onclick=()=>{mk=mk===b.dataset.nm?'':b.dataset.nm;draw(box);A.sync()});
  box.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>{by=b.dataset.nb;draw(box);A.sync()});
  const s=box.querySelector('.nuc svg'),ai=box.querySelector('.ai');zoomable(s,box);
  s.onmousemove=v=>{const x=at(s,v);if(x!==hover){hover=x;ai.innerHTML=info()}};
  s.onmouseleave=()=>{hover=null;ai.innerHTML=info()};
  s.onclick=v=>{const x=at(s,v);if(x){hover=x;pin=x;A.pickIso(x.z,x.z+x.n);if(mk)draw(box)}};
}
return{draw,
  key:()=>`<p class="note">${tr('Each square is one of the 3088 nuclei in the isotope table of this page: the stable ones and those with a measured half-life. About 250 more are known. Tap an element in the table to mark its row of isotopes; tap a square below to open that isotope.')}</p>`,
  tile:e=>({bg:e.z===A.sel()?'#4b7bff':'var(--u)',cls:e.z===A.sel()?'lt':''}),
  val:e=>tr('{0} listed',ISO[e.z-1].length),
  text:e=>tr('{0} isotopes in the table, {1} stable',ISO[e.z-1].length,ISO[e.z-1].filter(i=>i.t==null).length),
  hash:()=>(by==='hl'?['colour=halflife']:by==='sn'?['colour=separation']:[]).concat(mk?['mark='+{iso:'isotopes',bar:'isobars',ton:'isotones'}[mk]]:[]),
  from:P=>{by=P.colour==='halflife'?'hl':P.colour==='separation'?'sn':'decay';mk={isotopes:'iso',isobars:'bar',isotones:'ton'}[P.mark]||'';return 2},
  all,MAGIC};
};
