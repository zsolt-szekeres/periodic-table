// Crystal lattices: data, geometry and a small canvas viewer.
// Lengths are in ångström, near room temperature unless a note says otherwise.
window.LATTICE=(()=>{
// kind: [name, short label, colour]
const KIND={fcc:['Face-centred cubic','FCC','#ffbd6b'],bcc:['Body-centred cubic','BCC','#8ec5ff'],hcp:['Hexagonal close-packed','HCP','#a9e3a0'],dhcp:['Double hexagonal','DHCP','#7fd6c8'],
 dia:['Diamond','diamond','#e7a8f2'],sc:['Simple cubic','cubic','#ff8a7a'],mol:['Molecular','molecules','#ffe07a'],oth:['Other','other','#f4c9a2']};
const F=[[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0]],Q=.25,T=1/3;
const cmce=(y,z)=>[[0,y,z],[0,.5-y,z+.5],[0,y+.5,.5-z],[0,-y,-z]].flatMap(([a,b,c])=>[[a,b,c],[a+.5,b+.5,c]]);
// structure type: basis in fractional coordinates; hex = drawn as a hexagonal prism; alt = basis atoms in the second colour; cn = coordination number if not counted
const TYPE={
 fcc:{b:()=>F,n:'Close-packed layers stacked in ABC order.'},
 bcc:{b:()=>[[0,0,0],[.5,.5,.5]],n:'One atom sits in the middle of the cube, touching the eight corner atoms.'},
 sc:{b:()=>[[0,0,0]],n:'Atoms only at the corners. Polonium is the only element with this lattice at normal pressure.'},
 dia:{b:()=>[...F,...F.map(p=>p.map(v=>v+Q))],alt:i=>i>3,n:'Every atom is bonded to four others at the corners of a tetrahedron.'},
 hcp:{hex:1,b:()=>[[0,0,0],[T,2*T,.5]],n:'Close-packed layers stacked in ABAB order.'},
 dhcp:{hex:1,b:()=>[[0,0,0],[T,2*T,Q],[0,0,.5],[2*T,T,3*Q]],alt:i=>i%2,n:'Close-packed layers stacked in ABAC order.'},
 sm:{hex:1,kind:'oth',sys:'Rhombohedral, 9 layers',b:()=>[...'ABABCBCAC'].map((l,i)=>[...{A:[0,0],B:[T,2*T],C:[2*T,T]}[l],i/9]),alt:i=>i%2,n:'Close-packed layers that repeat only after nine.'},
 graphite:{hex:1,kind:'oth',sys:'Hexagonal, layered',b:()=>[[0,0,0],[T,2*T,0],[0,0,.5],[2*T,T,.5]],alt:i=>i>1,n:'Strong bonds within each sheet, weak forces between the sheets: they slide over one another, so graphite is soft.'},
 bsn:{kind:'oth',sys:'Tetragonal',cn:'4 + 2',b:()=>[[0,0,0],[0,.5,Q],[.5,.5,.5],[.5,0,3*Q]],alt:i=>i%2,n:'A squashed relative of the diamond lattice, dense and metallic.'},
 bct:{kind:'oth',sys:'Tetragonal',b:()=>[[0,0,0],[.5,.5,.5]],n:'A body-centred cube, stretched or squashed along one axis.'},
 as:{hex:1,kind:'oth',sys:'Rhombohedral, layered',b:o=>[[0,0,0],[2*T,T,T],[T,2*T,2*T]].flatMap(([x,y,z])=>[[x,y,z+o.z],[x,y,z-o.z]]),alt:i=>i%2,n:'Puckered sheets: each atom has three close neighbours in its own sheet, which makes the element brittle.'},
 chain:{ext:1,hex:1,rz:2,kind:'oth',sys:'Trigonal, chains',b:o=>[[o.u,0,T],[0,o.u,2*T],[-o.u,-o.u,0]],alt:()=>0,n:'Endless spiral chains of atoms run side by side.'},
 hgr:{hex:1,kind:'oth',sys:'Rhombohedral',b:()=>[[0,0,0],[2*T,T,T],[T,2*T,2*T]],n:'A cube pulled out of shape along one diagonal.'},
 blackp:{ext:1,kind:'oth',sys:'Orthorhombic, layered',b:o=>cmce(o.y,o.z),alt:()=>0,n:'Puckered sheets stacked like those of graphite.'},
 ga:{ext:1,kind:'oth',sys:'Orthorhombic',cn:'1 + 6',b:o=>cmce(o.y,o.z),alt:()=>0,n:'Each atom has one close partner and six others only a little farther away.'},
 i2:{ext:1,kind:'mol',sys:'Orthorhombic, I₂ molecules',cn:'1',b:o=>cmce(o.y,o.z),alt:()=>0,n:'I₂ molecules held together only by weak forces, so iodine vaporises easily.'},
 u:{ext:1,kind:'oth',sys:'Orthorhombic',cn:'4 + 8',b:o=>[[0,o.y,Q],[0,-o.y,3*Q],[.5,.5+o.y,Q],[.5,.5-o.y,3*Q]],alt:()=>0,n:'Corrugated layers, unusual for a metal.'}};
const D={};
const set=(t,s)=>s.trim().split(/\s+/).forEach(w=>{const[e,a,c]=w.split(':');D[e]=[{t,a:+a,c:c?+c:+a}]});
set('fcc','Al:4.050 Ca:5.588 Ni:3.524 Cu:3.615 Sr:6.084 Rh:3.803 Pd:3.891 Ag:4.086 Ce:5.161 Yb:5.485 Ir:3.839 Pt:3.924 Au:4.078 Pb:4.951 Ac:5.315 Th:5.084 Es:5.75 Ne:4.46 Ar:5.31 Kr:5.65 Xe:6.13');
set('bcc','Li:3.510 Na:4.291 K:5.328 V:3.024 Cr:2.885 Rb:5.703 Nb:3.301 Mo:3.147 Cs:6.141 Ba:5.028 Eu:4.583 Ta:3.303 W:3.165 Ra:5.148');
set('hcp','He:3.57:5.83 Be:2.286:3.584 Mg:3.209:5.211 Sc:3.309:5.268 Ti:2.951:4.684 Co:2.507:4.070 Zn:2.665:4.947 Y:3.648:5.732 Zr:3.232:5.148 Tc:2.738:4.393 Ru:2.706:4.282 Cd:2.979:5.617 Gd:3.634:5.781 Tb:3.606:5.697 Dy:3.592:5.650 Ho:3.578:5.618 Er:3.559:5.585 Tm:3.538:5.554 Lu:3.505:5.549 Hf:3.195:5.051 Re:2.761:4.458 Os:2.734:4.319 Tl:3.457:5.525');
set('dhcp','La:3.774:12.171 Pr:3.672:11.833 Nd:3.658:11.797 Pm:3.65:11.65 Am:3.468:11.241 Cm:3.496:11.331 Bk:3.416:11.069 Cf:3.39:11.015');
set('dia','Si:5.431 Ge:5.658');set('sc','Po:3.359');
set('bct','In:3.253:4.947 Pa:3.925:3.238');set('hgr','Hg:3.464:6.677');
for(const[s,a,c,z]of[['As',3.760,10.548,.2271],['Sb',4.307,11.273,.2335],['Bi',4.546,11.862,.2339]])D[s]=[{t:'as',a,c,z}];
D.Te=[{t:'chain',a:4.457,c:5.929,u:.2636}];
D.Ga=[{t:'ga',a:4.519,b:7.658,c:4.526,y:.1539,z:.0810,cut:2.6}];
D.I=[{t:'i2',a:7.265,b:4.786,c:9.791,y:.1543,z:.1174,cut:2.9}];
D.U=[{t:'u',a:2.854,b:5.870,c:4.955,y:.1025,cut:2.9}];
for(const s of['Ne','Ar','Kr','Xe'])D[s][0].note='Frozen, measured close to absolute zero.';
D.He[0].note='Solid only under about 25 atmospheres, near absolute zero.';
// several forms
D.Fe=[{t:'bcc',a:2.866,name:'α, below 912 °C'},{t:'fcc',a:3.647,name:'γ, 912–1394 °C',note:'Hot iron packs more tightly and can dissolve far more carbon, which is the basis of hardening steel.'}];
D.C=[{t:'graphite',a:2.461,c:6.708,name:'Graphite'},{t:'dia',a:3.567,name:'Diamond',note:'Strong bonds in every direction make it the hardest natural material.'},
 {k:'mol',x:'C60',cut:1.6,cn:'3',sys:'Cubic, C₆₀ molecules',name:'Fullerene (C₆₀)',note:'Football-shaped molecules packed like the atoms of a face-centred cubic metal.'},{k:'oth',none:1,name:'Glassy carbon',note:'No long-range order: tangled, curled scraps of graphite-like sheets.'}];
D.Sn=[{t:'bsn',a:5.831,c:3.182,name:'White (β)'},{t:'dia',a:6.489,name:'Grey (α)',note:'Stable below 13 °C. It takes up about a quarter more room than white tin, so the metal swells and crumbles.'}];
D.P=[{k:'mol',m:[[0,0,1.353],[1.276,0,-.451],[-.638,1.105,-.451],[-.638,-1.105,-.451]],cut:2.4,sys:'Cubic, P₄ molecules',name:'White',note:'Separate tetrahedral P₄ molecules with strained bonds, hence its violent reactivity.'},{k:'oth',none:1,name:'Red',note:'Ordinary red phosphorus is an amorphous network.'},{k:'oth',x:'P',cut:2.45,cn:'3',sys:'Monoclinic, 84 atoms',name:'Violet',note:'Tube-like chains lie crosswise on top of one another.'},{t:'blackp',a:3.314,b:10.478,c:4.376,y:.1017,z:.0806,name:'Black'}];
D.Se=[{t:'chain',a:4.366,c:4.954,u:.2254,name:'Grey'},{k:'mol',x:'Se',cut:2.6,cn:'2',sys:'Monoclinic, Se₈ rings',name:'Red',note:'The red crystals are built of Se₈ rings; the red powder in the photo is amorphous.'},{k:'oth',none:1,name:'Black',note:'A glass made of large, irregular rings and chains.'}];
D.S=[{k:'mol',x:'S',cut:2.3,cn:'2',sys:'Orthorhombic, S₈ rings',name:'Rhombic',note:'Crown-shaped S₈ rings, 16 of them (128 atoms) in one cell.'},{k:'mol',m:'S',cut:2.3,sys:'Monoclinic, S₈ rings',name:'Monoclinic',note:'The same S₈ rings packed differently; stable above 95 °C.'}];
D.B=[{k:'oth',x:'B',cut:1.95,cn:'6–7',sys:'Rhombohedral, B₁₂ cages',name:'Crystalline',note:'Twenty-faced B₁₂ cages linked together. The drawing shows the simplest form, α-boron; ordinary β-boron builds similar cages into a cell of about 105 atoms. Each atom has five neighbours in its own cage and one or two more in the cages around it.'},{k:'oth',none:1,name:'Amorphous',note:'No regular lattice.'}];
D.O=[{k:'mol',x:'O',cut:1.5,cn:'1',sys:'Monoclinic, O₂ molecules',name:'Oxygen (O₂)',note:'It freezes at 54 K and changes structure twice more on cooling; this is the coldest form, below 24 K. Diffraction on the crystal gives about 130 pm between the two atoms; in the gas the distance is 121 pm.'},{k:'mol',m:[[0,0,.45],[1.088,0,-.22],[-1.088,0,-.22]],cut:1.5,sys:'O₃ molecules',name:'Ozone (O₃)',note:'Bent O₃ molecules; freezes at about 80 K.'}];
const txt=(k,sys,note,o)=>[{k,sys,note,...o}],two=d=>({m:[[0,0,-d/2],[0,0,d/2]],cut:d*1.2});
D.H=txt('mol','Hexagonal, H₂ molecules','Below 14 K. The molecules sit in close-packed layers and keep rotating.',two(.74));
D.N=txt('mol','Cubic, N₂ molecules','Below 63 K it is hexagonal; below 36 K it turns into the cubic form drawn here.',{x:'N',cut:1.3,cn:'1'});
D.F=txt('mol','F₂ molecules','Below 53 K: cubic, then monoclinic below 46 K.',two(1.42));
D.Cl=txt('mol','Orthorhombic, Cl₂ molecules','Below 172 K, with the same arrangement as iodine.',two(1.99));
D.Br=txt('mol','Orthorhombic, Br₂ molecules','Below 266 K, with the same arrangement as iodine.',two(2.28));
D.Mn=txt('oth','Cubic, 58 atoms','A very complicated cell, because manganese atoms of different magnetic states take up different room.',{x:'Mn',cut:2.5,cn:'12–16'});
D.Sm=[{t:'sm',a:3.629,c:26.207}];
D.Np=txt('oth','Orthorhombic, 8 atoms','A distorted lattice with short, partly covalent bonds.',{x:'Np',cut:2.75,cn:'4'});
D.Pu=txt('oth','Monoclinic, 16 atoms','One of the least symmetrical metals; it changes structure five times before melting.',{x:'Pu',cut:2.8,cn:'3–5'});
// calculated only
const P={At:'fcc',Rn:'fcc',Fr:'bcc',Fm:'fcc',Md:'fcc',No:'fcc',Lr:'hcp',Rf:'hcp',Db:'bcc',Sg:'bcc',Bh:'hcp',Hs:'hcp',Mt:'fcc',Ds:'bcc',Rg:'bcc',Cn:'hcp'};
for(const s in P)D[s]=[{k:P[s],pred:1,note:'Never measured: this is what calculations predict.'}];
const kind=o=>o.k||TYPE[o.t].kind||o.t;

// geometry
function cell(o){
  const t=TYPE[o.t],a=o.a,b=o.b||a,c=o.c||a,h=t.hex;
  const V=h?[[a,0,0],[-a/2,a*Math.sqrt(3)/2,0],[0,0,c]]:[[a,0,0],[0,b,0],[0,0,c]];
  return{t,V,B:t.b(o),vol:h?a*a*c*Math.sqrt(3)/2:a*b*c,a,b,c,h};
}
const at=(V,f)=>[0,1,2].map(k=>f[0]*V[0][k]+f[1]*V[1][k]+f[2]*V[2][k]);
const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
const ints=s=>{const n=s.split(' ').map(v=>v/100),o=[];for(let i=0;i<n.length;i+=3)o.push(n.slice(i,i+3));return o};
const molecule=o=>{if(Array.isArray(o.m))return o.m;const c=window.CELLS[o.m||o.x];return c&&c.mol?ints(c.mol):null};
const near=P=>{let m=1e9;for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)m=Math.min(m,dist(P[i],P[j]));return m};
function xpts(o){
  const c=window.CELLS[o.x];if(!c.fcc)return ints(c.p);
  const M=ints(c.mol),a=c.V[0][0],O=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if((i+j+k)%2===0)M.forEach(p=>O.push([p[0]+i*a/2,p[1]+j*a/2,p[2]+k*a/2]));return O;
}
function facts(o){
  if(o.m)return null;
  if(o.x){const c=window.CELLS[o.x],[u,v,w]=c.V,l=p=>Math.hypot(...p),vol=Math.abs(u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]));
    return{nn:near(c.fcc?ints(c.mol):ints(c.p)),cn:o.cn,n:c.n,vol,a:l(u),b:l(v),c:l(w)}}
  const g=cell(o),p=at(g.V,g.B[0]),ds=[];
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)for(const b of g.B){const d=dist(p,at(g.V,[b[0]+i,b[1]+j,b[2]+k]));if(d>.01)ds.push(d)}
  const nn=Math.min(...ds),cl=ds.filter(d=>d<nn*1.12).sort((x,y)=>x-y),cut=cl.findIndex((d,i)=>i&&d-cl[i-1]>nn*.03);
  // sh: two groups of neighbours when more than 3% lies between them (zinc, cadmium, indium)
  return{nn,cn:g.t.cn||String(cl.length),sh:!g.t.cn&&cut>0?[[cut,nn],[cl.length-cut,cl[cut]]]:null,n:g.B.length,pack:g.B.length*4/3*Math.PI*(nn/2)**3/g.vol,vol:g.vol,hex:g.h,a:g.a,b:g.b,c:g.c};
}
function model(o,single){
  if(single||o.m){const M=molecule(o),bonds=[];M.forEach((p,i)=>{for(let j=0;j<i;j++)if(dist(p,M[j])<o.cut)bonds.push([i,j])});
    const c=[0,1,2].map(k=>M.reduce((s,p)=>s+p[k],0)/M.length),pts=M.map(p=>({p:p.map((v,k)=>v-c[k])})),nn=near(M);return{pts,bonds,edges:[],nn,size:Math.max(...pts.map(p=>Math.hypot(...p.p)))}}
  if(o.x){const c=window.CELLS[o.x],V=c.V,m=[0,1,2].map(k=>(V[0][k]+V[1][k]+V[2][k])/2),sh=p=>p.map((v,k)=>v-m[k]),al=new Set((c.alt||'').split(' ').filter(Boolean).map(Number)),pts=xpts(o).map((p,i)=>({p:sh(p),alt:al.has(i)})),bonds=[],edges=[];
    for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){const a=pts[i].p,b=pts[j].p;if(Math.abs(a[0]-b[0])<o.cut&&Math.abs(a[1]-b[1])<o.cut&&dist(a,b)<o.cut)bonds.push([i,j])}
    for(let i=0;i<8;i++)for(const k of[1,2,4])if(!(i&k)){const q=n=>sh([0,1,2].map(d=>(n&1?V[0][d]:0)+(n&2?V[1][d]:0)+(n&4?V[2][d]:0)));edges.push([q(i),q(i|k)])}
    return{pts,bonds,edges,nn:facts(o).nn,size:Math.max(...edges.flat().concat(pts.map(p=>p.p)).map(p=>Math.hypot(...p)))}}
  const g=cell(o),{V,B,t}=g,rz=t.rz||1,pts=[],e=1e-4,A=[],nn=facts(o).nn;
  const R=g.h?2:1,ins=g.h?p=>{const u=g.a*Math.sqrt(3)/2+.01;return[0,1,2].every(i=>{const w=(i*60+30)*Math.PI/180;return Math.abs(p[0]*Math.cos(w)+p[1]*Math.sin(w))<=u})}:()=>1;
  for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)for(let k=-1;k<=rz;k++)B.forEach((b,n)=>{
    const f=[b[0]+i,b[1]+j,b[2]+k];if(f[2]<-e||f[2]>rz+e)return;if(!g.h&&(f[0]<-e||f[0]>1+e||f[1]<-e||f[1]>1+e))return;
    const p=at(V,f);if(ins(p))pts.push({p,alt:t.alt?t.alt(n):n>0})});
  const cut=o.cut||nn*1.12,bonds=[];
  if(t.ext){const core=pts.slice();for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-1;k<=rz;k++)B.forEach(b=>{
    const p=at(V,[b[0]+i,b[1]+j,b[2]+k]);if(pts.every(q=>dist(q.p,p)>.01)&&core.some(q=>dist(q.p,p)<cut))pts.push({p,alt:0})})}
  pts.forEach((p,i)=>{for(let j=0;j<i;j++)if(dist(p.p,pts[j].p)<cut)bonds.push([i,j])});
  if(g.h){const z=g.c*rz,r=[...Array(6)].map((_,i)=>[g.a*Math.cos(i*Math.PI/3),g.a*Math.sin(i*Math.PI/3)]);r.forEach((p,i)=>{const q=r[(i+1)%6];A.push([[...p,0],[...q,0]],[[...p,z],[...q,z]],[[...p,0],[...p,z]])})}
  else for(let i=0;i<8;i++)for(const k of[1,2,4])if(!(i&k)){const c=n=>[n&1?g.a:0,n&2?g.b:0,n&4?g.c:0];A.push([c(i),c(i|k)])}
  const m=g.h?[0,0,g.c*rz/2]:[g.a/2,g.b/2,g.c/2],sh=p=>p.map((v,i)=>v-m[i]);
  pts.forEach(p=>p.p=sh(p.p));const edges=A.map(l=>l.map(sh));
  return{pts,bonds,edges,nn,size:Math.max(...edges.flat().concat(pts.map(p=>p.p)).map(p=>Math.hypot(...p)))};
}
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),css=a=>`rgb(${a.join()})`;
function draw(cv,m,view,fill,col,ink){
  const w=cv.clientWidth,h=cv.clientHeight,r=window.devicePixelRatio||1;if(!w)return;
  if(cv.width!==Math.round(w*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  const x=cv.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);
  const rad=fill?m.nn/2:m.nn*(m.pts.length>60?.2:.15),S=(Math.min(w,h)/2-8)/(m.size+rad),cy=Math.cos(view[0]),sy=Math.sin(view[0]),cp=Math.cos(view[1]),sp=Math.sin(view[1]);
  // turn about the upright axis, then tilt; depth grows towards the viewer
  const pr=([a,b,c])=>{const u=a*cy-b*sy,v=a*sy+b*cy;const d=-v*cp+c*sp,y=c*cp+v*sp,k=1+d/(m.size*9);return[w/2+u*S*k,h/2-y*S*k,d,k]};
  const items=[],P=m.pts.map(p=>pr(p.p)),alt=mix(col,[40,80,190],.55);
  if(!fill)for(const[a,b]of m.edges){const N=10;for(let i=0;i<N;i++){const s=t=>a.map((v,k)=>v+(b[k]-v)*t),p=pr(s(i/N)),q=pr(s((i+1)/N));items.push([(p[2]+q[2])/2,()=>{x.strokeStyle=ink;x.globalAlpha=.55;x.lineWidth=1.3;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke();x.globalAlpha=1}])}}
  if(!fill)for(const[i,j]of m.bonds){const p=P[i],q=P[j];items.push([(p[2]+q[2])/2-.01,()=>{x.lineCap='round';x.strokeStyle=css(mix(col,[90,95,105],.6));x.lineWidth=Math.max(2,rad*S*.55);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}])}
  P.forEach((p,i)=>items.push([p[2],()=>{
    const R=rad*S*p[3],c=m.pts[i].alt?alt:col,g=x.createRadialGradient(p[0]-R*.35,p[1]-R*.4,R*.05,p[0],p[1],R);
    g.addColorStop(0,css(mix(c,[255,255,255],.75)));g.addColorStop(.45,css(c));g.addColorStop(1,css(mix(c,[0,0,0],.45)));
    x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],R,0,7);x.fill()}]));
  items.sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());
}
// measured cells of elements drawn here only as single molecules: volume in Å³, atoms in the cell
// H: hcp, a = 3.78 Å (arXiv 2105.05276), c/a taken as 1.633; F: Ivlev 2019, 10 K; Cl, Br: Powell 1984 as listed by WebElements; P: white, 58 P₄ in a cube of 18.51 Å, a proposed structure (IUCrJ 2023, 10, 766)
const ROOM={H:[76.38,4],F:[127.26,8],Cl:[226.81,8],Br:[271.91,8],P:[6342.1,232]};
// the room of one atom in Å³, from the measured cell alone; none where the lattice is only calculated
function room(s){const o=D[s]&&D[s][0];if(!o||o.pred)return null;const r=ROOM[s];if(r)return r[0]/r[1];const f=facts(o);return f&&f.vol/f.n}
return{KIND,TYPE,D,kind,facts,room,model,molecule,draw};
})();
