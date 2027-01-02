// Figures inside the tour card: a step of tours.js names one with `fig`. Drawn as SVG, in the language of the page.
// Used by index.html: const TF=window.TOURFIGS({tr,wl,sel,flame,bc,num}); TF.spectrum() gives {svg, alt, note, pick}
//   sel(): the chosen element {s, name} or null; flame(): the elements of the flame view, [[symbol, colour, name]]; bc: the colours of s, p, d, f; num: a number in the style of the language
window.TOURFIGS=A=>{
const{tr,wl}=A;
// Light of coloured flames, in nm : strength within one emitter (100 = its strongest).
// Molecules: Meyerriecks and Kosanke, Color values and spectra of the principal emitters in colored flames, J. Pyrotechnics 18 (2003), table 2; peaks under 10 left out.
// BO2: maxima from US patent 4204895; the relative strengths are a rough estimate. Atoms: lines from NIST that a flame excites; the strengths are chosen for the drawing.
const M={
  CaOH:'555:45 600:11 604:14 625:100 645:10',CaCl:'593:45 605:11 608:14 619:99 621:100',
  SrOH:'606:59 649:13 659:33 671:70 682:100',SrCl:'624:11 636:55 648:21 661:90 674:100 687:11',
  BaOH:'488:72 502:30 513:100 524:86',BaCl:'514:100 517:21 521:14 524:99 532:34',
  CuOH:'505:46 512:44 524:75 533:84 546:100 605:10',CuCl:'415:12 419:12 421:22 426:27 428:35 431:61 435:41 436:100 443:46 446:82 449:31 452:35 460:16 482:11 485:13 489:21 496:12 498:17',
  BO2:'452:15 471:25 493:50 518:90 545:100 580:50'};
const FL={Li:['670.8:100 610.4:25'],Na:['589.0:100 589.6:100'],K:['766.5:100 769.9:78 404.4:45'],Rb:['780.0:100 420.2:60 421.6:40'],Cs:['455.5:100 459.3:60'],In:['451.1:100 410.2:70'],Tl:['535.0:100'],
  Ca:['422.7:20','CaOH','CaCl'],Sr:['460.7:25','SrOH','SrCl'],Ba:['553.5:60','BaOH','BaCl'],Cu:['','CuOH','CuCl'],B:['','BO2']};
const P=t=>t?t.split(' ').map(x=>x.split(':').map(Number)):[];
const light=s=>{const f=FL[s];return f?[...P(f[0]).map(([w,i])=>[w,i/100,0]),...f.slice(1).flatMap(m=>P(M[m]).map(([w,i])=>[w,i/100,1]))]:[]};
// a flame test seen through a hand-held spectroscope; below, white light and the chosen element
function spectrum(){
  const W=354,L=70,R=346,X=w=>L+3+(w-390)/400*(R-L-6),F=n=>n.toFixed(1),c=A.sel()||{s:'Na',name:tr('sodium')},ls=light(c.s),fl=A.flame().find(f=>f[0]===c.s),ok=ls.length>0&&!!fl,col=ok?fl[1]:'#4f7fd6',mol=ok&&ls.some(l=>l[2]);
  const rays=ok?[...ls].sort((a,b)=>b[1]-a[1]).reduce((o,l)=>o.length<3&&o.every(p=>Math.abs(p[0]-l[0])>8)?[...o,l]:o,[]):[]; // red light is bent least; the spread is drawn wider than it is
  const band=(y,name,inner)=>`<text x="${L-6}" y="${y+18}" text-anchor="end" class="k">${name}</text><rect x="${L}" y="${y}" width="${R-L}" height="28" rx="4" fill="#0b0d12"/>${inner}`;
  const line=([w,a,b])=>{const x=F(X(w)),d=`M${x} 205v26`,k=wl(w);return b?`<path d="${d}" stroke="${k}" stroke-width="7" stroke-opacity="${(.3*a).toFixed(2)}"/><path d="${d}" stroke="${k}" stroke-width="3.4" stroke-opacity="${(.75*a).toFixed(2)}"/>`:`<path d="${d}" stroke="${k}" stroke-width="1.8" stroke-opacity="${(.4+.6*a).toFixed(2)}"/>`};
  const svg=`<svg class="tf" viewBox="0 0 ${W} 252" aria-hidden="true" focusable="false"><defs><linearGradient id="tfW">${Array.from({length:41},(_,i)=>`<stop offset="${F(i*2.5)}%" stop-color="${wl(390+i*10)}"/>`).join('')}</linearGradient><radialGradient id="tfL" cy=".62"><stop offset="0" stop-color="${col}" stop-opacity=".95"/><stop offset="1" stop-color="${col}" stop-opacity=".45"/></radialGradient><radialGradient id="tfG"><stop offset="0" stop-color="${col}" stop-opacity=".4"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="140" rx="8" fill="#0b0d12"/>
  <circle cx="36" cy="66" r="36" fill="url(#tfG)"/><path d="M27 96C16 78 30 58 36 30C42 58 56 78 45 96Z" fill="url(#tfL)"/><path d="M31 96C28 86 33 78 36 70C39 78 44 86 41 96Z" fill="#6fa8ff" opacity=".75"/>
  <path d="M29 97H43V118H52V123H20V118H29Z" fill="#8b95a3"/><path d="M4 74H29" stroke="#c9d1dc" stroke-width="1.4"/><circle cx="32" cy="74" r="2.6" fill="none" stroke="#c9d1dc" stroke-width="1.4"/>
  <path d="M46 78L98 71V79Z" fill="${col}" opacity=".35"/>
  <rect x="98" y="26" width="196" height="92" rx="6" fill="#1b212b" stroke="#c9d1dc" stroke-width="1.5"/><path d="M98 40V71M98 79V104" stroke="#c9d1dc" stroke-width="5"/><path d="M294 52V100" stroke="#0b0d12" stroke-width="4"/>
  <path d="M190 34L224 100H156Z" fill="#9fc3e8" fill-opacity=".22" stroke="#9fc3e8" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M99 75.5L172.5 68" stroke="${col}" stroke-width="2.4"/>
  ${rays.map(([w],i)=>{const t=(790-w)/400;return`<path d="M172.5 68L${F(205+t*2.5)} ${F(63.5+t*4.5)}L300 ${F(60+t*34)}" stroke="${wl(w)}" stroke-width="${i?1.6:2.4}" fill="none"/>`}).join('')}
  <path d="M310 76Q326 58 344 76Q326 94 310 76Z" fill="#f4f6f8"/><circle cx="321" cy="76" r="6.5" fill="#3b6ea5"/><circle cx="319.5" cy="76" r="2.8" fill="#0b0d12"/>
  <text x="196" y="19" class="d" text-anchor="middle">${tr('hand-held spectroscope')}</text><text x="8" y="136" class="d">${tr('Bunsen burner')}</text><text x="106" y="113" class="d">${tr('slit')}</text><text x="190" y="113" class="d" text-anchor="middle">${tr('prism')}</text>
  <text x="${L}" y="160" class="k">${tr('What you see in it')}</text>
  ${band(168,tr('white light'),`<rect x="${L+1}" y="169" width="${R-L-2}" height="26" rx="3" fill="url(#tfW)"/>`)}
  ${band(204,c.name,ok?[...ls].sort((a,b)=>b[2]-a[2]||a[1]-b[1]).map(line).join(''):`<text x="${(L+R)/2}" y="222" text-anchor="middle" class="d">${tr('no flame colour shown')}</text>`)}
  ${[400,500,600,700].map(w=>`<text x="${F(X(w))}" y="247" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="${L-6}" y="247" text-anchor="end" class="k">nm</text></svg>`;
  const what=!ok?tr('This element gives no colour here. Choose a coloured one.'):mol?tr(c.s==='Cu'?'Broad bands: light of small molecules in the flame, CuOH in the green and, when chloride is present, CuCl in the blue.':c.s==='B'?'Broad bands: light of BO₂ molecules in the flame.':'Broad bands: light of small molecules in the flame. The single thin line comes from the metal’s own atoms.')
    :tr(c.s==='K'||c.s==='Rb'?'Thin lines: light of single atoms. The deep red lies at the edge of sight.':'Thin lines: light of single atoms.');
  return{svg,sym:c.s,note:what+(ok&&c.s!=='Na'?' '+tr('In a real flame a trace of sodium nearly always adds its yellow line.'):'')+' '+tr('Sketch; strengths are approximate.'),
    alt:tr('A coloured flame above a Bunsen burner is viewed through a hand-held spectroscope, in which a narrow slit and a prism spread the light by colour. Below, what is seen: white light as an unbroken rainbow, and the light of the flame as separate lines or bands.')+' '+c.name+(ok?': '+[...ls].sort((a,b)=>b[1]-a[1]).slice(0,4).map(l=>Math.round(l[0])).join(', ')+' nm.':'.'),pick:A.flame()};
}
// ----- the spectral series of the alkali metals. Lines in nm: NIST; the assignment to series agrees with the Rydberg formula. First lines of potassium's sharp and diffuse series (near 1250 and 1170 nm) lie off the scale
const SER={Li:{p:[670.8,323.3,274.1,256.2],s:[812.6,497.2,427.3,398.5],d:[610.4,460.3,413.3,391.5]},
  Na:{p:[589,589.6,330.2,285.3,268],s:[616.1,515.3,475.2,454.5,442.3],d:[819.5,568.8,498.3,466.9,449.8,439.3]},
  K:{p:[766.5,769.9,404.4,344.6,321.7],s:[693.9,580.2,534,509.9],d:[696.5,583.2,536,511.2]}};
const SN={p:'principal',s:'sharp',d:'diffuse',f:'fundamental'},C=k=>A.bc[k],DK='#0b0d12',GR='#aab4c2',vis=w=>w>=380&&w<=780;
const out=(svg,x)=>({svg:`<svg class="tf" ${svg}</svg>`,...x});
function series(){
  const c=A.sel(),el=c&&SER[c.s]?c:{s:'Na',name:tr('sodium')},S=SER[el.s],W=354,L=78,R=348,X=w=>L+(w-250)/600*(R-L),F=n=>n.toFixed(1);
  const ln=(w,i,k,y)=>{const o=Math.max(.4,1-.14*i),st=vis(w)?wl(w):GR,d=`M${F(X(w))} ${y+2}v24`;return k==='d'?`<path d="${d}" stroke="${st}" stroke-width="6" stroke-opacity="${F(o*.4)}"/><path d="${d}" stroke="${st}" stroke-width="2.4" stroke-opacity="${(o*.8).toFixed(2)}"/>`:`<path d="${d}" stroke="${st}" stroke-width="${k==='p'?2.4:1.3}" stroke-opacity="${o.toFixed(2)}"/>`};
  const row=(y,n,ks,col)=>`<text x="${L-6}" y="${y+18}" text-anchor="end" class="k">${n}</text><rect x="${L}" y="${y}" width="${R-L}" height="28" rx="4" fill="${DK}"/>${col?`<rect x="${L}" y="${y}" width="4" height="28" fill="${col}"/>`:''}${ks.map(k=>S[k].map((w,i)=>ln(w,i,k,y)).join('')).join('')}`;
  const v0=X(380),v1=X(780);
  return out(`viewBox="0 0 ${W} 196" aria-hidden="true" focusable="false"><text x="${F((L+v0)/2)}" y="14" text-anchor="middle" class="k">${tr('UV')}</text><text x="${F((v0+v1)/2)}" y="14" text-anchor="middle" class="k">${tr('visible light')}</text><text x="${F((v1+R)/2)}" y="14" text-anchor="middle" class="k">${tr('IR')}</text>
  <path d="M${F(v0)} 4V174M${F(v1)} 4V174" class="g"/>
  ${row(22,tr('all lines'),['d','s','p'])}${row(66,tr('principal'),['p'],C('p'))}${row(100,tr('sharp'),['s'],C('s'))}${row(134,tr('diffuse'),['d'],C('d'))}
  ${[300,400,500,600,700,800].map(w=>`<text x="${F(X(w))}" y="182" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="${L-6}" y="182" text-anchor="end" class="k">nm</text>`,
  {sym:el.s,pick:A.flame().filter(f=>SER[f[0]]),note:tr('Lines of {0}: NIST. Ultraviolet and infrared lines are drawn in grey; strengths are only indicated.',el.name),
   alt:tr('The spectral lines of {0} together, and below them sorted into three series. In each series the lines crowd closer towards shorter wavelengths.',el.name)+' '+['p','s','d'].map(k=>tr(SN[k])+': '+S[k].map(w=>Math.round(w)).join(', ')+' nm').join('; ')+'.'});
}
// energy levels of the outer electron of sodium above its ground state, in kJ/mol of atoms, from the NIST levels
const LV={s:[['3s',0],['4s',308],['5s',397],['6s',435]],p:[['3p',203],['4p',362],['5p',419]],d:[['3d',349],['4d',413],['5d',443]],f:[['4f',414]]};
const JMP={p:[['3p','3s',589],['4p','3s',330]],s:[['5s','3p',616],['6s','3p',515],['4s','3p',1140]],d:[['3d','3p',819],['4d','3p',569],['5d','3p',498]],f:[['4f','3d',1847]]};
// where each arrow leaves and lands on its level (0 to 36), and where its label stands: share of the way, then a shift
const AT={all:{p:[[18,18,.5,0,0]],s:[[18,9,.68,-6,0]],d:[[18,27,.5,0,0]],f:[[18,22,.5,18,20]]},p:[[32,30,.5,30,0],[4,6,.45,-27,0]],s:[[32,28,.32,28,0],[4,6,.35,-30,2],[18,0,.5,-30,12]],d:[[33,32,.4,30,8],[18,18,.45,0,0],[3,4,.62,-28,0]],f:[[18,22,.5,18,20]]};
let ser='all';
function letters(){
  const W=354,XC={s:34,p:122,d:212,f:296},y=e=>40+(496-e)/496*196,F=n=>n.toFixed(1),E={};for(const k in LV)for(const[n,e]of LV[k])E[n]=[XC[k],y(e)];
  const J=ser==='all'?['p','s','d','f'].map(k=>[k,JMP[k][k==='d'?1:0]]):JMP[ser].map(j=>[ser,j]);
  const ar=([k,[a,b,w]],i)=>{const[x1,y1]=E[a],[x2,y2]=E[b],[o1,o2,t,lx,ly]=ser==='all'?AT.all[k][0]:AT[k][i],X1=x1+o1,X2=x2+o2,dx=X2-X1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,ex=X2-ux*2,ey=y2-uy*2;
    return`<path d="M${F(X1)} ${F(y1+1)}L${F(ex-ux*6)} ${F(ey-uy*6)}" stroke="${C(k)}" stroke-width="2.4"/><path d="M${F(ex)} ${F(ey)}L${F(ex-ux*9-uy*4.5)} ${F(ey-uy*9+ux*4.5)}L${F(ex-ux*9+uy*4.5)} ${F(ey-uy*9-ux*4.5)}Z" fill="${C(k)}"/><text x="${F(X1+dx*t+lx)}" y="${F(y1+dy*t+4+ly)}" text-anchor="middle" class="d h">${w} nm</text>`};
  const on=ser==='all'?tr('all four'):tr(SN[ser]);
  return out(`viewBox="0 0 ${W} 250" aria-hidden="true" focusable="false"><rect width="${W}" height="250" rx="8" fill="${DK}"/>
  ${Object.keys(XC).map(k=>`<text x="${XC[k]+18}" y="18" text-anchor="middle" style="fill:${C(k)};font-weight:800;font-size:15px">${k}</text>`).join('')}
  <path d="M12 40H342" stroke="${GR}" stroke-dasharray="4 4"/><text x="342" y="34" text-anchor="end" class="d">${tr('{0} kJ/mol: the electron leaves',496)}</text>
  ${Object.entries(LV).map(([k,l])=>l.map(([n,e])=>`<path d="M${XC[k]} ${F(y(e))}h36" stroke="${C(k)}" stroke-width="3"/><text x="${XC[k]+40}" y="${F(y(e)+4)}" class="d">${n}</text>`).join('')).join('')}
  ${J.map(ar).join('')}<text x="100" y="${F(y(0)+4)}" class="d">${tr('ground state')}</text>`,
  {opts:['all','s','p','d','f'].map(k=>[k,k==='all'?tr('all four'):tr(SN[k]),k==='all'?'':C(k),k===ser]),set:k=>{ser=k},
   note:tr('The energy levels of sodium’s outer electron (NIST). An arrow is a fall of the electron, with the wavelength of its light.')+(ser==='all'?' '+tr('One line of each series is shown.'):''),
   alt:tr('Energy levels of sodium’s outer electron in four columns, s, p, d and f. Series shown: {0}.',on)+' '+J.map(([,j])=>`${j[0]} → ${j[1]}: ${j[2]} nm`).join('; ')+'.'});
}
// energy needed to free the electron, kJ/mol: hydrogen 1312/n², sodium 496 less the level above
function shell3(){
  const W=354,y=b=>38+b*.385,F=n=>n.toFixed(1),lev=(x,b,k,t,on)=>`<path d="M${x} ${F(y(b))}h30" stroke="${on?C(k):GR}" stroke-width="${on?4:2}" stroke-opacity="${on?1:.6}"/>${t?`<text x="${x+34}" y="${F(y(b)+4)}" class="d h"${on?' style="font-weight:800"':''}>${t}</text>`:''}`;
  const H=[52,86,120],N=[206,254,302];
  return out(`viewBox="0 0 ${W} 250" aria-hidden="true" focusable="false"><rect width="${W}" height="250" rx="8" fill="${DK}"/>
  <text x="101" y="16" text-anchor="middle" class="d" style="font-weight:800">${tr('hydrogen')}</text><text x="270" y="16" text-anchor="middle" class="d" style="font-weight:800">${tr('sodium')}</text>
  ${[0,200,400].map(b=>`<path d="M44 ${F(y(b))}H346" stroke="${GR}" stroke-opacity=".25"/><text x="38" y="${F(y(b)+4)}" text-anchor="end" class="d">${b}</text>`).join('')}
  <path d="M150 ${F(y(146))}H302" stroke="${C('d')}" stroke-dasharray="3 4" stroke-opacity=".8"/>
  ${lev(H[0],328,'s','',0)}${lev(H[1],328,'p',tr('shell {0}',2),0)}${['s','p','d'].map((k,i)=>lev(H[i],146,k,i===2?tr('shell {0}',3):'',1)+lev(H[i],82,k,i===2?tr('shell {0}',4):'',0)).join('')}
  ${lev(N[0],188,'s','4s',0)}${lev(N[1],134,'p','4p',0)}${lev(N[2],83,'d','4d',0)}${lev(N[0],496,'s','3s',1)}${lev(N[1],293,'p','3p',1)}${lev(N[2],147,'d','3d',1)}
  <text x="8" y="${F(y(480))}" class="d">kJ/mol</text>`,
  {note:tr('The energy needed to free the electron from each level, from measured levels (NIST). Hydrogen’s first shell lies far below, at 1312 kJ/mol.'),
   alt:tr('Two sets of energy levels. In hydrogen the s, p and d levels of the third shell lie at the same height, 146 kJ/mol below freedom. In sodium 3s lies at 496, 3p at 293 and 3d at 147 kJ/mol; 4s, at 188, is below 3d.')});
}
// ----- the halogens. Colours of the layers and of the silver halides as in the class experiments of the Royal Society of Chemistry
const HA={Cl:['chlorine','#e4ecb4','#f1f5e6'],Br:['bromine','#f0a030','#fbeccb'],I:['iodine','#8d4bb0','#e3b673']},HO=['Cl','Br','I'],sb=t=>t.replace(/([a-z])2/gi,'$1₂');
const tube=(x,inner,top,l1,l2)=>`<g transform="translate(${x} 0)"><clipPath id="tc${x}"><path d="M0 30V132a24 24 0 0 0 48 0V30Z"/></clipPath><g clip-path="url(#tc${x})">${inner}</g><path d="M-4 28H52M0 28V132a24 24 0 0 0 48 0V28" fill="none" stroke="var(--mute)" stroke-width="2.4"/><text x="24" y="18" text-anchor="middle" class="k" style="font-weight:800">${top}</text><text x="24" y="177" text-anchor="middle" class="k">${l1}</text><text x="24" y="194" text-anchor="middle" class="k">${l2}</text></g>`;
let hal='Cl',agn=0;
function displace(){
  const X=HO.indexOf(hal),R=HO.map((y,i)=>{const goes=i>X,f=goes?y:hal;return{y,goes,f}});
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${R.map((r,i)=>tube(66+i*100,`<rect y="52" width="48" height="36" fill="${HA[r.f][1]}"/><rect y="88" width="48" height="70" fill="${HA[r.f][2]}"/><path d="M0 88H48M0 52H48" stroke="#0004"/>`,'K'+r.y,r.goes?sb(r.y+'2'):tr('no change'),r.goes?tr('set free'):'')).join('')}
  <text x="4" y="66" class="k">${tr('solvent')}</text><text x="4" y="116" class="k">${tr('water')}</text>`,
  {opts:HO.map(k=>[k,sb(k+'2'),HA[k][1],k===hal]),set:k=>{hal=k},
   note:tr('Into each solution goes the halogen chosen here. Shaken with a colourless solvent that floats on water, the free halogen gathers in it and shows its colour.')+' '+R.filter(r=>r.goes).map(r=>sb(`${hal}2 + 2 ${r.y}⁻ → 2 ${hal}⁻ + ${r.y}2`)).join('; ')+(X<2?'.':tr('Iodine pushes out neither.')),
   alt:tr('Three test tubes with potassium chloride, bromide and iodide solution, to which a halogen is added: {0}.',tr(HA[hal][0]))+' '+R.map(r=>`K${r.y}: ${r.goes?tr(HA[r.y][0])+' '+tr('set free'):tr('no change')}`).join('; ')+'.'});
}
const AG=[['F','',9],['Cl','#ffffff',1],['Br','#f4e7b4',2],['I','#ecd84e',9]],AGN=['silver nitrate','+ dilute ammonia','+ concentrated ammonia'],AGC=['','white','cream','yellow'];
function silver(){
  const st=AG.map(([y,c,n],i)=>!c?['none',tr('stays clear')]:agn>=n?['gone',tr('dissolves')]:['solid',tr(AGC[i])]);
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${AG.map(([y,c],i)=>tube(22+i*86,`<rect y="52" width="48" height="110" fill="#dcecf7"/>${st[i][0]==='solid'?`<rect y="112" width="48" height="50" fill="${c}"/><path d="M0 112q6 -5 12 0t12 0t12 0t12 0V118H0Z" fill="${c}"/>`:''}`,y+'⁻',st[i][1],c&&st[i][0]==='solid'?'Ag'+y:'')).join('')}`,
  {opts:AGN.map((n,i)=>[i,tr(n),'',i===agn]),set:k=>{agn=+k},
   note:tr(agn?'Ammonia binds the silver ions. The dilute solution dissolves only silver chloride, the concentrated one silver bromide too; silver iodide stays.':'Ag⁺ + X⁻ → AgX: the silver halide falls out as a solid. Silver fluoride stays dissolved.'),
   alt:tr('Four test tubes with fluoride, chloride, bromide and iodide solution. Added: {0}.',AGN.slice(0,1).concat(agn?AGN[agn]:[]).map(n=>tr(n)).join(' '))+' '+AG.map(([y],i)=>`${y}⁻: ${st[i][1]}`).join('; ')+'.'});
}
// ----- the oxygen group. Boiling points in °C and bond angles of the hydrides: sources in about.js
const HY=[['O',100,104.5,'#4f8fd6'],['S',-60,92,'#e2c52c'],['Se',-41,91,'#8b8f97'],['Te',-2,90,'#b9a27a']];
let hyd='bp',way='burn';
function hydrides(){
  const Y=t=>112-t*.82,F=n=>n.toFixed(1),nm=e=>`H₂${e}`,x=i=>74+i*72;
  const bars=()=>`<path d="M44 ${Y(0)}H348" stroke="var(--ink)" stroke-width="1.5"/>${[100,50,-50].map(t=>`<path d="M44 ${Y(t)}H348" class="g"/>`).join('')}${[100,50,0,-50].map(t=>`<text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}
   ${HY.map(([e,t,,c],i)=>`<rect x="${x(i)-18}" y="${F(Math.min(Y(0),Y(t)))}" width="36" height="${F(Math.max(2,Math.abs(t)*.82))}" rx="3" fill="${c}"/><text x="${x(i)}" y="${F(t>0?Y(t)-6:Y(t)+15)}" text-anchor="middle" class="k" style="font-weight:800">${A.num(t)}</text>`).join('')}
   <path d="M${x(3)} ${F(Y(-2))}L${x(1)} ${F(Y(-60))}L${x(0)+22} ${F(Y(-80.1))}" fill="none" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  const mol=([e,,a,c],i)=>{const r=a*Math.PI/360,b=30+i*4,X=48+i*86,dx=Math.sin(r)*b,dy=Math.cos(r)*b;return`<path d="M${X} 80L${F(X-dx)} ${F(80+dy)}M${X} 80L${F(X+dx)} ${F(80+dy)}" stroke="var(--ink)" stroke-width="3"/><circle cx="${X}" cy="80" r="${14+i*2}" fill="${c}" stroke="#0003"/><text x="${X}" y="84.5" text-anchor="middle" style="font-weight:800;fill:#111">${e}</text>${[-1,1].map(s=>`<circle cx="${F(X+s*dx)}" cy="${F(80+dy)}" r="9" fill="#f4f6f8" stroke="#0006"/><text x="${F(X+s*dx)}" y="${F(84.5+dy)}" text-anchor="middle" style="fill:#111">H</text>`).join('')}<text x="${X}" y="152" text-anchor="middle" class="k">${A.num(a)}°</text>`};
  const bp=hyd==='bp';
  return out(`viewBox="0 0 354 200" aria-hidden="true" focusable="false">${bp?bars():HY.map(mol).join('')}${HY.map(([e],i)=>`<text x="${bp?x(i):48+i*86}" y="${bp?194:176}" text-anchor="middle" class="k" style="font-weight:800">${nm(e)}</text>`).join('')}${bp?'<text x="4" y="14" class="k">°C</text>':''}`,
   {opts:[['bp',tr('Boiling point'),'',bp],['ang',tr('Shape'),'',!bp]],set:k=>{hyd=k},
    note:tr(bp?'Boiling points. The dashed line follows the trend of the other three: without hydrogen bonds water would boil far below 0 °C.':'All four molecules are bent, because the central atom keeps two lone pairs. The angle falls from 104.5° in water to about 90°.'),
    alt:tr(bp?'Boiling points of the four hydrides in °C.':'The four hydrides as bent molecules, with their angles.')+' '+HY.map(([e,t,a])=>`${nm(e)}: ${bp?A.num(t)+' °C':A.num(a)+'°'}`).join('; ')+'.'});
}
const RP={H2S:[104,186,'H₂S'],S:[104,132,'S'],SO2:[104,62,'SO₂'],SO3:[196,24,'SO₃'],AC:[304,24,'H₂SO₄']};
const WAY={burn:[[['S','SO2']],'Burning','S + O₂ → SO₂','Sulfur burns with a blue flame. Sulfur dioxide is a poisonous gas with a sharp smell.'],
 contact:[[['SO2','SO3']],'Contact process','2 SO₂ + O₂ ⇌ 2 SO₃','About 450 °C, with vanadium(V) oxide as the catalyst. The reaction can also run backwards.'],
 water:[[['SO3','AC']],'With water','SO₃ + H₂O → H₂SO₄','In a factory the SO₃ is led into concentrated sulfuric acid first, because with water alone it gives a mist of acid.'],
 vol:[[['H2S','S'],['SO2','S']],'At a volcano','2 H₂S + SO₂ → 3 S + 2 H₂O','Sulfur from below and sulfur from above meet at 0: this is how yellow sulfur can settle around vents.']};
function road(){
  const w=WAY[way],Y={'−2':186,'0':132,'+4':62,'+6':24},on=new Set(w[0].flat()),F=n=>n.toFixed(1);
  const ar=([a,b])=>{const[x1,y1]=RP[a],[x2,y2]=RP[b],dx=x2-x1,dy=y2-y1,h=(ux,uy)=>Math.min(30/Math.abs(ux||1e-9),15/Math.abs(uy||1e-9)),l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,k=h(ux,uy)+2,sx=x1+ux*k,sy=y1+uy*k,ex=x2-ux*k,ey=y2-uy*k;return`<path d="M${F(sx)} ${F(sy)}L${F(ex-ux*7)} ${F(ey-uy*7)}" stroke="#15803d" stroke-width="3.4"/><path d="M${F(ex)} ${F(ey)}L${F(ex-ux*10-uy*5.5)} ${F(ey-uy*10+ux*5.5)}L${F(ex-ux*10+uy*5.5)} ${F(ey-uy*10-ux*5.5)}Z" fill="#15803d"/>`};
  return out(`viewBox="0 0 354 208" aria-hidden="true" focusable="false">${Object.entries(Y).map(([t,y])=>`<path d="M44 ${y}H350" class="g"/><text x="36" y="${y+4}" text-anchor="end" class="k" style="font-weight:800">${t}</text>`).join('')}
  ${Object.entries(RP).map(([k,[x,y,t]])=>`<rect x="${x-30}" y="${y-14}" width="60" height="28" rx="8" fill="${on.has(k)?'#f2d930':'var(--panel)'}" stroke="var(--mute)"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;fill:${on.has(k)?'#111':'var(--mute)'}">${t}</text>`).join('')}${w[0].map(ar).join('')}
  <text x="248" y="112" text-anchor="middle" class="k" style="font-weight:800;font-size:13px">${w[2]}</text>`,
  {opts:Object.entries(WAY).map(([k,v])=>[k,tr(v[1]),'',k===way]),set:k=>{way=k},note:tr('On the left: the oxidation state of sulfur.')+' '+tr(w[3]),
   alt:tr('A ladder of the oxidation states of sulfur: H₂S at −2, S at 0, SO₂ at +4, SO₃ and H₂SO₄ at +6. Shown: {0}.',tr(w[1]))+' '+w[2]});
}
// ----- the alkali metals. Melting point in °C, density in g/cm³, first ionisation energy in kJ/mol: the values of the page
// the view of the table that shows what a button of a trend figure names
const VIEW={mp:'mp',bp:'bp',d:'dens',ie:'ie',en:'en',rad:'rad',cond:'cond',dens:'dens',gap:'cond',vol:'vol',tc:'tc'};
const AK=[['Li',180.5,.534,520,'#d9465a'],['Na',97.8,.968,496,'#f0a818'],['K',63.5,.862,419,'#a479d8'],['Rb',39.3,1.532,403,'#b23272'],['Cs',28.5,1.88,376,'#6a5fd0']];
const AT3={mp:[1,200,[0,100,200],'Melting point','°C','One electron per atom holds these metals together only weakly, and the larger the atoms, the weaker. Caesium melts in a warm hand, but it must never be touched.'],
 d:[2,2,[0,1,2],'Density','g/cm³','Below the dashed line a metal floats on water: lithium, sodium and potassium do.'],
 ie:[3,600,[0,300,600],'Ionisation energy','kJ/mol','The energy needed to take one electron from an atom. The lower it is, the more easily the metal gives its electron away.']};
let akt='mp',akw='Li';
function alktrend(){
  const[i,m,ts,,u,note]=AT3[akt],Y=v=>150-v/m*118,F=n=>n.toFixed(1),x=k=>76+k*60,v=r=>akt==='d'?r[i].toFixed(2):akt==='mp'?r[i].toFixed(1):r[i];
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M44 ${Y(t)}H348" class="g"/><text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="14" class="k">${u}</text>
  ${AK.map((r,k)=>`<rect x="${x(k)-19}" y="${F(Y(r[i]))}" width="38" height="${F(150-Y(r[i]))}" rx="3" fill="#ff8b73"/><text x="${x(k)}" y="${F(akt==='d'&&r[0]==='K'?Y(r[i])+15:Y(r[i])-6)}" text-anchor="middle" class="k" style="font-weight:800${akt==='d'&&r[0]==='K'?';fill:#111':''}">${A.num(v(r))}</text><text x="${x(k)}" y="170" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`).join('')}
  ${akt==='d'?`<path d="M44 ${Y(1)}H348" stroke="#1e6fd0" stroke-width="2" stroke-dasharray="5 4"/><text x="46" y="${F(Y(1)-5)}" class="k">${tr('water')}</text>`:''}`,
  {grp:AK.map(r=>r[0]),opts:Object.entries(AT3).map(([k,a])=>[k,tr(a[3]),'',k===akt,VIEW[k]]),set:k=>{akt=k},note:tr(note),alt:tr(AT3[akt][3])+', '+u+': '+AK.map(r=>r[0]+' '+A.num(v(r))).join('; ')+'.'});
}
// what is seen when a small piece meets water; phenolphthalein turns pink where hydroxide forms
const AW={Li:[0,5,0,'Lithium floats and fizzes steadily. It does not melt, because its melting point lies above that of boiling water.'],
 Na:[1,9,0,'Sodium melts into a silvery ball that skates about on the surface, fizzing. Now and then the hydrogen catches fire, with a yellow flame.'],
 K:[1,11,1,'Potassium melts and rushes about, and the hydrogen catches fire at once: a lilac flame. At the end it often spits.'],
 Rb:[2,12,2,'Rubidium is denser than water. It reacts violently at once, and the hydrogen ignites.'],
 Cs:[2,14,2,'Caesium explodes the moment it touches water and can shatter the vessel.']};
function alkwater(){
  const[st,n,fl,note]=AW[akw],c=AK.find(r=>r[0]===akw)[4],y=st===2?98:71,F=v=>v.toFixed(1);
  const bub=Array.from({length:n},(_,i)=>{const a=i*2.4,r=12+i*3.1;return`<circle cx="${F(177+Math.cos(a)*r)}" cy="${F(y+6+Math.abs(Math.sin(a))*r*.7)}" r="${F(1.8+i%3)}" fill="none" stroke="#5f7f9f" stroke-width="1.2"/>`}).join('');
  const flame=(s,o=1)=>`<path transform="translate(177 ${y-6}) scale(${s})" d="M-13 0C-20 -16 -6 -26 0 -46C6 -26 20 -16 13 0Z" fill="${c}" opacity="${o}"/>`;
  const burst=`<path d="${Array.from({length:22},(_,i)=>{const a=i*Math.PI/11,r=i%2?22:akw==='Cs'?62:44;return(i?'L':'M')+F(177+Math.cos(a)*r)+' '+F(y+Math.sin(a)*r*.8)}).join('')}Z" fill="${c}" opacity=".45"/>`;
  return out(`viewBox="0 0 354 176" aria-hidden="true" focusable="false"><defs><radialGradient id="akp"><stop offset="0" stop-color="#ef4d9a" stop-opacity=".75"/><stop offset="1" stop-color="#ef4d9a" stop-opacity="0"/></radialGradient></defs>
  <path d="M52 70H302V150a10 10 0 0 1 -10 10H62a10 10 0 0 1 -10 -10Z" fill="#cfe5f6"/><clipPath id="akc"><path d="M52 71H302V160H52Z"/></clipPath><ellipse cx="177" cy="${y+8}" rx="${50+n*5}" ry="${30+n*3}" fill="url(#akp)" clip-path="url(#akc)"/>
  <path d="M52 42V150a10 10 0 0 0 10 10H292a10 10 0 0 0 10 -10V42" fill="none" stroke="var(--mute)" stroke-width="2.6"/>${fl===2?burst:''}${fl===1?flame(1):''}${bub}
  ${st===0?`<rect x="164" y="${y-9}" width="26" height="15" rx="2" fill="#b9bec6" stroke="#69707a"/>`:`<circle cx="177" cy="${y-1}" r="${fl===2?8:10}" fill="#d5d9df" stroke="#69707a"/>`}<text x="177" y="30" text-anchor="middle" class="k" style="font-weight:800;font-size:15px">${fl===1?'':akw}</text>`,
  {opts:AK.map(r=>[r[0],r[0],r[4],r[0]===akw]),set:k=>{akw=k},note:tr(note)+' '+tr('Pink: an indicator shows the hydroxide.'),
   alt:tr('A piece of {0} in water.',akw)+' '+tr(note)+` 2 ${akw} + 2 H₂O → 2 ${akw}OH + H₂.`});
}
// ----- the alkaline earth metals. Each beside its neighbour in group 1; melting point in °C, density in g/cm³, first ionisation energy in kJ/mol: the values of the page
const EK=[['Be',1287,1.85,900,'#9aa7b5'],['Mg',650,1.74,738,'#aab4bf'],['Ca',842,1.55,590,'#e2542a'],['Sr',777,2.64,549,'#e0102f'],['Ba',727,3.51,503,'#8fc43a']];
const ET={mp:[1,1400,[0,500,1000],'Melting point','°C','Every metal of group 2 melts far higher than its neighbour in group 1. Magnesium breaks the order.'],
 d:[2,4,[0,1,2,3,4],'Density','g/cm³','Above the dashed line a metal sinks in water: all five of group 2 do.'],
 ie:[3,1000,[0,500,1000],'Ionisation energy','kJ/mol','The energy needed to take the first electron from an atom. In group 2 it is higher than next door, and a second electron has to follow.']};
let ert='mp',erw='Ca',lim='heat',sol='OH';
function earthtrend(){
  const[i,m,ts,,u,note]=ET[ert],Y=v=>146-v/m*118,F=n=>n.toFixed(1),x=k=>78+k*60,v=r=>ert==='d'?r[i].toFixed(2):Math.round(r[i]);
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M44 ${F(Y(t))}H348" class="g"/><text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="14" class="k">${u}</text>
  ${EK.map((r,k)=>{const a=AK[k];return`<rect x="${x(k)-22}" y="${F(Y(a[i]))}" width="17" height="${F(146-Y(a[i]))}" rx="2" fill="#ff8b73"/><rect x="${x(k)-3}" y="${F(Y(r[i]))}" width="25" height="${F(146-Y(r[i]))}" rx="3" fill="#ffb866"/><text x="${x(k)+9}" y="${F(Y(r[i])-5)}" text-anchor="middle" class="k" style="font-weight:800">${A.num(v(r))}</text><text x="${x(k)-14}" y="162" text-anchor="middle" class="k">${a[0]}</text><text x="${x(k)+10}" y="162" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`}).join('')}
  ${ert==='d'?`<path d="M44 ${F(Y(1))}H348" stroke="#1e6fd0" stroke-width="2" stroke-dasharray="5 4"/>`:''}
  <rect x="60" y="180" width="13" height="13" rx="2" fill="#ff8b73"/><text x="79" y="191" class="k">${tr('group {0}',1)}</text><rect x="170" y="180" width="13" height="13" rx="2" fill="#ffb866"/><text x="189" y="191" class="k" style="font-weight:800">${tr('group {0}',2)}</text>`,
  {grp:EK.map(r=>r[0]),opts:Object.entries(ET).map(([k,a])=>[k,tr(a[3]),'',k===ert,VIEW[k]]),set:k=>{ert=k},note:tr(note),
   alt:tr(ET[ert][3])+', '+u+'. '+tr('group {0}',2)+': '+EK.map(r=>r[0]+' '+A.num(v(r))).join('; ')+'. '+tr('group {0}',1)+': '+AK.map(r=>r[0]+' '+A.num(v(r))).join('; ')+'.'});
}
// what is seen when a piece lies in cold water: number of bubbles, strength of the pink, strength of the white cloud
const EW={Be:[0,0,0,'Beryllium: nothing is seen. Only steam at a very high temperature attacks it.'],
 Mg:[4,.25,0,'Magnesium: a few tiny bubbles, very slowly. Its hydroxide coats the metal and nearly stops the reaction. In steam, hot magnesium burns.'],
 Ca:[14,.8,.75,'Calcium sinks and fizzes steadily. The water turns cloudy, because calcium hydroxide dissolves only a little.'],
 Sr:[20,.9,.35,'Strontium reacts faster than calcium, and less solid is left, because its hydroxide dissolves better.'],
 Ba:[26,1,.08,'Barium is the liveliest of the five, about as lively as lithium. Its hydroxide dissolves well. The solution is poisonous.']};
function earthwater(){
  const[n,p,w,note]=EW[erw],F=v=>v.toFixed(1);
  const bub=Array.from({length:n},(_,i)=>`<circle cx="${F(177+Math.sin(i*2.4)*(10+i*1.5))}" cy="${F(134-(i*37%68))}" r="${F((erw==='Mg'?1.4:2)+i%3*.8)}" fill="#fff" fill-opacity=".55" stroke="#5f7f9f" stroke-width="1.2"/>`).join('');
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false"><defs><radialGradient id="erp"><stop offset="0" stop-color="#ef4d9a" stop-opacity="${.75*p}"/><stop offset="1" stop-color="#ef4d9a" stop-opacity="0"/></radialGradient></defs>
  <path d="M52 56H302V146a10 10 0 0 1 -10 10H62a10 10 0 0 1 -10 -10Z" fill="#cfe5f6"/><clipPath id="erc"><path d="M52 57H302V156H52Z"/></clipPath><g clip-path="url(#erc)"><ellipse cx="177" cy="134" rx="${F(40+n*4.5)}" ry="${F(24+n*2.6)}" fill="url(#erp)"/>${w?Array.from({length:9},(_,i)=>`<ellipse cx="${74+i*26}" cy="${144-i%3*9}" rx="34" ry="13" fill="#fff" fill-opacity="${F(w*.62)}"/>`).join(''):''}</g>
  <path d="M52 32V146a10 10 0 0 0 10 10H292a10 10 0 0 0 10 -10V32" fill="none" stroke="var(--mute)" stroke-width="2.6"/>${bub}
  <path d="M160 152l3 -15 12 -4 15 3 5 16Z" fill="#c9ced6" stroke="#69707a"/><text x="177" y="24" text-anchor="middle" class="k" style="font-weight:800;font-size:15px">${erw}</text>`,
  {opts:EK.map(r=>[r[0],r[0],'',r[0]===erw]),set:k=>{erw=k},note:tr(note)+(n?' '+tr('Pink: an indicator shows the hydroxide.'):''),
   alt:tr('A piece of {0} in cold water.',erw)+' '+tr(note)+(n?` ${erw} + 2 H₂O → ${erw}(OH)₂ + H₂.`:'')});
}
const LP={R:[82,34,'CaCO₃','limestone'],Q:[272,34,'CaO','quicklime'],S:[272,140,'Ca(OH)₂','slaked lime'],W:[82,140,'Ca(HCO₃)₂','dissolved in water']};
const LW={heat:['R','Q',0,'Lime burning','CaCO₃ → CaO + CO₂','In a lime kiln, at about 900 °C, carbon dioxide is driven out of the stone.'],
 water:['Q','S',0,'Slaking','CaO + H₂O → Ca(OH)₂','Quicklime takes up water and becomes so hot that some of it turns to steam. Both kinds of lime are corrosive.'],
 air:['S','R',0,'Setting','Ca(OH)₂ + CO₂ → CaCO₃ + H₂O','Lime mortar takes carbon dioxide from the air and slowly turns back into stone.'],
 cave:['R','W',1,'In a cave','CaCO₃ + H₂O + CO₂ ⇌ Ca(HCO₃)₂','Forwards the stone dissolves and a cave grows; backwards dripstone and limescale form. This salt exists only in solution.']};
function limecycle(){
  const[a,b,two,,eq,note]=LW[lim],F=n=>n.toFixed(1),G='#15803d';
  const ar=([x1,y1],[x2,y2],both,on)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,k=Math.min(62/Math.abs(ux||1e-9),25/Math.abs(uy||1e-9))+3,X1=x1+ux*k,Y1=y1+uy*k,X2=x2-ux*k,Y2=y2-uy*k,c=on?G:'var(--mute)',h=(x,y,u,v)=>`<path d="M${F(x)} ${F(y)}L${F(x-u*10-v*5.5)} ${F(y-v*10+u*5.5)}L${F(x-u*10+v*5.5)} ${F(y-v*10-u*5.5)}Z" fill="${c}"/>`;
    return`<path d="M${F(X1+(both?ux*7:0))} ${F(Y1+(both?uy*7:0))}L${F(X2-ux*7)} ${F(Y2-uy*7)}" stroke="${c}" stroke-width="${on?3.6:1.4}"/>${h(X2,Y2,ux,uy)}${both?h(X1,Y1,-ux,-uy):''}`};
  const W=Object.entries(LW).sort((p,q)=>(p[0]===lim)-(q[0]===lim));
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${W.map(([k,w])=>ar(LP[w[0]],LP[w[1]],w[2],k===lim)).join('')}
  ${Object.entries(LP).map(([k,[x,y,f,n]])=>{const on=k===a||k===b;return`<rect x="${x-60}" y="${y-23}" width="120" height="46" rx="8" fill="${on?'#f2d930':'var(--panel)'}" stroke="var(--mute)"/><text x="${x}" y="${y-3}" text-anchor="middle" style="font-weight:800;fill:${on?'#111':'var(--ink)'}">${f}</text><text x="${x}" y="${y+14}" text-anchor="middle" class="k"${on?' style="fill:#111"':''}>${tr(n)}</text>`}).join('')}
  <text x="177" y="194" text-anchor="middle" class="k" style="font-weight:800;font-size:13px;fill:var(--ink)">${eq}</text>`,
  {opts:Object.entries(LW).map(([k,v])=>[k,tr(v[3]),'',k===lim]),set:k=>{lim=k},note:tr(note),
   alt:tr('The cycle of lime: limestone is burnt to quicklime, quicklime is slaked with water, slaked lime sets to limestone in air. Limestone also dissolves in water with carbon dioxide and comes out again. Shown: {0}.',tr(LW[lim][3]))+' '+eq+'.'});
}
// heights of the solid in the tube; sulfates as seen in the class experiment of the Royal Society of Chemistry (0.5 mol/dm³), hydroxides after their solubilities
const ES={OH:[['Mg',50,'white'],['Ca',34,'white'],['Sr',10,'slightly cloudy'],['Ba',0,'stays clear']],SO4:[['Mg',0,'stays clear'],['Ca',0,'stays clear'],['Sr',36,'white'],['Ba',50,'white']]};
const EF={OH:e=>e+'(OH)₂',SO4:e=>e+'SO₄'};
function solubility(){
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${ES[sol].map(([e,h,t],i)=>tube(22+i*86,`<rect y="52" width="48" height="110" fill="#dcecf7"/>${h?`<rect y="${156-h}" width="48" height="${h+6}" fill="#fff"/><path d="M0 ${156-h}q6 -5 12 0t12 0t12 0t12 0v6H0Z" fill="#fff"/><path d="M0 ${156-h}q6 -5 12 0t12 0t12 0t12 0" fill="none" stroke="#9fb3c4"/>`:''}`,e+'²⁺',tr(t),h?EF[sol](e):'')).join('')}`,
  {opts:[['OH',tr('+ hydroxide, OH⁻'),'',sol==='OH'],['SO4',tr('+ sulfate, SO₄²⁻'),'',sol==='SO4']],set:k=>{sol=k},
   note:tr(sol==='OH'?'With sodium hydroxide the solid gets less from left to right: the hydroxides dissolve better and better.':'With sodium sulfate it is the other way round. Calcium sulfate dissolves only a little, but in this quick test usually no solid is seen.')+' '+tr('Sketch.'),
   alt:tr('Four test tubes with magnesium, calcium, strontium and barium ions. Added: {0}.',sol==='OH'?'OH⁻':'SO₄²⁻')+' '+ES[sol].map(([e,h,t])=>`${e}²⁺: ${tr(t)}`).join('; ')+'.'});
}
// ----- the boron group. Melting point in °C, density in g/cm³, first ionisation energy in kJ/mol: the values of the page
const BK=[['B',2077,2.34,801],['Al',660.3,2.70,578],['Ga',29.8,5.91,579],['In',156.6,7.31,558],['Tl',304,11.85,589]];
const BT={mp:[1,2200,[0,1000,2000],'Melting point','°C','No smooth trend: from boron’s 2077 °C the values fall to 29.8 °C for gallium and then rise again.'],
 d:[2,12.5,[0,5,10],'Density','g/cm³','The density rises steadily, with the largest steps after aluminium and after indium.'],
 ie:[3,850,[0,400,800],'Ionisation energy','kJ/mol','After aluminium the energy hardly changes, and thallium holds its electron more firmly than indium.']};
let bot='mp',sxt='BF3',amp='base';
function borontrend(){
  const[i,m,ts,,u,note]=BT[bot],Y=v=>150-v/m*122,F=n=>n.toFixed(1),x=k=>76+k*60,v=r=>bot==='d'?r[i].toFixed(2):bot==='mp'&&r[i]%1?r[i].toFixed(1):r[i];
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M44 ${F(Y(t))}H348" class="g"/><text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="14" class="k">${u}</text>
  ${BK.map((r,k)=>`<rect x="${x(k)-19}" y="${F(Math.min(148,Y(r[i])))}" width="38" height="${F(Math.max(2,150-Y(r[i])))}" rx="3" fill="${k?'#8fd98a':'#7fd6c8'}"/><text x="${x(k)}" y="${F(Y(r[i])-6)}" text-anchor="middle" class="k" style="font-weight:800">${A.num(v(r))}</text><text x="${x(k)}" y="170" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`).join('')}`,
  {grp:BK.map(r=>r[0]),opts:Object.entries(BT).map(([k,a])=>[k,tr(a[3]),'',k===bot,VIEW[k]]),set:k=>{bot=k},note:tr(note),alt:tr(BT[bot][3])+', '+u+': '+BK.map(r=>r[0]+' '+A.num(v(r))).join('; ')+'.'});
}
// a line is a shared pair, a green arrow a pair that one atom gives alone; the other outer electrons are not drawn
const SX={BF3:['BF₃','Boron trifluoride: three shared pairs, six electrons around boron. The dashed place is empty.'],
 NH3:['+ NH₃','Ammonia fills the empty place with its lone pair. Now eight electrons surround boron.'],
 Al2Cl6:['Al₂Cl₆','In the vapour of aluminium chloride two molecules help each other: a chlorine atom of each gives a pair to the aluminium of the other.']};
function sextet(){
  const F=n=>n.toFixed(1),G='#15803d',at=(x,y,t,c,r=15)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0004"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;fill:#111">${t}</text>`;
  const ln=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--ink)" stroke-width="3"/>`;
  const ar=(x1,y1,x2,y2,r=19)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,a=x1+ux*16,b=y1+uy*16,c=x2-ux*r,d=y2-uy*r;return`<path d="M${F(a)} ${F(b)}L${F(c-ux*7)} ${F(d-uy*7)}" stroke="${G}" stroke-width="3.6"/><path d="M${F(c)} ${F(d)}L${F(c-ux*11-uy*6)} ${F(d-uy*11+ux*6)}L${F(c-ux*11+uy*6)} ${F(d-uy*11-ux*6)}Z" fill="${G}"/>`};
  const cnt=(x,y,n)=>`<rect x="${x-30}" y="${y-13}" width="60" height="20" rx="10" fill="${n===8?G:'#b45309'}"/><text x="${x}" y="${y+2}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#fff">${n} e⁻</text>`;
  const Bc='#ffc9a3',Fc='#b9ea9a',Nc='#a9c6ff',Hc='#f4f6f8',Ac='#cfd4da',Cc='#c9ef6f';let g;
  if(sxt==='BF3')g=ln(177,86,177,30)+ln(177,86,128,114)+ln(177,86,226,114)+at(177,30,'F',Fc)+at(128,114,'F',Fc)+at(226,114,'F',Fc)+at(177,86,'B',Bc,17)+`<circle cx="232" cy="58" r="13" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="4 4"/>`+cnt(177,146,6);
  else if(sxt==='NH3')g=ln(130,84,130,30)+ln(130,84,82,62)+ln(130,84,98,126)+ln(226,84,226,30)+ln(226,84,274,62)+ln(226,84,258,126)+ar(226,84,130,84)+at(130,30,'F',Fc)+at(82,62,'F',Fc)+at(98,126,'F',Fc)+at(226,30,'H',Hc,12)+at(274,62,'H',Hc,12)+at(258,126,'H',Hc,12)+at(130,84,'B',Bc,17)+at(226,84,'N',Nc,17)+cnt(150,146,8);
  else g=ln(121,78,72,42)+ln(121,78,72,114)+ln(233,78,282,42)+ln(233,78,282,114)+ln(121,78,177,36)+ln(233,78,177,120)+ar(177,36,233,78)+ar(177,120,121,78)+at(72,42,'Cl',Cc)+at(72,114,'Cl',Cc)+at(282,42,'Cl',Cc)+at(282,114,'Cl',Cc)+at(177,36,'Cl',Cc)+at(177,120,'Cl',Cc)+at(121,78,'Al',Ac,17)+at(233,78,'Al',Ac,17)+cnt(121,152,8)+cnt(233,152,8);
  return out(`viewBox="0 0 354 166" aria-hidden="true" focusable="false">${g}`,
  {opts:Object.entries(SX).map(([k,v])=>[k,v[0],'',k===sxt]),set:k=>{sxt=k},note:tr(SX[sxt][1])+' '+tr('A line is a shared pair, a green arrow a pair given by one atom. The other outer electrons are not drawn.'),
   alt:(sxt==='NH3'?'F₃B–NH₃':SX[sxt][0])+'. '+tr(SX[sxt][1])});
}
const AM={base:['+ hydroxide, OH⁻','Al³⁺ + 3 OH⁻ → Al(OH)₃','Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻','A little sodium hydroxide gives a white solid, more of it dissolves the solid again.'],
 acid:['+ acid, H⁺','[Al(OH)₄]⁻ + H⁺ → Al(OH)₃ + H₂O','Al(OH)₃ + 3 H⁺ → Al³⁺ + 3 H₂O','Acid leads the same way back: first the white solid returns, then it dissolves.']};
function amphoter(){
  const a=amp==='acid',v=AM[amp],G='#15803d',w=c=>`<rect y="52" width="48" height="110" fill="#dcecf7"/>${c?`<rect y="100" width="48" height="60" fill="#fff"/><path d="M0 100q6 -6 12 0t12 0t12 0t12 0" fill="#fff" stroke="#9fb3c4"/>`:''}`;
  const ar=(x,y)=>a?`<path d="M${x+42} ${y}H${x+9}" stroke="${G}" stroke-width="3.6"/><path d="M${x} ${y}l12 -6v12Z" fill="${G}"/>`:`<path d="M${x} ${y}H${x+33}" stroke="${G}" stroke-width="3.6"/><path d="M${x+42} ${y}l-12 -6v12Z" fill="${G}"/>`;
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${tube(28,w(0),'Al³⁺',tr('clear solution'),'')}${tube(153,w(1),'Al(OH)₃',tr('white solid'),'')}${tube(278,w(0),'[Al(OH)₄]⁻',tr('clear solution'),'')}${ar(93,96)}${ar(218,96)}<text x="114" y="84" text-anchor="middle" class="k" style="font-weight:800">${a?'H⁺':'OH⁻'}</text><text x="239" y="84" text-anchor="middle" class="k" style="font-weight:800">${a?'H⁺':'OH⁻'}</text>`,
  {opts:Object.entries(AM).map(([k,x])=>[k,tr(x[0]),'',k===amp]),set:k=>{amp=k},note:tr(v[3])+' '+v[1]+'; '+v[2]+'.',
   alt:tr('Three test tubes: a clear solution of aluminium ions, a white solid of aluminium hydroxide, and a clear solution of aluminate ions. Added: {0}.',a?'H⁺':'OH⁻')+' '+v[1]+'; '+v[2]+'.'});
}
// ----- the carbon group. Melting point in °C (carbon turns to vapour) and density in g/cm³: the values of the page; band gap in kJ/mol, converted from eV (5.4, 1.1, 0.7 and 0): source in about.js
const CK=[['C',3825,2.27,520],['Si',1414,2.33,110],['Ge',938.3,5.32,70],['Sn',231.9,7.29,0],['Pb',327.5,11.34,null]];
const CT={mp:[1,4100,[0,2000,4000],'Melting point','°C','The first three have a network of covalent bonds, tin and lead are metals. Carbon does not melt at normal pressure: at this temperature it turns to vapour.'],
 d:[2,12.2,[0,5,10],'Density','g/cm³','Carbon is shown as graphite; diamond has 3.5 g/cm³.'],
 gap:[3,560,[0,250,500],'Energy gap','kJ/mol','The energy that frees an electron from the bonds of the crystal, per mole. Carbon is shown as diamond, tin as grey tin. Lead is a metal: it has no gap.']};
const CB=[['C–C',346,'#8b93a1'],['C–O',358,'#e2705c'],['Si–Si',222,'#8b93a1'],['Si–O',462,'#e2705c']];
let cat='mp',cox='C',dop='pure';
function carbontrend(){
  const[i,m,ts,,u,note]=CT[cat],Y=v=>150-v/m*122,F=n=>n.toFixed(1),x=k=>76+k*60,v=r=>r[i]==null?tr('metal'):A.num(cat==='d'?r[i].toFixed(2):Math.round(r[i])),col=k=>k?k<3?'#7fd6c8':'#8fd98a':'#8fc1ff';
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M44 ${F(Y(t))}H348" class="g"/><text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="14" class="k">${u}</text>
  ${CK.map((r,k)=>`${r[i]==null?'':`<rect x="${x(k)-19}" y="${F(Math.min(148,Y(r[i])))}" width="38" height="${F(Math.max(2,150-Y(r[i])))}" rx="3" fill="${col(k)}"/>`}<text x="${x(k)}" y="${F(Math.min(148,Y(r[i]||0))-6)}" text-anchor="middle" class="k" style="font-weight:800">${v(r)}</text><text x="${x(k)}" y="170" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`).join('')}`,
  {grp:CK.map(r=>r[0]),opts:Object.entries(CT).map(([k,a])=>[k,tr(a[3]),'',k===cat,VIEW[k]]),set:k=>{cat=k},note:tr(note),alt:tr(CT[cat][3])+', '+u+': '+CK.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
function carbonds(){
  const F=n=>n.toFixed(1),at=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="#0004"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#111">${t}</text>`;
  const chain=(x0,a,b,ca,cb)=>`<path d="M${x0-16} 40H${x0+146}" stroke="var(--ink)" stroke-width="3"/>${[0,1,2,3].map(i=>at(x0+5+i*40,40,i%2?b:a,i%2?cb:ca)).join('')}`;
  return out(`viewBox="0 0 354 214" aria-hidden="true" focusable="false">${chain(28,'C','C','#c3c8d0','#c3c8d0')}${chain(204,'Si','O','#d9c9a0','#ff9d8f')}
  <text x="4" y="86" class="k">kJ/mol</text>${CB.map(([n,v,c],i)=>{const x=60+i*78,h=v/462*88;return`<rect x="${x-22}" y="${F(192-h)}" width="44" height="${F(h)}" rx="3" fill="${c}"/><text x="${x}" y="${F(186-h)}" text-anchor="middle" class="k" style="font-weight:800">${v}</text><text x="${x}" y="208" text-anchor="middle" class="k" style="font-weight:800">${n}</text>`}).join('')}`,
  {note:tr('Above: the chains the two elements prefer; the other bonds of the atoms are not drawn. Below: the average strength of their single bonds.'),alt:tr('A chain of carbon atoms, and a chain in which silicon and oxygen take turns. Strength of the single bonds, kJ/mol:')+' '+CB.map(([n,v])=>n+' '+v).join('; ')+'.'});
}
function dioxides(){
  const c=cox==='C',O=(x,y,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ff9d8f" stroke="#0004"/><text x="${x}" y="${y+4}" text-anchor="middle" style="font-weight:800;font-size:11px;fill:#111">O</text>`,X=(x,y,t,f)=>`<circle cx="${x}" cy="${y}" r="13" fill="${f}" stroke="#0004"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#111">${t}</text>`;
  let g='';
  if(c)for(const[x,y,a]of[[70,42,-18],[182,30,12],[290,52,-32],[104,108,34],[203,98,-8],[300,132,22]]){const r=a*Math.PI/180,dx=Math.cos(r)*34,dy=Math.sin(r)*34,nx=-Math.sin(r)*3.4,ny=Math.cos(r)*3.4,F=n=>n.toFixed(1);
    g+=[1,-1].map(s=>`<path d="M${F(x-dx+s*nx)} ${F(y-dy+s*ny)}L${F(x+dx+s*nx)} ${F(y+dy+s*ny)}" stroke="var(--ink)" stroke-width="2.4"/>`).join('')+O(F(x-dx),+F(y-dy))+O(F(x+dx),+F(y+dy))+X(x,y,'C','#c3c8d0')}
  else{const xs=[62,139,216,293],ys=[24,82,140];
    g+=ys.map(y=>`<path d="M24 ${y}H331" stroke="var(--ink)" stroke-width="2.4"/>`).join('')+xs.map(x=>`<path d="M${x} 4V160" stroke="var(--ink)" stroke-width="2.4"/>`).join('');
    for(const y of ys)for(const x of[...xs.slice(0,3).map(x=>x+38.5)])g+=O(x,y);for(const x of xs)for(const y of[53,111])g+=O(x,y);for(const y of ys)for(const x of xs)g+=X(x,y,'Si','#d9c9a0')}
  return out(`viewBox="0 0 354 164" aria-hidden="true" focusable="false">${g}`,
  {opts:[['C','CO₂','',c],['Si','SiO₂','',!c]],set:k=>{cox=k},
   note:tr(c?'Carbon dioxide: small separate molecules with double bonds. They hardly hold on to each other, so it is a gas.':'Silicon dioxide, quartz: single bonds in every direction, without an end. The sketch is flat; the real network fills space.'),
   alt:tr(c?'Six separate molecules of carbon dioxide, each a carbon atom between two oxygen atoms with double bonds.':'A network in which each silicon atom is bound to four oxygen atoms and each oxygen atom to two silicon atoms.')});
}
const DP={pure:['Si','Pure silicon: each of the four outer electrons of an atom takes part in a bond. Hardly any is free to move.'],
 P:['+ P','Phosphorus has five outer electrons. Four go into bonds, the fifth is held only loosely and can carry a current.'],
 B:['+ B','Boron has three outer electrons, so one bond lacks an electron. Neighbouring electrons can step into this hole, and so the hole moves on.']};
function doping(){
  const xs=[57,137,217,297],ys=[28,84,140],e=(x,y,f='var(--ink)')=>`<circle cx="${x}" cy="${y}" r="3.4" fill="${f}"/>`,mid=(x,y)=>x===137&&y===84;let g='';
  for(const y of ys)for(const x of xs.slice(0,3))g+=dop==='B'&&mid(x,y)?e(x+46,y)+`<circle cx="${x+32}" cy="${y}" r="5" fill="none" stroke="#c2410c" stroke-width="2.2"/>`:e(x+34,y)+e(x+46,y);
  for(const x of xs)for(const y of ys.slice(0,2))g+=e(x,y+23)+e(x,y+33);
  for(const y of ys)for(const x of xs){const m=mid(x,y)&&dop!=='pure';g+=`<circle cx="${x}" cy="${y}" r="14" fill="${m?dop==='P'?'#ffd36b':'#ffc9a3':'#d9c9a0'}" stroke="#0004"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#111">${m?dop:'Si'}</text>`}
  if(dop==='P')g+=`<circle cx="161" cy="108" r="5.4" fill="#15803d"/><path d="M168 111q12 6 22 0" fill="none" stroke="#15803d" stroke-width="2.2"/><path d="M196 107l-9 -1 4 9Z" fill="#15803d"/>`;
  return out(`viewBox="0 0 354 168" aria-hidden="true" focusable="false">${g}`,
  {opts:Object.entries(DP).map(([k,v])=>[k,v[0],'',k===dop]),set:k=>{dop=k},note:tr(DP[dop][1])+' '+tr('Two dots are the shared pair of a bond. In reality there is only about one foreign atom among thousands or millions.'),
   alt:tr('A flat sketch of a silicon crystal.')+' '+tr(DP[dop][1])});
}
// ----- the nitrogen group. Melting point in °C (arsenic turns to vapour), first ionisation energy in kJ/mol, density in g/cm³: the values of the page
const NK=[['N',-210,1402.3,.00125],['P',44.15,1011.8,1.823],['As',616,944.45,5.727],['Sb',630.63,830.6,6.697],['Bi',271.4,702.9,9.78]];
const NT={mp:[1,-250,760,[-200,0,200,400,600],'Melting point','°C','Phosphorus is shown in its white form. Arsenic does not melt at normal pressure: at this temperature it turns to vapour.'],
 ie:[2,0,1600,[0,500,1000,1500],'Ionisation energy','kJ/mol','The energy that takes the first electron from an atom. The less it is, the more metallic the element.'],
 d:[3,0,11,[0,5,10],'Density','g/cm³','Nitrogen is a gas, so its density is close to zero on this scale. Phosphorus is shown in its white form.']};
// bond energies in kJ/mol and the hydrides (boiling point in °C, angle in °): sources in about.js
const NB=[['N',942,167,'#8fc1ff'],['P',490,209,'#ffb87a']];
const NH=[['N',-33,107,'#8fc1ff'],['P',-88,93.5,'#ffb87a'],['As',-62,92,'#b9bdc6'],['Sb',-17,91.5,'#c9b9a0']];
const NW=[['N₂',0],['NH₃',-3],['NO',2],['NO₂',4],['HNO₃',5]];
const NS=[['Haber process: nitrogen and hydrogen at 400–450 °C and about 200 atmospheres, over iron. Nitrogen takes electrons.'],['Ammonia burns in air on a hot gauze of platinum and rhodium, at about 900 °C. Nitrogen gives electrons.'],['Nitrogen monoxide cools down and reacts with the oxygen of the air by itself.'],['Nitrogen dioxide and water give nitric acid. The nitrogen monoxide that forms as well goes round again.']];
let nit='mp',nhy='bp',nst=0;
function pnictrend(){
  const[i,lo,hi,ts,,u,note]=NT[nit],Y=v=>150-(v-lo)/(hi-lo)*132,F=n=>n.toFixed(1),x=k=>76+k*60,v=r=>A.num(nit==='d'?r[i].toFixed(r[i]<.01?3:2):Math.round(r[i])),z=Y(0);
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M44 ${F(Y(t))}H348" ${t?'class="g"':'stroke="var(--ink)" stroke-width="1.4"'}/><text x="38" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">${u}</text>
  ${NK.map((r,k)=>{const y=Y(r[i]);return`<rect x="${x(k)-19}" y="${F(Math.min(z,y))}" width="38" height="${F(Math.max(2,Math.abs(z-y)))}" rx="3" fill="${k<2?'#8fc1ff':k<4?'#7fd6c8':'#8fd98a'}"/><text x="${x(k)}" y="${F(Math.min(z,y)-6)}" text-anchor="middle" class="k" style="font-weight:800">${v(r)}</text><text x="${x(k)}" y="172" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`}).join('')}`,
  {grp:NK.map(r=>r[0]),opts:Object.entries(NT).map(([k,a])=>[k,tr(a[4]),'',k===nit,VIEW[k]]),set:k=>{nit=k},note:tr(note),alt:tr(NT[nit][4])+', '+u+': '+NK.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
function triple(){
  const at=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="#0004"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#111">${t}</text>`,L=(a,b,d='')=>`<path d="M${a}L${b}" stroke="var(--ink)" stroke-width="2.6"${d}/>`,F=n=>n.toFixed(1);
  const p=[[258,14],[216,74],[300,74],[262,56]];
  return out(`viewBox="0 0 354 226" aria-hidden="true" focusable="false">${[-6,0,6].map(d=>L(`62 ${46+d}`,`122 ${46+d}`)).join('')}${at(62,46,'N','#8fc1ff')}${at(122,46,'N','#8fc1ff')}
  ${[[0,1],[0,2],[1,2],[0,3],[1,3],[2,3]].map(([a,b])=>L(p[a].join(' '),p[b].join(' '))).join('')}${p.map(([x,y])=>at(x,y,'P','#ffb87a')).join('')}
  <text x="4" y="104" class="k">kJ/mol</text>${NB.flatMap(([e,t,o,c],i)=>[[`${e}≡${e}`,t],[`3 × ${e}–${e}`,3*o]].map(([n,v],j)=>{const x=54+i*166+j*76,h=v/942*78;return`<rect x="${x-24}" y="${F(204-h)}" width="48" height="${F(h)}" rx="3" fill="${c}"/><text x="${x}" y="${F(198-h)}" text-anchor="middle" class="k" style="font-weight:800">${v}</text><text x="${x}" y="220" text-anchor="middle" class="k" style="font-weight:800">${n}</text>`})).join('')}`,
  {note:tr('Two atoms can share one triple bond, or have three single bonds each to other atoms, which makes three for every two atoms. The taller bar of each pair wins.'),alt:tr('A molecule of two nitrogen atoms with a triple bond, and one of four phosphorus atoms with single bonds. Bond energies, kJ/mol:')+' '+NB.map(([e,t,o])=>`${e}≡${e} ${t}; 3 × ${e}–${e} ${3*o}`).join('; ')+'.'});
}
function pnhydrides(){
  const bp=nhy==='bp',F=n=>n.toFixed(1),Y=t=>30-t*1.3,x=i=>bp?82+i*74:48+i*86,nm=e=>e+'H₃',H=(X,y)=>`<circle cx="${F(X)}" cy="${F(y)}" r="9" fill="#f4f6f8" stroke="#0006"/><text x="${F(X)}" y="${F(y+4.5)}" text-anchor="middle" style="fill:#111">H</text>`;
  const bars=()=>[0,-50,-100].map(t=>`<path d="M44 ${Y(t)}H348" ${t?'class="g"':'stroke="var(--ink)" stroke-width="1.4"'}/><text x="38" y="${Y(t)+4}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')+NH.map(([,t,,c],i)=>`<rect x="${x(i)-19}" y="${Y(0)}" width="38" height="${F(-t*1.3)}" rx="3" fill="${c}"/><text x="${x(i)}" y="${F(Y(t)+14)}" text-anchor="middle" class="k" style="font-weight:800">${A.num(t)}</text>`).join('')+'<text x="4" y="14" class="k">°C</text>';
  const mol=([e,,a,c],i)=>{const r=a*Math.PI/360,b=34+i*3,X=x(i),dx=Math.sin(r)*b,dy=Math.cos(r)*b;return`<path d="M${F(X-dx)} ${F(66+dy)}L${X} 66L${F(X+dx)} ${F(66+dy)}M${X} 66V${106+i*2}" stroke="var(--ink)" stroke-width="3" fill="none"/><circle cx="${X-5}" cy="${43-i*2}" r="3" fill="var(--ink)"/><circle cx="${X+5}" cy="${43-i*2}" r="3" fill="var(--ink)"/><circle cx="${X}" cy="66" r="${14+i*2}" fill="${c}" stroke="#0004"/><text x="${X}" y="70.5" text-anchor="middle" style="font-weight:800;fill:#111">${e}</text>${H(X-dx,66+dy)}${H(X+dx,66+dy)}${H(X,112+i*2)}<text x="${X}" y="152" text-anchor="middle" class="k">${A.num(a)}°</text>`};
  return out(`viewBox="0 0 354 ${bp?190:180}" aria-hidden="true" focusable="false">${bp?bars():NH.map(mol).join('')}${NH.map(([e],i)=>`<text x="${x(i)}" y="${bp?184:174}" text-anchor="middle" class="k" style="font-weight:800">${nm(e)}</text>`).join('')}`,
  {opts:[['bp',tr('Boiling point'),'',bp],['ang',tr('Shape'),'',!bp]],set:k=>{nhy=k},
   note:tr(bp?'Boiling points. From PH₃ on they rise with the size of the molecule. Ammonia stands out because of its hydrogen bonds.':'All are low pyramids: three hydrogen atoms below, a lone pair (two dots) above. The angle between two bonds is written below each.'),
   alt:tr(bp?'Boiling points of the hydrides in °C.':'The hydrides as pyramid-shaped molecules, with their angles.')+' '+NH.map(([e,t,a])=>`${nm(e)}: ${bp?A.num(t)+' °C':A.num(a)+'°'}`).join('; ')+'.'});
}
function nitroroad(){
  const Y=v=>108-v*16,x=i=>70+i*64,sg=v=>v>0?'+'+v:v<0?'−'+-v:'0';
  return out(`viewBox="0 0 354 184" aria-hidden="true" focusable="false">${[-3,0,2,4,5].map(v=>`<path d="M36 ${Y(v)}H348" class="g"/><text x="30" y="${Y(v)+4}" text-anchor="end" class="k">${sg(v)}</text>`).join('')}
  ${NW.slice(0,4).map(([,v],i)=>`<path d="M${x(i)} ${Y(v)}L${x(i+1)} ${Y(NW[i+1][1])}" stroke="${i===nst?'#d97706':'var(--mute)'}" stroke-width="${i===nst?4:2}"/>`).join('')}
  ${NW.map(([n,v],i)=>`<rect x="${x(i)-25}" y="${Y(v)-12}" width="50" height="24" rx="12" fill="${v<0?'#8fc1ff':v?'#ffb87a':'#d5d9e0'}" stroke="${i===nst||i===nst+1?'#d97706':'#0004'}" stroke-width="${i===nst||i===nst+1?2.4:1}"/><text x="${x(i)}" y="${Y(v)+4.5}" text-anchor="middle" style="font-weight:800;font-size:12px;fill:#111">${n}</text>`).join('')}`,
  {opts:NS.map((_,i)=>[String(i),`${i+1}. ${NW[i+1][0]}`,'',i===nst]),set:k=>{nst=+k},note:tr(NS[nst][0]),alt:tr('Oxidation number of nitrogen on the way from the air to nitric acid:')+' '+NW.map(([n,v])=>n+' '+sg(v)).join('; ')+'. '+tr(NS[nst][0])});
}
// ----- the noble gases. Boiling point in K, first ionisation energy in kJ/mol, density of the gas in g/dm³ at 0 °C: the values of the page
const GK=[['He',4.22,2372.3,.1785],['Ne',27.1,2080.7,.9002],['Ar',87.3,1520.6,1.784],['Kr',119.73,1350.8,3.749],['Xe',165.05,1170.4,5.894],['Rn',211.45,1037.1,9.73]];
const GT={bp:[1,240,[0,100,200],'Boiling point','K','Kelvin counts from absolute zero: 273 K is 0 °C. All six boil far below that.'],
 ie:[2,2600,[0,1000,2000],'Ionisation energy','kJ/mol','The energy that takes the first electron from an atom. Helium holds its electron more tightly than any other element.'],
 d:[3,11,[0,5,10],'Density','g/dm³','Mass of one litre of the gas at 0 °C. The dashed line is air: helium and neon are lighter, the others heavier.']};
// known compounds, shown beside the ionisation energy: sources in about.js
const GC=[['He','none that last'],['Ne','none that last'],['Ar','HArF, only in extreme cold'],['Kr','KrF₂'],['Xe','XeF₂, XeF₄, XeF₆, XeO₃ …'],['Rn','RnF₂']];
const GL={He:'#ffc4a8',Ne:'#ff5a26',Ar:'#b58cff',Kr:'#e3e6f2',Xe:'#86b6ff'}; // colour of the glow, roughly
let nob='bp',glo='Ne';
function nobletrend(){
  const[i,m,ts,,u,note]=GT[nob],Y=v=>150-v/m*126,F=n=>n.toFixed(1),x=k=>70+k*51,v=r=>A.num(nob==='d'?r[i].toFixed(2):Math.round(r[i]));
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M42 ${F(Y(t))}H348" class="g"/><text x="36" y="${F(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="13" class="k">${u}</text>
  ${GK.map((r,k)=>`<rect x="${x(k)-17}" y="${F(Math.min(148,Y(r[i])))}" width="34" height="${F(Math.max(2,150-Y(r[i])))}" rx="3" fill="#d9a3ea"/><text x="${x(k)}" y="${F(Math.min(148,Y(nob==='d'?Math.max(r[i],1.293):r[i]))-6)}" text-anchor="middle" class="k" style="font-weight:800">${v(r)}</text><text x="${x(k)}" y="170" text-anchor="middle" class="k" style="font-weight:800">${r[0]}</text>`).join('')}
  ${nob==='d'?`<path d="M42 ${F(Y(1.293))}H348" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/>`:''}`,
  {grp:GK.map(r=>r[0]),opts:Object.entries(GT).map(([k,a])=>[k,tr(a[3]),'',k===nob,VIEW[k]]),set:k=>{nob=k},note:tr(note),alt:tr(GT[nob][3])+', '+u+': '+GK.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
// Rayleigh's two kinds of nitrogen: grams in one litre, source in about.js
function rayleigh(){
  const g=v=>A.num(v.toFixed(4))+' g',fl=(x,m,t,n)=>`<path d="M${x-9} 22V48A40 40 0 1 0 ${x+9} 48V22Z" fill="#8fc1ff" fill-opacity=".28" stroke="var(--ink)" stroke-width="2"/><path d="M${x-13} 22H${x+13}" stroke="var(--ink)" stroke-width="3"/>${Array.from({length:n},(_,i)=>`<circle cx="${x+[-14,16,2][i]}" cy="${[92,78,108][i]}" r="5" fill="#b58cff"/>`).join('')}<text x="${x}" y="89" text-anchor="middle" class="k" style="font-weight:800;font-size:14px">N₂</text><text x="${x}" y="146" text-anchor="middle" class="k" style="font-weight:800;font-size:15px">${g(m)}</text><text x="${x}" y="164" text-anchor="middle" class="k">${t}</text>`;
  return out(`viewBox="0 0 354 170" aria-hidden="true" focusable="false">${fl(90,1.2505,tr('from compounds'),0)}${fl(264,1.2572,tr('from the air'),3)}<text x="177" y="80" text-anchor="middle" class="k">${tr('difference')}</text><text x="177" y="98" text-anchor="middle" class="k" style="font-weight:800">${g(.0067)}</text>`,
  {note:tr('One litre of nitrogen from each source. The violet dots stand for the hidden heavier gas; their number is not to scale.'),alt:tr('Two flasks of nitrogen, one litre each.')+` ${tr('from compounds')}: ${g(1.2505)}; ${tr('from the air')}: ${g(1.2572)}.`});
}
function nobletube(){
  const L=((window.QDATA||{}).S||{})[glo]||[],c=GL[glo],X=w=>8+(w-380)/405*338,F=n=>n.toFixed(1);
  return out(`viewBox="0 0 354 150" aria-hidden="true" focusable="false"><defs><filter id="tfB" x="-20%" y="-120%" width="140%" height="340%"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="354" height="72" rx="8" fill="${DK}"/>
  <rect x="58" y="27" width="238" height="18" rx="9" fill="${c}" opacity=".75" filter="url(#tfB)"/><rect x="52" y="26" width="250" height="20" rx="10" fill="${c}" fill-opacity=".9" stroke="#e8edf5" stroke-opacity=".6"/><path d="M14 36H60M294 36H340" stroke="#c9d1dc" stroke-width="4"/><text x="177" y="41" text-anchor="middle" style="font-weight:800;font-size:13px;fill:#111">${glo}</text>
  <rect y="84" width="354" height="42" rx="6" fill="${DK}"/>${[...L].reverse().map(([w,a])=>`<path d="M${F(X(w))} 86v38" stroke="${wl(w)}" stroke-width="${F(1+a*1.4)}" stroke-opacity="${a}"/>`).join('')}
  ${[400,500,600,700].map(w=>`<text x="${F(X(w))}" y="142" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="350" y="142" text-anchor="end" class="k">nm</text>`,
  {opts:Object.keys(GL).map(k=>[k,k,'',k===glo]),set:k=>{glo=k},note:tr('Above, a glass tube with a little of the gas and a current through it; the colour is approximate. Below, its strongest visible lines (NIST).'),
   alt:tr('A glowing gas discharge tube and the spectral lines of its light.')+' '+glo+': '+L.slice(0,4).map(l=>Math.round(l[0])).join(', ')+' nm.'});
}
function noblecomp(){
  const F=n=>n.toFixed(1),W=v=>v/2372.3*132,n=t=>/none|only/.test(t)?tr(t):t;
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false"><text x="34" y="14" class="k">${tr('Ionisation energy')}, kJ/mol</text>
  ${GK.map((r,k)=>{const y=24+k*28,t=GC[k][1],no=/none|only/.test(t);return`<text x="26" y="${y+15}" text-anchor="end" class="k" style="font-weight:800">${r[0]}</text><rect x="34" y="${y}" width="${F(W(r[2]))}" height="21" rx="3" fill="${no?'#c9ccd4':'#d9a3ea'}"/><text x="40" y="${y+15}" class="k" style="font-weight:800;fill:#111">${A.num(Math.round(r[2]))}</text><text x="${174}" y="${y+15}" class="k"${no?'':' style="font-weight:800"'}>${n(t)}</text>`}).join('')}`,
  {note:tr('On the right: compounds. The more easily a noble gas gives up an electron, the sooner fluorine or oxygen can bind it. Radon is little studied because it is so radioactive.'),alt:tr('Noble gases with their ionisation energies in kJ/mol and their compounds.')+' '+GK.map((r,k)=>`${r[0]} ${Math.round(r[2])}: ${n(GC[k][1])}`).join('; ')+'.'});
}
// ----- the Starter tours on substances and reactions: two drops, particles in four boxes, an equation counted out, and masses with and without the gases
const AC={H:'#f4f6f8',O:'#ff9d8f',N:'#a9c6ff',Mg:'#c5e08a',Na:'#d5b8f5',Cl:'#c9ef6f'},f1=n=>n.toFixed(1);
const ball=(x,y,t,r=11)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${AC[t.replace(/[⁺⁻]/,'')]}" stroke="#0006"/>${r<8?'':`<text x="${f1(x)}" y="${f1(y+4)}" text-anchor="middle" style="font-weight:800;font-size:${r>13?12:11}px;fill:#111">${t}</text>`}`;
const duo=(x,y,a,t,r=11)=>{const c=Math.cos(a)*(r-1.5),d=Math.sin(a)*(r-1.5);return ball(x-c,y-d,t,r)+ball(x+c,y+d,t,r)};
const aqua=(x,y,a,r=10)=>[-.912,.912].map(b=>ball(x+Math.cos(a+b)*r*1.15,y+Math.sin(a+b)*r*1.15,'H',r*.62)).join('')+ball(x,y,'O',r); // a: where the two hydrogens point; they stand 104.5° apart
let dry='dry',bal='try',wgh='all';
function dishes(d){
  const dish=(x,n,g)=>`<circle cx="${x}" cy="66" r="60" fill="#e6edf4" stroke="var(--mute)" stroke-width="2"/><circle cx="${x}" cy="66" r="50" fill="#f5f8fb" stroke="#b9c5d1"/>${g}<text x="${x}" y="148" text-anchor="middle" class="k" style="font-weight:800;font-size:15px">${n}</text>`;
  const drop=x=>`<path d="M${x-32} 68C${x-34} 46 ${x-12} 38 ${x+6} 40C${x+28} 42 ${x+36} 58 ${x+30} 74C${x+24} 92 ${x-2} 96 ${x-16} 90C${x-26} 86 ${x-31} 80 ${x-32} 68Z" fill="#bcdcf3" stroke="#6f9dc0"/><path d="M${x-18} 58Q${x-10} 47 ${x+4} 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  const salt=x=>Array.from({length:26},(_,i)=>{const a=i*2.4,r=i<17?25+i%4*2.4:4+i%5*3.6,z=4.4+i*7%5,X=x+Math.cos(a)*r,Y=67+Math.sin(a)*r*.9;return`<rect x="${f1(X-z/2)}" y="${f1(Y-z/2)}" width="${f1(z)}" height="${f1(z)}" fill="#fff" stroke="#6f7f90" transform="rotate(${i*37%90} ${f1(X)} ${f1(Y)})"/>`}).join('');
  return`viewBox="0 0 354 156" aria-hidden="true" focusable="false">${dish(92,'A',d?'':drop(92))}${dish(262,'B',d?salt(262):drop(262))}`;
}
const dropswet=()=>out(dishes(false),{note:tr('Pure water or salt water?'),alt:tr('Two glass dishes, A and B, seen from above. On each lies one clear, colourless drop; the two look alike.')});
function drops(){
  const d=dry==='dry';
  return out(dishes(d),{opts:[['wet',tr('at the start'),'',!d],['dry',tr('dried'),'',d]],set:k=>{dry=k},note:tr(d?'The crystals are drawn larger than they are.':'Pure water or salt water?'),
   alt:tr(d?'Both dishes are dry. Dish A is empty, on dish B small white crystals are left.':'Two glass dishes, A and B, seen from above. On each lies one clear, colourless drop; the two look alike.')});
}
function particles(){
  const box=(x,y,g,n,k)=>`<rect x="${x}" y="${y}" width="170" height="90" rx="8" fill="#eef3f8" stroke="var(--mute)"/><g transform="translate(${x} ${y})">${g}</g><text x="${x+85}" y="${y+107}" text-anchor="middle" class="k"><tspan style="font-weight:800">${tr(k)}</tspan>: ${n}</text>`;
  const O=[[28,24,.5],[88,20,-.4],[144,34,1.2],[54,66,-.9],[116,68,.2]].map(m=>duo(...m,'O')).join(''),W=[[26,26,.6],[74,22,2.6],[126,24,.9],[40,66,-1.2],[94,62,1.4],[146,66,-2.4]].map(m=>aqua(...m)).join('');
  const L=[[28,24,.5,'N'],[88,20,-.4,'N'],[144,34,1.2,'N'],[54,66,-.9,'O'],[116,68,.2,'N']].map(m=>duo(...m)).join('');
  const S=[45,135,225,315].map(g=>{const a=g*Math.PI/180,c=Math.cos(a),d=Math.sin(a);return aqua(43+c*27,45+d*25,a,8)+aqua(126+c*31,45+d*27,a+Math.PI+.912,8)}).join('')+ball(43,45,'Na⁺',14)+ball(126,45,'Cl⁻',15);
  return out(`viewBox="0 0 354 274" aria-hidden="true" focusable="false"><text x="4" y="14" class="k" style="font-weight:800;font-size:13px">${tr('One substance')}</text>${box(4,22,O,tr('oxygen'),'element')}${box(180,22,W,tr('water'),'compound')}
  <text x="4" y="152" class="k" style="font-weight:800;font-size:13px">${tr('Several substances')}</text>${box(4,160,L,tr('air'),'mixture')}${box(180,160,S,tr('salt water'),'solution')}`,
  {note:tr('Atoms are not coloured; the colours only tell the elements apart. In salt water there are far more water molecules for each ion, and in a gas far more empty space.'),
   alt:tr('Four boxes with particles. Oxygen, an element: only O₂ molecules. Water, a compound: only H₂O molecules. Air, a mixture: N₂ and O₂ molecules side by side. Salt water, a solution: sodium and chloride ions, each surrounded by water molecules.')});
}
// [button, equation, magnesium atoms on the left, on the right, oxygen atoms on the left, on the right, what it shows]
const BQ={try:['first try','Mg + O₂ → MgO',1,1,2,1,'One oxygen atom would vanish. This cannot be right.'],
 bad:['wrong fix','Mg + O₂ → MgO₂',1,1,2,2,'The atoms add up, but the formula was changed: this would be a different substance, not magnesium oxide.'],
 good:['balanced','2 Mg + O₂ → 2 MgO',2,2,2,2,'Every atom is accounted for, and the formulas have stayed the same.']};
function balance(){
  const[,eq,a,b,c,d,note]=BQ[bal],ys=a>1?[30,72]:[51],G='#15803d',R='#b91c1c';
  const mo=y=>bal==='bad'?ball(244,y,'O',12)+ball(292,y,'O',12)+ball(268,y,'Mg',15):ball(284,y,'O',12)+ball(258,y,'Mg',15);
  const row=(y,n,l,r)=>{const k=l===r;return`<text x="62" y="${y}" text-anchor="end" class="k" style="font-weight:800">${n}</text><text x="104" y="${y}" text-anchor="middle" class="k" style="font-weight:800;font-size:14px">${l}</text><text x="177" y="${y}" text-anchor="middle" class="k" style="font-weight:800;font-size:14px">${k?'=':'≠'}</text><text x="268" y="${y}" text-anchor="middle" class="k" style="font-weight:800;font-size:14px">${r}</text><rect x="314" y="${y-14}" width="22" height="19" rx="5" fill="${k?G:R}"/><text x="325" y="${y}" text-anchor="middle" style="font-weight:800;font-size:13px;fill:#fff">${k?'✓':'✗'}</text>`};
  return out(`viewBox="0 0 354 186" aria-hidden="true" focusable="false">${ys.map(y=>ball(62,y,'Mg',15)).join('')}<text x="92" y="56" text-anchor="middle" class="k" style="font-weight:800;font-size:18px">+</text>${duo(130,51,0,'O',12)}<path d="M168 51H192" stroke="var(--ink)" stroke-width="3"/><path d="M203 51l-13 -7v14Z" fill="var(--ink)"/>${ys.map(mo).join('')}
  <path d="M20 98H336" class="g"/>${row(120,'Mg',a,b)}${row(146,'O',c,d)}<text x="177" y="178" text-anchor="middle" class="k" style="font-weight:800;font-size:15px${bal==='good'?'':`;fill:light-dark(${R},#ff9d8f)`}">${eq}</text>`,
  {opts:Object.entries(BQ).map(([k,v])=>[k,tr(v[0]),'',k===bal]),set:k=>{bal=k},note:tr(note)+' '+tr('In the solid the ions build a crystal; the drawing shows only their ratio.'),
   alt:tr('The atoms on the two sides of the equation, counted.')+` ${eq}. Mg: ${a} ${a===b?'=':'≠'} ${b}; O: ${c} ${c===d?'=':'≠'} ${d}. `+tr(note)});
}
// grams, worked out from the relative atomic masses and rounded to a tenth; true: a gas
const MS=[['Burning magnesium',[['Mg',2.4],['O₂',1.6,true]],[['MgO',4]]],['Heating limestone',[['CaCO₃',10]],[['CaO',5.6],['CO₂',4.4,true]]]];
function masses(){
  const all=wgh==='all',g=v=>A.num(v.toFixed(1))+' g';
  const bar=(y,n,P)=>{let x=52;return`<text x="46" y="${y+22}" text-anchor="end" class="k">${tr(n)}</text>`+P.map(([f,m,gas])=>{const w=m*30,X=x;x+=w;const hid=gas&&!all;
    return`<rect x="${f1(X)}" y="${y}" width="${f1(w)}" height="36" fill="${hid?'none':gas?'#ffc9a3':'#a9c6ff'}" stroke="var(--mute)"${hid?' stroke-dasharray="4 4"':''}/>${hid?`<text x="${f1(X+w/2)}" y="${y+23}" text-anchor="middle" class="k" style="font-weight:800;font-size:15px">?</text>`:`<text x="${f1(X+w/2)}" y="${y+15}" text-anchor="middle" style="font-weight:800;fill:#111">${f}</text><text x="${f1(X+w/2)}" y="${y+30}" text-anchor="middle" style="fill:#111">${g(m)}</text>`}`}).join('')};
  return out(`viewBox="0 0 354 226" aria-hidden="true" focusable="false">${MS.map(([n,a,b],i)=>`<text x="52" y="${14+i*116}" class="k" style="font-weight:800;font-size:13px">${tr(n)}</text>${bar(22+i*116,'before',a)}${bar(64+i*116,'after',b)}`).join('')}`,
  {opts:[['solid',tr('solids only'),'',!all],['all',tr('with the gases'),'',all]],set:k=>{wgh=k},note:tr(all?'Blue: solid, orange: gas. Before and after, the bars are equally long.':'Without the gases one solid seems to gain mass and the other to lose it.')+' '+tr('Calculated masses, rounded.'),
   alt:MS.map(([n,a,b])=>{const t=P=>P.filter(x=>all||!x[2]).map(([f,m])=>f+' '+g(m)).join(' + ');return`${tr(n)}. ${tr('before')}: ${t(a)}; ${tr('after')}: ${t(b)}.`}).join(' ')+' '+tr(all?'With the gases the total is the same before and after.':'Without the gases one solid seems to gain mass and the other to lose it.')});
}
// ----- the first Starter tours: states of matter, isotopes of carbon, the three ways of joining, and a body counted out in grams and in atoms
const LQ=[[57,92],[94,92],[76,92],[10,74],[85,76],[94,60],[45,63],[43,81],[10,55],[28,92],[61,74],[74,61],[59,51],[10,92],[28,71]];
const BL='#8fc1ff',EA='#1d4ed8',EB='#b45309',dot=(x,y,c,r=4)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1"/>`,pol=(x,y,r,g)=>[x+r*Math.cos(g*Math.PI/180),y+r*Math.sin(g*Math.PI/180)];
const wt='font-weight:800',ttl=(x,y,t,z=13)=>`<text x="${x}" y="${y}" text-anchor="middle" class="k" style="${wt};font-size:${z}px">${t}</text>`,sub=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" class="k">${t}</text>`;
function states(){
  const a=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="${BL}" stroke="#0006"/>`,G=[[18,20,-1,-.6],[84,16,.5,-.9],[62,50,1,-.3],[18,84,-.8,.7],[86,86,.6,.8]];
  const S=[0,1,2].flatMap(r=>[0,1,2,3,4].map(c=>[15+c*18.5,91-r*18.5]));
  const g=G.map(([x,y,u,v])=>[14,19,24].map((d,i)=>{const l=Math.hypot(u,v),p=x-u/l*d,q=y-v/l*d,k=5-i;return`<path d="M${f1(p-v/l*k)} ${f1(q+u/l*k)}L${f1(p+v/l*k)} ${f1(q-u/l*k)}" stroke="#7d8896" stroke-width="1.6" stroke-linecap="round"/>`}).join('')+a(x,y)).join('');
  const box=(x,c,n,t)=>`<g transform="translate(${x} 4)"><path d="M0 0V102H104V0" fill="#eef3f8" stroke="var(--mute)" stroke-width="2"/>${c}</g>${ttl(x+52,126,tr(n))}${sub(x+52,143,tr(t))}`;
  return out(`viewBox="0 0 354 150" aria-hidden="true" focusable="false">${box(5,S.map(p=>a(...p)).join(''),'solid','in their places')}${box(125,LQ.map(p=>a(...p)).join(''),'liquid','sliding past')}${box(245,g,'gas','flying apart')}`,
  {note:tr('In a real gas the atoms are much farther apart than drawn here.'),
   alt:tr('Atoms in three vessels. Solid: in neat rows, touching. Liquid: close together but without order. Gas: a few atoms far apart, each flying its own way.')});
}
function isotopes(){
  const K=[[12,'about 99 in 100','stable'],[13,'about 1 in 100','stable'],[14,'only a trace','radioactive']],pr=[1,7,8,9,10,11];
  const nuc=(cx,n)=>Array.from({length:n},(_,i)=>{const r=8.6*Math.sqrt(i+.4),t=i*2.39996;return[cx+r*Math.cos(t),44+r*Math.sin(t),pr.includes(i)]}).reverse().map(([x,y,p])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="8.6" fill="${p?'#ff9d8f':'#c3c8d0'}" stroke="#0007"/>${p?`<path d="M${f1(x-4)} ${f1(y)}h8M${f1(x)} ${f1(y-4)}v8" stroke="#111" stroke-width="1.8"/>`:''}`).join('');
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false">${K.map(([a,sh,st],i)=>{const x=59+i*118;return nuc(x,a)+ttl(x,104,tr('carbon-{0}',a),14)+sub(x,124,tr('{0} protons',6))+`<text x="${x}" y="141" text-anchor="middle" class="k" style="${wt}">${tr('{0} neutrons',a-6)}</text>`+sub(x,164,tr(sh))+sub(x,181,tr(st))}).join('')}`,
  {note:tr('Red with a plus: proton; grey: neutron. Only the nucleus is drawn.'),
   alt:tr('The nuclei of three isotopes of carbon.')+' '+K.map(([a,sh,st])=>`${tr('carbon-{0}',a)}: ${tr('{0} protons',6)}, ${tr('{0} neutrons',a-6)}, ${tr(sh)}, ${tr(st)}`).join('; ')+'.'});
}
let gav='before',pul='rest';
function giving(){
  const b=gav==='before',ring=(x,r,d)=>`<circle cx="${x}" cy="66" r="${r}" fill="none" stroke="var(--mute)" stroke-width="1.4"${d?' stroke-dasharray="3 4" opacity=".6"':''}/>`,els=(x,r,n,c,o=0,s=360/n)=>Array.from({length:n},(_,i)=>dot(...pol(x,66,r,o+i*s),c)).join('');
  const at=(x,t,c)=>`<circle cx="${x}" cy="66" r="15" fill="${c}" stroke="#0006"/><text x="${x}" y="70.5" text-anchor="middle" style="${wt};fill:#111">${t}</text>`;
  const L=84,R=262,na=b?'Na':'Na⁺',cl=b?'Cl':'Cl⁻',ne=n=>tr('{0} electrons',n),np=n=>tr('{0} protons',n);
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${ring(L,25)}${ring(L,41)}${ring(L,58,!b)}${ring(R,25)}${ring(R,41)}${ring(R,58)}${at(L,na,AC.Na)}${at(R,cl,AC.Cl)}
  ${els(L,25,2,EA,90)}${els(L,41,8,EA,22.5)}${b?dot(...pol(L,66,58,0),EA,5):''}${els(R,25,2,EB,90)}${els(R,41,8,EB,22.5)}${els(R,58,7,EB,225,45)}${b?`<circle cx="${R-58}" cy="66" r="5" fill="var(--panel)" stroke="${EB}" stroke-width="1.6" stroke-dasharray="2.5 2.5"/>`:dot(...pol(R,66,58,180),EA,5)}
  <path d="M${b?'152':'150'} 66H188" stroke="var(--ink)" stroke-width="2.4"${b?'':' opacity=".3"'}/><path d="M198 66l-11 -6v12Z" fill="var(--ink)"${b?'':' opacity=".3"'}/>
  ${sub(L,146,np(11))}${`<text x="${L}" y="163" text-anchor="middle" class="k" style="${wt}">${ne(b?11:10)}</text>`}${sub(R,146,np(17))}${`<text x="${R}" y="163" text-anchor="middle" class="k" style="${wt}">${ne(b?17:18)}</text>`}`,
  {opts:[['before',tr('before'),'',b],['after',tr('after'),'',!b]],set:k=>{gav=k},
   note:tr(b?'Sodium has a single electron in its outer shell; chlorine has one free place.':'The electron has moved over. Sodium is left with one electron too few, chlorine has one too many: two ions.')+' '+tr('Sketch: electrons do not really sit on rings.'),
   alt:`${na}: ${np(11)}, ${ne(b?11:10)}. ${cl}: ${np(17)}, ${ne(b?17:18)}. `+tr(b?'Sodium has a single electron in its outer shell; chlorine has one free place.':'The electron has moved over. Sodium is left with one electron too few, chlorine has one too many: two ions.')});
}
function sharing(){
  const X=177,Y=64,H=[37.75,142.25].map(g=>[g,...pol(X,Y,58,g)]),pair=(g,c,d)=>{const[x,y]=pol(X,Y,42,g),u=Math.cos((g+90)*Math.PI/180)*6,v=Math.sin((g+90)*Math.PI/180)*6;return dot(x-u,y-v,c,4.6)+dot(x+u,y+v,d,4.6)};
  return out(`viewBox="0 0 354 142" aria-hidden="true" focusable="false">${H.map(([,x,y])=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="27" fill="${EA}" fill-opacity=".12" stroke="var(--mute)" stroke-width="1.4"/>`).join('')}<circle cx="${X}" cy="${Y}" r="50" fill="${EB}" fill-opacity=".12" stroke="var(--mute)" stroke-width="1.4"/><circle cx="${X}" cy="${Y}" r="25" fill="none" stroke="var(--mute)" stroke-width="1.4"/>
  <circle cx="${X}" cy="${Y}" r="14" fill="${AC.O}" stroke="#0006"/><text x="${X}" y="${Y+4.5}" text-anchor="middle" style="${wt};fill:#111">O</text>${dot(X-25,Y,EB)}${dot(X+25,Y,EB)}
  ${H.map(([,x,y])=>`<circle cx="${f1(x+(x>X?5:-5))}" cy="${f1(y+4)}" r="10" fill="${AC.H}" stroke="#0006"/><text x="${f1(x+(x>X?5:-5))}" y="${f1(y+8)}" text-anchor="middle" style="${wt};font-size:11px;fill:#111">H</text>`).join('')}
  ${pair(-52,EB,EB)}${pair(-128,EB,EB)}${pair(37.75,EA,EB)}${pair(142.25,EB,EA)}
  <text x="4" y="22" class="k"><tspan style="${wt}">O</tspan>: 6 + 2 = 8</text><text x="350" y="22" text-anchor="end" class="k"><tspan style="${wt}">H</tspan>: 1 + 1 = 2</text>`,
  {note:tr('Brown: electrons from oxygen, blue: from hydrogen. The pairs in the overlap count for both atoms.')+' '+tr('Sketch: electrons do not really sit on rings.'),
   alt:tr('A water molecule. The outer shell of oxygen overlaps with the shells of two hydrogen atoms; in each overlap lies one electron from oxygen and one from hydrogen. Oxygen counts eight outer electrons, each hydrogen two.')});
}
function pooling(){
  const s=pul==='bent',X=(r,c)=>54+c*41+(r?0:s?41:0),Y=r=>30+r*41,I=[0,1,2].flatMap(r=>[0,1,2,3,4,5].map(c=>[X(r,c),Y(r)])),J=[[2,-6],[-5,3],[4,5],[-3,-5],[6,0],[-6,-2],[1,6],[5,-4],[-4,6],[3,1]];
  const E=[...[0,1,2,3,4].flatMap(c=>[[75+c*41+(s?41:0),30],[75+c*41,112]]),...[0,1,2,3].flatMap(c=>[[75+c*41+(s?41:0),51],[75+c*41+20,91]])].map(([x,y],i)=>dot(x+J[i%10][0]*.35,y+J[i%10][1]*(i<10?1.6:.5),EA,4));
  return out(`viewBox="0 0 354 146" aria-hidden="true" focusable="false"><path d="M${s?72:31} 8H${s?322:281}V51H281V135H31V51H${s?72:31}Z" fill="#fde9b8" stroke="#c79a3a"/>${I.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" fill="#f0a868" stroke="#0006"/><path d="M${x-5} ${y}h10M${x} ${y-5}v10" stroke="#111" stroke-width="2"/>`).join('')}${E.join('')}${s?`<path d="M20 30H50" stroke="var(--ink)" stroke-width="3"/><path d="M62 30l-13 -7v14Z" fill="var(--ink)"/>`:''}`,
  {opts:[['rest',tr('at rest'),'',!s],['bent',tr('pushed'),'',s]],set:k=>{pul=k},
   note:tr(s?'A layer of atoms has slid one place over. The electrons are still all around, so the piece holds together.':'Orange: the atoms without their outer electrons, so positive. Blue: the shared electrons, which move freely among them.')+' '+tr('Sketch.'),
   alt:tr('Three rows of positively charged metal atoms with small free electrons between them.')+' '+tr(s?'A layer of atoms has slid one place over. The electrons are still all around, so the piece holds together.':'Orange: the atoms without their outer electrons, so positive. Blue: the shared electrons, which move freely among them.')});
}
// of 100 grams and of 100 atoms of the body; the atoms follow from the masses and the atomic masses, rounded
const BH=[['100 grams',[['O',65],['C',18],['H',10],['N',3],['+',4]]],['100 atoms',[['H',63],['O',26],['C',10],['N',1]]]],BC={O:'#ff9d8f',C:'#8b929d',H:'#f4f6f8',N:'#a9c6ff','+':'#d5b8f5'};
function hundred(){
  const nm=k=>tr({O:'oxygen',C:'carbon',H:'hydrogen',N:'nitrogen','+':'all others'}[k]);
  const grid=(x,[t,L],sq)=>{const A=L.flatMap(([k,n])=>Array(n).fill(k));return ttl(x+62,13,tr(t))+A.map((k,i)=>{const X=x+i%10*12.4,Y=20+Math.floor(i/10)*10.6;return sq?`<rect x="${f1(X+.7)}" y="${f1(Y+.5)}" width="11" height="9.4" rx="2" fill="${BC[k]}" stroke="#0006"/>`:`<circle cx="${f1(X+6.2)}" cy="${f1(Y+5.2)}" r="4.8" fill="${BC[k]}" stroke="#0006"/>`}).join('')+L.map(([k,n],i)=>`<rect x="${x+2}" y="${132+i*15}" width="11" height="11" rx="${sq?2:5.5}" fill="${BC[k]}" stroke="#0006"/><text x="${x+20}" y="${142+i*15}" class="k">${nm(k)} <tspan style="${wt}">${n}</tspan></text>`).join('')};
  return out(`viewBox="0 0 354 208" aria-hidden="true" focusable="false">${grid(30,BH[0],true)}${grid(206,BH[1],false)}`,
  {note:tr('The same body twice: a square is one gram, a circle one atom. All other elements make up less than one atom in a hundred.'),
   alt:BH.map(([t,L])=>tr(t)+': '+L.map(([k,n])=>nm(k)+' '+n).join(', ')).join('; ')+'.'});
}
// ----- hydrogen: beside lithium and fluorine (first ionisation energy in kJ/mol, electronegativity, boiling point in K: the values of the page), giving and taking a proton, its isotopes
const HQ=[['Li',520.2,.98,1617],['H',1312,2.2,20.37],['F',1681,3.98,85.04]];
const HOP={ie:[1,1800,[0,600,1200,1800],'Ionisation energy','kJ/mol','Hydrogen holds its electron far more tightly than lithium: here it is nearer to fluorine.'],
 en:[2,4,[0,1,2,3,4],'Electronegativity','','Hydrogen stands between the two: it can take an electron from some elements and lose its hold on one to others.'],
 bp:[3,1700,[0,500,1000,1500],'Boiling point','K','As a substance hydrogen is a gas made of molecules, like fluorine, and not a metal. 273 K is 0 °C.']};
let hpl='ie',hgv='before',htk='before',his='nuc';
function hplace(){
  const[i,m,ts,,u,note]=HOP[hpl],Y=v=>140-v/m*112,x=k=>104+k*86,v=r=>A.num(hpl==='en'?r[i].toFixed(2):Math.round(r[i]));
  return out(`viewBox="0 0 354 168" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M46 ${f1(Y(t))}H348" class="g"/><text x="40" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="13" class="k">${u}</text>
  ${HQ.map((r,k)=>`<rect x="${x(k)-24}" y="${f1(Math.min(138,Y(r[i])))}" width="48" height="${f1(Math.max(2,140-Y(r[i])))}" rx="3" fill="${['#ff8b73','#8fc1ff','#c9ef6f'][k]}"/><text x="${x(k)}" y="${f1(Math.min(138,Y(r[i]))-6)}" text-anchor="middle" class="k" style="${wt}">${v(r)}</text>${ttl(x(k),160,r[0])}`).join('')}`,
  {grp:HQ.map(r=>r[0]),opts:Object.entries(HOP).map(([k,a])=>[k,tr(a[3]),'',k===hpl,VIEW[k]]),set:k=>{hpl=k},note:tr(note),alt:tr(HOP[hpl][3])+(u?', '+u:'')+': '+HQ.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
// the hydrogen that moves is orange, the hydride blue
const MV='#ffb45e',hb=(x,y,c,t='H',r=12)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0007"/><text x="${x}" y="${y+4}" text-anchor="middle" style="${wt};font-size:12px;fill:#111">${t}</text>`,
 el=(x,y)=>`<circle cx="${x}" cy="${y-5}" r="3.8" fill="${EA}" stroke="#fff" stroke-width="1"/><circle cx="${x}" cy="${y+5}" r="3.8" fill="${EA}" stroke="#fff" stroke-width="1"/>`,bba=[['before','before'],['after','after']],
 way2=(x1,x2)=>`<path d="M${x1} 52Q${(x1+x2)/2} 14 ${x2} 48" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/><path d="M${x2+1} 53l-10 -5l9 -5Z" fill="var(--ink)"/>`;
function hgive(){
  const b=hgv==='before',eq='HCl + H₂O → H₃O⁺ + Cl⁻';
  return out(`viewBox="0 0 354 152" aria-hidden="true" focusable="false"><circle cx="74" cy="66" r="24" fill="${AC.Cl}" stroke="#0007"/><text x="74" y="70.5" text-anchor="middle" style="${wt};font-size:14px;fill:#111">Cl</text>${b?hb(116,66,MV):''}${el(101,66)}
  ${hb(278,44,AC.H)}${hb(278,88,AC.H)}<circle cx="254" cy="66" r="19" fill="${AC.O}" stroke="#0007"/><text x="254" y="70.5" text-anchor="middle" style="${wt};font-size:14px;fill:#111">O</text>${b?'':hb(216,66,MV)}${el(231,66)}${b?way2(122,218):''}
  ${ttl(84,118,b?'HCl':'Cl⁻',14)}${ttl(256,118,b?'H₂O':'H₃O⁺',14)}${ttl(177,144,eq)}`,
  {opts:bba.map(([k,n])=>[k,tr(n),'',k===hgv]),set:k=>{hgv=k},
   note:tr(b?'Blue dots: an electron pair. The orange hydrogen shares one with chlorine; oxygen has a free pair ready.':'Chlorine has kept the pair and is now a negative ion. Only the nucleus of the hydrogen moved over, a proton.')+' '+tr('Sketch.'),
   alt:`${b?'HCl + H₂O':'H₃O⁺ + Cl⁻'}. `+tr(b?'Blue dots: an electron pair. The orange hydrogen shares one with chlorine; oxygen has a free pair ready.':'Chlorine has kept the pair and is now a negative ion. Only the nucleus of the hydrogen moved over, a proton.')});
}
function htake(){
  const b=htk==='before',eq='NaH + H₂O → NaOH + H₂',HY='#8fc1ff',ox=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" class="k" style="${wt}">${t}</text>`;
  return out(`viewBox="0 0 354 152" aria-hidden="true" focusable="false"><circle cx="38" cy="66" r="17" fill="${AC.Na}" stroke="#0007"/><text x="38" y="70.5" text-anchor="middle" style="${wt};font-size:12px;fill:#111">Na⁺</text>
  ${hb(b?88:134,66,HY,b?'H⁻':'H',15)}${b?el(110,66)+way2(212,122):hb(166,66,MV,'H',15)+el(150,66)}${b?hb(218,66,MV):''}${hb(282,84,AC.H)}<circle cx="256" cy="66" r="19" fill="${AC.O}" stroke="#0007"/><text x="256" y="70.5" text-anchor="middle" style="${wt};font-size:14px;fill:#111">O</text>${el(233,66)}
  ${b?ox(88,36,'−1')+ox(218,92,'+1'):ox(134,40,'0')+ox(166,40,'0')}${ttl(b?63:38,118,b?'NaH':'Na⁺',14)}${b?'':ttl(150,118,'H₂',14)}${ttl(256,118,b?'H₂O':'OH⁻',14)}${ttl(177,144,eq)}`,
  {opts:bba.map(([k,n])=>[k,tr(n),'',k===htk]),set:k=>{htk=k},
   note:tr(b?'Blue: the hydride ion with its two electrons. Orange: a hydrogen of the water, which will move over as a proton.':'One atom of the new molecule was the hydride, the other came from the water. Its second hydrogen stays with the oxygen.')+' '+tr('The small numbers are oxidation states.')+' '+tr('Sketch.'),
   alt:`${b?'NaH + H₂O':'Na⁺ + OH⁻ + H₂'}. `+tr(b?'Blue: the hydride ion with its two electrons. Orange: a hydrogen of the water, which will move over as a proton.':'One atom of the new molecule was the hydride, the other came from the water. Its second hydrogen stays with the oxygen.')});
}
function hisotopes(){
  const n=his==='nuc',K=[['protium','¹H',[1],'by far the most'],['deuterium','²H, D',[1,0],'about 1 in 7000'],['tritium','³H, T',[1,0,0],'radioactive']],P=[[[0,0]],[[-13,0],[13,0]],[[0,-13],[-14,11],[14,11]]];
  const nuc=()=>K.map(([t,s,L,w],i)=>{const x=59+i*118;return L.map((p,j)=>{const X=x+P[i][j][0],Y=44+P[i][j][1];return`<circle cx="${X}" cy="${Y}" r="14" fill="${p?'#ff9d8f':'#c3c8d0'}" stroke="#0007"/>${p?`<path d="M${X-6} ${Y}h12M${X} ${Y-6}v12" stroke="#111" stroke-width="2.4"/>`:''}`}).join('')+ttl(x,94,tr(t),14)+sub(x,112,s)+sub(x,130,tr(w))}).join('');
  const glass=(x,y,f,d)=>`<path d="M${x-56} 34H${x+56}V116a8 8 0 0 1 -8 8H${x-48}a8 8 0 0 1 -8 -8Z" fill="#cfe5f6"/><rect x="${x-19}" y="${y}" width="38" height="34" rx="5" fill="#f5faff" fill-opacity=".9" stroke="#5f7f9f" stroke-width="1.6"/><text x="${x}" y="${y+22}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${f}</text><path d="M${x-56} 12V116a8 8 0 0 0 8 8H${x+48}a8 8 0 0 0 8 -8V12" fill="none" stroke="var(--mute)" stroke-width="2.6"/>${sub(x,143,tr(d))}`;
  return out(`viewBox="0 0 354 150" aria-hidden="true" focusable="false">${n?nuc():glass(92,31,'H₂O','ordinary ice')+glass(262,87,'D₂O','ice of heavy water')}`,
  {opts:[['nuc',tr('the nuclei'),'',n],['ice',tr('ice in water'),'',!n]],set:k=>{his=k},
   note:tr(n?'Red with a plus: proton; grey: neutron. Only the nucleus is drawn.':'Both glasses hold ordinary cold water. Ice of heavy water is about 11% denser than ordinary ice, denser even than liquid water.'),
   alt:n?K.map(([t,s,L,w])=>`${tr(t)}: ${tr(w)}, ${tr('neutrons in the nucleus')}: ${L.length-1}`).join('; ')+'.':tr('Two glasses of water. The piece of ordinary ice floats at the top, the piece of heavy ice lies at the bottom.')});
}
// ----- period 3. Covalent radius in pm, electronegativity, first ionisation energy in kJ/mol, melting point in °C, conductivity in MS/m (0: does not conduct): the values of the page
const P3=[['Na',166,.93,495.8,97.8,21],['Mg',141,1.31,737.7,650,22.8],['Al',121,1.61,577.5,660.3,37.7],['Si',111,1.9,786.5,1414,0],['P',107,2.19,1011.8,44.15,0],['S',105,2.58,999.6,115.2,0],['Cl',102,3.16,1251.2,-101,0],['Ar',106,null,1520.6,-189.3,0]];
const P3O={rad:[1,180,[0,60,120,180],'Covalent radius','pm','The atoms shrink step by step. The value of argon (pale) is an estimate and does not fit the series: argon forms no ordinary bonds.'],
 en:[2,4,[0,1,2,3,4],'Electronegativity','','It grows at every step. Argon has no value here.'],
 ie:[3,1700,[0,500,1000,1500],'Ionisation energy','kJ/mol','It rises, with two dips (orange): aluminium begins the 3p subshell, and in sulfur two electrons have to share an orbital for the first time.'],
 mp:[4,1500,[0,500,1000,1500],'Melting point','°C','It climbs to silicon, the network, and falls at once to the small molecules of white phosphorus.'],
 cond:[5,40,[0,10,20,30,40],'Electrical conductivity','MS/m','The three metals conduct well. Silicon is a semiconductor: far too little to be seen on this scale. The others do not conduct.']};
let p3a='rad',p3m='mp',p3w='ox';
function p3bars(o,keys,set){
  const[i,m,ts,,u,note]=P3O[o],neg=o==='mp',Y=v=>(neg?122:142)-v/m*(neg?94:112),x=k=>64+k*39,v=r=>r[i]==null||o==='cond'&&!r[i]?'–':A.num(o==='en'?r[i].toFixed(2):o==='cond'?r[i].toFixed(1):r[i].toFixed(0));
  const c=(r,k)=>o==='ie'&&(k===2||k===5)?'#ffb45e':k<3?'#a9c6ff':k===3?'#7fd6c2':'#d9a3ea';
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M42 ${f1(Y(t))}H350" ${t||!neg?'class="g"':'stroke="var(--ink)" stroke-width="1.3"'}/><text x="37" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">${u}</text>
  ${P3.map((r,k)=>{const q=r[i]||0,y=Math.min(Y(0),Y(q)),h=Math.max(q?1.5:0,Math.abs(Y(q)-Y(0))),pale=o==='rad'&&k===7;return`<rect x="${x(k)-15}" y="${f1(y)}" width="30" height="${f1(h)}" rx="2" fill="${c(r,k)}"${pale?' opacity=".45" stroke="var(--mute)" stroke-dasharray="3 3"':''}/><text x="${x(k)}" y="${f1(q<0?Y(q)+12:y-5)}" text-anchor="middle" class="k" style="${wt};font-size:10.5px">${v(r)}</text><text x="${x(k)}" y="168" text-anchor="middle" class="k" style="${wt}">${r[0]}</text>`}).join('')}`,
  {grp:P3.map(r=>r[0]),opts:keys.map(k=>[k,tr(P3O[k][3]),'',k===o,VIEW[k]]),set,note:tr(note),alt:tr(P3O[o][3])+(u?', '+u:'')+': '+P3.map(r=>r[0]+' '+v(r)).join('; ')+'. '+tr(note)});
}
const p3atoms=()=>p3bars(p3a,['rad','en','ie'],k=>{p3a=k}),p3matter=()=>p3bars(p3m,['mp','cond'],k=>{p3m=k});
function p3build(){
  const at=(x,y,c,r=8)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" stroke="#0007"/>`,ln=(a,b)=>`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="#4b5563" stroke-width="2.6"/>`,W=110,H=84;
  const net=(P,B,c,r)=>B.map(([a,b])=>ln(P[a],P[b])).join('')+P.map(p=>at(...p,c,r)).join('');
  const metal=[0,1,2].flatMap(r=>[0,1,2,3].map(c=>at(17+c*25.5,16+r*26,'#a9c6ff',9)+`<path d="M${17+c*25.5-3.5} ${16+r*26}h7M${17+c*25.5} ${16+r*26-3.5}v7" stroke="#111" stroke-width="1.5"/>`)).join('')+[[30,27],[55,31],[81,28],[29,57],[56,53],[80,56],[17,30],[93,55]].map(p=>dot(...p,EA,3)).join('');
  const G=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++)G.push([17+c*25.5,16+r*26]);
  const si=G.map(([x,y])=>`<path d="M${x-14} ${y}h28M${x} ${y-14}v28" stroke="#4b5563" stroke-width="2.6"/>`).join('')+G.map(p=>at(...p,'#7fd6c2')).join('');
  const p4=(x,y,a)=>{const P=[0,1,2].map(k=>pol(x,y,14,a+k*120)).concat([[x,y]]);return net(P,[[0,1],[1,2],[2,0],[0,3],[1,3],[2,3]],'#d9a3ea',6)};
  const s8=(x,y)=>{const P=[...Array(8)].map((_,k)=>{const a=k*Math.PI/4+.39;const q=k%2?31:23;return[x+Math.cos(a)*q,y+Math.sin(a)*q]});return net(P,P.map((_,k)=>[k,(k+1)%8]),'#f2d930',6.5)};
  const cl=(x,y,a)=>{const c=Math.cos(a)*7,s=Math.sin(a)*7;return at(x-c,y-s,'#c9ef6f',8.5)+at(x+c,y+s,'#c9ef6f',8.5)};
  const box=(i,g,t,s)=>{const x=6+i%3*117,y=4+Math.floor(i/3)*126;return`<svg x="${x}" y="${y}" width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="8" fill="#eef3f8"/>${g}</svg><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="none" stroke="var(--mute)"/>${ttl(x+W/2,y+99,t)}${sub(x+W/2,y+114,s)}`};
  return out(`viewBox="0 0 354 250" aria-hidden="true" focusable="false">${box(0,metal,'Na, Mg, Al',tr('metal'))}${box(1,si,'Si',tr('network'))}${box(2,p4(28,28,-90)+p4(80,24,-60)+p4(54,62,-100),'P',tr('{0} molecules','P₄'))}${box(3,s8(55,42),'S',tr('{0} molecules','S₈'))}${box(4,cl(24,24,.5)+cl(74,20,-.4)+cl(38,62,-.8)+cl(88,60,1.1),'Cl',tr('{0} molecules','Cl₂'))}${box(5,[[20,22],[66,16],[92,50],[42,56],[74,72]].map(p=>at(...p,'#b9a4f0',9)).join(''),'Ar',tr('single atoms'))}`,
  {note:tr('Sketch, flat and not to scale. In silicon the four bonds really point to the corners of a tetrahedron. Phosphorus is shown in its white form.'),
   alt:tr('Six boxes. Sodium, magnesium and aluminium: positive ions with free electrons between them. Silicon: a network in which each atom has four bonds. Phosphorus: molecules of four atoms. Sulfur: a ring of eight atoms. Chlorine: pairs of atoms. Argon: single atoms.')});
}
// pH of the solutions, about 1 mol/dm³ (Chemguide, rounded); null: does not react with water; 's': strongly acidic, no value given
const PW={ox:['oxides',[['Na₂O',14],['MgO',9],['Al₂O₃',null],['SiO₂',null],['P₄O₁₀',1],['SO₃',0],['Cl₂O₇',0]],'From strongly basic to strongly acidic. Aluminium oxide and silicon dioxide do not react with water: they show their nature with acids and bases.'],
 cl:['chlorides',[['NaCl',7],['MgCl₂',6],['AlCl₃',2.5],['SiCl₄','s'],['PCl₅','s']],'From neutral to strongly acidic. Hollow: the reaction with water gives hydrochloric acid, no value is given in the source.']};
function p3water(){
  const[,L,note]=PW[p3w],Y=v=>150-v*9.6,ox=p3w==='ox',n=L.length,x=k=>62+(k+.5)*288/n,says=p=>p===null?tr('no reaction with water'):p==='s'?tr('strongly acidic'):'pH '+A.num(p);
  return out(`viewBox="0 0 354 182" aria-hidden="true" focusable="false"><defs><linearGradient id="p3g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6fd8"/><stop offset=".5" stop-color="#7fc98a"/><stop offset="1" stop-color="#e5484d"/></linearGradient></defs><rect x="40" y="${f1(Y(14))}" width="9" height="${f1(Y(0)-Y(14))}" rx="4" fill="url(#p3g)"/>
  ${[0,7,14].map(t=>`<path d="M54 ${f1(Y(t))}H350" class="g"/><text x="34" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${t}</text>`).join('')}<text x="34" y="${f1(Y(10.5)+4)}" text-anchor="end" class="k" style="${wt}">pH</text>
  ${L.map(([t,p],k)=>`${p===null?`<text x="${f1(x(k))}" y="${f1(Y(7)-6)}" text-anchor="middle" class="k" style="${wt};font-size:15px">–</text>`:p==='s'?`<circle cx="${f1(x(k))}" cy="${f1(Y(1))}" r="7.5" fill="var(--panel)" stroke="#e5484d" stroke-width="2.6"/>`:`<circle cx="${f1(x(k))}" cy="${f1(Y(p))}" r="8" fill="${p>7?'#3b6fd8':p===7?'#7fc98a':p>=5?'#e0b23c':'#e5484d'}" stroke="#0007"/><text x="${f1(x(k))}" y="${f1(p>12?Y(p)+22:Y(p)-12)}" text-anchor="middle" class="k" style="${wt}">${A.num(p)}</text>`}<text x="${f1(x(k))}" y="176" text-anchor="middle" class="k" style="${wt}">${t}</text>`).join('')}`,
  {grp:P3.slice(0,ox?7:5).map(r=>r[0]),opts:Object.entries(PW).map(([k,v])=>[k,tr(v[0]),'',k===p3w]),set:k=>{p3w=k},note:tr(note)+' '+tr('Rounded values for fairly concentrated solutions.'),alt:tr(PW[p3w][0])+': '+L.map(([t,p])=>t+' '+says(p)).join('; ')+'. '+tr(note)});
}
// ----- the transition metals, first row. 3d and 4s electrons of the atom, a common ion and its 3d electrons, common oxidation states, melting point in K, covalent radius in pm, density in g/cm³: the values of the page
const DM=[['Sc',1,2,'Sc³⁺',0,[3],1814,170,2.985],['Ti',2,2,'Ti³⁺',1,[2,3,4],1943,160,4.506],['V',3,2,'V³⁺',2,[2,3,4,5],2183,153,6.11],['Cr',5,1,'Cr³⁺',3,[2,3,6],2180,139,7.19],['Mn',5,2,'Mn²⁺',5,[2,3,4,7],1519,139,7.47],['Fe',6,2,'Fe³⁺',5,[2,3],1811,132,7.874],['Co',7,2,'Co²⁺',7,[2,3],1768,126,8.9],['Ni',8,2,'Ni²⁺',8,[2],1728,124,8.908],['Cu',10,1,'Cu²⁺',9,[1,2],1358,132,8.96],['Zn',10,2,'Zn²⁺',10,[2],693,122,7.14]];
const DO={mp:[6,2400,[0,1000,2000],'Melting point','K','Almost all melt above 1300 K (about 1000 °C). Manganese stands out, and zinc, with its full 3d subshell, falls far behind.'],
 rad:[7,180,[0,60,120,180],'Covalent radius','pm','After chromium the atoms hardly change in size, so they can take each other’s places in alloys.'],
 dens:[8,10,[0,5,10],'Density','g/cm³','The atoms get heavier but not larger, so the density grows up to copper.']};
let dmc='atom',dma='coin',dmt='mp',dmy='0';
const dx=k=>38+k*33;
function dcount(){
  const at=dmc==='atom',n=r=>at?r[1]:r[4],part=v=>v>0&&v<10;
  return out(`viewBox="0 0 354 190" aria-hidden="true" focusable="false">${DM.map((r,k)=>{const v=n(r),X=dx(k),c=part(v)?'#4fae6a':'#aeb4be';return Array.from({length:10},(_,i)=>`<rect x="${X-11}" y="${f1(134-i*12.6)}" width="22" height="10.6" rx="2" fill="${i<v?c:'none'}" stroke="${i<v?'#0006':'var(--mute)'}"${i<v?'':' stroke-opacity=".45"'}/>`).join('')+`<text x="${X}" y="${f1(16)}" text-anchor="middle" class="k" style="${wt}">${v}</text><text x="${X}" y="164" text-anchor="middle" class="k" style="${wt};font-size:${at?13:11}px">${at?r[0]:r[3]}</text>`+(at?Array.from({length:r[2]},(_,i)=>`<circle cx="${X+(r[2]>1?(i?5:-5):0)}" cy="179" r="4" fill="${EA}" stroke="#fff"/>`).join(''):'')}).join('')}<text x="2" y="16" class="k" style="${wt}">3d</text>${at?`<text x="2" y="183" class="k" style="${wt}">4s</text>`:''}`,
  {grp:DM.map(r=>r[0]),opts:[['atom',tr('the atoms'),'',at],['ion',tr('the ions'),'',!at]],set:k=>{dmc=k},
   note:tr('Green: the 3d subshell is partly filled. Grey: it is empty or full.')+' '+tr(at?'Below: the 4s electrons.':'One common ion of each metal. All 4s electrons have left first.'),
   alt:tr(at?'Number of 3d and 4s electrons in the atoms':'Number of 3d electrons in the ions')+': '+DM.map(r=>at?`${r[0]} ${r[1]} + ${r[2]}`:`${r[3]} ${r[4]}`).join('; ')+'.'});
}
function dalloy(){
  const coin=dma==='coin',R=4,C=9,NI=[2,5,9,12,19,22,25,30,34],CR=[4,10,21,29],P=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++)P.push([coin?22+c*36+(r%2?18:0):28+c*37,24+r*(coin?32:36)]);
  const a=(x,y,t,c,z=17)=>`<circle cx="${x}" cy="${y}" r="${z}" fill="${c}" stroke="${z>10?'#0007':'#fff'}" stroke-width="${z>10?1:1.6}"/>${z>10?`<text x="${x}" y="${y+4.5}" text-anchor="middle" style="${wt};font-size:12px;fill:#111">${t}</text>`:''}`;
  const g=P.map(([x,y],i)=>coin?a(x,y,NI.includes(i)?'Ni':'Cu',NI.includes(i)?'#d5d9e0':'#e8a07a'):a(x,y,CR.includes(i)?'Cr':'Fe',CR.includes(i)?'#9fd0c8':'#b9bec9')).join('')+(coin?'':[[2,0],[5,2],[7,1]].map(([c,r])=>a(28+c*37+18.5,24+r*36+18,'C','#22262d',6)).join(''));
  return out(`viewBox="0 0 354 ${coin?146:158}" aria-hidden="true" focusable="false">${g}`,
  {opts:[['coin',tr('10-forint coin'),'',coin],['steel',tr('stainless steel'),'',!coin]],set:k=>{dma=k},
   note:tr(coin?'One atom in four is nickel. The two sizes are almost equal, so the crystal hardly notices the exchange. In reality the nickel atoms sit at random places.':'Chromium atoms take the places of iron atoms; the small dark carbon atoms sit in the gaps. Sketch, with far more carbon than in real steel.'),
   alt:tr(coin?'A layer of copper atoms in which every fourth atom is a nickel atom.':'A layer of iron atoms. A few are replaced by chromium atoms, and three small carbon atoms sit in gaps between them.')});
}
function dtrend(){
  const[i,m,ts,,u,note]=DO[dmt],Y=v=>142-v/m*116,v=r=>A.num(dmt==='dens'?r[i].toFixed(1):Math.round(r[i])),x=k=>58+k*31.5;
  return out(`viewBox="0 0 354 170" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M40 ${f1(Y(t))}H350" class="g"/><text x="35" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">${u}</text>
  ${DM.map((r,k)=>`<rect x="${f1(x(k)-13)}" y="${f1(Y(r[i]))}" width="26" height="${f1(142-Y(r[i]))}" rx="2" fill="${k===9?'#c9ccd4':'#f4cf63'}"/><text x="${f1(x(k))}" y="${f1(Y(r[i])-5)}" text-anchor="middle" class="k" style="${wt};font-size:10.5px">${v(r)}</text><text x="${f1(x(k))}" y="161" text-anchor="middle" class="k" style="${wt}">${r[0]}</text>`).join('')}`,
  {grp:DM.map(r=>r[0]),opts:Object.entries(DO).map(([k,a])=>[k,tr(a[3]),'',k===dmt,VIEW[k]]),set:k=>{dmt=k},note:tr(note),alt:tr(DO[dmt][3])+', '+u+': '+DM.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
function dstates(){
  const Y=v=>164-v*21;
  return out(`viewBox="0 0 354 178" aria-hidden="true" focusable="false">${[1,2,3,4,5,6,7].map(v=>`<path d="M26 ${Y(v)}H352" class="g"/><text x="21" y="${Y(v)+4}" text-anchor="end" class="k" style="${wt}">+${v}</text>`).join('')}<path d="${DM.map((r,k)=>(k?'L':'M')+(dx(k)+4)+' '+Y(Math.max(...r[5]))).join('')}" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="6 4"/>
  ${DM.map((r,k)=>r[5].map(v=>`<circle cx="${dx(k)+4}" cy="${Y(v)}" r="8" fill="${v===r[1]+r[2]?'#f0a02c':'#8fc1ff'}" stroke="#0007"/>`).join('')+`<text x="${dx(k)+4}" y="174" text-anchor="middle" class="k" style="${wt}">${r[0]}</text>`).join('')}`,
  {grp:DM.map(r=>r[0]),note:tr('Each dot is a common state; rarer ones are left out. Orange: all 3d and 4s electrons are used. The dashed line joins the highest common states.'),
   alt:tr('Common oxidation states')+': '+DM.map(r=>r[0]+' '+r[5].map(v=>'+'+v).join(', ')).join('; ')+'.'});
}
const CY=[['1. SO₂ → SO₃','SO₂ + V₂O₅ → SO₃ + V₂O₄','SO₂ takes an oxygen atom from the catalyst. Vanadium goes from +5 to +4.'],['2. O₂','2 V₂O₄ + O₂ → 2 V₂O₅','Oxygen from the air fills the gap. Vanadium is +5 again, and the next round can begin.']];
function dcycle(){
  const s=+dmy,on=k=>k===s?'#15803d':'var(--mute)',w=k=>k===s?4:2,bx=(x,t,q,c)=>`<rect x="${x-46}" y="62" width="92" height="44" rx="10" fill="${c}" stroke="#0007"/><text x="${x}" y="82" text-anchor="middle" style="${wt};font-size:15px;fill:#111">${t}</text><text x="${x}" y="98" text-anchor="middle" style="${wt};font-size:12px;fill:#111">V ${q}</text>`,
   tx=(x,y,t,k)=>`<text x="${x}" y="${y}" text-anchor="middle" class="k" style="${wt};font-size:15px${k===s?'':';opacity:.45'}">${t}</text>`,hd=(x,y,d,k)=>`<path d="M${x} ${y}l${-6*d} ${-12*d}h${12*d}Z" fill="${on(k)}"/>`;
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false"><path d="M96 58C110 14 244 14 256 48" fill="none" stroke="${on(0)}" stroke-width="${w(0)}"/>${hd(257,60,1,0)}<path d="M258 110C244 154 110 154 98 120" fill="none" stroke="${on(1)}" stroke-width="${w(1)}"/>${hd(97,108,-1,1)}
  ${bx(82,'V₂O₅','+5','#f2d930')}${bx(272,'V₂O₄','+4','#8fb4e8')}${tx(84,24,'SO₂',0)}${tx(272,24,'SO₃',0)}${tx(300,146,'O₂',1)}${tx(177,186,CY[s][1],s)}`,
  {opts:CY.map((c,k)=>[String(k),c[0],'',k===s]),set:k=>{dmy=k},note:tr(CY[s][2])+' '+tr('Simplified; the colours of the boxes only tell the two oxides apart.'),alt:tr('A cycle with two steps between V₂O₅ and V₂O₄.')+' '+CY[s][1]+'. '+tr(CY[s][2])});
}
// ----- why reactions happen: bonds broken and formed, the hill, particles in two halves, limestone at three temperatures
const ptr=(x,y,d)=>`<path d="M${f1(x)} ${f1(y)}l-5.5 ${-11*d}h11Z" fill="var(--ink)"/>`;
let wst='sum',why0='plain',wsp='start',wlt='25';
// bond energies in kJ/mol (OpenStax): H–H 436, Cl–Cl 243, H–Cl 432
function wbonds(){
  const Y=v=>132-v*.145,n=wst==='break'?1:wst==='form'?2:3,lv=(x,w,v,t,c='var(--ink)')=>`<path d="M${x} ${f1(Y(v))}H${x+w}" stroke="${c}" stroke-width="3.4"/><text x="${x+w/2}" y="${f1(Y(v)+(v>0?-8:17))}" text-anchor="middle" class="k" style="${wt};font-size:13px">${t}</text>`;
  return out(`viewBox="0 0 354 186" aria-hidden="true" focusable="false"><path d="M20 ${Y(0)}H350" stroke="var(--mute)" stroke-dasharray="3 4" opacity=".6"/>${lv(12,84,0,'H₂ + Cl₂')}${lv(124,96,679,tr('single atoms'))}
  <path d="M110 ${Y(0)}V${f1(Y(679)+13)}" stroke="#c2410c" stroke-width="7"/><path d="M110 ${f1(Y(679)+1)}l-9 15h18Z" fill="#c2410c"/><text x="102" y="${f1(Y(330))}" text-anchor="end" class="k" style="${wt};font-size:13px">+${A.num(679)}</text>
  ${n>1?`<path d="M236 ${f1(Y(679))}V${f1(Y(-185)-13)}" stroke="#15803d" stroke-width="7"/><path d="M236 ${f1(Y(-185)-1)}l-9 -15h18Z" fill="#15803d"/><text x="246" y="${f1(Y(330))}" class="k" style="${wt};font-size:13px">${A.num(-864)}</text>${lv(254,92,-185,'2 HCl')}`:''}
  ${n>2?`<path d="M320 ${Y(0)}V${f1(Y(-185)-6)}" stroke="var(--ink)" stroke-width="2.4"/>${ptr(320,Y(-185)-1,1)}<text x="312" y="${f1(Y(-185)-9)}" text-anchor="end" class="k" style="${wt};font-size:13px">${A.num(-185)}</text>`:''}<text x="4" y="13" class="k">kJ</text>`,
  {opts:[['break',tr('break'),'',n===1],['form',tr('form'),'',n===2],['sum',tr('the balance'),'',n===3]],set:k=>{wst=k},
   note:tr(['Breaking one mole of H–H and one mole of Cl–Cl bonds costs 436 + 243 = 679 kJ.','Two moles of H–Cl bonds form and give back 2 × 432 = 864 kJ.','864 kJ come back for 679 kJ spent: 185 kJ go off as heat.'][n-1])+' '+tr('The real reaction does not pass through a stage in which all atoms are separate; for the balance only the start and the end count.'),
   alt:tr('An energy ladder for H₂ + Cl₂ → 2 HCl.')+' '+tr(['Breaking one mole of H–H and one mole of Cl–Cl bonds costs 436 + 243 = 679 kJ.','Two moles of H–Cl bonds form and give back 2 × 432 = 864 kJ.','864 kJ come back for 679 kJ spent: 185 kJ go off as heat.'][n-1])});
}
function whill(){
  const c=why0==='cat',big='M22 100C86 100 104 98 134 40C146 16 164 16 176 40C214 122 232 148 330 148',low='M22 100C80 100 92 98 116 84C126 78 136 80 142 90C150 102 160 100 168 92C178 82 188 92 196 108C212 138 240 148 330 148',top=c?79:22;
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false"><path d="${big}" fill="none" stroke="${c?'var(--mute)':'#c2410c'}" stroke-width="${c?2:4}"${c?' stroke-dasharray="5 5"':''}/>${c?`<path d="${low}" fill="none" stroke="#15803d" stroke-width="4"/>`:''}
  <path d="M22 100H${c?122:155}" stroke="var(--mute)" stroke-dasharray="3 4"/><path d="M${c?122:155} 98V${top+12}" stroke="var(--ink)" stroke-width="2.4"/>${ptr(c?122:155,top+2,-1)}<path d="M290 100V138" stroke="var(--ink)" stroke-width="2.4"/>${ptr(290,146,1)}<path d="M176 100H330" stroke="var(--mute)" stroke-dasharray="3 4"/>
  <text x="22" y="118" class="k" style="${wt}">${tr('starting substances')}</text><text x="330" y="166" text-anchor="end" class="k" style="${wt}">${tr('products')}</text><text x="${c?2:192}" y="${c?62:34}" class="k" style="${wt}">${tr('activation energy')}</text><text x="350" y="92" text-anchor="end" class="k" style="${wt}">${tr('energy given off')}</text>
  <circle cx="38" cy="91" r="8" fill="#ffb45e" stroke="#0007"/><text x="6" y="14" class="k">${tr('energy')}</text>`,
  {opts:[['plain',tr('without a catalyst'),'',!c],['cat',tr('with a catalyst'),'',c]],set:k=>{why0=k},
   note:tr(c?'The other path has lower hills. The start and the end have not moved, so just as much energy is given off.':'Only molecules that collide hard enough get over the hill. At a higher temperature there are many more of them.')+' '+tr('Sketch.'),
   alt:tr('An energy curve: from the starting substances over a hill down to the products.')+' '+tr(c?'The other path has lower hills. The start and the end have not moved, so just as much energy is given off.':'Only molecules that collide hard enough get over the hill. At a higher temperature there are many more of them.')});
}
function wspread(){
  const s=wsp==='start',P=s?[[30,28],[62,56],[96,24],[128,72],[44,92],[84,84],[140,34],[112,108],[26,122],[150,112]]:[[34,34],[92,58],[140,28],[60,106],[128,112],[206,40],[250,92],[300,30],[318,110],[220,122]];
  return out(`viewBox="0 0 354 176" aria-hidden="true" focusable="false"><rect x="8" y="8" width="338" height="130" rx="8" fill="#eef3f8" stroke="var(--mute)" stroke-width="2"/><path d="M177 8V138" stroke="#7d8896" stroke-width="2" stroke-dasharray="6 5"/>${P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#b9a4f0" stroke="#0007"/>`).join('')}
  ${ttl(92,162,s?'10':'5',16)}${ttl(262,162,s?'0':'5',16)}`,
  {opts:[['start',tr('all on the left'),'',s],['later',tr('five and five'),'',!s]],set:k=>{wsp=k},
   note:tr(s?'Only 1 of the 1024 arrangements looks like this.':'252 of the 1024 arrangements have five on each side. That is why we see states like this one.'),
   alt:tr('A box in two halves with ten particles.')+' '+tr(s?'Only 1 of the 1024 arrangements looks like this.':'252 of the 1024 arrangements have five on each side. That is why we see states like this one.')});
}
// entropy in J/K for one mole of CaCO₃ → CaO + CO₂: +160.6 for the substances, −178 321 J / T for the surroundings (University of Wisconsin), both taken as independent of temperature
function wlime(){
  const T=+wlt+273.15,s=161,u=Math.round(-178321/T),t=s+u,X=v=>262+v*.36,row=(y,n,v,c)=>`<text x="4" y="${y-6}" class="k">${tr(n)}</text><rect x="${f1(Math.min(X(0),X(v)))}" y="${y}" width="${f1(Math.max(1.5,Math.abs(v*.36)))}" height="24" rx="3" fill="${c}"/><text x="${f1(v<0?(v<-150?X(v)+6:X(v)-6):X(v)+6)}" y="${y+16.5}" text-anchor="${v<0&&v>=-150?'end':'start'}" class="k" style="${wt}${v<-150?';fill:#111':''}">${v>0?'+':''}${A.num(Math.round(v))}</text>`,ok=t>0;
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false"><path d="M${X(0)} 6V166" stroke="var(--ink)" stroke-width="1.4"/><text x="350" y="12" text-anchor="end" class="k">J/K</text>${row(20,'the substances',s,'#8fc1ff')}${row(74,'the surroundings',u,'#ffb45e')}${row(128,'together',t,ok?'#6cc086':'#ff9d8f')}`,
  {opts:[['25','25 °C','',wlt==='25'],['600','600 °C','',wlt==='600'],['1000','1000 °C','',wlt==='1000']],set:k=>{wlt=k},
   note:tr(ok?'Together the entropy grows: the limestone falls apart by itself.':'Together the entropy would shrink: the limestone stays as it is.')+' '+tr('Change of entropy for one mole of CaCO₃. Estimate, for carbon dioxide at normal pressure.'),
   alt:tr('Change of entropy when limestone falls apart, at {0} °C, in J/K.',wlt)+` ${tr('the substances')}: +${Math.round(s)}; ${tr('the surroundings')}: ${Math.round(u)}; ${tr('together')}: ${ok?'+':''}${Math.round(t)}. `+tr(ok?'Together the entropy grows: the limestone falls apart by itself.':'Together the entropy would shrink: the limestone stays as it is.')});
}
// ----- conductors and semiconductors. Resistivity in Ω·m near 20 °C (OpenStax University Physics 2, table 9.1; silver, iron, mercury: the page), as powers of ten; two numbers: a range
const CR=[['silver',-7.8],['iron',-7.02],['mercury',-6.02],['germanium',-.22],['silicon',3.36],['glass',9,14],['sulfur',15]];
let cht='25',cjn='none',cgp='CdS';
function cscale(){
  const X=v=>96+(v+9)*10,y=k=>30+k*23,c=v=>v<-5?'#8fc1ff':v<6?'#7fd6c8':'#ffb45e';
  return out(`viewBox="0 0 354 214" aria-hidden="true" focusable="false">${[-6,0,6,12].map(v=>`<path d="M${X(v)} 18V184" class="g"/><text x="${X(v)}" y="200" text-anchor="middle" class="k">10<tspan dy="-5" style="font-size:9px">${A.num(v)}</tspan></text>`).join('')}<text x="4" y="200" class="k">Ω·m</text><text x="96" y="12" class="k" style="${wt}">${tr('conducts well')}</text><text x="350" y="12" text-anchor="end" class="k" style="${wt}">${tr('does not conduct')}</text>
  ${CR.map(([n,a,b],k)=>`<text x="88" y="${y(k)+4.5}" text-anchor="end" class="k" style="${wt}">${tr(n)}</text><path d="M92 ${y(k)}H${X(a)}" stroke="var(--mute)" stroke-width="1" stroke-dasharray="2 3"/>${b?`<rect x="${X(a)-6}" y="${y(k)-6}" width="${X(b)-X(a)+12}" height="12" rx="6" fill="${c(a)}" stroke="#0006"/>`:`<circle cx="${f1(X(a))}" cy="${y(k)}" r="6.5" fill="${c(a)}" stroke="#0006"/>`}`).join('')}`,
  {note:tr('Resistivity near room temperature; each line is a million times more than the one before. Germanium and silicon are shown pure.'),
   alt:tr('Resistivity as a power of ten, in Ω·m.')+' '+CR.map(([n,a,b])=>`${tr(n)} ${A.num(Math.round(a))}${b?`–${b}`:''}`).join('; ')+'.'});
}
// [name, bands: [label, bottom, top, filled up to] in eV; only the gaps are to scale]
const CG={Si:1.1,C:5.5};
function cbands(){
  const e=14,col=(k)=>12+k*87,B='#8fc1ff',E='#eef3f8',box=(x,w,y,h,fill)=>`<rect x="${x}" y="${f1(y)}" width="${w}" height="${f1(h)}" fill="${fill}" stroke="#0007"/>`,lab=(x,y,t)=>`<text x="${x}" y="${f1(y)}" text-anchor="middle" style="${wt};font-size:12px;fill:#111">${t}</text>`;
  const gap=(k,g)=>{const x=col(k),y=130-g*e;return box(x,68,130,40,B)+box(x,68,y-40,40,E)+(g>2?`<path d="M${x+34} ${y+5}V125" stroke="var(--ink)" stroke-width="1.6"/><path d="M${x+34} ${y+2}l-4 7h8ZM${x+34} 128l-4 -7h8Z" fill="var(--ink)"/><text x="${x+40}" y="${f1((y+130)/2+4)}" class="k" style="${wt}">${A.num(g)}</text>`:`<text x="${x+34}" y="${f1((y+130)/2+4.5)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${A.num(g)}</text>`)};
  return out(`viewBox="0 0 354 200" aria-hidden="true" focusable="false"><text x="4" y="12" class="k">${tr('energy')}</text>
  ${box(col(0),68,100,70,E)}${box(col(0),68,135,35,B)}${lab(col(0)+34,157,'3s')}
  ${box(col(1),34,100,70,E)}${box(col(1),34,118,52,B)}${box(col(1)+34,34,70,70,E)}${box(col(1)+34,34,118,22,B)}${lab(col(1)+17,157,'3s')}${lab(col(1)+51,90,'3p')}
  ${gap(2,CG.Si)}${gap(3,CG.C)}${['sodium','magnesium','silicon','diamond'].map((n,k)=>ttl(col(k)+34,190,tr(n),12)).join('')}`,
  {note:tr('Blue: places taken by electrons, pale: empty places. The gaps, in eV, are drawn to scale; the rest is a sketch.'),
   alt:tr('Four band diagrams. Sodium: one band, half full. Magnesium: two bands that overlap, both partly full. Silicon: a full band, a gap of {0} eV, an empty band. Diamond: the same with a gap of {1} eV.',A.num(CG.Si),A.num(CG.C))});
}
// conductivity against 25 °C. Copper: 1 / (1 + 0.0039 ΔT). Pure silicon: carriers ~ T^1.5 · exp(−1.12 eV / 2kT), mobility ~ T^−2.4; an estimate
const chot=t=>{const T=t+273.15,r=T/298.15;return[1/(1+.0039*(t-25)),r**-.9*Math.exp(-1.12/2/8.617e-5*(1/T-1/298.15))]};
function cheat(){
  const V=chot(+cht),X=v=>122+Math.log10(v)*52,s=v=>v>=100?A.num(+v.toPrecision(1)):v>=10?A.num(+v.toPrecision(1)):v===1?'1':A.num(v.toFixed(1)),row=(y,n,v,c)=>`<text x="70" y="${y+20}" text-anchor="end" class="k" style="${wt}">${tr(n)}</text><rect x="78" y="${y}" width="${f1(X(v)-78)}" height="30" rx="3" fill="${c}"/><text x="${f1(X(v)+6)}" y="${y+20}" class="k" style="${wt};font-size:14px">${s(v)}×</text>`;
  const say=tr(cht==='25'?'The starting point: here the conductivity of each counts as 1.':'Copper conducts a little worse than at 25 °C, pure silicon far better.');
  return out(`viewBox="0 0 354 126" aria-hidden="true" focusable="false">${[1,10,100,1000].map(v=>`<path d="M${X(v)} 6V102" class="g"/><text x="${X(v)}" y="118" text-anchor="middle" class="k">${A.num(v)}</text>`).join('')}${row(16,'copper',V[0],'#e9a178')}${row(60,'silicon',V[1],'#7fd6c8')}`,
  {opts:['25','100','200'].map(k=>[k,k+' °C','',k===cht]),set:k=>{cht=k},note:say+' '+tr('Each is compared only with itself. The scale goes up in steps of ten; calculated, the silicon values are estimates.'),
   alt:tr('Conductivity at {0} °C compared with 25 °C.',cht)+` ${tr('copper')}: ${s(V[0])}×; ${tr('silicon')}: ${s(V[1])}×. `+say});
}
const CJ={none:['no battery',22,'At the border electrons have fallen into holes. The fixed ions left behind hold the others back.'],fwd:['plus on p',8,'The layer without moving charges is thin. Electrons and holes stream to the border: current flows.'],rev:['plus on n',44,'The layer without moving charges is wide: almost no current flows.']};
function cjunction(){
  const[,d,note]=CJ[cjn],f=cjn==='fwd',r=cjn==='rev',ys=[26,46,66,86],hole=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#fff" stroke="#c2410c" stroke-width="2.2"/>`,el=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#1d4ed8"/>`,L=[],R=[];
  for(const[i,y]of ys.entries())for(let k=0;k<6;k++){const x=164-k*22-(i%2)*9;if(x<177-d-6)L.push(hole(x,y));if(354-x<348&&x<177-d-6)R.push(el(354-x,y))}
  const ion=(x,y,t,c)=>`<text x="${x}" y="${y+5}" text-anchor="middle" style="${wt};font-size:14px;fill:${c}">${t}</text>`,I=[];for(const y of ys)for(let x=8;x<d;x+=14)I.push(ion(177-x,y,'−','#7c2d12'),ion(177+x,y,'+','#1e3a8a'));
  const arrow=(x,s)=>`<path d="M${x} 114h${s*42}" stroke="#15803d" stroke-width="3"/><path d="M${x+s*52} 114l${-s*12} -6v12Z" fill="#15803d"/>`;
  return out(`viewBox="0 0 354 178" aria-hidden="true" focusable="false"><rect x="20" y="10" width="157" height="92" fill="#ffe3cf"/><rect x="177" y="10" width="157" height="92" fill="#dbe8ff"/><rect x="${177-d}" y="10" width="${2*d}" height="92" fill="#f4f4f2" stroke="#9aa3ad" stroke-dasharray="4 3"/><rect x="20" y="10" width="314" height="92" fill="none" stroke="var(--mute)" stroke-width="1.6"/>${I.join('')}${L.join('')}${R.join('')}
  <text x="26" y="${f||r?122:120}" class="k" style="${wt};font-size:15px">p</text><text x="328" y="${f||r?122:120}" text-anchor="end" class="k" style="${wt};font-size:15px">n</text>${f?arrow(100,1)+arrow(254,-1):''}
  ${cjn==='none'?'':`<path d="M20 56H8V154H168M186 154H346V56H334" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${f?168:186} 140V168" stroke="var(--ink)" stroke-width="2.4"/><path d="M${f?186:168} 146V162" stroke="var(--ink)" stroke-width="5"/>${ttl(f?154:200,146,'+',16)}${ttl(f?200:154,146,'−',16)}`}`,
  {opts:Object.entries(CJ).map(([k,v])=>[k,tr(v[0]),'',k===cjn]),set:k=>{cjn=k},note:tr(note)+' '+tr('Circles: holes, blue dots: electrons.'),alt:tr('A p-type and an n-type piece of silicon side by side.')+' '+tr(note)});
}
// gap in eV, name, what is seen (webexhibits.org, Causes of color); wavelength in nm = 1240 / gap
const CC={C:[5.5,'diamond','#f4f8fb','No visible light has enough energy: all of it passes, and diamond is colourless.'],CdS:[2.6,'cadmium sulfide','#ffd21f','Violet and part of the blue are absorbed; what is left looks yellow.'],HgS:[2,'cinnabar','#d9301c','Only red light is left: this is the pigment vermilion.'],Si:[1.1,'silicon','#6f7680','All visible light is absorbed. That is why silicon is suited for solar cells.']};
function cgap(){
  const[g,n,c,note]=CC[cgp],X=w=>12+(w-390)/400*330,w=1240/g,x=Math.max(12,Math.min(342,X(w)));
  return out(`viewBox="0 0 354 142" aria-hidden="true" focusable="false"><defs><linearGradient id="tfCg">${Array.from({length:41},(_,i)=>`<stop offset="${f1(i*2.5)}%" stop-color="${wl(390+i*10)}"/>`).join('')}</linearGradient></defs>
  <rect x="12" y="24" width="330" height="40" fill="url(#tfCg)"/>${x>12?`<rect x="12" y="24" width="${f1(x-12)}" height="40" fill="#0b0d12" fill-opacity=".88"/>`:''}<rect x="12" y="24" width="330" height="40" fill="none" stroke="var(--mute)"/>
  ${x>60?`<text x="16" y="17" class="k" style="${wt}">${tr('absorbed')}</text>`:''}${x<280?`<text x="338" y="17" text-anchor="end" class="k" style="${wt}">${tr('passes')}</text>`:''}${[400,500,600,700].map(v=>`<text x="${f1(X(v))}" y="80" text-anchor="middle" class="k">${v}</text>`).join('')}<text x="342" y="80" text-anchor="end" class="k">nm</text>
  <rect x="12" y="94" width="58" height="40" rx="6" fill="${c}" stroke="var(--mute)" stroke-width="1.6"/><text x="82" y="111" class="k" style="${wt};font-size:13px">${tr(n)}</text><text x="82" y="129" class="k">${tr('gap')}: ${A.num(g.toFixed(1))} eV → ${Math.round(w)} nm</text>`,
  {opts:Object.entries(CC).map(([k,v])=>[k,tr(v[1]),'',k===cgp]),set:k=>{cgp=k},note:tr(note)+' '+tr('Light of shorter wavelength has more energy.'),alt:`${tr(n)}, ${tr('gap')}: ${A.num(g.toFixed(1))} eV, ${Math.round(w)} nm. `+tr(note)});
}
// ----- lanthanides and actinides: [symbol, f electrons, d electrons, oxidation states, the common ones, radius of the +3 ion in pm (Shannon), atomic volume in cm³/mol, longest half-life in s]: the values of the page
const FB={L:[['La',0,1,'3','3',103.2,22.54],['Ce',1,1,'34','34',101,20.7],['Pr',3,0,'345','3',99,20.81],['Nd',4,0,'234','3',98.3,20.58],['Pm',5,0,'3','3',97,19.97],['Sm',6,0,'23','23',95.8,19.99],['Eu',7,0,'23','23',94.7,28.98],['Gd',7,1,'3','3',93.8,19.91],['Tb',9,0,'34','34',92.3,19.31],['Dy',10,0,'234','3',91.2,19.03],['Ho',11,0,'3','3',90.1,18.76],['Er',12,0,'3','3',89,18.45],['Tm',13,0,'23','3',88,18.13],['Yb',14,0,'23','23',86.8,25.08],['Lu',14,1,'3','3',86.1,17.78]],
 A:[['Ac',0,1,'3','3',112,22.7,6.871e8],['Th',0,2,'4','4',0,19.83,4.42e17],['Pa',2,1,'345','5',104,15.03,1.03e12],['U',3,1,'3456','46',102.5,12.46,1.41e17],['Np',4,1,'34567','456',101,11.59,6.766e13],['Pu',6,0,'34567','34',100,12.31,2.566e15],['Am',7,0,'23456','3',97.5,17.78,2.32e11],['Cm',7,1,'34','3',97,18.28,4.923e14],['Bk',9,0,'34','34',96,16.71,4.355e10],['Cf',10,0,'234','3',95,16.62,2.834e10],['Es',11,0,'23','3',0,28.51,4.075e7],['Fm',12,0,'23','3',0,0,8.683e6],['Md',13,0,'23','23',0,0,4.45e6],['No',14,0,'23','2',0,0,3480],['Lr',14,0,'3','3',0,0,79200]]};
const fx=k=>32+k*21.8,FC={L:'#8fc1ff',A:'#ffb45e'};let fcf='L',fsl='L',fsa='A';
const frow=(v,set)=>({opts:[['L',tr('lanthanides'),'',v==='L'],['A',tr('actinides'),'',v==='A']],set});
function fconf(){
  const D=FB[fcf],n=fcf==='L'?['4f','5d']:['5f','6d'],bx=(x,y,on,c)=>`<rect x="${f1(x-8.5)}" y="${f1(y)}" width="17" height="8.4" rx="2" fill="${on?c:'none'}" stroke="${on?'#0006':'var(--mute)'}"${on?'':' stroke-opacity=".4"'}/>`;
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false"><text x="2" y="58" class="k" style="${wt}">${n[1]}</text><text x="2" y="190" class="k" style="${wt}">${n[0]}</text>${D.map((r,k)=>[0,1].map(i=>bx(fx(k),50-i*10,i<r[2],'#ffb45e')).join('')+Array.from({length:14},(_,i)=>bx(fx(k),182-i*8.9,i<r[1],'#8fc1ff')).join('')+`<text x="${f1(fx(k))}" y="16" text-anchor="middle" class="k" style="${wt}">${r[0]}</text><text x="${f1(fx(k))}" y="32" text-anchor="middle" class="k" style="font-size:10px">${r[1]}</text>`).join('')}`,
  {grp:D.map(r=>r[0]),...frow(fcf,k=>{fcf=k}),note:tr('Blue: electrons in the f subshell, orange: in the d subshell of the next shell. Free atoms.')+(fcf==='A'?' '+tr('For lawrencium the last electron is thought to be in 7p.'):''),
   alt:tr('Electrons in the f and d subshells')+': '+D.map(r=>`${r[0]} ${r[1]} + ${r[2]}`).join('; ')+'.'});
}
function fradii(){
  const Y=v=>12+(114-v)*4.6,X=k=>fx(k)+4,line=(D,c)=>{const P=D.map((r,k)=>[X(k),Y(r[5]),r]).filter(q=>q[2][5]);return`<path d="${P.map((q,i)=>(i?'L':'M')+f1(q[0])+' '+f1(q[1])).join('')}" fill="none" stroke="${c}" stroke-width="2.4"/>`+P.map(q=>`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="5" fill="${c}" stroke="#0007"/>`).join('')};
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false">${[90,100,110].map(v=>`<path d="M28 ${f1(Y(v))}H352" class="g"/><text x="24" y="${f1(Y(v)+4)}" text-anchor="end" class="k">${v}</text>`).join('')}<text x="2" y="10" class="k">pm</text>${line(FB.A,FC.A)}${line(FB.L,FC.L)}${FB.L.map((r,k)=>`<text x="${f1(X(k))}" y="172" text-anchor="middle" class="k" style="${wt};font-size:11px">${r[0]}</text><text x="${f1(X(k))}" y="188" text-anchor="middle" class="k" style="font-size:11px">${FB.A[k][0]}</text>`).join('')}`,
  {note:tr('Radius of the ions with charge 3+. Blue: lanthanides, orange: actinides, which shrink in the same way; where a dot is missing, there is no value.'),
   alt:tr('Radius of the ions with charge 3+, in pm.')+' '+['L','A'].map(d=>FB[d].filter(r=>r[5]).map(r=>`${r[0]} ${A.num(r[5])}`).join('; ')).join('; ')+'.'});
}
function fgrid(v,set){
  const D=FB[v],Y=q=>172-(q-1)*24;
  return out(`viewBox="0 0 354 188" aria-hidden="true" focusable="false">${[2,3,4,5,6,7].map(q=>`<path d="M26 ${Y(q)}H352" class="g"/><text x="21" y="${Y(q)+4}" text-anchor="end" class="k" style="${wt}">+${q}</text>`).join('')}${D.map((r,k)=>[...r[3]].map(q=>{const c=r[4].includes(q);return`<circle cx="${f1(fx(k)+4)}" cy="${Y(+q)}" r="${c?7.5:4.5}" fill="${c?FC[v]:'none'}" stroke="${c?'#0007':'var(--ink)'}" stroke-width="${c?1:1.6}"/>`}).join('')+`<text x="${f1(fx(k)+4)}" y="184" text-anchor="middle" class="k" style="${wt};font-size:12px">${r[0]}</text>`).join('')}`,
  {grp:D.map(r=>r[0]),...frow(v,set),note:tr('Large dots: common states, small rings: rarer ones.'),alt:tr('Oxidation states; the common ones first')+': '+D.map(r=>{const o=[...r[3]].filter(q=>!r[4].includes(q));return`${r[0]} ${[...r[4]].map(q=>'+'+q).join(', ')}${o.length?` (${o.map(q=>'+'+q).join(', ')})`:''}`}).join('; ')+'.'});
}
const fstates=()=>fgrid(fsl,k=>{fsl=k}),astates=()=>fgrid(fsa,k=>{fsa=k});
function fvol(){
  const Y=v=>164-(v-10)*7.6,X=k=>fx(k)+4,line=(D,c)=>{const P=D.map((r,k)=>[X(k),Y(r[6]),r]).filter(q=>q[2][6]);return`<path d="${P.map((q,i)=>(i?'L':'M')+f1(q[0])+' '+f1(q[1])).join('')}" fill="none" stroke="${c}" stroke-width="2.4"/>`+P.map(q=>`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="5" fill="${c}" stroke="#0007"/>`).join('')},t=(k,v,s,d=-10,e=0)=>`<text x="${f1(X(k)+e)}" y="${f1(Y(v)+d)}" text-anchor="middle" class="k" style="${wt}">${s}</text>`;
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${[10,15,20,25].map(v=>`<path d="M28 ${f1(Y(v))}H352" class="g"/><text x="24" y="${f1(Y(v)+4)}" text-anchor="end" class="k">${v}</text>`).join('')}<text x="2" y="10" class="k">cm³/mol</text>${line(FB.L,FC.L)}${line(FB.A,FC.A)}${t(6,28.98,'Eu')}${t(13,25.08,'Yb')}${t(5,12.31,'Pu',18)}${t(6,17.78,'Am',17,12)}${t(10,28.51,'Es')}${FB.L.map((r,k)=>`<text x="${f1(X(k))}" y="183" text-anchor="middle" class="k" style="${wt};font-size:11px">${r[0]}</text><text x="${f1(X(k))}" y="198" text-anchor="middle" class="k" style="font-size:11px">${FB.A[k][0]}</text>`).join('')}`,
  {note:tr('Volume of one mole of the metal. Blue: lanthanides, orange: actinides. The peaks are metals that give only two electrons to the bond. The heaviest actinides have never been weighed.'),
   alt:tr('Volume of one mole of the metal, in cm³.')+' '+['L','A'].map(d=>FB[d].filter(r=>r[6]).map(r=>`${r[0]} ${A.num(r[6].toFixed(1))}`).join('; ')).join('; ')+'.'});
}
const YR=31557600,FT=[[86400/YR,'1 day'],[1,'1 year'],[1e3,'1000 years'],[1e6,'1 million years'],[1e9,'1 billion years']];
function flife(){
  const X=y=>34+(Math.log10(y)+4.2)*21,y=k=>12+k*13.6,E=X(4.54e9);
  return out(`viewBox="0 0 354 250" aria-hidden="true" focusable="false">${FT.map(([v,t],i)=>`<path d="M${f1(X(v))} 4V216" class="g"/><text x="${f1(X(v))}" y="${i%2?244:230}" text-anchor="middle" class="k" style="font-size:11px">${tr(t)}</text>`).join('')}<path d="M${f1(E)} 4V216" stroke="#15803d" stroke-width="2" stroke-dasharray="5 4"/>${FB.A.map((r,k)=>{const v=r[7]/YR;return`<text x="28" y="${f1(y(k)+4)}" text-anchor="end" class="k" style="${wt};font-size:11px">${r[0]}</text><rect x="34" y="${f1(y(k)-4.5)}" width="${f1(Math.max(2,X(v)-34))}" height="9" rx="2" fill="${v>1e9*.7&&/^(Th|U)$/.test(r[0])?'#6cc086':FC.A}"/>`}).join('')}`,
  {grp:FB.A.map(r=>r[0]),note:tr('Half-life of the longest-lived isotope of each; every line is a thousand times more than the one before, except the first. Dashed: the age of the Earth. Green: much of it is left from before the Earth formed.'),
   alt:tr('Half-life of the longest-lived isotope, in years.')+' '+FB.A.map(r=>`${r[0]} ${(r[7]/YR).toExponential(1).replace('e+','·10^').replace('e-','·10^−')}`).join('; ')+'.'});
}
// ----- the older Core tours on atom and bond: the gold foil, formulas from charges, shared pairs, a slipping layer, diamond and graphite
let foi='nuc',neu='AlO',mul='O2',sli='ion';
// paths of alpha particles past a small heavy charge: a numerical orbit, in the units of the drawing
function apath(b){let x=-190,y=b,u=1,v=0,p=[[x,y]];for(let i=0;i<9000&&x>=-190&&x<=168&&Math.abs(y)<=88;i++){const r=Math.hypot(x,y),k=2.2/(r*r*r);u+=k*x*.1;v+=k*y*.1;x+=u*.1;y+=v*.1;if(i%30===0)p.push([x,y])}p.push([x,y]);return p}
function foil(){
  const nuc=foi==='nuc',B=nuc?[-72,-54,-36,-20,-9,1,14,34,54,72]:[-72,-54,-36,-18,0,18,36,54,72],E=[[118,42],[150,132],[232,50],[214,140],[128,92],[246,104]],back=p=>p[p.length-1][0]<0;
  const L=B.map(b=>{const p=nuc?apath(b):[[-177,b],[177,b]],q=p.map(([x,y])=>[Math.max(4,Math.min(346,177+x)),92+y]),e=q[q.length-1],z=q[Math.max(0,q.length-3)],g=Math.atan2(e[1]-z[1],e[0]-z[0])*180/Math.PI,c=nuc&&back(p)?'#dc2626':'#d97706';return`<path d="${q.map((m,i)=>(i?'L':'M')+f1(m[0])+' '+f1(m[1])).join('')}" fill="none" stroke="${c}" stroke-width="2"/><path d="M0 0l-9 -4.5v9Z" transform="translate(${f1(e[0])} ${f1(e[1])}) rotate(${f1(g)})" fill="${c}"/>`}).join('');
  return out(`viewBox="0 0 354 186" aria-hidden="true" focusable="false"><circle cx="177" cy="92" r="84" fill="${nuc?'none':'#ffd9c2'}" stroke="var(--mute)" stroke-width="1.6"${nuc?' stroke-dasharray="4 4"':''}/>${L}${E.map(([x,y])=>dot(x,y,EA,4.5)).join('')}${nuc?'<circle cx="177" cy="92" r="6" fill="#dc2626" stroke="#fff"/>':''}`,
  {opts:[['pud',tr('Thomson: a pudding'),'',!nuc],['nuc',tr('Rutherford: a nucleus'),'',nuc]],set:k=>{foi=k},
   note:tr(nuc?'The positive charge sits in one point: near it the particles are deflected, and one is thrown back. The nucleus is drawn roughly a thousand times too large, so in reality this happens very rarely.':'The positive charge is spread thinly over the whole atom. It could hardly deflect the fast particles: all would fly straight on.')+' '+tr('Orange: alpha particles, blue: electrons.'),
   alt:tr(nuc?'The positive charge sits in one point: near it the particles are deflected, and one is thrown back. The nucleus is drawn roughly a thousand times too large, so in reality this happens very rarely.':'The positive charge is spread thinly over the whole atom. It could hardly deflect the fast particles: all would fly straight on.')});
}
// [formula, positive ion, its charge, how many, negative ion, its charge, how many]
const NU={NaCl:['NaCl','Na⁺',1,1,'Cl⁻',1,1],CaCl:['CaCl₂','Ca²⁺',2,1,'Cl⁻',1,2],NaO:['Na₂O','Na⁺',1,2,'O²⁻',2,1],AlO:['Al₂O₃','Al³⁺',3,2,'O²⁻',2,3]};
function neutral(){
  const[fo,p,pc,pn,q,qc,qn]=NU[neu],n=pc*pn,U=48,x0=177-n*U/2,row=(y,t,c,k,col,s)=>Array.from({length:k},(_,i)=>{const x=x0+i*c*U;return`<rect x="${x+2}" y="${y}" width="${c*U-4}" height="46" rx="7" fill="${col}" stroke="#0007"/><text x="${x+c*U/2}" y="${y+20}" text-anchor="middle" style="${wt};font-size:15px;fill:#111">${t}</text><text x="${x+c*U/2}" y="${y+38}" text-anchor="middle" style="${wt};font-size:14px;fill:#111">${Array(c).fill(s).join(' ')}</text>`}).join('');
  const say=`${pn} × (+${pc}) + ${qn} × (−${qc}) = 0`;
  return out(`viewBox="0 0 354 152" aria-hidden="true" focusable="false">${row(6,p,pc,pn,'#ffc9a3','+')}${row(56,q,qc,qn,'#a9c6ff','−')}${ttl(177,126,fo,18)}${ttl(177,146,say,13)}`,
  {opts:Object.entries(NU).map(([k,v])=>[k,v[0],'',k===neu]),set:k=>{neu=k},note:tr('The width of a block is the charge of the ion. The formula is right when both rows are equally long.'),alt:`${fo}: ${pn} ${p}, ${qn} ${q}. ${say}`});
}
// [atoms: symbol, lone pairs as angles], pairs shared between neighbours
const MU={O2:['O₂',[['O',[125,235]],['O',[55,305]]],2,'Two shared pairs: a double bond.'],N2:['N₂',[['N',[180]],['N',[0]]],3,'Three shared pairs: a triple bond.'],CO2:['CO₂',[['O',[125,235]],['C',[]],['O',[55,305]]],2,'Carbon shares two pairs with each oxygen atom: two double bonds.']};
function multi(){
  const[fo,at,n,note]=MU[mul],D=78,x0=177-(at.length-1)*D/2,r=52,e=(x,y)=>dot(x,y,EA,5),col={O:'#ff9d8f',N:'#a9c6ff',C:'#c3c8d0'};let g='';
  at.forEach(([s],i)=>{g+=`<circle cx="${x0+i*D}" cy="66" r="${r}" fill="${col[s]}" fill-opacity=".3" stroke="var(--mute)" stroke-width="1.6"/>`});
  at.forEach(([s,L],i)=>{const X=x0+i*D;g+=`<circle cx="${X}" cy="66" r="17" fill="${col[s]}" stroke="#0007"/><text x="${X}" y="71" text-anchor="middle" style="${wt};font-size:15px;fill:#111">${s}</text>`+L.map(a=>{const q=a*Math.PI/180,c=Math.cos(q),d=Math.sin(q),m=X+c*38,h=66+d*38;return e(m-d*7,h+c*7)+e(m+d*7,h-c*7)}).join('');
    if(i)for(let k=0;k<n;k++){const y=66+(k-(n-1)/2)*16,m=X-D/2;g+=e(m-6,y)+e(m+6,y)}});
  return out(`viewBox="0 0 354 146" aria-hidden="true" focusable="false">${g}${ttl(177,141,at.map(a=>a[0]).join(n===3?'≡':'='),17)}`,
  {opts:Object.entries(MU).map(([k,v])=>[k,v[0],'',k===mul]),set:k=>{mul=k},note:tr(note)+' '+tr('Count the dots inside any one circle: there are eight. The shared ones count for both atoms.'),alt:`${fo}. `+tr(note)+' '+tr('Count the dots inside any one circle: there are eight. The shared ones count for both atoms.')});
}
function slip(){
  const ion=sli==='ion',S=27,R=12,cell=(x0,sh)=>{let g='';for(let r=0;r<4;r++)for(let c=0;c<5;c++){const up=r<2,x=x0+16+c*S+(up?sh:0),y=(ion&&sh&&up?18:34)+r*S,pos=!ion||(r+c)%2===0;g+=`<circle cx="${x}" cy="${y}" r="${R}" fill="${pos?'#ffc9a3':'#a9c6ff'}" stroke="#0007"/><text x="${x}" y="${y+5.5}" text-anchor="middle" style="${wt};font-size:16px;fill:#111">${pos?'+':'−'}</text>`}
    if(!ion)for(let r=0;r<5;r++)for(let c=0;c<5;c++)g+=dot(x0+9+c*S+(r*13+c*7)%15+(r<2?sh:0),20+r*S-(r+c*2)%4,EA,3);return g};
  return out(`viewBox="0 0 354 176" aria-hidden="true" focusable="false">${ion?'':`<rect x="1" y="12" width="140" height="124" rx="10" fill="#dbe8ff"/><path d="M212 15H347V75H320V133H185V75H212Z" fill="#dbe8ff" stroke="#dbe8ff" stroke-width="6" stroke-linejoin="round"/>`}${cell(2,0)}${cell(182,S)}${ion?`<path d="M176 71l14 -5 16 9 18 -9 18 9 18 -9 18 9 18 -9 18 8 24 -6" fill="none" stroke="#dc2626" stroke-width="2.4"/>`:''}
  <path d="M148 58h14" stroke="#15803d" stroke-width="3"/><path d="M172 58l-10 -6v12Z" fill="#15803d"/>${sub(76,170,tr('before'))}${sub(266,170,tr('after the blow'))}`,
  {opts:[['ion',tr('ionic crystal'),'',ion],['met',tr('metal'),'',!ion]],set:k=>{sli=k},
   note:tr(ion?'After a small shift like charges face each other. They repel, and the crystal splits.':'The layers slide, but the shared electrons, the blue dots, still hold them together: the metal bends.'),
   alt:tr(ion?'After a small shift like charges face each other. They repel, and the crystal splits.':'The layers slide, but the shared electrons, the blue dots, still hold them together: the metal bends.')});
}
// both drawn from the real distances (154 pm in diamond, 142 pm in a layer of graphite, 335 pm between layers), on one scale
function dgraph(){
  const K=22,ro=(p,a,t)=>{const[x,y,z]=p,c=Math.cos(a),s=Math.sin(a),X=x*c-y*s,Y=x*s+y*c;return[X*K,-(z*Math.cos(t)+Y*Math.sin(t))*K,Y*Math.cos(t)-z*Math.sin(t)]},len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
  const pic=(P,d,ox,oy,a,t,hot,r)=>{const Q=P.map(p=>ro(p,a,t)),I=[];P.forEach((p,i)=>P.forEach((q,j)=>{if(j>i&&Math.abs(len(p,q)-d)<.05){const h=hot===i||hot===j;I.push([(Q[i][2]+Q[j][2])/2+.01,`<path d="M${f1(ox+Q[i][0])} ${f1(oy+Q[i][1])}L${f1(ox+Q[j][0])} ${f1(oy+Q[j][1])}" stroke="${h?'#d97706':'#7d8896'}" stroke-width="${h?4:2.6}"/>`])}}));
    P.forEach((p,i)=>{const n=hot===i||Math.abs(len(p,P[hot])-d)<.05;I.push([Q[i][2],`<circle cx="${f1(ox+Q[i][0])}" cy="${f1(oy+Q[i][1])}" r="${hot===i?r+2:r}" fill="${hot===i?'#f0a02c':n?'#ffd08a':'#c3c8d0'}" stroke="#0008"/>`])});return I.sort((u,v)=>v[0]-u[0]).map(x=>x[1]).join('')};
  const l=1.54,h=l/3,w=l*Math.sqrt(8)/3,D=[[0,0,0],[0,0,l]],tri=(o,z,f)=>[0,1,2].map(k=>{const g=f+k*2*Math.PI/3;return[o[0]+w*Math.cos(g),o[1]+w*Math.sin(g),o[2]+z]});
  const N=tri([0,0,0],-h,0);D.push(...N,...tri([0,0,l],h,Math.PI/3));for(const n of N){D.push([n[0],n[1],n[2]-l]);for(const k of[0,1,2]){const g=Math.PI/3+k*2*Math.PI/3,q=[n[0]+w*Math.cos(g),n[1]+w*Math.sin(g),n[2]+h];if(len(q,[0,0,0])>.1)D.push(q)}}
  const c=1.42,G=[],s3=Math.sqrt(3);for(const[z,o]of[[3.35,0],[0,c],[-3.35,0]])for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(const u of[0,c]){const y=1.5*c*i+u*(1)-0,x=s3*c*(j+(i%2?.5:0));const p=[x,y-c/2+o*1,z];if(Math.hypot(p[0],p[1]-o)<3.9)G.push(p)}
  let hot=0,best=9;G.forEach((p,i)=>{const k=G.filter(q=>Math.abs(len(p,q)-c)<.05).length,m=Math.hypot(p[0],p[1])+Math.abs(p[2])*3+(3-k)*5;if(m<best){best=m;hot=i}});
  return out(`viewBox="0 0 354 226" aria-hidden="true" focusable="false">${pic(D,l,78,108,.35,.22,0,7)}${pic(G,c,262,104,.2,.27,hot,5)}${ttl(78,220,tr('diamond'))}${ttl(262,220,tr('graphite'))}`,
  {note:tr('In both, one atom and its neighbours are coloured: four in diamond, three in graphite. Between the layers of graphite there are no bonds, only a weak attraction. Both are drawn on the same scale.'),
   alt:tr('Two pieces of crystal. In diamond each atom is bound to four neighbours in all directions. In graphite the atoms form three separate flat layers of hexagons, each atom bound to three neighbours.')});
}
// ----- the older Core tours on reactions
let bok='H2O',prt='HCl',phs='lemon',znc='a',coa='Zn';
const ATC={H:'#e9edf2',O:'#ff9d8f',S:'#ffe27a',N:'#a9c6ff',Cl:'#a8e6a1'},atm=(x,y,r,s,c)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c||ATC[s]}" stroke="#0007"/><text x="${f1(x)}" y="${f1(y+r*.32)}" text-anchor="middle" style="${wt};font-size:${f1(r*.95)}px;fill:#111">${s}</text>`;
const ox=n=>n>0?'+'+n:n<0?'−'+-n:'0';
// atoms in a row: [symbol, outer electrons it brings, lone pairs, electrons counted for it on its left and on its right side]
const BOK={H2O:['H₂O',[['H',1,0,0,0],['O',6,2,2,2],['H',1,0,0,0]],'Oxygen pulls harder than hydrogen, so both electrons of each bond count for oxygen.'],
  SO2:['SO₂',[['O',6,2,0,4],['S',6,1,0,0],['O',6,2,4,0]],'Oxygen pulls harder than sulfur, so all the shared electrons count for the two oxygen atoms.'],
  H2O2:['H₂O₂',[['H',1,0,0,0],['O',6,2,2,1],['O',6,2,1,2],['H',1,0,0,0]],'Between the two oxygen atoms neither pulls harder: each counts one electron of that bond, so oxygen is only −1.']};
const bokN=([,b,l,p,q])=>[b,2*l+p+q];
function pairs(){
  const[,at,note]=BOK[bok],D=at.length>3?90:104,x0=177-(at.length-1)*D/2,e=(x,y)=>dot(x,y,EA,4.5);
  const side=(x,n,d)=>n===1?e(x+d*31,62):n===2?e(x+d*31,55)+e(x+d*31,69):n===4?[42,54,70,82].map(y=>e(x+d*(y===54||y===70?33:27),y)).join(''):'';
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${at.map((a,i)=>{const x=x0+i*D,[b,n]=bokN(a);return`<circle cx="${x}" cy="62" r="${a[0]==='H'?24:44}" fill="${ATC[a[0]]}" fill-opacity=".3" stroke="var(--mute)" stroke-dasharray="4 4"/>${atm(x,62,17,a[0])}${a[2]>0?e(x-6,30)+e(x+6,30):''}${a[2]>1?e(x-6,94)+e(x+6,94):''}${side(x,a[3],-1)}${side(x,a[4],1)}${sub(x,128,`${b} → ${n}`)}${ttl(x,155,ox(b-n),20)}`}).join('')}`,
  {opts:Object.entries(BOK).map(([k,v])=>[k,v[0],'',k===bok]),set:k=>{bok=k},
   note:tr(note)+' '+tr('Under each atom: how many outer electrons it brought, how many are counted for it, and the oxidation state, which is the difference.'),
   alt:`${BOK[bok][0]}: `+at.map(a=>{const[b,n]=bokN(a);return`${a[0]} ${b} → ${n}, ${ox(b-n)}`}).join('; ')+'. '+tr(note)});
}
// a central atom with hydrogens at the given angles; the one that moves is red
const mol=(x,y,s,R,hs,red)=>hs.map((a,i)=>{const q=a*Math.PI/180;return atm(x+(R+9)*Math.cos(q),y+(R+9)*Math.sin(q),12,'H',i===red?'#ff6b6b':'')}).join('')+atm(x,y,R,s);
function proton(){
  const A=prt==='HCl',X=98,Y=262,ar=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.6" marker-end="url(#prA)"/>`;
  return out(`viewBox="0 0 354 252" aria-hidden="true" focusable="false"><defs><marker id="prA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#dc2626"/></marker></defs>
  ${A?mol(X,56,'Cl',26,[0],0):mol(X,56,'O',22,[0,115],0)}${A?mol(Y,56,'O',22,[60,-60]):mol(Y,56,'N',22,[70,0,-70])}${ar(`M${X+48} 44Q190 14 ${Y-26} 44`,'#dc2626')}
  ${sub(X,108,(A?'HCl':'H₂O')+': '+tr('gives H⁺'))}${sub(Y,108,(A?'H₂O':'NH₃')+': '+tr('takes H⁺'))}
  <text x="177" y="142" text-anchor="middle" style="font-size:24px;fill:var(--ink)">${A?'↓':'⇅'}</text>
  ${A?mol(X,186,'Cl',26,[]):mol(X,186,'O',22,[115])}${A?mol(Y,186,'O',22,[60,-60,180],2):mol(Y,186,'N',22,[70,0,-70,180],3)}
  ${ttl(X,244,A?'Cl⁻':'OH⁻',15)}${ttl(Y,244,A?'H₃O⁺':'NH₄⁺',15)}`,
  {opts:[['HCl','HCl + H₂O','',A],['NH3','NH₃ + H₂O','',!A]],set:k=>{prt=k},
   note:tr(A?'The red hydrogen leaves its electron behind and goes over as H⁺, a bare proton. Hydrogen chloride is the acid; water takes the proton, so here it acts as a base.':'Now water is the one that gives the proton, and ammonia, the base, takes it. The double arrow says that it also goes back: at any moment only a small part of the ammonia is NH₄⁺.'),
   alt:tr(A?'Hydrogen chloride hands a proton to water. Chloride and H₃O⁺ are left.':'Water hands a proton to ammonia. OH⁻ and NH₄⁺ are left.')});
}
// typical pH values, rounded: sources in about.js
const PH=[['lemon','lemon juice',2],['vinegar','vinegar',3],['coffee','coffee',5],['water','pure water',7],['sea','sea water',8],['ammonia','household ammonia',11]];
function phscale(){
  const X=p=>15+p*23.1,c=p=>`hsl(${[0,8,16,26,38,50,75,125,165,190,210,225,245,262,275][p]} 78% 58%)`,[,n,v]=PH.find(p=>p[0]===phs),s=7-v,fac=Math.abs(s),big=String(10**fac).replace(/(?=(...)+$)/g,(m,_,i)=>i?'\u00a0':'');
  const say=s>0?tr('about {0} times as many H₃O⁺ ions as in pure water',big):s<0?tr('about {0} times fewer H₃O⁺ ions than in pure water',big):tr('neutral: as many H₃O⁺ as OH⁻ ions');
  return out(`viewBox="0 0 354 158" aria-hidden="true" focusable="false">${Array.from({length:15},(_,p)=>`<rect x="${f1(X(p)-11)}" y="44" width="22" height="30" rx="3" fill="${c(p)}" stroke="#0005"/><text x="${f1(X(p))}" y="64" text-anchor="middle" style="${wt};font-size:12.5px;fill:#111">${p}</text>`).join('')}
  ${ttl(Math.max(60,Math.min(294,X(v))),14,tr(n),14)}<path d="M${f1(X(v)-7)} 22h14l-7 13Z" fill="var(--ink)"/>${PH.filter(p=>p[0]!==phs).map(p=>`<circle cx="${f1(X(p[2]))}" cy="36" r="3" fill="var(--mute)"/>`).join('')}
  ${Array.from({length:fac},(_,i)=>{const a=X(7)-Math.sign(s)*i*23.1,b=a-Math.sign(s)*23.1;return`<path d="M${f1(a)} 80Q${f1((a+b)/2)} 97 ${f1(b)} 80" fill="none" stroke="var(--ink)" stroke-width="1.8"/><text x="${f1((a+b)/2)}" y="104" text-anchor="middle" class="k" style="font-size:10.5px">${s>0?'×10':'÷10'}</text>`}).join('')}
  ${s?ttl(177,130,(s>0?'× ':'÷ ')+big,17):''}${sub(177,s?150:128,s?tr('H₃O⁺ ions, compared with pure water'):say)}`,
  {opts:PH.map(p=>[p[0],tr(p[1]),'',p[0]===phs]),set:k=>{phs=k},
   note:tr('Typical values, rounded; they vary from sample to sample. One step on the scale is a factor of ten.'),
   alt:tr(n)+`: pH ${v}, `+say+'.'});
}
function zincstrip(){
  const m=znc,B=(body)=>`<path d="M82 40V176a12 12 0 0 0 12 12H260a12 12 0 0 0 12 -12V40" fill="none" stroke="var(--mute)" stroke-width="3"/>${body}`;
  const liq=c=>`<path d="M84 66H270V176a10 10 0 0 1 -10 10H94a10 10 0 0 1 -10 -10Z" fill="${c}"/>`,strip='<rect x="156" y="12" width="42" height="150" rx="3" fill="#b9c0c9" stroke="#0006"/>';
  const lump='M150 66q-7 6 -2 13q-7 7 -1 14q-6 8 0 15q-7 8 0 16q-6 7 0 14q-5 9 1 15q0 14 14 13q15 6 29 1q15 -1 14 -14q6 -7 1 -15q6 -8 0 -15q6 -8 0 -16q6 -7 0 -15q6 -8 -2 -13q5 -7 -3 -13Z';
  const ion=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}" stroke="#0007"/><text x="${x}" y="${y+5}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${t}</text>`,ar=d=>`<path d="${d}" fill="none" stroke="#111" stroke-width="2.4" marker-end="url(#znA)"/>`;
  const zoom=()=>`<defs><marker id="znA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#111"/></marker></defs><rect x="4" y="12" width="150" height="176" fill="#cfd5dc"/><rect x="154" y="12" width="196" height="176" fill="#9fd0f5"/>
   ${[36,76,116].flatMap(x=>[36,76,164].map(y=>[x,y])).map(([x,y])=>ion(x,y,'Zn','#aab2bd')).join('')}${ion(212,50,'Zn²⁺','#d6dbe1')}${ar('M137 50H190')}${dot(60,120,EA,5)}${dot(76,120,EA,5)}<text x="92" y="125" style="${wt};font-size:13px;fill:#111">2 e⁻</text>
   <path d="M122 120H168" stroke="${EA}" stroke-width="2.4"/><path d="M178 120l-11 -6v12Z" fill="${EA}"/>${ion(198,120,'Cu','#d98a5b')}${ion(304,120,'Cu²⁺','#4f9fe0')}${ar('M284 120H220')}<text x="79" y="206" text-anchor="middle" class="k">${tr('zinc strip')}</text><text x="252" y="206" text-anchor="middle" class="k">${tr('solution')}</text>`;
  return out(`viewBox="0 0 354 212" aria-hidden="true" focusable="false">${m==='e'?zoom():B(liq(m==='a'?'#5fb0ee':'#cfe8fa')+strip+(m==='b'?`<path d="${lump}" fill="#a5512c" stroke="#0005"/>`:'')+`<text x="210" y="34" class="k" style="${wt}">Zn</text><text x="177" y="206" text-anchor="middle" class="k">${m==='a'?'Cu²⁺, SO₄²⁻':'Zn²⁺, SO₄²⁻'}</text>`)}`,
  {opts:[['a',tr('at the start'),'',m==='a'],['b',tr('later'),'',m==='b'],['e',tr('electrons'),'',m==='e']],set:k=>{znc=k},
   note:tr({a:'A grey strip of zinc in a blue solution of copper(II) sulfate. The blue comes from the copper ions.',b:'Red-brown copper covers the zinc, and the blue has faded: zinc ions, which are colourless, have taken the place of the copper ions.',e:'A zinc atom leaves the metal as Zn²⁺ and leaves two electrons behind. They go through the metal to a copper ion on the surface, which becomes a copper atom.'}[m]),
   alt:tr({a:'At the start: grey zinc strip, blue solution with copper ions.',b:'Later: the strip is covered with red-brown copper, the solution is pale and holds zinc ions.',e:'At the surface of the zinc: Zn²⁺ goes into the solution, two electrons go to Cu²⁺, and copper settles.'}[m])});
}
function scratch(){
  const Z=coa==='Zn',cc=Z?'#aebccb':'#e3e1da',coat=(x,w)=>`<rect x="${x}" y="92" width="${w}" height="20" fill="${cc}" stroke="#0006"/>`,ion=(x,y,t,c)=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="#0007"/><text x="${x}" y="${y+4.5}" text-anchor="middle" style="${wt};font-size:11.5px;fill:#111">${t}</text>`;
  const ea=(d,h)=>`<path d="${d}" fill="none" stroke="${EA}" stroke-width="2.6"/><path d="${h}" fill="${EA}"/>`;
  return out(`viewBox="0 38 354 142" aria-hidden="true" focusable="false"><path d="M92 92C96 34 258 34 262 92L${Z?'236 92L214 112H140L118 92':'206 92V112H148V92'}Z" fill="#a9d5f7"/>
  ${Z?'<path d="M2 112H352V178H2Z" fill="#8b929c" stroke="#0006"/>':'<path d="M2 112H146C150 142 204 142 208 112H352V178H2Z" fill="#8b929c" stroke="#0006"/><path d="M147 113C151 141 203 141 207 113Z" fill="#a9d5f7"/>'}
  ${Z?`<path d="M2 92H118C128 94 134 102 140 112H2Z" fill="${cc}" stroke="#0006"/><path d="M352 92H236C226 94 220 102 214 112H352Z" fill="${cc}" stroke="#0006"/>`:coat(2,146)+coat(206,146)}
  ${Z?ion(132,74,'Zn²⁺','#d6dbe1')+ion(222,74,'Zn²⁺','#d6dbe1'):ion(177,106,'Fe²⁺','#c9ced6')+ion(212,72,'Fe²⁺','#c9ced6')}<text x="${Z?177:138}" y="${Z?66:78}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">O₂</text>
  ${Z?ea('M104 104Q112 146 160 130','M171 125l-12 -2 5 11Z')+`<text x="100" y="150" text-anchor="end" style="${wt};font-size:13px;fill:#fff">e⁻</text>`:ea('M146 146Q112 146 108 116','M107 105l-6 12h12Z')+`<text x="106" y="150" text-anchor="end" style="${wt};font-size:13px;fill:#fff">e⁻</text>`}
  <text x="12" y="107" style="${wt};font-size:13px;fill:#111">${tr(Z?'zinc':'tin')}</text><text x="12" y="168" style="${wt};font-size:13px;fill:#fff">${tr('iron')}</text><text x="272" y="60" class="k">${tr('water')}</text>`,
  {opts:[['Zn',tr('zinc on iron'),'',Z],['Sn',tr('tin on iron'),'',!Z]],set:k=>{coa=k},
   note:tr(Z?'A scratch, with a drop of water on it. Zinc dissolves and gives its electrons to the iron; there the oxygen in the water takes them up. The iron stays intact.':'The same scratch in a tin coating. Now iron is the one that dissolves; its electrons go to the tin, where oxygen takes them up. The iron is eaten away under the scratch.'),
   alt:tr(Z?'Zinc coating with a scratch: Zn²⁺ goes into the water, the iron is intact.':'Tin coating with a scratch: Fe²⁺ goes into the water, a pit forms in the iron.')});
}
// ----- a galvanic cell. [anode, its ion, electrons], [cathode, its ion, electrons], volts from the potentials of the page
let gcl='ZnCu';
const GALV={ZnCu:[['Zn','Zn²⁺','2 ','#b9c0c9','#e3edf5'],['Cu','Cu²⁺','2 ','#c8703f','#5fb0ee'],1.10],CuAg:[['Cu','Cu²⁺','2 ','#c8703f','#5fb0ee'],['Ag','Ag⁺','','#e4e7ec','#e3edf5'],.46]};
function gcell(){
  const[a,c,v]=GALV[gcl],V=A.num(v.toFixed(2))+' V',half=(x,[s,ion,,m,liq])=>`<path d="M${x+2} 118H${x+128}V190a10 10 0 0 1 -10 10H${x+12}a10 10 0 0 1 -10 -10Z" fill="${liq}"/><path d="M${x} 100V190a12 12 0 0 0 12 12H${x+118}a12 12 0 0 0 12 -12V100" fill="none" stroke="var(--mute)" stroke-width="3"/>`;
  const el=(x,[s,,,m])=>`<rect x="${x}" y="58" width="30" height="122" rx="3" fill="${m}" stroke="#0006"/><text x="${x+15}" y="80" text-anchor="middle" style="${wt};font-size:14px;fill:#111">${s}</text>`,io=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${t}</text>`,ar=(d,k)=>`<path d="${d}" fill="none" stroke="${k||'#111'}" stroke-width="2.2" marker-end="url(#${k?'gcE':'gcA'})"/>`;
  const mk=(i,k)=>`<marker id="${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${k}"/></marker>`;
  return out(`viewBox="0 0 354 252" aria-hidden="true" focusable="false"><defs>${mk('gcA','#111')}${mk('gcE','#3b82f6')}</defs>${half(10,a)}${half(214,c)}
  <path d="M116 176V104a16 16 0 0 1 16 -16H222a16 16 0 0 1 16 16V176" fill="none" stroke="var(--mute)" stroke-width="18"/><path d="M116 176V104a16 16 0 0 1 16 -16H222a16 16 0 0 1 16 16V176" fill="none" stroke="#fdf3d8" stroke-width="14"/>
  ${el(36,a)}${el(288,c)}<path d="M51 58V24H140M214 24H303V58" fill="none" stroke="var(--ink)" stroke-width="2.4"/><circle cx="177" cy="26" r="25" fill="#fff" stroke="var(--ink)" stroke-width="2.4"/><text x="177" y="31" text-anchor="middle" style="${wt};font-size:13.5px;fill:#111">${V}</text><path d="M140 24H152M202 24H214" stroke="var(--ink)" stroke-width="2.4"/>
  ${ar('M66 38H128','#3b82f6')}${ar('M224 38H286','#3b82f6')}<text x="96" y="53" text-anchor="middle" class="k" style="${wt}">e⁻</text><text x="254" y="53" text-anchor="middle" class="k" style="${wt}">e⁻</text>
  ${io(87,152,a[1])}${ar('M67 164H98')}${io(263,152,c[1])}${ar('M284 164H254'.replace('M284 164H254','M254 164H285'))}
  <text x="177" y="93" text-anchor="middle" style="${wt};font-size:11.5px;fill:#111">${tr('salt bridge')}</text>
  ${ttl(75,220,tr('anode')+' (−)',13)}${ttl(279,220,tr('cathode')+' (+)',13)}${sub(75,240,`${a[0]} → ${a[1]} + ${a[2]}e⁻`)}${sub(279,240,`${c[1]} + ${c[2]}e⁻ → ${c[0]}`)}`,
  {opts:[['ZnCu',tr('zinc and copper'),'',gcl==='ZnCu'],['CuAg',tr('copper and silver'),'',gcl==='CuAg']],set:k=>{gcl=k},
   note:tr(gcl==='ZnCu'?'Zinc has the lower potential, so it is the anode: it dissolves, and its electrons go through the wire to the copper, where copper ions take them up. Ions move through the salt bridge.':'Now copper has the lower potential, so copper is the anode and dissolves. The same metal can be either, depending on its partner.')+' '+tr('The voltage is the standard one.'),
   alt:`${a[0]} | ${a[1]} || ${c[1]} | ${c[0]}, ${V}. ${tr('anode')}: ${a[0]}, ${tr('cathode')}: ${c[0]}.`});
}
// ----- the older Core tours on amounts, light, nuclei and the history of the table
let mvo='cond',cus='Cu',hlf=0,dcy='a',avo='two',eka='Si';
// one mole each: name, colour, volume in cm³ from molar mass and density of the page; the gas as an ideal gas at 20 °C and 1 atm
const MOV=[['Fe','iron','#9aa3ae',55.845/7.874],['H2O','water','#8cc8f2',18.015/.998],['Na','sodium','#d9dde3',22.99/.968]],MOG=24055;
// a cube seen from the front and a little from above; (x, y) is the lower left corner of its front, a its edge
const cube=(x,y,a,c,o=1)=>{const d=a*.36,p=(...q)=>'M'+q.map(([u,v])=>`${f1(u)} ${f1(v)}`).join('L')+'Z',P=(q,k)=>`<path d="${p(...q)}" fill="${c}" fill-opacity="${o}" stroke="#0009" stroke-width="${a<20?.7:1.2}"/>${k?`<path d="${p(...q)}" fill="${k}"/>`:''}`;
  return P([[x,y-a],[x+a,y-a],[x+a+d,y-a-d],[x+d,y-a-d]],'#ffffff66')+P([[x+a,y],[x+a+d,y-d],[x+a+d,y-a-d],[x+a,y-a]],'#0000002e')+P([[x,y],[x+a,y],[x+a,y-a],[x,y-a]])};
function molvol(){
  const G=mvo==='gas',k=G?5.2:27,e=v=>Math.cbrt(v),cm=v=>A.num(e(v).toFixed(1))+' cm',vol=v=>A.num(v.toFixed(1))+' cm³';
  const body=G?cube(120,216,e(MOG)*k,'#bfe3c4',.45)+MOV.map(([,n,c,v],i)=>cube(12+i*30,216,e(v)*k,c)).join('')+ttl(196,150,'24 l',20)+sub(196,170,tr('one mole of any gas'))+sub(196,236,tr('edge: {0}',cm(MOG)))+sub(52,236,tr('iron, water, sodium'))
    :MOV.map(([,n,c,v],i)=>{const x=[28,130,246][i];return cube(x,126,e(v)*k,c)+ttl(x+e(v)*k/2+8,150,tr(n),14)+sub(x+e(v)*k/2+8,168,vol(v))+sub(x+e(v)*k/2+8,185,tr('edge: {0}',cm(v)))}).join('')+`<path d="M28 204v8h27v-8" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="62" y="213" class="k">1 cm</text>`;
  return out(`viewBox="0 0 354 ${G?242:220}" aria-hidden="true" focusable="false">${body}`,
  {opts:[['cond',tr('solids and water'),'',!G],['gas',tr('beside a gas'),'',G]],set:k=>{mvo=k},
   note:tr(G?'The same three cubes beside one mole of a gas at 20 °C and normal pressure, all on one scale. The gas fills about a thousand times as much room: its particles are far apart.':'One mole of each, on one scale: the same number of particles, but 56 g of iron, 18 g of water and 23 g of sodium. How much room they need depends on the size of the particles and on how closely they are packed.'),
   alt:MOV.map(([,n,,v])=>`${tr(n)}: ${vol(v)}, ${tr('edge: {0}',cm(v))}`).join('; ')+(G?`; ${tr('one mole of any gas')}: 24 l, ${tr('edge: {0}',cm(MOG))}`:'')+'.'});
}
// what a solution takes out of white light. The band of copper is a sketch: it begins in the orange and grows towards the infrared
function cuband(){
  const C=cus==='Cu',X=w=>10+(w-400)/350*334,ab=w=>C?.96/(1+Math.exp((625-w)/17)):0,ws=Array.from({length:71},(_,i)=>400+i*5);
  const bar=(y,f)=>`<rect x="9" y="${y-1}" width="336" height="28" rx="3" fill="#0b0d12"/>`+ws.slice(0,-1).map(w=>`<rect x="${f1(X(w))}" y="${y}" width="5.2" height="26" fill="${wl(w+2.5)}" fill-opacity="${f1(f(w)*100)}%"/>`).join('');
  return out(`viewBox="0 0 354 214" aria-hidden="true" focusable="false"><text x="10" y="14" class="k">${tr('white light goes in')}</text>${bar(21,()=>1)}
  <rect x="9" y="58" width="336" height="66" rx="8" fill="${C?'#9fd3f6':'#eef4f8'}" stroke="#0005"/><text x="20" y="80" style="${wt};font-size:14px;fill:#111">${C?'Cu²⁺':'Na⁺'}</text>
  ${C?`<path d="M${X(400)} 122${ws.map(w=>`L${f1(X(w))} ${f1(122-ab(w)*56)}`).join('')}V122Z" fill="#0006"/><text x="${X(615)}" y="80" text-anchor="end" style="${wt};font-size:12.5px;fill:#111">${tr('absorbed light')} →</text>`:`<text x="177" y="100" text-anchor="middle" style="${wt};font-size:12.5px;fill:#111">${tr('nothing is absorbed')}</text>`}
  <text x="10" y="144" class="k">${tr('what comes out')}</text>${bar(151,w=>1-ab(w))}${[400,500,600,700].map(w=>`<text x="${f1(Math.max(20,X(w)))}" y="194" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="345" y="194" text-anchor="end" class="k">nm</text>
  <text x="177" y="210" text-anchor="middle" class="k" style="${wt}">${tr(C?'together: blue':'together: colourless')}</text>`,
  {opts:[['Cu',tr('copper(II) ions'),'',C],['Na',tr('sodium ions'),'',!C]],set:k=>{cus=k},
   note:tr(C?'Copper(II) ions take out the red light and part of the orange; the band goes on into the infrared, which we cannot see. What is left looks blue. The curve is a sketch.':'Sodium ions absorb no visible light. All the colours come out again, and together they are white: the solution is colourless.'),
   alt:tr(C?'White light enters a solution of copper(II) ions. Red and part of the orange are missing from the light that comes out.':'White light enters a solution of sodium ions and comes out unchanged.')});
}
// 100 nuclei; when each decays is drawn by lot once, with a fixed seed, so that the picture is the same for everyone
const HLT=(()=>{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<20;i++)r();return Array.from({length:100},()=>-Math.log2(r()))})();
function hundredn(){
  const left=t=>HLT.filter(h=>h>t).length,n=left(hlf);
  return out(`viewBox="0 0 354 204" aria-hidden="true" focusable="false">${HLT.map((h,i)=>{const x=13+i%10*16.4,y=13+Math.floor(i/10)*16.4;return h>hlf?`<circle cx="${f1(x)}" cy="${f1(y)}" r="6.4" fill="#f59f00" stroke="#0006"/>`:`<circle cx="${f1(x)}" cy="${f1(y)}" r="5.8" fill="none" stroke="var(--mute)" stroke-dasharray="2 2"/>`}).join('')}
  ${[0,1,2,3,4].map(t=>{const m=left(t),x=192+t*33,h=m*1.36,ex=100/2**t*1.36;return`<rect x="${x}" y="${f1(161-h)}" width="24" height="${f1(h)}" rx="2" fill="#f59f00" fill-opacity="${t===hlf?1:.35}" stroke="#0005"/><path d="M${x-3} ${f1(161-ex)}h30" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/><text x="${x+12}" y="${f1(161-Math.max(h,ex)-6)}" text-anchor="middle" class="k"${t===hlf?` style="${wt}"`:''}>${m}</text><text x="${x+12}" y="177" text-anchor="middle" class="k"${t===hlf?` style="${wt}"`:''}>${t}</text>`}).join('')}<path d="M186 161H352" stroke="var(--ink)" stroke-width="1.4"/>${sub(269,195,tr('half-lives'))}${sub(87,195,tr('{0} of 100 are left',n))}`,
  {opts:[0,1,2,3,4].map(t=>[t,String(t),'',t===hlf]),set:k=>{hlf=+k},
   note:tr('Choose how many half-lives have passed. The dashed line is exact halving; the bars are one draw by lot. Which nucleus decays next cannot be told. In a small sample chance shows, in a large one the halving is nearly exact.'),
   alt:tr('{0} of 100 are left',n)+'. '+tr('half-lives')+': '+hlf+'. '+tr('Exact halving: {0}.',A.num(String(100/2**hlf)))});
}
// every proton and neutron drawn once, packed in a disc
const PC='#ff8a80',NC='#b9c4d0';
const lot=N=>{let s=N*97+5;const o=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
// the places of the protons are drawn by lot, the same for every nucleus of the same size; hi marks the last one added
const nucl=(cx,cy,p,n,c,r,hi)=>{const o=lot(p+n),P=new Set(o.slice(0,p)),w=o[p-1],d=i=>{const q=c*Math.sqrt(i+.5),a=i*2.39996,h=hi&&i===w;return`<circle cx="${f1(cx+q*Math.cos(a))}" cy="${f1(cy+q*Math.sin(a))}" r="${r}" fill="${P.has(i)?PC:NC}" stroke="${h?'var(--ink)':'#0007'}" stroke-width="${h?3:.6}" data-n="${P.has(i)?'p':'n'}"/>`};return Array.from(o,(_,i)=>i).sort((a,b)=>hi?(a===w)-(b===w):a-b).map(d).join('')};
function decays(){
  const a=dcy==='a',ln=(x,t,p,n)=>ttl(x,168,t,16)+sub(x,187,`${p} p + ${n} n`),ar=(x,w,y=84)=>`<path d="M${x} ${y}h${w-8}" stroke="var(--ink)" stroke-width="2.6"/><path d="M${x+w} ${y}l-11 -6v12Z" fill="var(--ink)"/>`;
  const key=`<circle cx="92" cy="210" r="5.5" fill="${PC}" stroke="#0007"/><text x="102" y="214" class="k">${tr('proton')}</text><circle cx="192" cy="210" r="5.5" fill="${NC}" stroke="#0007"/><text x="202" y="214" class="k">${tr('neutron')}</text>`;
  const body=a?nucl(70,84,92,146,4.1,2.7)+ar(142,24)+nucl(238,84,90,144,4.1,2.7)+`<path d="M298 60l14 -8" stroke="var(--ink)" stroke-width="2"/>`+nucl(328,42,2,2,6,6)+ln(70,'²³⁸U',92,146)+ln(228,'²³⁴Th',90,144)+ln(318,'α',2,2)
    :nucl(66,84,6,8,12,10.5)+ar(130,28)+nucl(222,84,7,7,12,10.5,1)+`<circle cx="318" cy="42" r="6" fill="${EA}" stroke="#0007"/><text x="318" y="28" text-anchor="middle" class="k" style="${wt}">e⁻</text><path d="M272 62L300 50" stroke="var(--ink)" stroke-width="2"/><circle cx="318" cy="112" r="4" fill="none" stroke="var(--ink)" stroke-dasharray="2 2"/><path d="M276 102L302 109" stroke="var(--mute)" stroke-width="2" stroke-dasharray="3 3"/>${sub(306,134,tr('antineutrino'))}`+ln(66,'¹⁴C',6,8)+ln(222,'¹⁴N',7,7);
  return out(`viewBox="0 0 354 222" aria-hidden="true" focusable="false">${body}${key}`,
  {opts:[['a',tr('α decay'),'',a],['b',tr('β⁻ decay'),'',!a]],set:k=>{dcy=k},
   note:tr(a?'Two protons and two neutrons leave together: 238 = 234 + 4 and 92 = 90 + 2. Nothing is lost from the count.':'One neutron has become a proton (thick rim). The count stays 14, but there is one more proton, so it is another element.')+' '+tr('A sketch: every proton and neutron is drawn once.'),
   alt:a?`²³⁸U (92 p, 146 n) → ²³⁴Th (90 p, 144 n) + α (2 p, 2 n)`:`¹⁴C (6 p, 8 n) → ¹⁴N (7 p, 7 n) + e⁻ + ${tr('antineutrino')}`});
}
// equal volumes hold equal numbers of molecules: four in every box
function avogadro(){
  const T=avo==='two',H=(x,y)=>atm(x,y,6.5,'H'),O=(x,y)=>atm(x,y,8.5,'O'),W=(x,y)=>H(x-8,y+6)+H(x+8,y+6)+O(x,y-1),h=T?(x,y)=>H(x-6,y)+H(x+6,y):H,o=T?(x,y)=>O(x-7.5,y)+O(x+7.5,y):O;
  const box=(x,f,c,q)=>`<rect x="${x}" y="30" width="62" height="96" rx="5" fill="${c}" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.4"${q?' stroke-dasharray="4 4"':''}/>${f?[[21,15],[41,37],[21,59],[41,81]].map(([a,b])=>f(x+a,30+b)).join(''):''}`;
  return out(`viewBox="0 0 354 184" aria-hidden="true" focusable="false">${box(2,h,'#dbe4ec')}${box(67,h,'#dbe4ec')}${ttl(139,84,'+',18)}${box(149,o,'#ff9d8f')}${ttl(219,83,'→',17)}${box(228,W,'#8cc8f2')}${box(292,T?W:null,'#8cc8f2',!T)}${T?'':ttl(323,86,'?',24)}
  ${ttl(66,20,tr('hydrogen'),13)}${ttl(180,20,tr('oxygen'),13)}${ttl(291,20,tr('steam'),13)}${sub(66,144,tr('{0} volumes',2))}${sub(180,144,tr('{0} volume',1))}${sub(291,144,tr('{0} volumes',2))}
  ${ttl(177,174,T?'2 H₂ + O₂ → 2 H₂O':tr('only enough for one box'),15)}`,
  {opts:[['one',tr('single atoms'),'',!T],['two',tr('molecules of two'),'',T]],set:k=>{avo=k},
   note:tr(T?'If the particles of hydrogen and oxygen are pairs of atoms, there are enough atoms for two boxes of steam. That is what is measured.':'If the particles of hydrogen and oxygen were single atoms, they would fill only one box with steam. But two are measured.')+' '+tr('In every box there are equally many particles, here four: that is Avogadro’s idea.'),
   alt:tr(T?'Two boxes of H₂ and one box of O₂ give two boxes of H₂O.':'Two boxes of single H atoms and one box of single O atoms give only one box of H₂O; the second stays empty.')});
}
// predictions of 1871 and today's values: source in about.js
const EKA={Si:['Ge',['Si','Sn'],'Prediction for eka-silicon',[['atomic weight','72',72.63],['density','5.5',5.32],['density of its oxide','4.7',4.23],['boiling point of its chloride','<100','87'],['density of its chloride','1.9',1.88]]],
  Al:['Ga',['Al','In'],'Prediction for eka-aluminium',[['atomic weight','68',69.72],['density','6.0',5.91],['melting point','low','29.8'],['formula of its oxide','Ea₂O₃','Ga₂O₃'],['density of its oxide','5.5',5.88]]]};
function ekasil(){
  const[s,nb,,R]=EKA[eka],deg=n=>/point/.test(n)?' °C':'',v=(x,n)=>x==='low'?tr('low'):x[0]==='E'||x[0]==='G'?x:(x[0]==='<'?tr('below {0}',x.slice(1)):A.num(x))+deg(n),row=R.map(([n,p,m])=>[tr(n),v(p,n),v(String(m),n)]);
  const tile=(x,t,q)=>`<rect x="${x}" y="2" width="38" height="34" rx="5" fill="${q?'none':'#dfe5ec'}" stroke="${q?'var(--ink)':'#0004'}"${q?' stroke-dasharray="4 3"':''}/><text x="${x+19}" y="25" text-anchor="middle" style="font-weight:800;font-size:16px;fill:${q?'var(--ink)':'#111'}">${t}</text>`;
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false">${tile(4,nb[0])}${tile(46,'?',1)}${tile(88,nb[1])}${ttl(222,18,tr('his prediction'),12.5)}${sub(222,35,'1871')}${ttl(314,18,s,15)}${sub(314,35,tr('today'))}
  ${row.map((r,i)=>`<rect x="2" y="${44+i*30}" width="350" height="28" rx="5" fill="var(--mute)" fill-opacity="${i%2?.08:.18}"/><text x="8" y="${62.5+i*30}" class="k">${r[0]}</text>${ttl(222,63+i*30,r[1],13.5)}${ttl(314,63+i*30,r[2],13.5)}`).join('')}`,
  {opts:[['Si',tr('eka-silicon'),'',eka==='Si'],['Al',tr('eka-aluminium'),'',eka==='Al']],set:k=>{eka=k},
   note:tr('He worked the values out from the neighbours of the empty place. On the right: today’s values. Densities in g/cm³. Not all his predictions came true; these are the famous ones.'),
   alt:tr(EKA[eka][2])+' → '+s+'. '+row.map(r=>`${r[0]}: ${r[1]} → ${r[2]}`).join('; ')+'.'});
}
// ----- ideas that were wrong for good reasons
let flo='P',neb='He',otb='old';
// one gram-scale example, magnesium: 2.4 g give 4.0 g of powder
function flog(){
  const P=flo==='P',bx=(x,w,c,t,u)=>`<rect x="${x}" y="22" width="${w}" height="46" rx="8" fill="${c}" stroke="#0005"/><text x="${x+w/2}" y="50" text-anchor="middle" style="font-weight:800;font-size:14px;fill:#111">${t}</text>`,ar=(d,c,m='flA')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" marker-end="url(#${m})"/>`;
  const bar=(y,m,t,c,d)=>`<text x="4" y="${y+16}" class="k">${t}</text><rect x="104" y="${y}" width="${f1(m*50)}" height="22" rx="3" fill="${c}"${d?' fill-opacity=".25" stroke="var(--ink)" stroke-dasharray="4 3"':' stroke="#0005"'}/><text x="${f1(110+m*50)}" y="${y+16}" class="k" style="${wt}">${d||A.num(m.toFixed(1))+' g'}</text>`;
  return out(`viewBox="0 0 354 186" aria-hidden="true" focusable="false"><defs><marker id="flA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--ink)"/></marker><marker id="flB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${P?'#d9480f':'#1c7ed6'}"/></marker></defs>
  ${bx(8,96,'#c9d1dc',tr('metal'))}${bx(250,96,'#f4f0e4',tr('powder'))}${ar('M112 45H240','var(--ink)')}
  ${P?ar('M176 40V4','#d9480f','flB')+`<text x="186" y="18" class="k" style="${wt}">${tr('phlogiston')}</text>`:ar('M176 2V38','#1c7ed6','flB')+`<text x="186" y="18" class="k" style="${wt}">${tr('oxygen')}</text>`}
  ${bar(92,2.4,tr('metal'),'#c9d1dc')}${P?bar(124,1.7,tr('expected'),'#d9480f',tr('lighter')):bar(124,3,tr('expected'),'#1c7ed6',tr('heavier'))}${bar(156,4,tr('measured'),'#f4f0e4')}`,
  {opts:[['P',tr('phlogiston'),'',P],['O',tr('oxygen'),'',!P]],set:k=>{flo=k},
   note:tr(P?'With phlogiston something leaves the metal, so the powder should be lighter. The scale says the opposite.':'With oxygen something joins the metal, so the powder should be heavier. It is.')+' '+tr('The masses are those of magnesium.'),
   alt:tr(P?'Metal turns into powder and phlogiston leaves it. Expected: lighter. Measured: 4.0 g from 2.4 g.':'Metal turns into powder and oxygen joins it. Expected: heavier. Measured: 4.0 g from 2.4 g.')});
}
// lines in nm: hydrogen and helium from quantum-data.js, the green pair of the nebulae is that of O²⁺
function nebul(){
  const H=neb==='He',X=w=>84+(w-470)/200*264,B=(y,a,b,ls)=>`<text x="4" y="${y+14}" class="k" style="${wt}">${a}</text><text x="4" y="${y+30}" class="k">${b}</text><rect x="84" y="${y}" width="268" height="38" rx="4" fill="#0b0d12"/>${ls.map(w=>`<path d="M${f1(X(w))} ${y+3}v32" stroke="${wl(w)}" stroke-width="2.4"/>`).join('')}`;
  const top=H?[656.3,587.6,486.1]:[500.7,495.9,486.1],un=H?[587.6]:[500.7,495.9];
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false">${un.map(w=>`<path d="M${f1(X(w))} 20V172" stroke="var(--mute)" stroke-dasharray="3 4"/>`).join('')}<text x="${f1(X(H?587.6:498.3))}" y="14" text-anchor="middle" class="k" style="${wt};font-size:15px">?</text>
  ${B(20,tr(H?'Sun':'nebula'),H?'1868':'1864',top)}${B(72,tr('hydrogen'),tr('lamp'),[656.3,486.1])}${B(124,H?tr('helium'):'O²⁺',H?'1895':'1927',H?[667.8,587.6,501.6,492.2]:[500.7,495.9])}
  ${[500,550,600,650].map(w=>`<text x="${f1(X(w))}" y="188" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="4" y="188" class="k">nm</text>`,
  {opts:[['He',tr('helium'),'',H],['Nb','nebulium','',!H]],set:k=>{neb=k},
   note:tr(H?'The yellow line fits no known lamp. In 1895 a gas from a uranium mineral showed it: helium, a new element.':'Hydrogen explains one line of the nebula, but not the green pair. In 1927 it was explained by calculation: oxygen without two of its electrons.'),
   alt:(H?tr('Sun')+': 656, 588, 486 nm; '+tr('hydrogen')+': 656, 486 nm; '+tr('helium')+': 668, 588, 502, 492 nm.':tr('nebula')+': 501, 496, 486 nm; '+tr('hydrogen')+': 656, 486 nm; O²⁺: 501, 496 nm.')});
}
// groups 3 to 10 before Seaborg's row and today
function oldtable(){
  const O=otb==='old',R4=['Sc Ti V Cr Mn Fe Co Ni','Y Zr Nb Mo Tc Ru Rh Pd',O?'La Hf Ta W Re Os Ir Pt':'* Hf Ta W Re Os Ir Pt',O?'Ac Th Pa U 93 94 95 96':'** Rf Db Sg Bh Hs Mt Ds'].map(r=>r.split(' '));
  const mark={Eu:'#ffd43b',Am:'#ffd43b',Gd:'#8ce99a',Cm:'#8ce99a',Ir:O?'#ffd43b':'',95:'#ffd43b',Pt:O?'#8ce99a':'',96:'#8ce99a'},act=/^(Ac|Th|Pa|U|Np|Pu|Am|Cm|Bk|Cf|Es|Fm|Md|No|Lr|9\d)$/;
  const c=(x,y,w,h,t,z)=>{const q=/^(9\d|61)$/.test(t),st=/^\*/.test(t);return`<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="${h}" rx="4" fill="${st?'none':mark[t]||(act.test(t)?'#ffc48a':'#dfe5ec')}" stroke="${st||q?'var(--ink)':'#0004'}"${st||q?' stroke-dasharray="3 3"':''}/><text x="${f1(x+w/2)}" y="${y+h/2+4.5}" text-anchor="middle" style="font-weight:800;font-size:${z}px;fill:${st?'var(--ink)':'#111'}">${t}</text>`};
  const F=O?['Ce Pr Nd 61 Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' ')]:['La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' '),'Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ')];
  if(O)delete mark.Eu,delete mark.Gd;
  return out(`viewBox="0 0 354 208" aria-hidden="true" focusable="false">${[3,4,5,6,7,8,9,10].map((g,i)=>`<text x="${25+i*43.6}" y="12" text-anchor="middle" class="k">${g}</text>`).join('')}${R4.map((r,j)=>r.map((t,i)=>c(5+i*43.6,18+j*30,40,27,t,13)).join('')).join('')}
  ${F.map((r,j)=>`<text x="1" y="${168+j*28}" class="k">${O?'':'*'.repeat(j+1)}</text>`+r.map((t,i)=>c(16+(i+(O?1:0))*22.5,150+j*28,21,25,t,10.5)).join('')).join('')}`,
  {opts:[['old',tr('before 1940'),'',O],['new',tr('today'),'',!O]],set:k=>{otb=k},
   note:tr(O?'Thorium, protactinium and uranium stand under hafnium, tantalum and tungsten. Elements 93 to 96, not yet known, would follow under rhenium, osmium, iridium and platinum. Redrawn with today’s symbols and group numbers.':'The actinides have a row of their own under the lanthanides: americium stands under europium, curium under gadolinium. Heavier elements have taken the old places.'),
   alt:tr(O?'Part of the periodic table before 1940: Th under Hf, Pa under Ta, U under W, and empty places for 93 to 96 under Re, Os, Ir and Pt.':'The same part today: Rf, Db, Sg, Bh, Hs, Mt and Ds in those places, and a separate row from Ac to Lr under the lanthanides.')});
}
// ----- the Advanced tours on crystals, forces, magnets, ions and decay chains
let sth='h',stc='c',dpm='a',icv='ice',mgo='anti',mht='100',dsp='Cu',dsq='Cow',uck=0;
const STC={A:'#8fc1ff',B:'#ffb45e',C:'#a8e6a1'};
// equal spheres in layers: from above (three layers) and from the side, along a row of touching spheres (five layers)
function stackf(abc,set){
  const a=29,h=a*Math.sqrt(3)/2,o=[a/2,h/3],lay=(k,n)=>{const p=[];for(let j=0;j<5;j++)for(let i=-3;i<8;i++){const x=i*a+j*a/2+k*o[0],y=j*h+k*o[1];if(n(x,y,j))p.push([x,y])}return p};
  const A0=lay(0,(x,y,j)=>x>=-1&&x<=4.6*a),near=(P,x,y,d)=>P.filter(p=>Math.abs(Math.hypot(p[0]-x,p[1]-y)-d)<1).length,B0=lay(1,(x,y)=>near(A0,x,y,a/Math.sqrt(3))===3),T0=(abc?lay(2,()=>1):lay(0,()=>1)).filter(([x,y])=>near(B0,x,y,a/Math.sqrt(3))===3);
  const ball=(x,y,k,t=1)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${a/2}" fill="${STC[k]}" stroke="#0008"/>${t?`<text x="${f1(x)}" y="${f1(y+4)}" text-anchor="middle" style="${wt};font-size:11px;fill:#111">${k}</text>`:''}`;
  const top=(P,k)=>P.map(([x,y])=>ball(x+22,y+42,k)).join(''),seq=abc?'ABCAB':'ABABA',s=h,off={A:0,B:s*2/3,C:s/3},hh=a*.8165,X0=204,Y0=162;
  const row=(k,j)=>Array.from({length:4},(_,i)=>ball(X0+off[k]+i*s,Y0-j*hh,k,0)).join(''),pt=[...seq].map((k,j)=>{const n=abc?[0,2/3,4/3,2,8/3][j]:[0,2/3,0,2/3,0][j];return`${f1(X0+s+n*s)} ${f1(Y0-j*hh)}`});
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${sub(92,14,tr('from above, three layers'))}${sub(270,14,tr('from the side'))}${top(A0,'A')}${top(B0,'B')}${top(T0,abc?'C':'A')}
  ${[...seq].map(row).join('')}<path d="M${pt.join('L')}" fill="none" stroke="#111" stroke-width="3" stroke-linejoin="round"/>${[...seq].map((k,j)=>ttl(326,f1(Y0-j*hh+5),k)).join('')}${ttl(177,200,abc?'ABCABC…':'ABABAB…',15)}`,
  {opts:[['c','ABC','',abc],['h','ABAB','',!abc]],set,
   note:tr(abc?'The third layer covers the hollows left open by the first two, so it stands above neither of them. Only the fourth repeats the first: face-centred cubic, as in copper. The line climbs straight.':'The third layer stands exactly above the first, and channels stay open through all the layers: hexagonal close-packed, as in magnesium. The line zigzags.')+' '+tr('In both, every sphere touches twelve others: six in its own layer, three above and three below.'),
   alt:tr(abc?'Layers of equal spheres in the order ABC: three different positions, the fourth layer above the first.':'Layers of equal spheres in the order ABAB: two positions in turn, the third layer above the first.')});
}
const stackabc=()=>stackf(stc==='c',k=>{stc=k}),stackab=()=>stackf(sth==='c',k=>{sth=k});
// a molecule in the plane of the page: bonds [angle, kind], kind 0 in the plane, 1 towards the viewer, 2 away; lone pairs at the angles lp
const SHP={CH4:['CH₄','C','H',[[90,0],[199.5,0],[340,2],[305,1]],[],'109.5°',[199.5,90]],NH3:['NH₃','N','H',[[200,0],[340,2],[290,1]],[90],'107°',[200,290]],H2O:['H₂O','O','H',[[217.75,0],[322.25,0]],[55,125],'104.5°',[217.75,322.25]],CO2:['CO₂','C','O',[[0,0],[180,0]],[],'180°',[180,360]]};
const COL={H:'#e9edf2',C:'#aeb6c2',O:'#ff9d8f',N:'#a9c6ff'};
function molec(k,x,y,z,ang){
  const[,c,e,B,lp,t,A2]=SHP[k],R=z*(k==='CO2'?1.12:1),P=(r,g)=>[x+r*Math.cos(g*Math.PI/180),y-r*Math.sin(g*Math.PI/180)],r1=z*.34,r2=z*(e==='H'?.25:.34);
  const bond=([g,q])=>{const[u,v]=P(R,g),n=(g+90)*Math.PI/180,w=q===1?6:3.2,dx=w*Math.cos(n),dy=-w*Math.sin(n);return q===1?`<path d="M${f1(x)} ${f1(y)}L${f1(u+dx)} ${f1(v+dy)}L${f1(u-dx)} ${f1(v-dy)}Z" fill="var(--ink)"/>`:q===2?`<path d="M${f1(x)} ${f1(y)}L${f1(u)} ${f1(v)}" stroke="var(--ink)" stroke-width="7" stroke-dasharray="2 3"/>`:k==='CO2'?`<path d="M${f1(x)} ${f1(y-4)}L${f1(u)} ${f1(v-4)}M${f1(x)} ${f1(y+4)}L${f1(u)} ${f1(v+4)}" stroke="var(--ink)" stroke-width="3"/>`:`<path d="M${f1(x)} ${f1(y)}L${f1(u)} ${f1(v)}" stroke="var(--ink)" stroke-width="3.4"/>`};
  const at=(u,v,r,s)=>`<circle cx="${f1(u)}" cy="${f1(v)}" r="${f1(r)}" fill="${COL[s]}" stroke="#0007"/><text x="${f1(u)}" y="${f1(v+r*.36)}" text-anchor="middle" style="${wt};font-size:${f1(r)}px;fill:#111">${s}</text>`;
  const lobe=g=>{const[u,v]=P(z*.62,g);return`<ellipse cx="${f1(u)}" cy="${f1(v)}" rx="${f1(z*.34)}" ry="${f1(z*.19)}" transform="rotate(${-g} ${f1(u)} ${f1(v)})" fill="#8fc1ff" fill-opacity=".45" stroke="#3b82f6"/>${[-1,1].map(d=>{const[p,q]=P(z*.64,g+d*9);return`<circle cx="${f1(p)}" cy="${f1(q)}" r="2.6" fill="${EA}"/>`}).join('')}`};
  const a0=P(z*.58,A2[0]),a1=P(z*.58,A2[1]),arc=ang?`<path d="M${f1(a0[0])} ${f1(a0[1])}A${f1(z*.58)} ${f1(z*.58)} 0 0 ${A2[1]>A2[0]?0:1} ${f1(a1[0])} ${f1(a1[1])}" fill="none" stroke="#dc2626" stroke-width="2.2"/>`:'';
  const S=[...B].sort((p,q)=>[1,0,2][q[1]]*0+({2:0,0:1,1:2})[p[1]]-({2:0,0:1,1:2})[q[1]]);
  return lp.map(lobe).join('')+S.filter(b=>b[1]!==1).map(b=>bond(b)+at(...P(R,b[0]),r2,e)).join('')+arc+at(x,y,r1,c)+S.filter(b=>b[1]===1).map(b=>bond(b)+at(...P(R,b[0]),r2,e)).join('');
}
function shapes(){
  const L=[['CH4',88,72,'four bonds'],['NH3',266,62,'three bonds, one lone pair'],['H2O',88,216,'two bonds, two lone pairs'],['CO2',266,212,'two directions only']];
  return out(`viewBox="0 0 354 306" aria-hidden="true" focusable="false">${L.map(([k,x,y,t],i)=>molec(k,x,y,46,1)+ttl(x,i<2?142:284,`${SHP[k][0]}: ${A.num(SHP[k][5].replace('°',''))}°`,14)+sub(x,i<2?158:300,tr(t))).join('')}`,
  {note:tr('Wedge: the bond points towards you; dashes: away from you. The blue clouds are lone pairs: they take up room and push the bonds closer together.'),
   alt:L.map(([k,,,t])=>`${SHP[k][0]}: ${A.num(SHP[k][5].replace('°',''))}°, ${tr(t)}`).join('; ')+'.'});
}
function dipoles(){
  const D=dpm==='a'?['H2O','CO2']:['NH3','CH4'],Z=54,mk=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" marker-end="url(#dp${c==='#dc2626'?'R':'G'})"/>`;
  const one=(k,x)=>{const y=k==='CO2'?96:k==='CH4'?98:84,[,c,,B]=SHP[k],inw=k!=='CO2',P=(r,g,o)=>[x+r*Math.cos(g*Math.PI/180)+o*Math.sin(g*Math.PI/180),y-r*Math.sin(g*Math.PI/180)+o*Math.cos(g*Math.PI/180)],s=k==='CH4'?1.9:2.8;
    const ar=B.map(([g])=>{const o=k==='CO2'?(g?-26:26):k==='CH4'?({90:16,199.5:-16,340:-17,305:17})[g]:({290:17,340:-17})[g]||(Math.cos(g*Math.PI/180)<0?-17:17),p=P(Z*(k==='CH4'?.86:1.1),g,o),q=P(Z*.36,g,o),[u,v]=inw?[p,q]:[q,p];return mk(`M${f1(u[0])} ${f1(u[1])}L${f1(v[0])} ${f1(v[1])}`,'#dc2626',s)}).join('');
    const pol=k==='H2O'||k==='NH3';
    return molec(k,x,y,Z,0)+ar+(k==='CH4'?'':k==='CO2'?ttl(x,y-34,'δ+')+ttl(x-Z*1.12,y-30,'δ−')+ttl(x+Z*1.12,y-30,'δ−'):ttl(x-(k==='NH3'?34:0),y-(k==='NH3'?10:30),'δ−')+ttl(x-Z*1.3,y+44,'δ+')+ttl(x+Z*(k==='NH3'?1.42:1.3),y+44,'δ+'))+(pol?mk(`M${x} 204V164`,'#15803d',5):`<circle cx="${x}" cy="184" r="9" fill="none" stroke="#15803d" stroke-width="3"/><path d="M${x-6.5} 190.500L${x+6.5} 177.5" stroke="#15803d" stroke-width="3"/>`)+ttl(x,226,SHP[k][0],15)+sub(x,243,tr(pol?'together: polar':'together: nonpolar'))};
  const m=(i,c)=>`<marker id="dp${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="${i==='R'?4.4:3}" markerHeight="${i==='R'?4.4:3}" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`;
  return out(`viewBox="0 0 354 250" aria-hidden="true" focusable="false"><defs>${m('R','#dc2626')}${m('G','#15803d')}</defs>${one(D[0],88)}${one(D[1],266)}`,
  {opts:[['a','H₂O, CO₂','',dpm==='a'],['b','NH₃, CH₄','',dpm==='b']],set:k=>{dpm=k},
   note:tr(dpm==='a'?'Each red arrow is the pull of one bond and points to the negative end. In bent water the two add up to the green arrow; in straight CO₂ they point in opposite directions and cancel.':'In ammonia the three bonds all pull towards nitrogen, and something is left over. In methane four weak and equal pulls spread evenly in space cancel exactly.')+' '+tr('The arrows only show directions.'),
   alt:D.map(k=>`${SHP[k][0]}: ${tr(k==='H2O'||k==='NH3'?'the pulls of the bonds add up; the molecule is polar':'the pulls of the bonds cancel; the molecule is nonpolar')}`).join('; ')+'.'});
}
// the same forty molecules as ice and as liquid water; a flat sketch, areas in the ratio of the densities 0.917 and 1.000 g/cm³
const LQW=[[11,11,80],[14,37,355],[52,12,0],[65,35,235],[78,11,10],[116,43,95],[157,11,25],[139,30,50],[206,11,145],[180,40,130],[40,43,30],[28,88,70],[91,34,130],[84,87,25],[111,70,335],[109,96,30],[186,72,85],[163,60,75],[219,59,90],[219,86,70],[18,64,320],[11,110,315],[37,113,20],[61,100,40],[136,61,275],[100,132,20],[146,89,25],[151,131,295],[190,100,80],[197,126,35],[60,127,30],[23,135,25],[45,149,140],[78,146,80],[131,111,0],[126,137,345],[165,108,50],[173,148,35],[219,112,145],[219,149,260]];
const LQB=[[0,1],[1,10],[1,20],[2,4],[2,10],[3,2],[3,12],[4,3],[5,14],[5,12],[6,7],[7,5],[9,17],[10,20],[11,22],[12,4],[13,15],[13,23],[14,24],[14,15],[15,34],[16,28],[16,17],[17,24],[18,19],[19,38],[19,28],[20,11],[21,11],[21,31],[22,30],[22,31],[23,22],[24,7],[25,35],[25,33],[26,36],[26,34],[27,36],[27,37],[28,29],[29,39],[29,37],[30,33],[30,32],[31,32],[34,35],[35,27],[38,29]];
function icewater(){
  const I=icv==='ice',b=26,q=Math.sqrt(3)*b,X0=12,H=I?174.5:160,Y0=190-H,P=[],B=[];
  if(I)for(let j=0;j<4;j++)for(let i=0;i<5;i++){const x=14+i*q+(j%2)*q/2-4,y=16+j*1.5*b;P.push([x,y,[90,-30],0],[x,y+b,[30],1])}
  else LQW.forEach(([x,y,a])=>P.push([x,y,[a,a+105],0]));
  const at=(x,y)=>P.findIndex(p=>Math.hypot(p[0]-x,p[1]-y)<3);
  if(I)P.forEach((p,i)=>p[2].forEach(a=>{const j=at(p[0]+b*Math.cos(a*Math.PI/180),p[1]+b*Math.sin(a*Math.PI/180));if(j>=0)B.push([i,j])}));else B.push(...LQB);
  const w=([x,y,h,z])=>h.map(a=>{const[u,v]=pol(x,y,8.5,a);return`<circle cx="${f1(u)}" cy="${f1(v)}" r="3.2" fill="${COL.H}" stroke="#0007"/>`}).join('')+`<circle class="wo" cx="${f1(x)}" cy="${f1(y)}" r="6.4" fill="${COL.O}" stroke="#0007"/>`+(z?`<circle cx="${f1(x-1)}" cy="${f1(y+1)}" r="3.2" fill="${COL.H}" stroke="#0007"/>`:'');
  const bar=(x,h,c,on,n,t)=>`<rect x="${x}" y="${f1(166-h)}" width="34" height="${f1(h)}" rx="3" fill="${c}" stroke="#0006" fill-opacity="${on?1:.35}"/>${sub(x+17,f1(160-h),n)}<text x="${x+17}" y="182" text-anchor="middle" class="k"${on?` style="${wt}"`:''}>${t}</text>`;
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false"><rect x="${X0-6}" y="${f1(Y0)}" width="242" height="${H}" rx="6" fill="${I?'#cfe6f7':'#8cc8f2'}" stroke="#0005"/><g transform="translate(${X0} ${f1(Y0)})">${B.map(([i,j])=>`<path class="hb" d="M${f1(P[i][0])} ${f1(P[i][1])}L${f1(P[j][0])} ${f1(P[j][1])}" stroke="#1d4ed8" stroke-width="2.6" stroke-dasharray="3 2"/>`).join('')}${P.map(w).join('')}</g>
  ${sub(302,14,tr('1 gram, in cm³'))}${bar(262,109,'#cfe6f7',I,A.num('1.09'),tr('ice'))}${bar(308,100,'#8cc8f2',!I,A.num('1.00'),tr('water'))}`,
  {opts:[['ice',tr('ice'),'',I],['liq',tr('liquid water'),'',!I]],set:k=>{icv=k},
   note:tr(I?'In ice every molecule holds on to four neighbours by hydrogen bonds (dashed). That keeps the molecules at arm’s length, around empty six-sided channels. In this flat drawing three of the four bonds are seen; the fourth points out of the page.':'In the liquid the bonds break and form again all the time, and the molecules fall partly into the gaps. The same forty molecules need less room, so water is denser and ice floats on it.')+' '+tr('Sketch.'),
   alt:tr(I?'Forty water molecules in an open net of six-sided rings.':'The same forty water molecules, disordered and closer together.')+' '+tr('One gram of ice takes up {0} cm³, one gram of water {1} cm³.',A.num('1.09'),A.num('1.00'))});
}
// atomic magnets as arrows, 8 by 5; tilts by lot, always the same draw
const TLT=(()=>{let s=29;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<20;i++)r();return Array.from({length:40},()=>2*r()-1)})();
const magar=(x,y,a,c)=>{const g=a*Math.PI/180,u=Math.sin(g),v=-Math.cos(g);return`<path class="ma" d="M${f1(x-u*12)} ${f1(y-v*12)}L${f1(x+u*6)} ${f1(y+v*6)}" stroke="${c}" stroke-width="4"/><path d="M${f1(x+u*14)} ${f1(y+v*14)}L${f1(x+u*4-v*6)} ${f1(y+v*4+u*6)}L${f1(x+u*4+v*6)} ${f1(y+v*4-u*6)}Z" fill="${c}"/>`};
const magfield=(ang,sum,cap)=>`<rect x="4" y="4" width="252" height="172" rx="8" fill="var(--panel)" stroke="var(--line)"/>${TLT.map((t,i)=>{const x=24+i%8*30.4,y=24+Math.floor(i/8)*33,a=ang(i,t);return magar(x,y,a,Math.cos(a*Math.PI/180)>=0?'#dc2626':'#2563eb')}).join('')}${sub(305,20,tr('together'))}${sum>.08?`<path d="M305 ${f1(94+sum*52)}V${f1(94-sum*52+14)}" stroke="#dc2626" stroke-width="12"/><path d="M305 ${f1(94-sum*52-6)}l-16 24h32Z" fill="#dc2626"/>`:ttl(305,102,'0',26)}${sub(305,172,cap)}`;
function morder(){
  const F=mgo==='ferro';
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${magfield((i,t)=>t*7+(F||(i%8+Math.floor(i/8))%2===0?0:180),F?1:0,tr(F?'a magnet':'no magnet'))}`,
  {opts:[['ferro',tr('ferromagnetic: iron'),'',F],['anti',tr('antiferromagnetic: chromium'),'',!F]],set:k=>{mgo=k},
   note:tr(F?'The atomic magnets of neighbours point the same way, and their effects add up. This is the inside of one domain.':'Each atomic magnet points against its neighbours. There is order here too, but outwards the two directions cancel.')+' '+tr('Sketch: one arrow for each atom.'),
   alt:tr(F?'Forty arrows, all pointing up: together they make a magnet.':'Forty arrows pointing up and down in turn: together they cancel.')});
}
const MHT={100:[24,'−173 °C','well below the Curie temperature'],280:[88,'7 °C','just below it'],320:[180,'47 °C','above it']};
function mheat(){
  const[w,t,cap]=MHT[mht],ang=(i,r)=>r*w,m=TLT.reduce((s,r)=>s+Math.cos(r*w*Math.PI/180),0)/40,s=mht==='320'?0:m;
  return out(`viewBox="0 0 354 180" aria-hidden="true" focusable="false">${magfield(ang,s,t)}`,
  {opts:Object.entries(MHT).map(([k,v])=>[k,v[1],'',k===mht,'mag',+k]),set:k=>{mht=k},
   note:tr('Gadolinium, {0}: {1}.',t,tr(cap))+' '+tr(mht==='100'?'The atomic magnets hold together almost in step.':mht==='280'?'Heat tilts them more and more, and the common magnetism fades.':'Each points wherever heat turns it. The atoms are still magnets, but the order is gone: the metal is paramagnetic.')+' '+tr('A sketch, not a calculation.'),
   alt:tr('Gadolinium, {0}: {1}.',t,tr(cap))+' '+tr(mht==='320'?'The arrows point in all directions and cancel.':mht==='280'?'The arrows point roughly upwards, but many are tilted.':'Nearly all arrows point up.')});
}
// d levels and the light an ion takes away. ab: share absorbed at w nm, a sketch
const DSP={Cu:['Cu²⁺','in water: six neighbours',0,[2,2,2],[2,1],w=>.96/(1+Math.exp((625-w)/17)),'#4aa8ea','absorbs red and part of the orange','looks blue'],
  Cow:['Co²⁺','in water: six neighbours',0,[2,2,1],[1,1],w=>.85*Math.exp(-(((w-515)/38)**2)),'#f08fb0','absorbs green','looks pink'],
  Coc:['Co²⁺','in concentrated hydrochloric acid: four neighbours',1,[2,2],[1,1,1],w=>.95/(1+Math.exp((605-w)/10))/(1+Math.exp((w-715)/9)),'#2f5fd8','absorbs orange and red','looks blue']};
function splitf(k,set){
  const[ion,env,tet,lo,hi,ab,col,takes,looks]=DSP[k],yl=tet?122:134,yh=tet?88:56,X=w=>10+(w-400)/350*334;
  const el=(x,y,n)=>[[-4,-1],[4,1]].slice(0,n).map(([d,s])=>`<path d="M${x+d} ${y-(s<0?2:18)}V${y-(s<0?18:2)}M${x+d-3.5} ${y-(s<0?13.5:6.5)}L${x+d} ${y-(s<0?18.5:1.5)}L${x+d+3.5} ${y-(s<0?13.5:6.5)}" fill="none" stroke="${EA==='#1d4ed8'?'light-dark(#1d4ed8,#8fc1ff)':EA}" stroke-width="1.8"/>`).join('');
  const lv=(xs,y,E)=>xs.map((x,i)=>`<path d="M${x-10} ${y}h20" stroke="var(--ink)" stroke-width="3"/>${E?el(x,y,E[i]):''}`).join(''),c=n=>Array.from({length:n},(_,i)=>144+(i-(n-1)/2)*26);
  const strip=Array.from({length:70},(_,i)=>400+i*5).map(w=>`<rect x="${f1(X(w))}" y="190" width="5.2" height="22" fill="${wl(w+2.5)}" fill-opacity="${f1((1-ab(w))*100)}%"/>`).join('');
  return out(`viewBox="0 0 354 250" aria-hidden="true" focusable="false">${ttl(177,16,`${ion} ${tr(env)}`,13)}
  ${lv([18,31,44,57,70].map(x=>x-4),102).replace(/h20/g,'h9')}${sub(44,122,tr('free ion'))}<path d="M76 102L106 ${yl}M76 102L106 ${yh}" stroke="var(--mute)" stroke-dasharray="3 3"/>
  ${lv(c(hi.length),yh,hi)}${lv(c(lo.length),yl,lo)}<path d="M196 ${yl}V${yh+7}" stroke="#b45309" stroke-width="3"/><path d="M196 ${yh}l-6 10h12Z" fill="#b45309"/><text x="205" y="${(yl+yh)/2+4}" class="k">${tr('split')}</text>${sub(144,154,tr('d levels in the ion'))}
  <path d="M278 40h24v34l24 62a8 8 0 0 1 -7 12h-58a8 8 0 0 1 -7 -12l24 -62Z" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M269 102h42l13 35a6 6 0 0 1 -5.5 8.500h-57a6 6 0 0 1 -5.5 -8.500Z" fill="${col}"/>${sub(290,166,tr(looks))}
  <text x="10" y="184" class="k">${tr('light that gets through')}</text><rect x="9" y="189" width="336" height="24" rx="3" fill="#0b0d12"/>${strip}${[400,500,600,700].map(w=>`<text x="${f1(Math.max(20,X(w)))}" y="227" text-anchor="middle" class="k">${w}</text>`).join('')}<text x="345" y="227" text-anchor="end" class="k">nm</text>${sub(177,245,tr(takes))}`,
  {opts:Object.entries(DSP).map(([q,v])=>[q,q==='Cu'?tr('Cu²⁺ in water'):q==='Cow'?tr('Co²⁺ in water'):tr('Co²⁺ in acid'),'',q===k]),set,
   note:tr(tet?'With four neighbours the order is reversed, two levels below and three above, and the gap is usually less than half as wide.':'Six neighbours push two of the five d orbitals up and leave three lower down. A d electron can jump up by taking energy from light.')+' '+tr('A sketch: in real ions the levels split further, and more than one jump is possible, so the colour cannot be read off the gap alone.'),
   alt:`${ion} ${tr(env)}: ${tr(tet?'two d levels below, three above, small gap':'three d levels below, two above, large gap')}; ${tr(takes)}; ${tr(looks)}.`});
}
const dsplit=()=>splitf(dsp,k=>{dsp=k}),dsplit2=()=>splitf(dsq,k=>{dsq=k});
// uranium-238 to lead-206: Z, A, decay, half-life [value, unit]; NUBASE through isotopes.js, rounded. Pa-234: the excited state of 1.16 minutes, through which nearly all of the chain runs (NNDC)
const UCH=[[92,238,'α',4.5,'{0} billion years'],[90,234,'β⁻',24,'{0} days'],[91,234,'β⁻',1.2,'{0} minutes'],[92,234,'α','246\u00a0000','{0} years'],[90,230,'α','75\u00a0000','{0} years'],[88,226,'α',1600,'{0} years'],[86,222,'α',3.8,'{0} days'],[84,218,'α',3.1,'{0} minutes'],[82,214,'β⁻',27,'{0} minutes'],[83,214,'β⁻',20,'{0} minutes'],[84,214,'α',.16,'{0} thousandths of a second'],[82,210,'β⁻',22,'{0} years'],[83,210,'β⁻',5,'{0} days'],[84,210,'α',138,'{0} days'],[82,206,'',0,'']];
const UEL={82:'Pb',83:'Bi',84:'Po',85:'At',86:'Rn',87:'Fr',88:'Ra',89:'Ac',90:'Th',91:'Pa',92:'U'},SUP=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
function uchain(){
  const X=n=>62+(n-124)*12.6,Y=z=>14+(92-z)*16.4,p=UCH.map(([z,a])=>[X(a-z),Y(z)]),[z,a,d,v,u]=UCH[uck],nm=`${SUP(a)}${UEL[z]}`,hl=d?tr(u,A.num(String(v))):tr('stable'),nx=UCH[uck+1];
  const al=UCH.slice(0,uck).filter(q=>q[2]==='α').length,be=uck-al;
  return out(`viewBox="0 0 354 258" aria-hidden="true" focusable="false">${Object.entries(UEL).map(([k,s])=>`<path d="M54 ${f1(Y(+k))}H346" class="g" stroke-opacity=".6"/><text x="20" y="${f1(Y(+k)+4)}" text-anchor="end" class="k">${k}</text><text x="28" y="${f1(Y(+k)+4)}" class="k"${+k===z?` style="${wt}"`:''}>${s}</text>`).join('')}
  ${[124,130,136].map(n=>`<text x="${f1(X(n))}" y="199" text-anchor="middle" class="k">${n}</text>`).join('')}<text x="346" y="199" text-anchor="end" class="k">${tr('neutrons')} →</text>
  <path d="M${p.map(q=>q.map(f1).join(' ')).join('L')}" fill="none" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="3 3"/>${UCH.slice(0,uck).map((q,i)=>`<path class="us" d="M${p[i].map(f1).join(' ')}L${p[i+1].map(f1).join(' ')}" stroke="${q[2]==='α'?'#d97706':'#2563eb'}" stroke-width="4"/>`).join('')}
  ${p.map(([x,y],i)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${i===uck?8.5:5.5}" fill="${i===14?'var(--ink)':i===uck?'#facc15':i<uck?'#d6dbe2':'var(--bg)'}" stroke="${i===uck?'#111':'var(--mute)'}" stroke-width="${i===uck?2.4:1.5}"/>`).join('')}
  <path d="M70 210h22" stroke="#d97706" stroke-width="4"/><text x="98" y="214" class="k">α: ${al}</text><path d="M150 210h22" stroke="#2563eb" stroke-width="4"/><text x="178" y="214" class="k">β⁻: ${be}</text>
  ${ttl(177,240,d?`${nm} → ${SUP(nx[1])}${UEL[nx[0]]} + ${d==='α'?'⁴He':'e⁻'}`:nm,17)}${sub(177,255,d?tr('half-life: {0}',hl):hl)}`,
  {opts:[['back','← '+tr('back'),'',false],['next',tr('next decay')+' →','',false],['all',tr(uck===14?'from the start':'to the end'),'',false]],set:k=>{uck=k==='back'?Math.max(0,uck-1):k==='next'?Math.min(14,uck+1):uck===14?0:14},
   note:(z===91?tr('Protactinium-234 forms almost always in an excited state, which lives for about 1.2 minutes; its ordinary form has a half-life of 6.7 hours.')+' ':'')+tr('α: two protons and two neutrons fewer. β⁻: one neutron turns into a proton. Rare side branches are left out; half-lives are rounded.'),
   alt:`${nm}, ${d?`${d}, ${tr('half-life: {0}',hl)}`:hl}. α: ${al}, β⁻: ${be}. ${tr('The chain runs from uranium-238 to lead-206 in fourteen decays.')}`});
}
// ----- light of a glowing body: Planck's law, each curve drawn to its own height
let pkT='1500';
const PKN={1000:['peak in the infrared, off the scale','red heat',5],1500:['peak in the infrared','orange glow',5],2700:['peak in the infrared','yellowish white: a light bulb',5],5772:['peak in visible light','white: the surface of the Sun',5]};
const plk=(l,T)=>1/(l**5*(Math.exp(14387769/(l*T))-1)); // l in nm; relative
const visShare=T=>{let v=0;for(let l=380;l<780;l++)v+=plk(l+.5,T);return v*1e27*2*Math.PI*6.62607015e-34*299792458**2*1e9/(5.670374e-8*T**4)};
function planck(){
  const T=+pkT,X=l=>12+(l-250)/2750*332,pk=Math.min(3000,2897772/T),top=plk(2897772/T,T),Y=l=>150-plk(l,T)/top*124,ls=Array.from({length:111},(_,i)=>250+i*25),sh=visShare(T)*100,[pn,look]=PKN[pkT],c=`rgb(${A.bb(T).map(Math.round).join(',')})`;
  const st=sh<.01?'0.001':sh<1?sh.toFixed(1):String(Math.round(sh)),rel=Math.round((T/1000)**4),path=ls.map(l=>`${f1(X(l))} ${f1(Y(l))}`).join('L');
  const vis=Array.from({length:40},(_,i)=>380+i*10);
  return out(`viewBox="0 0 354 214" aria-hidden="true" focusable="false"><rect x="${f1(X(250))}" y="18" width="332" height="132" fill="var(--panel)"/>
  ${vis.map(l=>`<path d="M${f1(X(l))} 150V${f1(Y(l))}L${f1(X(l+10))} ${f1(Y(l+10))}V150Z" fill="${wl(l+5)}"/><rect x="${f1(X(l))}" y="150" width="1.6" height="7" fill="${wl(l+5)}"/>`).join('')}
  <path d="M${path}" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M12 150H344" stroke="var(--ink)" stroke-width="1.4"/>
  ${T>1000?`<path d="M${f1(X(pk))} 26V150" stroke="var(--mute)" stroke-dasharray="3 3"/>`:''}
  <text x="${f1(X(380))}" y="13" class="k">${tr('visible light')}</text><text x="344" y="13" text-anchor="end" class="k">${tr('infrared: heat radiation')} →</text>
  ${[500,1000,1500,2000,2500].map(l=>`<text x="${f1(X(l))}" y="171" text-anchor="middle" class="k">${l}</text>`).join('')}<text x="354" y="171" text-anchor="end" class="k"> nm</text>
  <circle cx="26" cy="194" r="13" fill="${c}" stroke="#0007"/><text x="48" y="190" class="k" style="${wt}">${tr(look)}</text><text x="48" y="206" class="k">${tr('visible light: {0}% of the radiation',A.num(st))}</text>`,
  {opts:Object.keys(PKN).map(k=>[k,k+' K','',k===pkT,'look',+k]),set:k=>{pkT=k},
   note:tr('The spectrum of an ideal black body, from Planck’s law. Each curve is drawn to its own height.')+' '+(T===1000?tr('Almost all of it is infrared; only a faint red reaches the eye.'):tr('From the same area a body at {0} K radiates {1} times as much as at 1000 K.',pkT,rel)),
   alt:tr('Black body at {0} K: {1}.',pkT,tr(pn))+' '+tr('visible light: {0}% of the radiation',A.num(st))+'. '+tr(look)+'.'});
}
// ----- potentials against pH: hydrogen and oxygen fall by 0.0592 V per step, iron as Fe²⁺ at 1 mol/dm³
let phe='7';
function ironph(){
  const p=+phe,X=v=>46+v*21,Y=e=>112-e*70,H=v=>-.0592*v,O=v=>1.23-.0592*v,FE=-.44,s=v=>(v>0?'+':v<0?'−':'')+A.num(Math.abs(v).toFixed(2))+' V',hx=X(p),gh=H(p)-FE,go=O(p)-FE;
  const lab=(x,y,t,c)=>`<text x="${x}" y="${f1(y)}" class="k" style="${wt};fill:${c}">${t}</text>`,CO='light-dark(#1d4ed8,#8fc1ff)',CH='light-dark(#6b7280,#cbd5e1)',CF='light-dark(#b45309,#ffb45e)';
  return out(`viewBox="0 0 354 212" aria-hidden="true" focusable="false">${[1,.5,0,-.5].map(e=>`<path d="M46 ${Y(e)}H340" class="g" stroke-opacity=".6"/><text x="40" y="${Y(e)+4}" text-anchor="end" class="k">${e>0?'+':e<0?'−':''}${A.num(Math.abs(e)||0)}</text>`).join('')}<text x="4" y="12" class="k">V</text>
  ${[0,2,4,6,8,10,12,14].map(v=>`<text x="${X(v)}" y="192" text-anchor="middle" class="k"${v===p?` style="${wt}"`:''}>${v}</text>`).join('')}${p===7?`<text x="${X(7)}" y="192" text-anchor="middle" class="k" style="${wt}">7</text>`:''}<text x="${X(7)}" y="207" text-anchor="middle" class="k">pH</text>
  <path d="M${X(0)} ${f1(Y(O(0)))}L${X(14)} ${f1(Y(O(14)))}" stroke="${CO}" stroke-width="3.4"/><path d="M${X(0)} ${f1(Y(0))}L${X(14)} ${f1(Y(H(14)))}" stroke="${CH}" stroke-width="3.4"/><path d="M${X(0)} ${f1(Y(FE))}H${X(7)}" stroke="${CF}" stroke-width="4"/>
  ${lab(X(8.3),Y(O(8))-12,tr('oxygen'),CO)}${lab(X(9),Y(H(9))-10,tr('hydrogen'),CH)}${lab(X(1),Y(FE)+18,tr('iron'),CF)}
  <path d="M${hx} ${f1(Y(FE))}V${f1(Y(O(p))+9)}" stroke="${CO}" stroke-width="2.4"/><path d="M${hx} ${f1(Y(O(p))+1)}l-5 9h10Z" fill="${CO}"/><path d="M${hx+9} ${f1(Y(FE))}V${f1(Y(H(p)))}" stroke="${CH}" stroke-width="5"/>
  <text x="${hx+8}" y="${f1((Y(O(p))+Y(H(p)))/2+(p===0?6:0))}" class="k" style="${wt}">${A.num(go.toFixed(2))} V</text><text x="${hx+17}" y="${f1((Y(FE)+Y(H(p)))/2+(p===7?18:p===4?-9:5))}" class="k" style="${wt}">${A.num(gh.toFixed(2))} V</text>`,
  {opts:[['0','pH 0','',p===0],['4','pH 4','',p===4],['7','pH 7','',p===7]],set:k=>{phe=k},
   note:tr('How far a line lies above iron shows how strongly that partner pulls electrons from it. Hydrogen nearly loses its lead in neutral water, oxygen keeps most of it.')+' '+tr('The iron line holds for 1 mol/dm³ Fe²⁺. It ends near pH 7, because there solid iron hydroxide forms, and from then on it falls as well.'),
   alt:`pH ${p}: ${tr('oxygen')} ${s(O(p))}, ${tr('hydrogen')} ${p?s(H(p)):'0 V'}, ${tr('iron')} ${s(FE)}. ${tr('oxygen')} − ${tr('iron')}: ${A.num(go.toFixed(2))} V, ${tr('hydrogen')} − ${tr('iron')}: ${A.num(gh.toFixed(2))} V.`});
}
// ----- from single atoms to magnesium oxide, kJ/mol. First four steps: ionisation energies and electron affinities (the second one of oxygen about 750, it cannot be measured on the lone ion);
// the end: enthalpies of formation, MgO −601.6, Mg(g) +147.1, O(g) +249.2; the lattice is the difference
const MGE=[['Mg + O',0],['Mg⁺ + e⁻ + O',738],['Mg²⁺ + 2 e⁻ + O',2189],['Mg²⁺ + e⁻ + O⁻',2048],['Mg²⁺ + O²⁻',2800],['MgO',-1000]],MGL=['+738','+1451','−141','≈ +750','≈ −3800'];
function mgostair(){
  const Y=e=>150-e/2800*118,x=i=>[8,64,120,176,232,298][i],w=52,g=n=>n.replace(/(\d)(\d{3})$/,(m,a,b)=>a+(A.num('1.5')==='1,5'?'':',')+b);
  return out(`viewBox="0 0 354 228" aria-hidden="true" focusable="false"><path d="M4 ${Y(0)}H350" stroke="var(--mute)" stroke-dasharray="3 4"/><text x="350" y="${Y(0)-5}" text-anchor="end" class="k">0</text>
  ${MGE.map(([n,e],i)=>`<path d="M${x(i)} ${f1(Y(e))}h${w}" stroke="${i===5?'#15803d':'var(--ink)'}" stroke-width="4.5"/>`).join('')}
  ${MGL.map((t,i)=>{const a=Y(MGE[i][1]),b=Y(MGE[i+1][1]),up=b<a,X=i===4?291:x(i+1)-2,c=up?'#dc2626':'#15803d';return`<path d="M${X} ${f1(a)}V${f1(b+(up?9:-9))}" stroke="${c}" stroke-width="${i===4?6:3}"/><path d="M${X} ${f1(b+(up?1:-1))}l-${i===4?9:6} ${up?10:-13}h${i===4?18:12}Z" fill="${c}"/>`}).join('')}
  ${ttl(38,Y(738)+20,'+738',12)}${ttl(92,Y(1500)+4,g('+1451'),12)}${ttl(148,Y(2189)-9,'−141',12)}${ttl(202,Y(2800)+6,'≈ +750',12)}${ttl(258,Y(900),g('≈ −3800'),12)}${ttl(324,f1(Y(-1000)+18),g('≈ −1000'),12)}
  ${sub(34,167,'Mg + O')}${ttl(258,Y(2800)-8,'Mg²⁺ + O²⁻',12)}${ttl(324,f1(Y(-1000)-9),'MgO',14)}<text x="8" y="14" class="k">kJ/mol</text>
  ${sub(120,190,tr('taking and giving electrons'))}${sub(120,206,tr('costs about {0}',g('2800')))}${sub(248,220,tr('the ions form a crystal'))}`,
  {note:tr('From one mole of single atoms to the crystal. Red arrows cost energy, green ones give it back. The second electron of oxygen cannot be measured on the lone ion; its value of about 750, and with it that of the lattice, is worked out from crystals.'),
   alt:MGE.map(([n,e],i)=>`${n}: ${i>3?'≈ ':''}${g(String(e).replace('-','−'))} kJ/mol`).join('; ')+'.'});
}
// ----- spin, Hund's rule and the split d orbitals
let sgo='seen',hpn='N',hdn='6',hwy='C',hrl='Fe',dcl='oct',syl='t',hln='6';
const AR='light-dark(#1d4ed8,#8fc1ff)',PO='#f2743a',NE='#3f86ff',RDC='light-dark(#dc2626,#ff8a80)';
// one orbital box with arrows: s = 'u', 'd', 'ud', 'uu' or '', z its size, no: the numbers of the electrons
const arw=(x,y,z,up,c=AR)=>{const h=z*.33,k=up?1:-1;return`<path class="sa" d="M${f1(x)} ${f1(y+k*h)}V${f1(y-k*h)}M${f1(x-z*.12)} ${f1(y-k*(h-z*.15))}L${f1(x)} ${f1(y-k*h)}L${f1(x+z*.12)} ${f1(y-k*(h-z*.15))}" fill="none" stroke="${c}" stroke-width="${f1(Math.max(1.8,z*.062))}" stroke-linecap="round" stroke-linejoin="round"/>`};
const obx=(x,y,z,s,c)=>`<rect class="ob" x="${f1(x)}" y="${f1(y)}" width="${z}" height="${z}" rx="${f1(z*.1)}" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>${[...s].map((a,i)=>arw(x+z*(s.length>1?.31+.38*i:.5),y+z/2,z,a==='u',c)).join('')}`;
const row0=(x,y,z,L,g=4)=>L.map((s,i)=>obx(x+i*(z+g),y,z,s)).join('');
const hfill=(w,n)=>Array.from({length:w},(_,i)=>i+w<n?'ud':i<n?'u':''),lone1=L=>L.filter(s=>s.length===1).length;
function sterng(){
  const S=sgo==='seen',Y=78,sp=S?[[Y-30],[Y+30]]:[[Y]];
  return out(`viewBox="0 0 354 176" aria-hidden="true" focusable="false"><rect x="6" y="${Y-22}" width="50" height="44" rx="6" fill="#6b7280" stroke="var(--ink)"/><circle cx="29" cy="${Y}" r="9" fill="#d6dbe2"/><path d="M56 ${Y}H94" stroke="#9aa4b2" stroke-width="5"/>
  <path d="M94 ${Y-34}V${Y-5}M94 ${Y+5}V${Y+34}" stroke="var(--ink)" stroke-width="6"/>
  <path d="M94 ${Y}H128" stroke="#9aa4b2" stroke-width="4"/>${S?`<path d="M128 ${Y}C180 ${Y} 200 ${Y-8} 306 ${Y-32}" fill="none" stroke="#f2743a" stroke-width="4"/><path d="M128 ${Y}C180 ${Y} 200 ${Y+8} 306 ${Y+32}" fill="none" stroke="#3f86ff" stroke-width="4"/>`:`<path d="M128 ${Y}C180 ${Y} 200 ${Y-8} 306 ${Y-32}V${Y+32}C200 ${Y+8} 180 ${Y} 128 ${Y}Z" fill="#9aa4b2" fill-opacity=".55"/>`}
  <path d="M122 ${Y-58}H214V${Y-32}L168 ${Y-18}L122 ${Y-32}Z" fill="#e5675b" fill-opacity=".85" stroke="#0007"/><path d="M122 ${Y+58}H214V${Y+20}H190Q168 ${Y+34} 146 ${Y+20}H122Z" fill="#6f9bea" fill-opacity=".85" stroke="#0007"/><text x="168" y="${Y-38}" text-anchor="middle" style="${wt};font-size:15px;fill:#111">N</text><text x="168" y="${Y+52}" text-anchor="middle" style="${wt};font-size:15px;fill:#111">S</text>
  <rect x="306" y="${Y-56}" width="9" height="112" fill="#d6dbe2" stroke="#0007"/>${S?`<rect x="305" y="${Y-38}" width="11" height="12" rx="3" fill="#111"/><rect x="305" y="${Y+26}" width="11" height="12" rx="3" fill="#111"/>${arw(335,Y-32,34,true)}${arw(335,Y+32,34,false)}`:`<rect x="305" y="${Y-38}" width="11" height="76" rx="3" fill="#111" fill-opacity=".65"/>`}
  ${sub(34,Y+76,tr('silver vapour'))}${sub(168,Y+76,tr('uneven magnet'))}${sub(308,Y+76,tr('glass plate'))}${ttl(177,172,tr(S?'seen: two spots, nothing between':'expected: one smear'),13)}`,
  {opts:[['exp',tr('expected'),'',!S],['seen',tr('seen'),'',S]],set:k=>{sgo=k},
   note:tr(S?'The magnet sorts the silver atoms into two groups. Each has one lone outer electron, and along the direction of the magnet its spin gives only one of two answers: up or down.':'Tiny magnets that could point in any direction would be deflected by any amount and leave one smear.')+' '+tr('A sketch, the split drawn much wider than it was.'),
   alt:tr('A beam of silver atoms passes between the poles of an uneven magnet and lands on a glass plate.')+' '+tr(S?'seen: two spots, nothing between':'expected: one smear')+'.'});
}
function spinbox(){
  const R=[[['u','d'],'one electron, alone','unpaired; either drawing is right'],[['ud'],'two electrons, a pair','opposite spins, together no magnet'],[['uu'],'impossible in one box','equal spins: the Pauli principle forbids it'],[[''],'empty orbital','a place, but no electron in it']],z=40;
  return out(`viewBox="0 0 354 222" aria-hidden="true" focusable="false">${R.map(([B,a,b],i)=>{const y=6+i*54,x0=B.length>1?2:37;return B.map((s,j)=>obx(x0+j*(z+30),y,z,s,i===2?RDC:AR)).join('')+(B.length>1?sub(x0+z+15,y+z/2+4,tr('or')):'')+(i===2?`<path d="M29 ${y-3}L${37+z+8} ${y+z+3}M${37+z+8} ${y-3}L29 ${y+z+3}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`:'')+`<text x="118" y="${y+19}" class="k" style="${wt};font-size:13px">${tr(a)}</text><text x="118" y="${y+36}" class="k">${tr(b)}</text>`}).join('')}`,
  {note:tr('A box is an orbital, an arrow an electron, its direction the spin. In a free atom no direction counts as up: a lone electron is drawn upwards only by custom. What counts is whether two arrows point the same way or opposite ways.'),
   alt:R.map(([,a,b])=>`${tr(a)}: ${tr(b)}`).join('; ')+'.'});
}
// electrons put one by one into the boxes of a subshell; numbers show the order
const HP=['B','C','N','O','F','Ne'],HPN=['boron','carbon','nitrogen','oxygen','fluorine','neon'],HD=['Ti³⁺','V³⁺','Cr³⁺','Mn³⁺','Mn²⁺','Fe²⁺','Co²⁺','Ni²⁺','Cu²⁺','Zn²⁺'];
function hundf(w,n,name,k,opts,set){
  const L=hfill(w,n),z=w===3?64:54,g=6,x0=(354-w*z-(w-1)*g)/2,u=lone1(L);
  return out(`viewBox="0 0 354 134" aria-hidden="true" focusable="false">${ttl(177,16,`${name}: ${k}${SUP(n)}`,15)}${row0(x0,26,z,L,g)}
  ${L.map((s,i)=>[...s].map((_,j)=>`<text x="${f1(x0+i*(z+g)+z*(s.length>1?.31+.38*j:.5))}" y="${26+z+15}" text-anchor="middle" class="k">${j*w+i+1}.</text>`).join('')).join('')}${ttl(177,128,u?tr('{0} unpaired',u):tr('all in pairs'),14)}`,
  {opts,set,note:tr('The numbers show the order. First every box gets one electron, all with their arrows the same way; only when none is empty does a second one join, pointing the opposite way.')+' '+tr(n<=w?n===w?'Here the subshell is exactly half full: no other filling has more lone electrons.':'It does not matter which boxes stay empty: they have the same energy.':n===2*w?'Here the subshell is full, and no lone electron is left.':'From here on every new electron makes a pair, and the number of lone ones falls again.'),
   alt:`${name}: ${k}${SUP(n)}. ${L.map(s=>s.length).join(', ')}. ${u?tr('{0} unpaired',u):tr('all in pairs')}.`});
}
const hundp=()=>hundf(3,HP.indexOf(hpn)+1,tr(HPN[HP.indexOf(hpn)]),'2p',HP.map(s=>[s,s,'',s===hpn]),k=>{hpn=k});
const hundd=()=>hundf(5,+hdn,HD[hdn-1],'3d',HD.map((s,i)=>[String(i+1),s,'',String(i+1)===hdn]),k=>{hdn=k});
// the two lowest terms of p² and p⁴ and the gap between them, eV (NIST). The third, ¹S, cannot be drawn with boxes (the pair is spread over all three orbitals) and is left to the expert tour on spectra
const HWY={C:['2p²',1.26],Si:['3p²',.78],O:['2p⁴',1.97]};
function hundwhy(){
  const[k,E]=HWY[hwy],four=k.endsWith('⁴'),y0=202,y1=y0-E/1.97*150,B=four?[['ud','u','u'],['ud','ud','']]:[['u','u',''],['ud','','']],nm=tr({C:'carbon',Si:'silicon',O:'oxygen'}[hwy]),d=`${A.num(E.toFixed(2))} eV`,T=['two parallel spins: lowest',four?'opposite spins, two pairs: higher':'opposite spins, one pair: higher'],GN='light-dark(#15803d,#7fd6a0)';
  return out(`viewBox="0 0 354 240" aria-hidden="true" focusable="false">${ttl(177,15,`${nm}, ${k}`,14)}<path d="M12 224V24m-5 9l5-9 5 9" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="20" y="234" class="k">${tr('energy')}</text>
  <path class="lv" d="M26 ${y0}H124" stroke="${GN}" stroke-width="5"/><path class="lv" d="M26 ${f1(y1)}H124" stroke="var(--ink)" stroke-width="5"/>
  <path d="M44 ${y0-4}V${f1(y1+12)}" stroke="#d97706" stroke-width="3"/><path d="M44 ${f1(y1+4)}l-6 10h12Z" fill="#d97706"/><text x="54" y="${f1((y0+y1)/2+5)}" class="k" style="${wt};font-size:14px">${d}</text>
  ${[y0,y1].map((y,q)=>`${row0(136,y-17,34,B[q])}<text x="136" y="${f1(y+31)}" class="k">${tr(T[q])}</text>`).join('')}`,
  {opts:Object.keys(HWY).map(s=>[s,s,'',s===hwy]),set:q=>{hwy=q},
   note:tr('The same electrons in the same subshell. The energy between the two levels is read from the light of the atoms: this much is needed to turn the parallel spins into opposite ones.')+' '+tr('The boxes show the upper level only roughly.'),
   alt:`${nm}, ${k}: ${tr(T[0])}; ${tr(T[1])}, +${d}.`});
}
// ground term by Hund's three rules, for one open subshell
const HRL={C:[1,2,'2p'],N:[1,3,'2p'],O:[1,4,'2p'],Ti:[2,2,'3d'],Fe:[2,6,'3d'],Nd:[3,4,'4f']},jhf=v=>v%2?`${v}/2`:String(v/2);
const gterm=(l,n)=>{const w=2*l+1,F=hfill(w,n),S2=lone1(F),Lq=Math.abs(F.reduce((s,b,i)=>s+b.length*(l-i),0)),J2=n<w?Math.abs(2*Lq-S2):n===w?S2:2*Lq+S2;return{F,S2,L:Lq,J2}};
function hundrules(){
  const[l,n,k]=HRL[hrl],w=2*l+1,{F,S2,L,J2}=gterm(l,n),z=w===7?40:46,x0=(354-w*(z+4)+4)/2,c='SPDFGHI'[L],R=[[tr('most parallel spins'),`S = ${jhf(S2)}, 2S + 1 = ${S2+1}`],[tr('largest orbital motion'),`L = ${L} → ${c}`],[tr(n<w?'less than half full: smallest J':n===w?'half full: L is 0, only the spin counts':'more than half full: largest J'),n<w?`J = |L − S| = ${jhf(J2)}`:n===w?`J = S = ${jhf(J2)}`:`J = L + S = ${jhf(J2)}`]];
  return out(`viewBox="0 0 354 262" aria-hidden="true" focusable="false">${ttl(177,16,`${hrl}: ${k}${SUP(n)}`,15)}${row0(x0,26,z,F)}${F.map((_,i)=>`<text x="${f1(x0+i*(z+4)+z/2)}" y="${26+z+15}" text-anchor="middle" class="k">${l-i>0?'+':l-i<0?'−':''}${Math.abs(l-i)}</text>`).join('')}
  ${R.map(([a,b],i)=>`<text x="10" y="${114+i*38}" class="k" style="${wt}">${i+1}. ${a}</text><text x="26" y="${130+i*38}" class="k">${b}</text>`).join('')}
  <text x="177" y="244" text-anchor="middle" class="k" style="${wt};font-size:30px"><tspan dy="-11" font-size="17">${S2+1}</tspan><tspan dy="11">${c}</tspan><tspan dy="7" font-size="17">${jhf(J2)}</tspan></text>`,
  {opts:Object.keys(HRL).map(s=>[s,s,'',s===hrl]),set:q=>{hrl=q},
   note:tr('Below each box stands its share of the orbital motion, from +ℓ to −ℓ. Fill from the left, one each, then pairs; the sum of the shares is L.')+' '+tr('Use the rules only for the lowest term and for one open subshell.'),
   alt:`${hrl}: ${k}${SUP(n)}. ${R.map(([a,b],i)=>`${i+1}. ${a}: ${b}`).join('; ')}. ${SUP(S2+1)}${c}, J = ${jhf(J2)}.`});
}
// a 3d orbital as a cloud of dots: radial part r⁶e^(−2ζr) of a hydrogen-like 3d orbital, 97% within the distance 1; always the same draw
const DF={'z²':(x,y,z)=>(3*z*z-1)/2,'x²−y²':(x,y)=>.866*(x*x-y*y),xy:(x,y)=>1.732*x*y,xz:(x,y,z)=>1.732*x*z,yz:(x,y,z)=>1.732*y*z,'z²−x²':(x,y,z)=>.866*(z*z-x*x),'z²−y²':(x,y,z)=>.866*(z*z-y*y)},dmem={};
function dpts(k){
  if(dmem[k])return dmem[k];let s=71;const r=()=>(s=s*16807%2147483647)/2147483647,P=[];for(let i=0;i<9;i++)r();
  while(P.length<800){const z=2*r()-1,a=2*Math.PI*r(),q=Math.sqrt(1-z*z),x=q*Math.cos(a),y=q*Math.sin(a),v=DF[k](x,y,z);if(r()>v*v)continue;let R=0;for(let i=0;i<7;i++)R-=Math.log(r());R/=12.6;if(R<=1.1)P.push([x*R,y*R,z*R,v>0])}
  return dmem[k]=P;
}
const VW=[.42,-.38],prj=(x,y,z)=>{const[ca,sa,cb,sb]=[Math.cos(VW[0]),Math.sin(VW[0]),Math.cos(VW[1]),Math.sin(VW[1])],v=x*sa+y*ca;return[x*ca-y*sa,-(z*cb+v*sb),v*cb-z*sb]};
const LG={oct:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],tet:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v=>v.map(c=>c/Math.sqrt(3))),'':[]};
function dcl0(k,cx,cy,R,lig='',ax=true){
  const p=(v,m=1)=>{const[a,b,c]=prj(v[0]*m,v[1]*m,v[2]*m);return[cx+a*R,cy+b*R,c]},pt=dpts(k),L=LG[lig].map(v=>p(v,1.08)),ball=q=>`<circle class="lg" cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(R*.115)}" fill="#9aa4b2" stroke="var(--ink)" stroke-width="1.2"/>`;
  const dots=(pos,back)=>`<path d="${pt.filter(q=>q[3]===pos).map(q=>p(q)).filter(q=>(q[2]>0)===back).map(q=>`M${f1(q[0])} ${f1(q[1])}h0`).join('')}" stroke="${pos?PO:NE}" stroke-width="2.1" stroke-linecap="round" stroke-opacity="${back?.5:.95}"/>`;
  return`<g class="dc">${ax?[[1,0,0],[0,1,0],[0,0,1]].map((v,i)=>{const a=p(v,-1),b=p(v,1),t=p(v,1.24);return`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="var(--mute)" stroke-width="1"/>${lig?'':`<text x="${f1(t[0])}" y="${f1(t[1]+4)}" text-anchor="middle" class="k">${'xyz'[i]}</text>`}`}).join(''):''}${L.filter(q=>q[2]>.05).map(ball).join('')}${dots(true,true)}${dots(false,true)}${dots(true,false)}${dots(false,false)}${L.filter(q=>q[2]<=.05).map(ball).join('')}</g>`;
}
const EG='e<tspan dy="4" font-size="10">g</tspan>',T2='t₂<tspan dy="4" font-size="10">g</tspan>';
function dclouds(){
  const O=dcl==='oct',E2=['z²','x²−y²'],T3=['xy','xz','yz'],up=O?E2:T3,lo=O?T3:E2,X=L=>L.length===2?[130,258]:[76,188,301],R=42;
  const rw=(L,y)=>L.map((k,i)=>dcl0(k,X(L)[i],y,R,dcl)+ttl(X(L)[i],y+67,k,13)).join(''),lab=(y,t)=>`<text x="6" y="${y+5}" class="k" style="${wt};font-size:17px">${t}</text>`;
  return out(`viewBox="0 0 354 290" aria-hidden="true" focusable="false">${rw(up,56)}${rw(lo,206)}${lab(56,O?EG:'t₂')}${lab(206,O?T2:'e')}<path d="M16 ${O?184:174}V${O?88:98}" stroke="#d97706" stroke-width="3"/><path d="M16 ${O?78:88}l-6 11h12Z" fill="#d97706"/><text x="26" y="136" class="k" style="${wt};font-size:15px">Δ</text>`,
  {opts:[['oct',tr('six ligands: octahedron'),'',O],['tet',tr('four ligands: tetrahedron'),'',!O]],set:k=>{dcl=k},
   note:tr(O?'Grey balls: ligands on the axes. The lobes of the upper two orbitals run straight into them, those of the lower three pass between them.':'Grey balls: ligands at four corners of a cube, between the axes. No orbital points straight at them, but the three with lobes between the axes come closer. The order turns round, and the gap is smaller.')+' '+tr('Orange and blue: opposite signs of the wave.'),
   alt:tr(O?'Dot clouds of the five d orbitals among six ligands. Above, e_g: z² and x²−y², pointing at the ligands. Below, t₂g: xy, xz and yz, pointing between them.':'Dot clouds of the five d orbitals among four ligands. Above, t₂: xy, xz and yz. Below, e: z² and x²−y².')});
}
// what the letters of t2g and eg stand for
const lobe=(x,y,a,L,w,c)=>`<ellipse cx="${f1(x+L/2*Math.cos(a*Math.PI/180))}" cy="${f1(y-L/2*Math.sin(a*Math.PI/180))}" rx="${L/2}" ry="${w}" transform="rotate(${-a} ${f1(x+L/2*Math.cos(a*Math.PI/180))} ${f1(y-L/2*Math.sin(a*Math.PI/180))})" fill="${c}" fill-opacity=".82" stroke="#0006"/>`;
const clov=(x,y,s)=>`<path d="M${x-40} ${y}H${x+40}M${x} ${y-40}V${y+40}" stroke="var(--mute)"/>${[45,135,225,315].map((a,i)=>lobe(x,y,a,38,11,(i%2===0)===s?PO:NE)).join('')}`,dumb=(x,y,s)=>`<path d="M${x-40} ${y}H${x+40}M${x} ${y-42}V${y+42}" stroke="var(--mute)"/>${lobe(x,y,90,37,14,s?PO:NE)}${lobe(x,y,270,37,14,s?NE:PO)}`;
const SY={t:['t','three alike'],two:['2','a quarter turn'],g:['g','through the centre'],e:['e','two alike']};
function symlab(){
  const k=syl,big=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" style="${wt};font-size:26px" class="k">${t}</text>`,go=(x,y,w)=>`<path d="M${x} ${y}h${w-8}" stroke="var(--ink)" stroke-width="3"/><path d="M${x+w} ${y}l-10 -6v12Z" fill="var(--ink)"/>`;
  let b,H=200,note,alt;
  if(k==='t'){H=158;b=['xy','yz','xz'].map((q,i)=>dcl0(q,[62,180,298][i],62,42)+ttl([62,180,298][i],134,q,14)).join('')+go(108,130,28)+go(224,130,28);b+=sub(177,153,tr('a third of a turn about the diagonal of the cube'));
    note=tr('t: a set of three. A third of a turn about the diagonal between x, y and z carries xy into yz, yz into xz and xz back into xy. If six equal neighbours cannot tell them apart, their energies must be equal.');alt=tr('The clouds of xy, yz and xz: the same shape in three positions.')}
  else if(k==='e'){H=158;b=['z²−x²','z²−y²','z²'].map((q,i)=>dcl0(q,[62,180,298][i],62,42)+ttl([62,180,298][i],134,q,14)).join('')+big(122,48,'+')+big(240,48,'=')+sub(177,153,tr('two clovers added give the odd one out'));
    note=tr('e: a set of two. There are three clovers along the axes, x²−y², z²−x² and z²−y², but any one follows from the other two, so only two count. The usual choice is x²−y² and the sum of the other two: that is z², short for 2z²−x²−y², with its two lobes and a ring. It looks different, yet belongs to the same set.');alt=tr('The clouds of z²−x² and z²−y² added give z².')}
  else{const G=k==='g',D=(y,f,s2,t,l)=>f(46,y,true)+go(92,y,34)+f(172,y,s2)+`<text x="217" y="${y-4}" class="k" style="${wt};font-size:22px">${l}</text><text x="217" y="${y+15}" class="k">${tr(t)}</text>`;H=226;
    b=sub(46,14,tr('before'))+sub(172,14,tr('after'))+(G?D(66,clov,true,'signs the same','g')+D(172,dumb,false,'signs swapped','u'):D(66,clov,false,'signs swapped','2')+D(172,dumb,true,'signs the same','1'))+`<text x="92" y="50" class="k">d: xy</text><text x="92" y="156" class="k">p: z</text>`;
    note=tr(G?'g, from German gerade, even: move every point through the centre to the opposite side, and the wave keeps its sign. All d orbitals do this. In p orbitals the sign changes: u, ungerade, odd. A tetrahedron has no such centre, so there the g is left out: e and t₂.':'2: turn xy by a quarter about the axis at right angles to it, and orange and blue change places. A set of three that keeps its signs in such a turn, like the p orbitals, gets a 1. The number does not count electrons, and it has nothing to do with the shell.');
    alt=tr(G?'Through the centre: the clover of a d orbital keeps its colours, the two lobes of a p orbital swap them.':'After a quarter turn the clover xy has its colours swapped; a p orbital turned about its own axis is unchanged.')}
  return out(`viewBox="0 0 354 ${H}" aria-hidden="true" focusable="false">${b}`,{opts:Object.entries(SY).map(([q,[n,f]])=>[q,`<b>${n}</b>: ${tr(f)}`,'',q===k]),set:q=>{syl=q},note,alt});
}
// the same number of d electrons with a small and with a large gap
function hilo(){
  const d=+hln,fl=st=>{const t=['','',''],g=['',''],o=[t,t,t,g,g],ix=[0,1,2,0,1],Q=st?[0,1,2,0,1,2,3,4,3,4]:[0,1,2,3,4,0,1,2,3,4];for(let i=0;i<d;i++){const q=Q[i];o[q][ix[q]]+=o[q][ix[q]]?'d':'u'}return[t,g]};
  // bars on one scale: the gap from level to level, and the cost of a pair, the same on both sides
  const bar=(x,y,h,c,t)=>`<path class="cb" d="M${x} ${y}v${-h}" stroke="${c}" stroke-width="9"/><text x="${x}" y="${y-h-5}" text-anchor="middle" class="k" style="${wt};font-size:14px">${t}</text>`;
  const one=(x,st)=>{const[t,g]=fl(st),yt=st?150:130,yg=st?36:66,u=lone1(t)+lone1(g);return[ttl(x+62,16,tr(st?'Δ > P: low spin':'Δ < P: high spin').replace('<','&lt;'),13)+row0(x+18,yg,32,g)+row0(x,yt,32,t)+bar(x+118,yt+16,yt-yg,'#d97706','Δ')+bar(x+136,yt+16,92,'#7a8596','P')+ttl(x+52,206,u?tr('{0} unpaired',u):tr('all in pairs'),13),u]};
  const H=one(32,0),L=one(204,1),same=H[1]===L[1];
  return out(`viewBox="0 0 354 212" aria-hidden="true" focusable="false"><path d="M188 8V206" class="g"/>${H[0]}${L[0]}<text x="2" y="86" class="k" style="${wt}">${EG}</text><text x="2" y="150" class="k" style="${wt}">${T2}</text>`,
  {opts:['3','4','5','6','7','8'].map(q=>[q,`d${SUP(q)}`,'',q===hln]),set:q=>{hln=q},
   note:tr(same?'Here there is no choice: small gap or large, the electrons end up in the same boxes.':'Δ is the cost of the climb, P the cost of making a pair. On the left the climb is cheaper, so the electrons spread out over all five boxes. On the right the pair is cheaper, so the lower boxes fill first. Inside one level the climb costs nothing, and there Hund’s rule always holds.')+' '+tr('The lengths of the bars are only examples.'),
   alt:`d${SUP(d)}: ${tr('Δ < P: high spin').replace('<','&lt;')}: ${H[1]}; ${tr('Δ > P: low spin')}: ${L[1]}. (${tr('Unpaired electrons')})`});
}
function qgrid(){
  const z=17,X=l=>[24,51,116,219][l]+0,W=l=>(2*l+1)*19-2;
  return out(`viewBox="0 0 354 170" aria-hidden="true" focusable="false">${['s','p','d','f'].map((k,l)=>ttl(X(l)+W(l)/2,14,k,15)+sub(X(l)+W(l)/2,30,`ℓ = ${l}`)).join('')}
  ${[1,2,3,4].map(n=>{const y=42+(n-1)*32;return`<text x="2" y="${y+14}" class="k" style="${wt};font-size:15px">${n}</text>${[0,1,2,3].filter(l=>l<n).map(l=>Array.from({length:2*l+1},(_,i)=>`<rect class="ob" x="${X(l)+i*19}" y="${y}" width="${z}" height="${z}" rx="3" fill="${C('spdf'[l])}" stroke="#0008"/>`).join('')).join('')}`}).join('')}`,
  {note:tr('Every box is one orbital. Rows: the shell n. Columns: the type ℓ, which stops at n − 1. The third number tells the boxes of one group apart; it runs from −ℓ to +ℓ. So the shells have 1, 4, 9 and 16 orbitals.'),
   alt:tr('The orbitals of the first four shells: 1s; 2s and three 2p; 3s, three 3p and five 3d; 4s, three 4p, five 4d and seven 4f.')});
}
// ----- how an electron configuration is written: [symbol, [subshell, electrons] …, noble gas of the core, its electrons]
let ecs='O',dil='1',ast='s',oxr='Mg';
const ECF=Object.fromEntries(Object.entries({O:'1s2 2s2 2p4',Na:'1s2 2s2 2p6 3s1',Cl:'1s2 2s2 2p6 3s2 3p5',Fe:'1s2 2s2 2p6 3s2 3p6 3d6 4s2'}).map(([k,v])=>[k,v.split(' ').map(x=>[x.slice(0,2),+x.slice(2)])])),ECN={O:['He',2],Na:['Ne',10],Cl:['Ne',10],Fe:['Ar',18]},UP=n=>[...String(n)].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
function econf(){
  const L=ECF[ecs],[g,gn]=ECN[ecs],T=L.map(([k,n])=>k+UP(n)),ps=k=>'spdf'.indexOf(k[1]),cap=[2,6,10],X=[62,122,218];let c=0;const core=L.map(([,n])=>(c+=n)<=gn),rows=+L[L.length-1][0][0],Y=r=>8+(r-1)*36,H=Y(rows)+36,sh=`[${g}] `+T.filter((_,i)=>!core[i]).join(' '),Z=L.reduce((a,[,n])=>a+n,0);
  return out(`viewBox="0 0 354 ${H+58}" aria-hidden="true" focusable="false">${Array.from({length:rows},(_,i)=>`<text x="4" y="${Y(i+1)+20}" class="k">${tr('shell {0}',i+1)}</text>`).join('')}${L.map(([k,n],i)=>{const p=ps(k),x=X[p],y=Y(+k[0]),w=[54,90,130][p];return`<g${core[i]?' opacity=".5"':''}><rect x="${x}" y="${y}" width="${w}" height="30" rx="5" fill="${A.bc[k[1]]}" fill-opacity=".28" stroke="${A.bc[k[1]]}" stroke-width="1.5"/><text x="${x+7}" y="${y+20}" class="k" style="${wt};font-size:13.5px">${T[i]}</text>${Array.from({length:cap[p]},(_,j)=>`<circle cx="${x+w-7-(cap[p]-1-j)*8.6}" cy="${y+15}" r="3.4" fill="${j<n?EA:'none'}" stroke="${j<n?'#0007':'var(--mute)'}"/>`).join('')}</g>`}).join('')}
  ${ttl(177,H+18,`${ecs}: ${T.join(' ')}`,14)}${ttl(177,H+44,`= ${sh}`,16)}`,
  {opts:Object.keys(ECF).map(k=>[k,k,'',k===ecs]),set:k=>{ecs=k},
   note:tr('Each dot is an electron, an empty ring a free place. The pale part is the core, arranged as in {0}: the symbol in brackets stands for it.',`${g} (${gn})`)+(ecs==='Fe'?' '+tr('4s is filled before 3d, but it is written after it.'):''),
   alt:`${ecs}, ${Z}: ${T.join(' ')} = ${sh}`});
}
// the same salt in more and more water: 20 dots, 0.005 mol each
const DIL={1:.5,2:1,10:5};
function dilute(){
  const f=+dil,h=20*f,x0=22,w=130,y1=222,V=DIL[dil],n=v=>A.num(String(v)),cols=f===1?10:f===2?10:4,rows=20/cols;
  return out(`viewBox="0 0 354 234" aria-hidden="true" focusable="false"><rect x="${x0}" y="${y1-h}" width="${w}" height="${h}" fill="#9fd0f5"/><path d="M${x0-1.5} 10V${y1-8}a10 10 0 0 0 10 10h${w-17}a10 10 0 0 0 10 -10V10" fill="none" stroke="var(--mute)" stroke-width="3"/>
  ${Array.from({length:20},(_,i)=>{const c=i%cols,r=Math.floor(i/cols),jx=f===10?((i*7)%5-2)*4:0,jy=f===10?((i*3)%5-2)*5:0;return`<circle cx="${f1(x0+(c+.5)*w/cols+jx)}" cy="${f1(y1-h+(r+.5)*h/rows+jy)}" r="3.6" fill="#fff" stroke="#111" stroke-width="1.2"/>`}).join('')}
  ${sub(256,40,tr('salt'))}${ttl(256,62,n(.1)+' mol',17)}${sub(256,100,tr('volume of the solution'))}${ttl(256,122,n(V)+' dm³',17)}${sub(256,160,tr('concentration'))}${ttl(256,184,n(.1/V)+' mol/dm³',19)}${sub(256,206,`${n(.1)} ÷ ${n(V)}`)}`,
  {opts:[['1',tr('at the start'),'',f===1],['2',tr('twice the volume'),'',f===2],['10',tr('ten times the volume'),'',f===10]],set:k=>{dil=k},
   note:tr('The 20 dots stand for the same 0.1 mol of salt in every picture. Water is added, no salt is lost: there is only less of it in each litre.'),
   alt:`${n(.1)} mol, ${n(V)} dm³: ${n(.1/V)} mol/dm³`});
}
// 75 molecules of an acid; the red dot is the H⁺ it can give. 1 in 75 for acetic acid at 0.1 mol/dm³ (1.3%)
function acidstr(){
  const s=ast==='s',on=i=>s||i===37;
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${Array.from({length:75},(_,i)=>{const x=16+i%15*22.6,y=16+Math.floor(i/15)*24,g=on(i);return`<circle cx="${f1(x)}" cy="${y}" r="8" fill="${g?'#8bd3a0':'#cfd5dc'}" stroke="${g?'#111':'#0006'}" stroke-width="${g&&!s?2.4:.8}"/>${g?`<text x="${f1(x)}" y="${y+4.5}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">−</text>`:`<circle cx="${f1(x+7)}" cy="${y-6}" r="4.2" fill="#ff6b6b" stroke="#0007" stroke-width=".7"/>`}`}).join('')}
  ${ttl(177,146,s?'HCl + H₂O → H₃O⁺ + Cl⁻':'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻',14)}${ttl(177,172,`pH ${s?1:A.num('2.9')}`,18)}${sub(177,194,tr(s?'all have given their H⁺ away':'about 1 in 75 has given its H⁺ away'))}`,
  {opts:[['s',tr('strong: hydrochloric acid'),'',s],['w',tr('weak: acetic acid'),'',!s]],set:k=>{ast=k},
   note:tr(s?'Grey with a red dot: a molecule that still has its H⁺. Green: one that has given it to water. In a strong acid practically no whole molecule is left. The water is not drawn.':'The same number of molecules in the same volume, 0.1 mol in a litre. H⁺ ions keep going over and coming back; at any moment only about one molecule in 75 is without its own.'),
   alt:tr(s?'Strong acid: all 75 molecules have given their H⁺ away.':'Weak acid: one molecule of 75 has given its H⁺ away.')});
}
// oxidation states before and after a reaction
const OXC={Mg:['2 Mg + O₂ → 2 MgO',[['Mg',0,2],['O',0,-2]]],C:['C + O₂ → CO₂',[['C',0,4],['O',0,-2]]],Na:['HCl + NaOH → NaCl + H₂O',[['H',1,1],['Cl',-1,-1],['Na',1,1],['O',-2,-2]]]};
function oxchange(){
  const[q,L]=OXC[oxr],Y=v=>112-v*17,D=354/L.length,cl=(a,b)=>b>a?'#dc2626':b<a?'#2563eb':'var(--mute)',w=(a,b)=>tr(b>a?'oxidised':b<a?'reduced':'unchanged');
  return out(`viewBox="0 0 354 224" aria-hidden="true" focusable="false"><defs>${['#dc2626','#2563eb'].map((c,i)=>`<marker id="oxM${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker>`).join('')}</defs>${ttl(177,16,q,15)}<path d="M8 112H346" stroke="var(--mute)" stroke-dasharray="3 4"/><text x="352" y="107" text-anchor="end" class="k">0</text>
  ${L.map(([s,a,b],i)=>{const x=D*(i+.5),g=L.length>2?16:34;return`${a!==b?`<path d="M${f1(x-g+13)} ${Y(a)}L${f1(x+g-13)} ${Y(b)+(b>a?12:-12)}" stroke="${cl(a,b)}" stroke-width="3" fill="none" marker-end="url(#oxM${b>a?0:1})"/>`:`<path d="M${f1(x-g+10)} ${Y(a)}H${f1(x+g-10)}" stroke="var(--mute)" stroke-width="3"/>`}${[[x-g,a],[x+g,b]].map(([u,v])=>`<circle cx="${f1(u)}" cy="${Y(v)}" r="14" fill="${ATC[s]||'#d6dbe1'}" stroke="#0007"/><text x="${f1(u)}" y="${Y(v)+4.5}" text-anchor="middle" style="${wt};font-size:12.5px;fill:#111">${ox(v)}</text>`).join('')}${ttl(x,188,s,16)}<text x="${f1(x)}" y="208" text-anchor="middle" class="k" style="${wt};fill:${a===b?'':cl(a,b)}">${w(a,b)}</text>`}).join('')}`,
  {opts:[['Mg',tr('magnesium burns'),'',oxr==='Mg'],['C',tr('carbon burns'),'',oxr==='C'],['Na',tr('acid and base'),'',oxr==='Na']],set:k=>{oxr=k},
   note:tr({Mg:'Up means oxidised, down means reduced. Magnesium hands its electrons over: the numbers are also the charges of the ions in MgO.',C:'In CO₂ the electrons are shared, but oxygen pulls harder and they are counted for it. The numbers are bookkeeping, not charges.',Na:'H⁺ only changes its partner. All the numbers stay as they were, so this is not a redox reaction.'}[oxr]),
   alt:q+': '+L.map(([s,a,b])=>`${s} ${ox(a)} → ${ox(b)}, ${w(a,b)}`).join('; ')});
}
// ----- how fast, how far
let grt='base',bol=300,hie='a',ntw=25,ecl='melt',cou='Ag',mh='b',mpi='s',mdg='O2';
const crv=(f,x0,y0,w,h,n=60)=>'M'+Array.from({length:n+1},(_,i)=>`${f1(x0+i/n*w)} ${f1(y0-f(i/n)*h)}`).join('L'),axs=(x0,y0,w,h,xl,yl)=>`<path d="M${x0} ${y0-h-6}V${y0}H${x0+w+6}" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="${x0+w+4}" y="${y0+17}" text-anchor="end" class="k">${xl}</text><text x="${x0-2}" y="${y0-h-12}" class="k">${yl}</text>`;
// gas from a metal and an acid: a sketch with one speed and one end value for each case
const GRT={base:[1,1,'lumps, 25 °C','The curve to compare with: zinc in lumps, with plenty of acid.'],fine:[2.6,1,'powder','More surface: it starts more steeply, but it ends at the same height, because there is as much zinc.'],warm:[2,1,'10 °C warmer','About twice as fast at the start. The amount of gas at the end is the same.'],half:[1,.5,'half the zinc','Half as many pieces, so it starts half as steeply, and it gives half as much gas.']};
function gasrate(){
  const[k,m,n,t]=GRT[grt],F=(k,m)=>x=>m*(1-Math.exp(-k*3.2*x)),b=grt==='base';
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${axs(20,180,320,140,tr('time'),tr('volume of the gas'))}<path d="${crv(F(1,1),20,180,320,140)}" fill="none" stroke="${b?'#2563eb':'var(--mute)'}" stroke-width="${b?4:2.4}"${b?'':' stroke-dasharray="6 5"'}/>${b?'':`<path d="${crv(F(k,m),20,180,320,140)}" fill="none" stroke="#c2410c" stroke-width="4"/>`}
  <text x="336" y="${b?104:m<1?96:30}" text-anchor="end" class="k" style="${wt}">${tr(n)}</text>`,
  {opts:Object.entries(GRT).map(([q,v])=>[q,tr(v[2]),'',q===grt]),set:q=>{grt=q},note:tr(t)+' '+tr('Sketch.'),alt:`${tr(n)}: ${tr(t)}`});
}
// energies of the molecules of a gas (Maxwell–Boltzmann), hill at 15 kJ/mol; the share beyond it is calculated
const bzE=(e,T)=>{const k=8.314e-3*T;return 2*Math.sqrt(e/Math.PI)*k**-1.5*Math.exp(-e/k)},bzP=(e,T)=>{let s=0;for(let x=e+.01;x<200;x+=.02)s+=bzE(x,T)*.02;return s};
function boltz(){
  const T=+bol,X=e=>20+e*10.6,Y=v=>172-v*560,P=bzP(15,T),L=(a,b)=>Array.from({length:91},(_,i)=>(Math.sqrt(a)+(Math.sqrt(b)-Math.sqrt(a))*i/90)**2).map(e=>`${f1(X(e))} ${f1(Y(bzE(e,T)))}`).join('L'),pc=A.num((100*P).toFixed(P<.05?1:0))+'%';
  return out(`viewBox="0 0 354 214" aria-hidden="true" focusable="false">${axs(20,172,320,142,tr('energy of the molecule'),tr('how many molecules'))}<path d="M${X(15)} 172L${L(15,30)}V172Z" fill="#f59f00"/><path d="M${L(0,30)}" fill="none" stroke="#2563eb" stroke-width="3.5"/><path d="M${X(15)} 172V48" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4"/><text x="${X(15)+7}" y="58" class="k" style="${wt}">${tr('activation energy')}</text>${ttl(262,96,pc,20)}${sub(262,114,tr('can get over the hill'))}<text x="20" y="208" class="k">${tr('0 to 30 kJ/mol; the hill is at 15')}</text>`,
  {opts:[[300,'27 °C','',T===300],[400,'127 °C','',T===400],[600,'327 °C','',T===600]],set:k=>{bol=+k},
   note:tr('The peak gets lower and wider, and the part beyond the hill grows many times over. The curves are calculated for a gas; the height of the hill is an example.'),alt:`${T-273} °C: ${pc} ${tr('can get over the hill')}`});
}
// 100 molecules, 443 °C: Bodenstein found 22% of the hydrogen iodide decomposed
function hieq(){
  const a=hie==='a',F=x=>1-Math.exp(-4.5*x),hi=x=>a?78*F(x):100-22*F(x),el=x=>(100-hi(x))/2,W=200;
  return out(`viewBox="0 0 354 208" aria-hidden="true" focusable="false">${axs(20,178,W,142,tr('time'),tr('molecules'))}<path d="${crv(x=>hi(x)/100,20,178,W,142)}" fill="none" stroke="#7c3aed" stroke-width="4"/><path d="${crv(x=>el(x)/100,20,178,W,142)}" fill="none" stroke="#d97706" stroke-width="4"/>
  <text x="232" y="${f1(178-78*1.42+5)}" class="k" style="${wt};font-size:14px">78 HI</text><text x="232" y="${f1(178-11*1.42+1)}" class="k" style="${wt};font-size:14px">11 H₂ + 11 I₂</text>${sub(288,30,tr('at the start'))}${ttl(288,50,a?'50 H₂ + 50 I₂':'100 HI',15)}<text x="232" y="90" class="k">${tr('at equilibrium')}</text>`,
  {opts:[['a','H₂ + I₂ →','',a],['b','HI →','',!a]],set:k=>{hie=k},
   note:tr('Both runs end at the same mixture, although they come from opposite sides. The end is measured (443 °C, Bodenstein); the way there is a sketch.'),alt:`${a?'50 H₂ + 50 I₂':'100 HI'} → 78 HI, 11 H₂, 11 I₂`});
}
// N₂O₄ ⇌ 2 NO₂ at 1 bar in all, from the enthalpies and entropies given in the demonstration (kJ/mol, J/(mol K))
const n2x=t=>{const T=t+273.15,K=Math.exp((-57.2e3+175.83*T)/(8.314*T)),a=Math.sqrt(K/(K+4));return 2*a/(1+a)};
function no2eq(){
  const t=+ntw,x=n2x(t),p=Math.round(100*x),n=Math.round(20*x),G=lot(20).slice(0,n);
  return out(`viewBox="0 0 354 188" aria-hidden="true" focusable="false"><rect x="14" y="8" width="196" height="172" rx="22" fill="#fdf6ea" stroke="var(--mute)" stroke-width="3"/><rect x="15.5" y="9.5" width="193" height="169" rx="21" fill="#8a3b12" fill-opacity="${(.05+.6*x).toFixed(2)}"/>${Array.from({length:20},(_,i)=>{const X=36+i%5*38,Y=30+Math.floor(i/5)*42,b=G.includes(i);return b?`<circle cx="${X}" cy="${Y}" r="8" fill="#a3410f" stroke="#111"/>`:`<circle cx="${X-7}" cy="${Y}" r="8" fill="#fff" stroke="#555"/><circle cx="${X+7}" cy="${Y}" r="8" fill="#fff" stroke="#555"/>`}).join('')}
  ${ttl(284,40,t+' °C',20)}<circle cx="238" cy="76" r="8" fill="#a3410f" stroke="#111"/><text x="254" y="81" class="k" style="${wt};font-size:14px">NO₂: ${p}%</text><circle cx="231" cy="106" r="8" fill="#fff" stroke="#555"/><circle cx="245" cy="106" r="8" fill="#fff" stroke="#555"/><text x="260" y="111" class="k" style="${wt};font-size:14px">N₂O₄: ${100-p}%</text>`,
  {opts:[0,25,100].map(k=>[k,k+' °C','',k===t]),set:k=>{ntw=+k},note:tr('Shares of the molecules at 1 bar, calculated from measured energies. The warmer it is, the more brown NO₂ there is.'),alt:`${t} °C: NO₂ ${p}%, N₂O₄ ${100-p}%`});
}
// ----- electrolysis: [anode, its colour, sign of the ion that goes there, what comes], [cathode …], liquid
const ECL={melt:['#4b5563','#8b929c','#f6c65b',['Cl⁻','2 Cl⁻ → Cl₂ + 2 e⁻','Cl₂'],['Na⁺','Na⁺ + e⁻ → Na','Na'],'molten salt','The melt holds only Na⁺ and Cl⁻. Chlorine leaves at the anode, liquid sodium gathers at the cathode.'],
  brine:['#4b5563','#8b929c','#b9dcf5',['Cl⁻','2 Cl⁻ → Cl₂ + 2 e⁻','Cl₂'],['Na⁺','2 H₂O + 2 e⁻ → H₂ + 2 OH⁻','H₂'],'salt water','Na⁺ moves to the cathode too, but there water takes the electrons. Na⁺ and OH⁻ are left: sodium hydroxide.'],
  copper:['#a5512c','#d98a5b','#7dbdf0',['Cu²⁺','Cu → Cu²⁺ + 2 e⁻',''],['Cu²⁺','Cu²⁺ + 2 e⁻ → Cu',''],'copper(II) sulfate','The raw copper on the left dissolves, pure copper grows on the right. Silver and gold fall to the bottom.']};
function ecell(){
  const[ca,cc,lq,an,ct,ln,t]=ECL[ecl],cu=ecl==='copper',tx=(x,y,s,z=13)=>`<text x="${x}" y="${y}" text-anchor="middle" style="${wt};font-size:${z}px;fill:#111">${s}</text>`,ar=(d,k)=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="2.4" marker-end="url(#ec${k==='#3b82f6'?'E':'A'})"/>`,bub=x=>[[0,0],[9,-16],[-7,-28],[5,-42]].map(([a,b])=>`<circle cx="${x+a}" cy="${150+b}" r="4" fill="#fff" stroke="#0007"/>`).join('');
  return out(`viewBox="0 0 354 252" aria-hidden="true" focusable="false"><defs>${[['E','#3b82f6'],['A','#111']].map(([i,k])=>`<marker id="ec${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${k}"/></marker>`).join('')}</defs>
  <path d="M52 92H302V188a10 10 0 0 1 -10 10H62a10 10 0 0 1 -10 -10Z" fill="${lq}"/><path d="M50 74V188a12 12 0 0 0 12 12H292a12 12 0 0 0 12 -12V74" fill="none" stroke="var(--mute)" stroke-width="3"/>
  <path d="M91 60V24H150M204 24H263V60" fill="none" stroke="var(--ink)" stroke-width="2.4"/><rect x="142" y="6" width="70" height="36" rx="6" fill="#e5e7eb" stroke="#0008"/>${tx(156,30,'+',18)}${tx(198,30,'−',18)}
  <rect x="78" y="58" width="26" height="112" rx="3" fill="${ca}" stroke="#0007"/><rect x="250" y="58" width="26" height="112" rx="3" fill="${cc}" stroke="#0007"/>${ar('M100 48V34H134','#3b82f6')}${ar('M220 34H254V48','#3b82f6')}<text x="118" y="54" class="k" style="${wt}">e⁻</text><text x="226" y="54" class="k" style="${wt}">e⁻</text>
  ${cu?tx(177,122,'Cu²⁺',14)+ar('M126 134H228','#111')+[96,86,108,78,100].map((x,i)=>`<circle cx="${x}" cy="${192-i%2*4}" r="3" fill="${i%2?'#f2c94c':'#e5e7eb'}" stroke="#0007"/>`).join(''):tx(140,118,an[0],14)+ar('M154 130H118','#111')+tx(212,118,ct[0],14)+ar('M200 130H236','#111')+bub(66)+(ecl==='brine'?bub(290):`<path d="M282 92q14 -12 18 0v10h-18Z" fill="#cfd5dc" stroke="#0007"/>`)}
  ${an[2]?tx(66,88,an[2],12):''}${ct[2]?`<text x="290" y="${ecl==='brine'?88:78}" text-anchor="middle" style="${wt};font-size:12px;fill:${ecl==='brine'?'#111':'var(--ink)'}">${ct[2]}</text>`:''}${tx(177,186,tr(ln),12)}
  ${ttl(90,218,tr('anode')+' (+)',13)}${ttl(264,218,tr('cathode')+' (−)',13)}<text x="90" y="240" text-anchor="middle" class="k" style="font-size:11.5px">${an[1]}</text><text x="${ecl==='brine'?258:264}" y="240" text-anchor="middle" class="k" style="font-size:11.5px">${ct[1]}</text>`,
  {opts:[['melt',tr('molten salt'),'',ecl==='melt'],['brine',tr('salt water'),'',ecl==='brine'],['copper',tr('cleaning copper'),'',cu]],set:k=>{ecl=k},note:tr(t)+' '+tr('The power supply pushes the electrons from the anode to the cathode.'),alt:`${tr('anode')}: ${an[1]}; ${tr('cathode')}: ${ct[1]}. ${tr(t)}`});
}
// 10 A for an hour: 36 000 C / 96 485 C/mol
const COU={Ag:['silver',1,107.87,'#cfd5dc'],Cu:['copper',2,63.546,'#d98a5b'],Al:['aluminium',3,26.98,'#aebccb']};
function coulomb(){
  const[n,z,m,c]=COU[cou],N=36000/96485,g=N/z*m,dc=(v,d)=>A.num(v.toFixed(d));
  return out(`viewBox="0 0 354 186" aria-hidden="true" focusable="false">${sub(177,16,tr('10 A for one hour: {0} mol of electrons',dc(N,3)))}${Object.entries(COU).map(([s,[k,q,M,col]],i)=>{const G=N/q*M,h=G*2.5,x=30+i*62,on=s===cou;return`<rect x="${x}" y="${f1(150-h)}" width="42" height="${f1(h)}" rx="3" fill="${col}" stroke="${on?'var(--ink)':'#0006'}" stroke-width="${on?3:1}"/>${ttl(x+21,168,s,14)}<text x="${x+21}" y="${f1(142-h)}" text-anchor="middle" class="k"${on?` style="${wt}"`:''}>${dc(G,1)} g</text>`}).join('')}
  ${ttl(284,62,`${s0(cou,z)} + ${z>1?z+' ':''}e⁻ → ${cou}`,14)}${sub(284,92,`${dc(N,3)} ÷ ${z} = ${dc(N/z,3)} mol`)}${sub(284,114,`× ${dc(m,1)} g/mol`)}${ttl(284,142,`${dc(g,1)} g`,18)}`,
  {opts:Object.entries(COU).map(([s,v])=>[s,tr(v[0]),'',s===cou]),set:k=>{cou=k},note:tr('The same number of electrons every time. How much metal they bring out depends on how many each ion needs and on how heavy the atom is.'),alt:`${tr(n)}: ${dc(N/z,3)} mol, ${dc(g,1)} g`});
}
const s0=(s,z)=>s+['','⁺','²⁺','³⁺'][z];
// ----- molecular orbitals. Two 1s waves on a line, added or subtracted
const WO='#f08c2e',WB='#3b82f6';
function moh2(){
  const b=mh==='b',s=b?1:-1,f=x=>Math.exp(-Math.abs(x+1)*1.25)+s*Math.exp(-Math.abs(x-1)*1.25),X=x=>177+x*52,Y=v=>74-v*50,P=(g,Yf)=>Array.from({length:121},(_,i)=>-3+i*.05).map(x=>`${f1(X(x))} ${f1(Yf(g(x)))}`).join('L');
  const dens=x=>f(x)**2/(1+s*.5),D=v=>206-v*52,nu=y=>[-1,1].map(q=>`<circle cx="${X(q)}" cy="${y}" r="5" fill="#dc2626" stroke="#0007"/>`).join('');
  return out(`viewBox="0 0 354 222" aria-hidden="true" focusable="false"><path d="M20 74H334M20 206H334" stroke="var(--mute)"/>${[-1,1].map(q=>`<path d="M${P(x=>(q<0?1:s)*Math.exp(-Math.abs(x-q)*1.25),Y)}" fill="none" stroke="var(--mute)" stroke-width="1.8" stroke-dasharray="5 4"/>`).join('')}<path d="M${P(f,Y)}" fill="none" stroke="${b?WO:WB}" stroke-width="3.6"/>${nu(74)}
  <path d="M${P(dens,D)}L${X(3)} 206H${X(-3)}Z" fill="#7c3aed" fill-opacity=".35" stroke="#7c3aed" stroke-width="2.4"/>${nu(206)}<text x="6" y="14" class="k" style="${wt}">${tr('the wave')}</text><text x="6" y="140" class="k" style="${wt}">${tr('where the electron is')}</text>${b?'':`<path d="M177 20V214" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="4 4"/><text x="184" y="${130}" class="k">${tr('node')}</text>`}`,
  {opts:[['b',tr('bonding (σ)'),'',b],['a',tr('antibonding (σ*)'),'',!b]],set:k=>{mh=k},note:tr(b?'Same signs: the waves add up, and much of the electron is between the two nuclei (red).':'Opposite signs: the waves cancel in the middle. The electron is pushed to the outside, and nothing holds the nuclei together.')+' '+tr('Seen along the line through the two nuclei.'),alt:tr(b?'Same signs: the waves add up, and much of the electron is between the two nuclei (red).':'Opposite signs: the waves cancel in the middle. The electron is pushed to the outside, and nothing holds the nuclei together.')});
}
function mopi(){
  const s=mpi==='s',b=mpi!=='a',nu=y=>[132,222].map(x=>`<circle cx="${x}" cy="${y}" r="5" fill="#dc2626" stroke="#0007"/>`).join(''),el=(x,y,a,c,k)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${c}" fill="${k}" fill-opacity=".8" stroke="#0007"/>`;
  const at=s?el(56,48,25,14,WB)+el(106,48,25,14,WO)+el(248,48,25,14,WO)+el(298,48,25,14,WB):[[81,1],[273,b?1:-1]].map(([x,q])=>el(x,26,13,20,q>0?WO:WB)+el(x,70,13,20,q>0?WB:WO)).join('');
  const m=s?el(177,164,50,22,WO)+el(92,164,30,15,WB)+el(262,164,30,15,WB):b?el(177,136,74,19,WO)+el(177,192,74,19,WB):[[118,WO,WB],[236,WB,WO]].map(([x,u,v])=>el(x,136,34,20,u)+el(x,192,34,20,v)).join('');
  return out(`viewBox="0 0 354 246" aria-hidden="true" focusable="false">${at}${(s?[81,273]:[81,273]).map(x=>`<circle cx="${x}" cy="48" r="4.5" fill="#dc2626" stroke="#0007"/>`).join('')}<text x="177" y="54" text-anchor="middle" style="${wt};font-size:18px;fill:var(--ink)">+</text><text x="177" y="104" text-anchor="middle" style="font-size:20px;fill:var(--ink)">↓</text>${s?'':`<path d="M60 164H294" stroke="var(--mute)" stroke-dasharray="4 4"/>`}${m}${s?[118,236].map(x=>`<circle cx="${x}" cy="164" r="5" fill="#dc2626" stroke="#0007"/>`).join(''):b?nu(164):[118,236].map(x=>`<circle cx="${x}" cy="164" r="5" fill="#dc2626" stroke="#0007"/>`).join('')}${ttl(177,238,s?'σ':b?'π':'π*',18)}`,
  {opts:[['s',tr('σ: head-on'),'',s],['p',tr('π: side by side'),'',mpi==='p'],['a',tr('π*: with opposite signs'),'',!b]],set:k=>{mpi=k},note:tr(s?'The two lobes that face each other have the same sign and merge between the nuclei.':b?'Overlap above and below the line of the nuclei. On the line itself there is a node.':'The same two orbitals with opposite signs: a second node stands between the nuclei, and the bond is weakened.')+' '+tr('The colours are the signs of the wave. A sketch.'),alt:tr(s?'The two lobes that face each other have the same sign and merge between the nuclei.':b?'Overlap above and below the line of the nuclei. On the line itself there is a node.':'The same two orbitals with opposite signs: a second node stands between the nuclei, and the bond is weakened.')});
}
// outer electrons of the molecules X₂ of the second period, filled from below by Hund's rule
const MDG={B2:6,C2:8,N2:10,O2:12,F2:14},moF=k=>{const hi=MDG[k]>10,O=[['σ2s',1,1],['σ*2s',1,0],...(hi?[['σ2p',1,1],['π2p',2,1]]:[['π2p',2,1],['σ2p',1,1]]),['π*2p',2,0],['σ*2p',1,0]];let n=MDG[k];return O.map(([l,g,b])=>{const e=Math.min(n,2*g);n-=e;return[l,g,b,e]})};
function modiag(){
  const L=moF(mdg),Y=[204,172,128,102,62,30],o=(L.reduce((a,[,,b,e])=>a+(b?e:-e),0))/2,u=L.reduce((a,[,g,,e])=>a+(e<=g?e:2*g-e),0),nm=mdg.replace('2','₂');
  return out(`viewBox="0 0 354 226" aria-hidden="true" focusable="false"><path d="M12 214V18m-5 9l5-9 5 9" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="22" y="14" class="k">${tr('energy')}</text>${L.map(([l,g,b,e],i)=>{const y=Y[i],B=Array.from({length:g},(_,j)=>(e>j?'u':'')+(e>g+j?'d':''));return`<text x="24" y="${y+5}" class="k" style="${wt};fill:${b?'light-dark(#15803d,#7fd6a0)':'light-dark(#b91c1c,#fca5a5)'}">${l}</text>${B.map((c,j)=>{const x=(g>1?92:109)+j*34;return`<rect x="${x}" y="${y-12}" width="30" height="24" rx="3" fill="#fff" stroke="${b?'#15803d':'#b91c1c'}" stroke-width="1.8"/>${[...c].map((a,q)=>arw(x+(c.length>1?10+q*10:15),y,22,a==='u','#1e40af')).join('')}`}).join('')}`}).join('')}
  ${ttl(268,44,nm,24)}${sub(268,76,tr('bond order'))}${ttl(268,100,String(o),22)}${sub(268,134,tr('unpaired electrons'))}${ttl(268,158,String(u),22)}${sub(268,184,u?tr('drawn in by a magnet'):tr('all electrons in pairs'))}`,
  {opts:Object.keys(MDG).map(k=>[k,k.replace('2','₂'),'',k===mdg]),set:k=>{mdg=k},note:tr('Green: bonding, red: antibonding. Only the outer electrons are drawn; the heights are a sketch.'),alt:`${nm}: ${L.map(([l,,,e])=>`${l} ${e}`).join(', ')}; ${tr('bond order')} ${o}, ${tr('unpaired electrons')} ${u}`});
}
// ----- outliers: mass against volume down a column, europium and ytterbium, mercury, manganese in three rows, the test with the boiling point, the causes side by side
// symbol, relative atomic mass, room of one atom in Å³ from the cell edges in lattice.js (not from the density, or the argument would run in a circle), measured density in g/cm³
const OJ={1:[['Li',6.94,21.62,0.534],['Na',22.99,39.50,0.968],['K',39.098,75.62,0.862],['Rb',85.468,92.74,1.532],['Cs',132.905,115.79,1.879]],2:[['Be',9.012,8.11,1.85],['Mg',24.305,23.24,1.738],['Ca',40.078,43.62,1.55],['Sr',87.62,56.30,2.64],['Ba',137.327,63.56,3.51]]};
let olv='vol',oro='mp',orr='mp',ote='13';
function ojump(g){
  const D=OJ[g],Y=v=>150-v*36,J=D.slice(1).map((r,i)=>[D[i],r,r[1]/D[i][1],r[2]/D[i][2]]),cd=r=>(r[1]/r[2]/.60221).toFixed(2),bar=(x,v,c)=>`<rect x="${x}" y="${f1(Y(v))}" width="27" height="${f1(150-Y(v))}" rx="2" fill="${c}"/><text x="${x+13.5}" y="${f1(Y(v)-4)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${A.num(v.toFixed(2))}</text>`;
  return out(`viewBox="0 0 354 222" aria-hidden="true" focusable="false"><text x="2" y="185" class="k" style="font-size:10.5px">${tr('calc.')}</text><text x="2" y="201" class="k" style="font-size:10.5px">${tr('measured')}</text>${[1,2,3].map(t=>`<path d="M28 ${Y(t)}H352" class="g"/><text x="23" y="${Y(t)+4}" text-anchor="end" class="k">×${t}</text>`).join('')}
  ${J.map(([a,b,m,v],i)=>{const x=60+i*76,dn=b[3]<a[3];return bar(x,m,'#8fc1ff')+bar(x+30,v,'#ffb45e')+ttl(x+28,168,`${a[0]} → ${b[0]}`)+`<text x="${x+28}" y="185" text-anchor="middle" class="k" style="font-size:10.5px">${A.num(cd(a))} → ${A.num(cd(b))}</text><text x="${x+28}" y="201" text-anchor="middle" class="k" style="${wt};font-size:10.5px">${A.num(a[3].toFixed(2))} → ${A.num(b[3].toFixed(2))}</text><path d="M${x+28} ${dn?218:207}l-6 ${dn?-11:11}h12Z" fill="${dn?'#dc2626':'#15803d'}"/>`}).join('')}`,
  {grp:D.map(r=>r[0]),note:tr('Blue: how many times heavier an atom gets at each step down. Orange: how many times more room it takes up in the crystal, measured with X-rays. Below: the density in g/cm³, first worked out from these two, then measured. Where orange is higher, the density falls.'),
   alt:J.map(([a,b,m,v])=>`${a[0]} → ${b[0]}: ${tr('mass')} ×${m.toFixed(2)}, ${tr('room')} ×${v.toFixed(2)}, ${tr('density')} ${a[3].toFixed(2)} → ${b[3].toFixed(2)}, ${tr('calc.')} ${cd(a)} → ${cd(b)}`).join('; ')+'.'});
}
const kjump=()=>ojump(1),cajump=()=>ojump(2);
// melting and boiling points in K, the fifteen lanthanides in order
const OL={vol:[7,30,[0,10,20,30],'Atomic volume','cm³/mol','Two metals take up far more space than their neighbours.'],
 mp:[0,2000,[0,1000,2000],'Melting point','K','From lanthanum to lutetium the melting point tends to rise. Europium and ytterbium fall far below the line; cerium is a little low too.'],
 bp:[1,4000,[0,2000,4000],'Boiling point','K','The boiling points are more ragged. Europium and ytterbium are the lowest here too, but samarium and thulium are also low: more than this one cause is at work.']};
const OLT={La:[1193,3737],Ce:[1072,3716],Pr:[1204,3793],Nd:[1289,3347],Pm:[1315,3273],Sm:[1345,2067],Eu:[1095,1802],Gd:[1586,3546],Tb:[1632,3396],Dy:[1685,2840],Ho:[1745,2873],Er:[1802,3141],Tm:[1818,2223],Yb:[1097,1469],Lu:[1936,3675]};
function lnout(){
  const[i,m,ts,,u,note]=OL[olv],Y=v=>146-v/m*118,val=r=>olv==='vol'?r[6]:OLT[r[0]][i],v=r=>A.num(olv==='vol'?val(r).toFixed(1):val(r));
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${ts.map(t=>`<path d="M38 ${f1(Y(t))}H352" class="g"/><text x="34" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">${u}</text>
  ${FB.L.map((r,k)=>{const x=49+k*20.8,o=/^(Eu|Yb)$/.test(r[0]);return`<rect x="${f1(x-8)}" y="${f1(Y(val(r)))}" width="16" height="${f1(146-Y(val(r)))}" rx="2" fill="${o?'#dc2626':FC.L}"/>${o?`<text x="${f1(x)}" y="${f1(Y(val(r))-5)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${v(r)}</text>`:''}<text x="${f1(x)}" y="163" text-anchor="middle" class="k" style="${wt};font-size:11px">${r[0]}</text>`}).join('')}`,
  {grp:FB.L.map(r=>r[0]),opts:Object.entries(OL).map(([k,a])=>[k,tr(a[3]),'',k===olv,VIEW[k]]),set:k=>{olv=k},note:tr(note),alt:tr(OL[olv][3])+', '+u+': '+FB.L.map(r=>r[0]+' '+v(r)).join('; ')+'.'});
}
// melting points in K; the hatched part is what two calculations say mercury would gain without relativity (105 and 160 degrees)
const OH=[['Cu',1358],['Zn',693],['Ag',1235],['Cd',594],['Au',1337],['Hg',234]];
function hgcause(){
  const Y=v=>146-v*.082,X=k=>62+k*46+(k>>1)*14;
  return out(`viewBox="0 0 354 170" aria-hidden="true" focusable="false"><defs><pattern id="ohg" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#fff"/><path d="M0 0V6" stroke="#dc2626" stroke-width="5"/></pattern></defs>${[0,500,1000].map(t=>`<path d="M40 ${f1(Y(t))}H350" class="g"/><text x="35" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">K</text>
  ${OH.map(([s,v],k)=>{const h=s==='Hg',t=h?394:v;return`${h?`<rect x="${X(k)-17}" y="${f1(Y(394))}" width="34" height="${f1(Y(v)-Y(394))}" fill="url(#ohg)" stroke="#dc2626"/>`:''}<rect x="${X(k)-17}" y="${f1(Y(v))}" width="34" height="${f1(146-Y(v))}" rx="2" fill="${k%2?'#c9ccd4':'#f4cf63'}"/><text x="${X(k)}" y="${f1(h?Y(v)+14:Y(t)-5)}" text-anchor="middle" class="k" style="${wt}${h?';fill:#111':''}">${A.num(v)}</text>${ttl(X(k),163,s)}`}).join('')}`,
  {grp:OH.map(r=>r[0]),note:tr('Melting points in pairs: a metal of group 11 and its right-hand neighbour in group 12. Hatched: by how much mercury would melt higher without the effect of relativity, by the larger of two calculations (105 and 160 degrees).'),
   alt:tr('Melting point')+', K: '+OH.map(r=>r.join(' ')).join('; ')+'. '+tr('Melting points in pairs: a metal of group 11 and its right-hand neighbour in group 12. Hatched: by how much mercury would melt higher without the effect of relativity, by the larger of two calculations (105 and 160 degrees).')});
}
// groups 4 to 10 of the three rows: melting point, boiling point (K), thermal conductivity (W/(m·K))
const OR=[['#c2410c',[['Ti',1943,3560,21.9],['V',2183,3680,30.7],['Cr',2180,2944,93.7],['Mn',1519,2334,7.82],['Fe',1811,3134,80.2],['Co',1768,3200,100],['Ni',1728,3186,90.7]]],
 ['#15803d',[['Zr',2127,4650,22.7],['Nb',2750,5014,53.7],['Mo',2895,4912,138],['Tc',2430,4535,50.6],['Ru',2606,4420,117],['Rh',2236,3968,150],['Pd',1828,3236,71.8]]],
 ['#1d4ed8',[['Hf',2506,4873,23],['Ta',3290,5728,57.5],['W',3687,6203,174],['Re',3458,5863,47.9],['Os',3306,5281,87.6],['Ir',2719,4403,147],['Pt',2041,4098,71.6]]]];
const OP={mp:[1,[1000,4000],[1000,2000,3000,4000],'Melting point','K',['Manganese melts lower than both its neighbours.','A dip at manganese, a smaller one at technetium, none at rhenium.']],
 bp:[2,[2000,6500],[2000,4000,6000],'Boiling point','K',['Manganese also boils lower than both its neighbours.','A dip only at manganese. Technetium and rhenium lie on the line of their neighbours.']],
 tc:[3,[0,180],[0,60,120,180],'Thermal conductivity','W/(m·K)',['Manganese conducts heat about ten times worse than its neighbours.','A dip in all three rows: this belongs to the column, and manganese is its extreme case.']]};
function orow(n,k0,set){
  const[i,[lo,hi],ts,,u,note]=OP[k0],hh=n>1?176:136,Y=v=>20+(hi-v)/(hi-lo)*(hh-26),X=k=>66+k*44,R=OR.slice(0,n),q=n>1?0:1,L=q?{mp:[1000,2400],bp:[1500,4000],tc:[-25,120]}[k0]:[lo,hi],T=q?{mp:[1000,1500,2000],bp:[2000,3000,4000],tc:[0,50,100]}[k0]:ts,y=v=>20+(L[1]-v)/(L[1]-L[0])*(hh-26),z=v=>A.num(+v>=1000?v:+v>=100?Math.round(v):(+v).toFixed(+v<10?1:0));
  return out(`viewBox="0 0 354 ${hh+(n>1?52:22)}" aria-hidden="true" focusable="false"><rect x="${X(3)-21}" y="14" width="42" height="${hh+(n>1?34:8)-10}" rx="6" fill="var(--mute)" opacity=".16"/>${T.map(t=>`<path d="M42 ${f1(y(t))}H350" class="g"/><text x="37" y="${f1(y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="11" class="k">${u}</text>
  ${R.map(([c,D],r)=>`<path d="${D.map((e,k)=>(k?'L':'M')+X(k)+' '+f1(y(e[i]))).join('')}" fill="none" stroke="${c}" stroke-width="2.4"/>${D.map((e,k)=>`<circle cx="${X(k)}" cy="${f1(y(e[i]))}" r="${k===3?6.5:4.5}" fill="${c}" stroke="#fff"/>${q?`<text x="${X(k)}" y="${f1(k===3?y(e[i])+20:y(e[i])-9)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${z(e[i])}</text>`:''}<text x="${X(k)}" y="${hh+14+r*16}" text-anchor="middle" style="${wt};font-size:13px;fill:${n>1?c:'var(--ink)'}">${e[0]}</text>`).join('')}`).join('')}`,
  {grp:R.flatMap(r=>r[1].map(e=>e[0])),opts:Object.entries(OP).map(([k,a])=>[k,tr(a[3]),'',k===k0,VIEW[k]]),set,note:tr(note[q?0:1]),alt:tr(OP[k0][3])+', '+u+': '+R.flatMap(r=>r[1].map(e=>e[0]+' '+z(e[i]))).join('; ')+'. '+tr(note[q?0:1])});
}
const mnrow=()=>orow(1,oro,k=>{oro=k}),mncol=()=>orow(3,orr,k=>{orr=k});
// melting and boiling points in K
const OT={13:[[['Al',933,2743],['Ga',303,2502],['In',430,2300],['Tl',577,1746]],'Ga','Gallium melts lowest of all, yet its boiling point fits between its neighbours. Only the solid is odd.'],
 2:[[['Be',1560,2741],['Mg',923,1363],['Ca',1115,1757],['Sr',1050,1650],['Ba',1000,2118]],'Mg','Magnesium both melts and boils lower than all the others here. The cause cannot lie in the crystal alone.']};
function boiltest(){
  const[D,o,note]=OT[ote],Y=v=>146-v*.041,x0=354/2+20-(D.length-1)*31,X=k=>x0+k*62;
  return out(`viewBox="0 0 354 170" aria-hidden="true" focusable="false">${[0,1000,2000,3000].map(t=>`<path d="M42 ${f1(Y(t))}H350" class="g"/><text x="37" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${A.num(t)}</text>`).join('')}<text x="4" y="12" class="k">K</text>
  ${D.map(([s,m,b],k)=>`<rect x="${X(k)-13}" y="${f1(Y(b))}" width="26" height="${f1(Y(m)-Y(b))}" rx="3" fill="${s===o?'#f87171':'#ffd0a8'}" stroke="#0005"/><text x="${X(k)}" y="${f1(Y(b)-5)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${A.num(b)}</text><text x="${X(k)}" y="${f1(Y(m)+13)}" text-anchor="middle" class="k" style="${wt};font-size:11px">${A.num(m)}</text>${ttl(X(k),165,s)}`).join('')}`,
  {grp:D.map(r=>r[0]),opts:[['13',tr('group 13'),'',ote==='13'],['2',tr('group 2'),'',ote==='2']],set:k=>{ote=k},note:tr('The bar runs from the melting point up to the boiling point: here the metal is liquid.')+' '+tr(note),
   alt:tr('Melting point')+' – '+tr('Boiling point')+', K: '+D.map(r=>`${r[0]} ${r[1]} – ${r[2]}`).join('; ')+'. '+tr(note)});
}
// which cause plays a part in which case
const OC=[['K, Ca',[0],'#8fc1ff'],['Eu, Yb',[1],'#8fc1ff'],['Hg',[1,4],'#ffb45e'],['Mn',[1,2,3],'#ffb45e'],['Ga, Mg',[5],'#c9ccd4']],OCN=['mass against size','bonding electrons','crystal','magnetism','relativity','still open'];
function outcause(){
  const X=k=>90+k*49,Y=k=>62+k*28;
  return out(`viewBox="0 0 354 196" aria-hidden="true" focusable="false">${OCN.map((n,k)=>{const w=tr(n).split(' '),h=Math.ceil(w.length/2),l=w.length>2?[w.slice(0,-1).join(' '),w[w.length-1]]:w;return l.map((t,j)=>`<text x="${X(k)}" y="${(l.length>1?16:24)+j*14}" text-anchor="middle" class="k" style="font-size:9.5px">${t}</text>`).join('')}).join('')}
  ${OC.map(([s,c,col],r)=>`<path d="M4 ${Y(r)+14}H352" class="g"/><text x="6" y="${Y(r)+5}" class="k" style="${wt};font-size:13px">${s}</text>${OCN.map((_,k)=>c.includes(k)?k===5?ttl(X(k),Y(r)+6,'?',18):`<circle cx="${X(k)}" cy="${Y(r)}" r="8.5" fill="${col}" stroke="#0007"/>`:`<circle cx="${X(k)}" cy="${Y(r)}" r="1.6" fill="var(--mute)"/>`).join('')}`).join('')}`,
  {note:tr('Blue: one main cause. Orange: several causes together. The dots say only that a cause plays a part, not how much.'),alt:OC.map(([s,c])=>s+': '+c.map(k=>tr(OCN[k])).join(', ')).join('; ')+'.'});
}
// ----- electronegativity: the dates, Pauling's surplus of bond energy, Mulliken's half sum, the pull of Allred and Rochow, six scales side by side
// first ionisation energy, electron affinity (kJ/mol; below zero counts as 0), then Pauling, Allred–Rochow, Allen, Rahm–Zeng–Hoffmann, Tantardini–Oganov
const EN6={H:[1312,72.8,2.2,2.2,2.3,13.6,3.04],Li:[520.2,59.6,.98,.97,.912,5.4,2.17],Be:[899.5,0,1.57,1.47,1.576,9.3,2.42],B:[800.6,27,2.04,2.01,2.051,11.4,3.04],C:[1086.45,121.8,2.55,2.5,2.544,13.9,3.15],N:[1402.3,0,3.04,3.07,3.066,16.9,3.56],O:[1313.9,141,3.44,3.5,3.61,18.6,3.78],F:[1681,328.2,3.98,4.1,4.193,23.3,4],Na:[495.8,52.9],Cl:[1251.2,348.6],
 Cs:[375.7,45.5,.79,.86,.659,3.9,1.97],W:[758.8,78.8,2.36,1.4,1.47,8.6,2.42],Mo:[684.3,72.1,2.16,1.3,1.47,8.3,2.47],Pt:[864.4,205,2.28,1.44,1.72,9.5,2.98],Au:[890.1,222.7,2.54,1.42,1.92,10.9,2.81]},eV=v=>v/96.48533;
const ENT=[[1809,'Avogadro','an order of the elements'],[1811,'Berzelius','the word electronegativity'],[1932,'Pauling','from bond energies'],[1934,'Mulliken','from the energies of taking and giving an electron'],[1958,'Allred–Rochow','from a force'],[1989,'Allen','from spectra'],[2019,'Rahm–Zeng–Hoffmann','from the lowest state of the atom'],[2021,'Tantardini–Oganov','from bond energies, with a new formula']];
function entime(){
  const Y=k=>20+k*27+(k>1?26:0);
  return out(`viewBox="0 0 354 256" aria-hidden="true" focusable="false"><path d="M62 ${Y(0)}V${Y(1)+12}M62 ${Y(2)-12}V${Y(7)}" stroke="var(--mute)" stroke-width="2.5"/><path d="M62 ${Y(1)+12}V${Y(2)-12}" stroke="var(--mute)" stroke-width="2.5" stroke-dasharray="2 6"/><text x="76" y="${(Y(1)+Y(2))/2+4}" class="k" style="font-style:italic">${tr('more than a century without numbers')}</text>
  ${ENT.map(([y,n,w],k)=>`<circle cx="62" cy="${Y(k)}" r="6" fill="${k<2?'#f4cf63':'#3b82f6'}" stroke="#0007"/><text x="50" y="${Y(k)+5}" text-anchor="end" class="k" style="${wt};font-size:13px">${y}</text><text x="76" y="${Y(k)-1}" class="k" style="${wt};font-size:12.5px">${n}</text><text x="76" y="${Y(k)+12}" class="k" style="font-size:10.5px">${tr(w)}</text>`).join('')}`,
  {note:tr('Yellow: only an order. Blue: numbers. The heights are not to scale.'),alt:ENT.map(([y,n,w])=>`${y}, ${n}: ${tr(w)}`).join('; ')+'.'});
}
// bond energies of the gas molecules in kJ/mol: [with hydrogen, with itself, difference of the electronegativities in the table]
const ENH=436,ENB={F:[569.9,158.8,1.78],Cl:[431.6,242.6,.96],Br:[366.4,192.8,.76],I:[298.4,151.1,.46]};let enb='Cl';
function ensurplus(){
  const[h,x,d]=ENB[enb],m=(ENH+x)/2,s=h-m,r=Math.sqrt(eV(s)),Y=v=>172-v*.24,bar=(px,v,c,t)=>`<rect x="${px}" y="${f1(Y(v))}" width="52" height="${f1(172-Y(v))}" rx="2" fill="${c}"/>${ttl(px+26,188,t)}`,n=v=>A.num(String(Math.round(v))),val=(px,y,v)=>`<text x="${px+26}" y="${f1(y)}" text-anchor="middle" class="k" style="${wt};font-size:12px">${n(v)}</text>`,low=s<30;
  return out(`viewBox="0 0 354 238" aria-hidden="true" focusable="false"><text x="4" y="14" class="k">kJ/mol</text>
  ${bar(24,ENH,'#c9ccd4','H–H')}${val(24,Y(ENH)-5,ENH)}${bar(96,x,'#c9ccd4',enb+'–'+enb)}${val(96,Y(x)-5,x)}${bar(206,m,'#8fc1ff','H–'+enb)}<rect x="206" y="${f1(Y(h))}" width="52" height="${f1(Y(m)-Y(h))}" fill="#fb923c"/>${val(206,Y(h)-5,h)}
  <path d="M18 ${f1(Y(m))}H268" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="274" y="${f1(Y(m)+(low?16:4))}" class="k">${tr('average')}: ${n(m)}</text><text x="274" y="${f1((Y(h)+Y(m))/2+(low?-6:4))}" class="k" style="${wt}">+${n(s)}</text>
  <text x="177" y="211" text-anchor="middle" class="k" style="${wt};font-size:13px">√${A.num(eV(s).toFixed(2))} eV → ${A.num(r.toFixed(2))}</text><text x="177" y="229" text-anchor="middle" class="k">${tr('difference in the table')}: ${A.num(d.toFixed(2))}</text>`,
  {opts:Object.keys(ENB).map(k=>[k,'H–'+k,'',k===enb]),set:k=>{enb=k},note:tr('Grey: the bonds between like atoms, with their average as a dashed line. Orange: by how much the mixed bond is stronger than this average.'),
   alt:`H–H ${ENH}, ${enb}–${enb} ${n(x)}, H–${enb} ${n(h)} kJ/mol; ${tr('average')} ${n(m)}, +${n(s)}; √ ${A.num(r.toFixed(2))}, ${tr('difference in the table')} ${A.num(d.toFixed(2))}.`});
}
function enmull(){
  const K='Li Na H C N O Cl F'.split(' '),Y=v=>150-v*7.6,X=k=>58+k*39,M=s=>eV(EN6[s][0]+EN6[s][1])/2;
  return out(`viewBox="0 0 354 174" aria-hidden="true" focusable="false"><text x="4" y="12" class="k">eV</text>${[0,5,10,15].map(t=>`<path d="M34 ${f1(Y(t))}H352" class="g"/><text x="29" y="${f1(Y(t)+4)}" text-anchor="end" class="k">${t}</text>`).join('')}
  ${K.map((s,k)=>{const i=eV(EN6[s][0]),a=eV(EN6[s][1]),m=M(s);return`<rect x="${X(k)-15}" y="${f1(Y(i))}" width="14" height="${f1(150-Y(i))}" rx="2" fill="#8fc1ff"/><rect x="${X(k)+1}" y="${f1(Y(a))}" width="14" height="${f1(150-Y(a))}" rx="2" fill="#86d6a0"/><path d="M${X(k)-18} ${f1(Y(m))}H${X(k)+18}" stroke="#dc2626" stroke-width="3.5"/><text x="${X(k)+8}" y="${f1(Y(m)-6)}" text-anchor="middle" class="k" style="${wt};font-size:10.5px">${A.num(m.toFixed(1))}</text>${ttl(X(k),167,s)}`}).join('')}`,
  {grp:K,note:tr('Blue: ionisation energy, the grip on its own electron. Green: electron affinity, the gain from one more. Red line: half of the sum, Mulliken’s electronegativity.'),alt:tr('Mulliken electronegativity')+', eV: '+K.map(s=>`${s} ${A.num(M(s).toFixed(2))}`).join('; ')+'.'});
}
// effective nuclear charge by Slater's rules, counting all the electrons; half the distance of the atoms in F₂, Cl₂, Br₂ and I₂ in pm, as in the older tables; value of the scale
const ENP=[['F',4.85,72,4.1],['Cl',5.75,99,2.83],['Br',7.25,114,2.74],['I',7.25,133,2.21]];
function enpull(){
  const X=[42,118,206,302];
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${ENP.map(([s,z,r,v],k)=>{const R=r*.36,w=(v-.744)*2.6;return`<circle cx="${X[k]}" cy="62" r="${f1(R)}" fill="#8fc1ff" fill-opacity=".45" stroke="#3b82f6"/><circle cx="${X[k]}" cy="62" r="14" fill="#dc2626"/><text x="${X[k]}" y="65.5" text-anchor="middle" style="${wt};font-size:9.5px;fill:#fff">+${A.num(z.toFixed(2))}</text><circle cx="${X[k]}" cy="${f1(62-R)}" r="4.5" fill="#1d4ed8" stroke="#fff"/>${ttl(X[k],134,s,15)}<text x="${X[k]}" y="150" text-anchor="middle" class="k">${r} pm</text><path d="M${X[k]-30} 170H${X[k]+30}" stroke="#fb923c" stroke-opacity=".25" stroke-width="10"/><path d="M${X[k]-30} 170h${f1(w*6.8)}" stroke="#fb923c" stroke-width="10"/><text x="${X[k]}" y="196" text-anchor="middle" class="k" style="${wt};font-size:13px">${A.num(v.toFixed(2))}</text>`}).join('')}`,
  {grp:ENP.map(r=>r[0]),note:tr('Red: the nuclear charge that is left after screening, by simple rules. Blue: the size of the atom in the X₂ molecule, half the distance of the two nuclei. Orange: the pull, charge divided by the square of the radius; below it the value of the scale.'),alt:ENP.map(([s,z,r,v])=>`${s}: +${A.num(z.toFixed(2))}, ${r} pm, ${A.num(v.toFixed(2))}`).join('; ')+'.'});
}
// six scales side by side, each stretched so that caesium is 0 and fluorine 1
const ENS6=['Pauling','Mulliken','Allred–R.','Allen','Rahm–Z.–H.','Tantard.–O.'],en6=s=>{const a=EN6[s];return[a[2],eV(a[0]+a[1])/2,a[3],a[4],a[5],a[6]]};
function enlines(K,note,hi=1){
  const c=en6('Cs'),f=en6('F'),H=196,Y=v=>16+(1-v/hi)*(H-24),X=k=>48+k*52,P=Object.fromEntries(K.map(([s])=>[s,en6(s).map((v,k)=>(v-c[k])/(f[k]-c[k]))]));
  const lab=i=>{const a=K.map(([s])=>[s,Y(P[s][i])]).sort((x,y)=>x[1]-y[1]);for(let n=0;n<40;n++)for(let k=1;k<a.length;k++){const d=13-(a[k][1]-a[k-1][1]);if(d>0){a[k][1]+=d/2;a[k-1][1]-=d/2}}return a};
  const col=Object.fromEntries(K);
  return out(`viewBox="0 0 354 ${H+42}" aria-hidden="true" focusable="false">${ENS6.map((n,k)=>`<path d="M${X(k)} 12V${H-4}" class="g"/>`+n.split('–').map((t,j,a)=>`<text x="${X(k)}" y="${H+10+j*11}" text-anchor="middle" class="k" style="font-size:9.5px">${t}${j<a.length-1?'–':''}</text>`).join('')).join('')}
  ${K.map(([s,c])=>`<path d="${P[s].map((v,k)=>(k?'L':'M')+X(k)+' '+f1(Y(v))).join('')}" fill="none" stroke="${c}" stroke-width="2.4"/>${P[s].map((v,k)=>`<circle cx="${X(k)}" cy="${f1(Y(v))}" r="3.8" fill="${c}" stroke="#fff" stroke-width=".8"/>`).join('')}`).join('')}
  ${[[0,X(0)-10,'end'],[5,X(5)+10,'start']].map(([i,x,a])=>lab(i).map(([s,y])=>`<text x="${x}" y="${f1(y+4)}" text-anchor="${a}" style="${wt};font-size:12.5px;fill:${col[s]}">${s}</text>`).join('')).join('')}`,
  {grp:K.map(r=>r[0]),note:tr(note),alt:['Pauling','Mulliken','Allred–Rochow','Allen','Rahm–Zeng–Hoffmann','Tantardini–Oganov'].map((n,k)=>n+': '+K.map(r=>r[0]).sort((a,b)=>P[a][k]-P[b][k]).join(' < ')).join('; ')+'.'});
}
const enrow=()=>enlines([['Li','#dc2626'],['Be','#ea7317'],['B','#b58900'],['C','#15803d'],['N','#0e8a9c'],['O','#3b6fe0'],['F','#8b45d6']],'Every scale is stretched so that caesium stands at the bottom and fluorine at the top. Where two lines cross, two scales disagree about the order.');
const enmetals=()=>enlines([['H','#3b6fe0'],['B','#0e8a9c'],['W','#dc2626'],['Mo','#ea7317'],['Pt','#c026a0'],['Au','#b58900']],'The same stretching, but only the lower part of the scales is drawn. On the left four heavy metals stand among hydrogen and boron; on most other scales they fall below both.',.7);
// ----- how atoms were weighed and formulas found
let hfo='HO',cuw='b',eud='h',gvo='NH3',csh='C',dpt='1';
// 9 g of water hold 8 g of oxygen and 1 g of hydrogen (rounded): what an oxygen atom weighs depends on the formula
const HFO={HO:[1,1],H2O:[2,1],HO2:[1,2]},HFN={HO:'HO',H2O:'H₂O',HO2:'HO₂'};
function hform(){
  const[h,o]=HFO[hfo],r=8/o*h,O=(x,y)=>atm(x,y,20,'O'),H=(x,y)=>atm(x,y,12,'H');
  const mol=h>1?H(150,96)+H(204,96)+O(177,82):o>1?O(158,86)+O(196,86)+H(228,86):O(168,86)+H(199,86);
  return out(`viewBox="0 0 354 176" aria-hidden="true" focusable="false"><rect x="8" y="6" width="300" height="26" rx="3" fill="#ff9d8f" stroke="#0005"/><rect x="308" y="6" width="38" height="26" rx="3" fill="#e9edf2" stroke="#0005"/><text x="158" y="24" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${tr('oxygen')} 8 g</text><text x="327" y="24" text-anchor="middle" style="${wt};font-size:12px;fill:#111">1 g</text><text x="346" y="47" text-anchor="end" class="k">${tr('hydrogen')}</text>${mol}
  ${sub(177,130,tr('oxygen atom : hydrogen atom'))}${ttl(177,162,r+' : 1',26)}`,
  {opts:Object.keys(HFO).map(k=>[k,HFN[k],'',k===hfo]),set:k=>{hfo=k},note:tr('The masses are measured, the formula is only assumed. Each formula gives another weight for the oxygen atom, and the balance cannot tell which is right.'),
   alt:`8 g ${tr('oxygen')} : 1 g ${tr('hydrogen')}. `+Object.keys(HFO).map(k=>`${HFN[k]}: ${8/HFO[k][1]*HFO[k][0]}`).join('; ')+'.'});
}
// hydrogen over hot copper oxide; round numbers worked out from today's atomic masses
function cuox(){
  const a=cuw==='a',g=v=>A.num(v.toFixed(1))+' g',tag=(x,t,c)=>`<rect x="${x-42}" y="112" width="84" height="26" rx="6" fill="#1b212b"/><text x="${x}" y="130" text-anchor="middle" style="${wt};font-size:14px;fill:#fff">${t}</text>${sub(x,154,c)}`;
  return out(`viewBox="0 0 354 212" aria-hidden="true" focusable="false">${sub(16,34,'H₂')}
  <path d="M176 50H232V84Q232 98 250 98Q268 98 268 84V50H292" fill="none" stroke="var(--ink)" stroke-width="13"/><path d="M176 50H232V84Q232 98 250 98Q268 98 268 84V50H292" fill="none" stroke="#dbe9f5" stroke-width="10"/><path d="M34 45H66Q74 34 86 34H152Q164 34 172 45H182V55H172Q164 66 152 66H86Q74 66 66 55H34Z" fill="#dbe9f5"/><path d="M34 45H66Q74 34 86 34H152Q164 34 172 45H182M34 55H66Q74 66 86 66H152Q164 66 172 55H182" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M4 50H52" stroke="#1c7ed6" stroke-width="2.4"/><path d="M62 50l-12 -5v10Z" fill="#1c7ed6"/><path d="M186 50H212" stroke="#1c7ed6" stroke-width="2.4"/><path d="M222 50l-12 -5v10Z" fill="#1c7ed6"/><path d="M84 64Q90 52 120 52Q150 52 156 64Z" fill="${a?'#c2683c':'#23262b'}"/><path d="M106 104C98 92 106 86 108 76C112 82 114 84 116 86C116 78 119 74 122 68C125 78 128 80 129 87C131 85 132 82 133 79C139 88 142 96 134 104Z" fill="#fb923c"/><path d="M113 104C109 97 116 93 120 85C124 93 131 97 127 104Z" fill="#ffe27a"/>
  <path d="M232 66V84Q232 98 250 98Q268 98 268 84V66" fill="none" stroke="${a?'#7fb8e6':'#f4f6f8'}" stroke-width="9"/><path d="M284 50H322" stroke="#1c7ed6" stroke-width="2.4"/><path d="M332 50l-12 -5v10Z" fill="#1c7ed6"/>${sub(312,34,tr('left-over H₂'))}${sub(204,34,'H₂O, H₂')}
  ${tag(120,g(a?32:40),tr(a?'copper':'black copper oxide'))}${tag(250,(a?'+':'')+g(a?9:0),tr(a?'water caught':'drying agent'))}
  ${a?`${ttl(177,182,`${tr('oxygen')}: 40 − 32 = 8 g`,13.5)}${ttl(177,203,`${tr('hydrogen')}: 9 − 8 = 1 g`,13.5)}`:''}`,
  {opts:[['b',tr('before'),'',!a],['a',tr('after'),'',a]],set:k=>{cuw=k},note:tr('The hydrogen itself is never weighed, and it does not matter that more of it flows through than is needed: what does not turn into water leaves at the end of the tube. Round numbers, worked out from today’s atomic masses.'),
   alt:tr(a?'After: the black copper oxide has turned into copper and lost 8 g, the drying agent has gained 9 g of water. So the water holds 8 g of oxygen and 1 g of hydrogen.':'Before: hydrogen flows over 40 g of hot black copper oxide, then through a tube with a drying agent.')});
}
// Humboldt and Gay-Lussac 1805: oxygen, hydrogen, what was left (mean of 12 runs) and which gas it was
const EUD={h:[100,300,101.3,'H'],o:[200,200,101.7,'O'],e:[100,200,0,'']};
function eudio(){
  const[o,h,l,w]=EUD[eud],k=.36,T=(x,t)=>`<path d="M${x} 176V26Q${x} 10 ${x+22} 10Q${x+44} 10 ${x+44} 26V176" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${x-12}" y="168" width="68" height="14" rx="3" fill="#8cc8f2" stroke="#0004"/>${sub(x+22,200,t)}`,B=(x,y,v,c)=>`<rect x="${x+1.5}" y="${f1(y)}" width="41" height="${f1(v*k)}" fill="${c}"/>`,W=(x,y,v)=>`<rect x="${x+1.5}" y="${f1(y)}" width="41" height="${f1(168-y)}" fill="#8cc8f2" fill-opacity=".55"/>`;
  const top=16,n=v=>A.num(String(v)),cH='#dfe5ec',cO='#ff9d8f',used=w==='H'?[100,+(h-l).toFixed(1)]:w==='O'?[+(o-l).toFixed(1),200]:[100,200];
  return out(`viewBox="0 0 354 234" aria-hidden="true" focusable="false">${W(74,top+(o+h)*k)}${B(74,top,h,cH)}${B(74,top+h*k,o,cO)}<text x="66" y="${f1(top+h*k/2+4)}" text-anchor="end" class="k"><tspan style="${wt}">${h}</tspan> H₂</text><text x="66" y="${f1(top+h*k+o*k/2+4)}" text-anchor="end" class="k"><tspan style="${wt}">${o}</tspan> O₂</text>${T(74,tr('before'))}
  <path d="M138 90h44" stroke="var(--ink)" stroke-width="2.6"/><path d="M194 90l-13 -7v14Z" fill="var(--ink)"/><path d="M168 44l-13 18h10l-6 16l15 -20h-10Z" fill="#f4cf63" stroke="#0006"/>
  ${W(206,top+l*k)}${l?B(206,top,l,w==='H'?cH:cO):''}<text x="260" y="${f1(top+l*k/2+5)}" class="k">${l?`<tspan style="${wt}">${n(l)}</tspan> ${w}₂`:tr('nothing')}</text>${T(206,tr('after'))}
  ${ttl(177,226,tr('used up: {0} O₂ and {1} H₂',n(used[0]),n(used[1])),13.5)}`,
  {opts:[['h',tr('too much hydrogen'),'',eud==='h'],['o',tr('too much oxygen'),'',eud==='o'],['e',tr('exactly enough'),'',eud==='e']],set:k=>{eud=k},
   note:tr(l?'Mean of 12 runs, in parts by volume. The test of the left-over gas: hydrogen can be exploded again with fresh oxygen, oxygen can be soaked up by a solution. The gases held a little nitrogen; allowing for it, both series agree on 199.89 parts of hydrogen for 100 of oxygen.':'The ideal case, calculated: nothing would be left. Nobody has to hit it, because any excess simply stays behind and can be measured.'),
   alt:`${tr('before')}: ${h} H₂ + ${o} O₂. ${tr('after')}: ${l?n(l)+' '+w+'₂':tr('nothing')}. ${tr('used up: {0} O₂ and {1} H₂',n(used[0]),n(used[1]))}.`});
}
// measured volumes read as molecules: every box is one volume and holds two molecules
const GVO={H2O:[[['H2',2],['O2',1]],['H2O',2],'2 H₂ + O₂ → 2 H₂O','water'],NH3:[[['N2',1],['H2',3]],['NH3',2],'N₂ + 3 H₂ → 2 NH₃','ammonia'],HCl:[[['H2',1],['Cl2',1]],['HCl',2],'H₂ + Cl₂ → 2 HCl','hydrogen chloride'],CO2:[[['CO',2],['O2',1]],['CO2',2],'2 CO + O₂ → 2 CO₂','carbon dioxide']};
const GN={H2:'hydrogen',O2:'oxygen',N2:'nitrogen',Cl2:'chlorine',CO:'carbon monoxide',H2O:'steam',NH3:'ammonia',HCl:'hydrogen chloride',CO2:'carbon dioxide'},CGY='#b8bec7';
const GM={H2:(x,y)=>atm(x-5.5,y,6.5,'H')+atm(x+5.5,y,6.5,'H'),O2:(x,y)=>atm(x-7,y,8,'O')+atm(x+7,y,8,'O'),N2:(x,y)=>atm(x-7,y,8,'N')+atm(x+7,y,8,'N'),Cl2:(x,y)=>atm(x-8.5,y,9.5,'Cl')+atm(x+8.5,y,9.5,'Cl'),CO:(x,y)=>atm(x-7,y,8,'C',CGY)+atm(x+7,y,8,'O'),
  H2O:(x,y)=>atm(x-9,y+6,6,'H')+atm(x+9,y+6,6,'H')+atm(x,y-2,8.5,'O'),NH3:(x,y)=>atm(x-10,y+5,5.8,'H')+atm(x+10,y+5,5.8,'H')+atm(x,y-11,5.8,'H')+atm(x,y,8,'N'),HCl:(x,y)=>atm(x+10,y,6,'H')+atm(x-4,y,9.5,'Cl'),CO2:(x,y)=>atm(x-12,y,7,'O')+atm(x+12,y,7,'O')+atm(x,y,7,'C',CGY)};
function gvol(){
  const[L,[p,pn],eq]=GVO[gvo],w=43,s=24,n=L[0][1]+L[1][1]+pn;let x=(354-n*(w+3)-2*s)/2;const col={H2:'#dfe5ec',O2:'#ff9d8f',N2:'#a9c6ff',Cl2:'#a8e6a1',CO:CGY};
  const grp=(m,k,c)=>{const X=x,g=Array.from({length:k},(_,i)=>`<rect x="${f1(X+i*(w+3))}" y="26" width="${w}" height="80" rx="5" fill="${c}" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.3"/>${GM[m](X+i*(w+3)+w/2,47)}${GM[m](X+i*(w+3)+w/2,86)}`).join('');x+=k*(w+3);return g+sub(f1((X+x-3)/2),123,tr(k===1?'{0} volume':'{0} volumes',k))+ttl(f1((X+x-3)/2),17,tr(GN[m]),k===1&&n>4?10.5:12)};
  const sg=t=>{const r=ttl(f1(x+s/2-1.5),72,t,17);x+=s;return r};
  const body=grp(L[0][0],L[0][1],col[L[0][0]])+sg('+')+grp(L[1][0],L[1][1],col[L[1][0]])+sg('→')+grp(p,pn,'#f4cf63');
  return out(`viewBox="0 0 354 156" aria-hidden="true" focusable="false">${body}${ttl(177,150,eq,15)}`,
  {opts:Object.entries(GVO).map(([k,v])=>[k,tr(v[3]),'',k===gvo]),set:k=>{gvo=k},note:tr('The volumes are measured. Every box holds equally many molecules, here two. Count the atoms: they add up only if the molecules of hydrogen, oxygen, nitrogen and chlorine are pairs.'),
   alt:L.map(([m,k])=>`${tr(k===1?'{0} volume':'{0} volumes',k)} ${tr(GN[m])}`).join(' + ')+` → ${tr('{0} volumes',pn)} ${tr(GN[p])}. ${eq}.`});
}
// Cannizzaro 1858: weight of the molecule and the share of one element in it, hydrogen atom = 1
const CSH={C:[12,'#b8bec7',[['methane',16,12],['carbon monoxide',28,12],['carbon dioxide',44,12],['ethylene',28,24],['alcohol',46,24],['ether',74,48]]],H:[1,'#8fc1ff',[['hydrogen chloride',36.5,1],['hydrogen',2,2],['water',18,2],['ammonia',17,3],['methane',16,4],['alcohol',46,6]]],
  O:[16,'#ff9d8f',[['water',18,16],['carbon monoxide',28,16],['alcohol',46,16],['oxygen',32,32],['carbon dioxide',44,32],['acetic acid',60,32]]],Cl:[35.5,'#a8e6a1',[['hydrogen chloride',36.5,35.5],['ethyl chloride',64.5,35.5],['chlorine',71,71],['ethylene chloride',99,71]]]};
function cshare(){
  const[u,c,R]=CSH[csh],k=1.38,X=136,n=v=>A.num(String(v));
  return out(`viewBox="0 0 354 ${R.length*28+30}" aria-hidden="true" focusable="false">${sub(204,12,tr('weight of the molecule'))}<text x="350" y="12" text-anchor="end" class="k" style="${wt}">${csh}</text>
  ${R.map(([m,t,p],i)=>{const y=20+i*28,q=Math.round(p/u);return`<text x="130" y="${y+15}" text-anchor="end" class="k">${tr(m)}</text><rect x="${X}" y="${y}" width="${f1(t*k)}" height="21" fill="none" stroke="var(--mute)" stroke-width="1.4"/>${Array.from({length:q},(_,j)=>`<rect x="${f1(X+j*u*k)}" y="${y}" width="${f1(u*k)}" height="21" fill="${c}" stroke="#0008" stroke-width="${u<2?.5:1}"/>`).join('')}<text x="${f1(X+t*k+5)}" y="${y+15}" class="k" style="font-size:10.5px">${n(t)}</text><text x="350" y="${y+15}" text-anchor="end" class="k" style="${wt};font-size:13px">${q} × ${n(u)}</text>`}).join('')}`,
  {opts:Object.keys(CSH).map(e=>[e,tr({C:'carbon',H:'hydrogen',O:'oxygen',Cl:'chlorine'}[e]),'',e===csh]),set:e=>{csh=e},note:tr('The box is the weight of the molecule, found by weighing equal volumes of the gases; the coloured part is the share of the chosen element, found by analysis. Hydrogen atom = 1. No smaller share was ever found, so it is the atom.'),
   alt:R.map(([m,t,p])=>`${tr(m)}: ${n(t)}, ${csh} ${n(p)} = ${Math.round(p/u)} × ${n(u)}`).join('; ')+'.'});
}
// heat for 1 g and 1 °C in J (CRC Handbook) times the atomic weight
const DPT=[['Fe',.449,55.85],['Zn',.388,65.38],['Ag',.235,107.87],['Sn',.228,118.71],['Au',.129,196.97],['Pb',.129,207.2]];
function heatm(){
  const M=dpt==='1'?63.5:127,R=[['Cu',.385,M],...DPT],k=3.4,X=150,n=(v,d)=>A.num(v.toFixed(d));
  return out(`viewBox="0 0 354 ${R.length*25+30}" aria-hidden="true" focusable="false"><path d="M${X+25*k} 18V${R.length*25+20}" stroke="var(--ink)" stroke-dasharray="4 4"/>${sub(X+25*k,12,'25 J')}
  ${R.map(([s,c,m],i)=>{const y=20+i*25,v=c*m,b=i===0;return`${ttl(16,y+15,s,14)}<text x="${X-8}" y="${y+15}" text-anchor="end" class="k" style="font-size:11.5px">${n(c,3)} × ${n(m,m<200&&m!==127?1:0)}</text><rect x="${X}" y="${y}" width="${f1(v*k)}" height="19" rx="3" fill="${b?(M<100?'#2f9e44':'#e8590c'):'#8fc1ff'}"/><text x="${f1(X+v*k+5)}" y="${y+15}" class="k" style="${wt}">${n(v,0)}</text>`}).join('')}`,
  {opts:[['1','CuO: Cu = 64','',M<100],['2','CuO₂: Cu = 127','',M>100]],set:e=>{dpt=e},note:tr(M<100?'With CuO, copper falls in line with the other metals.':'With CuO₂, copper would need twice as much as every other metal.')+' '+tr('The heat that warms 1 gram by 1 °C, in joules, times the atomic weight. Today’s values.'),
   alt:R.map(([s,c,m])=>`${s}: ${n(c*m,0)} J`).join('; ')+'.'});
}
// ----- how big is an atom: four radii and one volume
let hcl='31',ricv='i',brg='on';
// the 1s cloud of a free hydrogen atom: share of the electron within r (pm), exact; the dots are one draw by lot
const H1S=r=>{const x=2*r/52.92;return 1-Math.exp(-x)*(1+x+x*x/2)};
const HDOT=(()=>{let s=11;const u=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9;i++)u();return Array.from({length:420},()=>{const q=u();let a=0,b=600;for(let i=0;i<30;i++){const m=(a+b)/2;H1S(m)<q?a=m:b=m}const c=2*u()-1,t=2*Math.PI*u(),h=Math.sqrt(1-c*c);return[a*h*Math.cos(t),a*h*Math.sin(t)]})})();
const HCUT={31:'covalent radius',53:'most likely distance',120:'van der Waals radius'};
function hcloud(){
  const r=+hcl,k=.78,X=116,Y=112;
  return out(`viewBox="0 0 354 224" aria-hidden="true" focusable="false">${HDOT.filter(([x,y])=>Math.hypot(x,y)*k<110).map(([x,y])=>`<circle cx="${f1(X+x*k)}" cy="${f1(Y+y*k)}" r="1.7" fill="#3b82f6" fill-opacity=".6"/>`).join('')}<circle cx="${X}" cy="${Y}" r="3.4" fill="#dc2626"/><circle cx="${X}" cy="${Y}" r="${f1(r*k)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
  ${ttl(284,74,r+' pm',20)}${sub(284,94,tr(HCUT[r]))}${ttl(284,140,Math.round(H1S(r)*100)+'%',26)}${sub(284,160,tr('of the electron inside'))}`,
  {opts:Object.keys(HCUT).map(q=>[q,q+' pm','',q===hcl]),set:q=>{hcl=q},note:tr('The electron cloud of a single hydrogen atom, calculated. It thins out without ever ending, so every circle is a choice.'),
   alt:Object.entries(HCUT).map(([q,n])=>`${q} pm, ${tr(n)}: ${Math.round(H1S(+q)*100)}%`).join('; ')+'.'});
}
// two chlorine molecules side by side: covalent radius 102 pm, van der Waals radius 182 pm
function rvdw(){
  const k=.33,X=[108,108+364*k],Y=[74,74+204*k],D=(x,y,r,c,o)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*k)}" fill="${c}" fill-opacity="${o}" stroke="#0006"/>`;
  return out(`viewBox="0 0 354 238" aria-hidden="true" focusable="false">${X.map(x=>Y.map(y=>D(x,y,182,'#a8e6a1',.45)).join('')+Y.map(y=>D(x,y,102,'#2f9e44',.75)+`<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="#111"/>`).join('')).join('')}
  <path d="M${X[0]} ${Y[0]}V${f1(Y[1])}" stroke="#111" stroke-width="2.4"/><path d="M${X[0]} ${f1(Y[1])}H${f1(X[1])}" stroke="#111" stroke-width="2" stroke-dasharray="5 4"/><text x="${X[0]-40}" y="${f1((Y[0]+Y[1])/2+4)}" text-anchor="end" class="k" style="${wt}">204 pm</text>${ttl(f1((X[0]+X[1])/2),230,'364 pm',13)}<path d="M${f1((X[0]+X[1])/2)} ${f1(Y[1]+5)}V216" stroke="var(--ink)" stroke-width="1"/>
  <text x="${f1(X[1]+66)}" y="60" class="k">182 pm</text><text x="${f1(X[1]+66)}" y="76" class="k" style="font-size:10.5px">${tr('light')}</text><text x="${f1(X[1]+66)}" y="112" class="k">102 pm</text><text x="${f1(X[1]+66)}" y="128" class="k" style="font-size:10.5px">${tr('dark')}</text>`,
  {note:tr('Two Cl₂ molecules, drawn with the radii of this page. Within a molecule the atoms sink into each other; between two molecules they only touch.'),alt:tr('In a Cl₂ molecule the two nuclei are 204 pm apart, twice the covalent radius of 102 pm. Two molecules that touch are 364 pm apart, twice the van der Waals radius of 182 pm.')});
}
// one measured distance in rock salt, shared out by two conventions (Shannon: ionic radii and crystal radii, 14 pm apart)
function rion(){
  const i=ricv==='i',a=i?102:116,b=i?181:167,k=.54,X=30,Y=106,N=X+a*k,C=N+(a+b)*k;
  return out(`viewBox="0 0 354 238" aria-hidden="true" focusable="false"><circle cx="${f1(N)}" cy="${Y}" r="${f1(a*k)}" fill="#ff9d8f" stroke="#0006"/><circle cx="${f1(C)}" cy="${Y}" r="${f1(b*k)}" fill="#a8e6a1" stroke="#0006"/>${ttl(f1(N),Y-12,'Na⁺',15).replace('class="k" style="','style="fill:#111;')}${ttl(f1(C),Y-12,'Cl⁻',15).replace('class="k" style="','style="fill:#111;')}<path d="M${f1(N)} ${Y}H${f1(C)}" stroke="#111" stroke-width="2.2"/><circle cx="${f1(N)}" cy="${Y}" r="3" fill="#111"/><circle cx="${f1(C)}" cy="${Y}" r="3" fill="#111"/><path d="M${f1(N+a*k)} ${Y-9}v18" stroke="#111" stroke-width="2.4"/>
  <text x="${f1(N+a*k/2)}" y="${Y+22}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${a}</text><text x="${f1(C-b*k/2)}" y="${Y+22}" text-anchor="middle" style="${wt};font-size:13px;fill:#111">${b}</text>${ttl(177,230,`${a} + ${b} = 283 pm`,15)}`,
  {opts:[['i','O²⁻ = 140 pm','',i],['c','O²⁻ = 126 pm','',!i]],set:q=>{ricv=q},note:tr('The same distance, shared out in two ways. First a size is agreed on for the oxide ion, and all the others follow from it. This page shows the values of the first way.'),
   alt:tr('Na⁺ and Cl⁻ side by side, 283 pm from nucleus to nucleus.')+` Na⁺ ${a}, Cl⁻ ${b} pm.`});
}
// Bragg's condition: copper, layers 209.4 pm apart, X-rays of 154.2 pm
const BRG={d:209.4,l:154.2};
function bragg(){
  const on=brg==='on',m=on?1:.5,th=Math.asin(m*BRG.l/2/BRG.d),k=.27,d=BRG.d*k,s=Math.sin(th),c=Math.cos(th),X=177,Y=62,L=150,R=(y,col)=>`<path d="M${f1(X-L)} ${f1(y-L*s/c)}L${X} ${f1(y)}L${f1(X+L)} ${f1(y-L*s/c)}" fill="none" stroke="${col}" stroke-width="2"/>`;
  const Y2=Y+d,q=d*s,row=y=>Array.from({length:9},(_,i)=>`<circle cx="${X+(i-4)*40}" cy="${f1(y)}" r="7" fill="#d98a5b" stroke="#0006"/>`).join('');
  const wv=(y,ph,a,col,w=2)=>`<path d="${Array.from({length:86},(_,i)=>(i?'L':'M')+(12+i*2.4)+' '+f1(y-a*Math.sin((i*2.4)/34*2*Math.PI+ph))).join('')}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
  const S=Array.from({length:86},(_,i)=>{const t=i*2.4/34*2*Math.PI;return(i?'L':'M')+(12+i*2.4)+' '+f1(206-9*(Math.sin(t)+Math.sin(t+m*2*Math.PI)))}).join('');
  return out(`viewBox="0 0 354 236" aria-hidden="true" focusable="false">${row(Y)}${row(Y2)}${R(Y,'#1c7ed6')}${R(Y2,'#7048e8')}
  <path d="M${f1(X-q*c)} ${f1(Y2-q*s)}L${X} ${f1(Y2)}L${f1(X+q*c)} ${f1(Y2-q*s)}" fill="none" stroke="#e8590c" stroke-width="4.5"/><text x="${X}" y="${f1(Y2+24)}" text-anchor="middle" class="k" style="${wt};fill:light-dark(#c2410c,#fb923c)">${tr('extra path')}: ${Math.round(m*BRG.l)} pm = ${on?'1':'½'} ${tr('wavelength')}</text>
  ${wv(166,0,9,'#1c7ed6')}${wv(166,m*2*Math.PI,on?9:9,'#7048e8',on?1:2)}<path d="${S}" fill="none" stroke="var(--ink)" stroke-width="2.4"/><text x="230" y="170" class="k">${tr('the two waves')}</text><text x="230" y="210" class="k" style="${wt}">${tr(on?'together: strong':'together: nothing')}</text>`,
  {opts:[['on',A.num((Math.asin(BRG.l/2/BRG.d)*180/Math.PI).toFixed(1))+'°','',on],['off',A.num((Math.asin(BRG.l/4/BRG.d)*180/Math.PI).toFixed(1))+'°','',!on]],set:q=>{brg=q},note:tr('Copper, layers of atoms 209 pm apart, X-rays of 154 pm. The angle is measured from the layers. The wave from the lower layer travels farther by the orange stretch.'),
   alt:tr(on?'At 21.6° the extra path is one whole wavelength: the two waves strengthen each other.':'At 10.6° the extra path is half a wavelength: the two waves cancel.')});
}
// how far the two atomic volumes of this page are apart, 86 elements (a test counts them again)
const vt=t=>t.split('–').map(A.num).join('–'),VAG=[['≤ 0.1%',38],['0.1–0.5%',29],['0.5–1%',7],['1–2%',5],['> 2%',7]];
function volagree(){
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${VAG.map(([t,n],i)=>`<text x="84" y="${23+i*30}" text-anchor="end" class="k" style="font-size:12.5px">${vt(t)}</text><rect x="92" y="${6+i*30}" width="${f1(n*5.6)}" height="24" rx="3" fill="${['#2f9e44','#69c97a','#b5dd8a','#f4cf63','#fb923c'][i]}"/><text x="${f1(98+n*5.6)}" y="${23+i*30}" class="k" style="${wt};font-size:13px">${n}</text>`).join('')}<text x="152" y="143" class="k" style="font-size:12px">Br, B, Hg, P, Pu, Ba, Sr</text>${sub(177,168,tr('difference of the two volumes, number of elements'))}`,
  {note:tr('The 86 elements of this page for which both volumes are known. For a few rare radioactive metals the density itself comes from the crystal, so there the agreement proves nothing.'),alt:VAG.map(([t,n])=>`${vt(t)}: ${n}`).join('; ')+'.'});
}
// Tilley, Defects in Solids, table 1.1: O : Fe = 1.058, cell edge 430.1 pm; densities in g/cm³
function feo(){
  const L=(x,vac)=>Array.from({length:25},(_,i)=>{const c=i%5,r=Math.floor(i/5),X=x+c*25,Y=20+r*25,Fe=(c+r)%2===0;return Fe?(vac&&i===12?`<circle cx="${X}" cy="${Y}" r="8" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 3"/>`:`<circle cx="${X}" cy="${Y}" r="8.5" fill="#c08a6a" stroke="#0006"/>`):`<circle cx="${X}" cy="${Y}" r="11" fill="#ff9d8f" stroke="#0006"/>`}).join('')+(vac?'':`<circle cx="${x+62.5}" cy="57.5" r="9" fill="#ff5a45" stroke="#111" stroke-width="1.8"/>`);
  const n=v=>A.num(v.toFixed(2));
  return out(`viewBox="0 0 354 218" aria-hidden="true" focusable="false">${L(30,0)}${L(224,1)}${sub(80,152,tr('an extra oxygen'))}${sub(274,152,tr('a missing iron'))}${ttl(80,174,n(6.076),17)}${ttl(274,174,n(5.74),17)}${ttl(177,206,`${tr('measured')}: ${n(5.728)} g/cm³`,15)}<rect x="246" y="158" width="56" height="22" rx="6" fill="none" stroke="#2f9e44" stroke-width="2.4"/>`,
  {note:tr('Iron oxide with 5.8% more oxygen atoms than iron atoms. Both densities are calculated from the same cell, with an edge of 430 pm. Brown: iron, red: oxygen.'),
   alt:tr('With extra oxygen atoms the density would be {0}, with missing iron atoms {1}; {2} g/cm³ was measured.',n(6.076),n(5.74),n(5.728))});
}
// ----- X-ray diffraction: a measured pattern of copper (Hokkaido University, laboratory course), wavelength 154.2 pm
let xrs='43.2',cbc='111',hfw='yes',fch='real';
const XRL=154.2,XRP=[[43.2,100,3],[50.5,46,4],[74.1,20,8],[89.9,17,11]],xrd=t=>XRL/2/Math.sin(t*Math.PI/360);
function xrdscan(){
  const t=+xrs,p=XRP.find(q=>q[0]===t),r=t*Math.PI/180,X=150,Y=112,R=84,dx=X+R*Math.cos(r),dy=Y-R*Math.sin(r),px=a=>24+(a-20)*3.9,I=a=>XRP.reduce((s,q)=>s+q[1]*Math.exp(-(((a-q[0])/.55)**2)),1.5);
  return out(`viewBox="0 0 354 262" aria-hidden="true" focusable="false"><rect x="4" y="100" width="44" height="24" rx="4" fill="#3b4252"/><text x="4" y="140" class="k">${tr('X-ray tube')}</text><path d="M48 ${Y}H${X}" stroke="#1c7ed6" stroke-width="3"/><path d="M${X} ${Y}H${X+R+44}" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M${X+R} ${Y}A${R} ${R} 0 0 0 ${X} ${Y-R}" fill="none" stroke="var(--mute)" stroke-width="1"/>
  <path d="M${X+30} ${Y}A30 30 0 0 0 ${f1(X+30*Math.cos(r))} ${f1(Y-30*Math.sin(r))}" fill="none" stroke="#e8590c" stroke-width="2.6"/><text x="${f1(X+48*Math.cos(r/2))}" y="${f1(Y-48*Math.sin(r/2)+4)}" text-anchor="middle" class="k" style="${wt};fill:light-dark(#c2410c,#fb923c)">2θ</text>
  <path d="M${X} ${Y}L${f1(dx)} ${f1(dy)}" stroke="#1c7ed6" stroke-width="${p?3:1}" stroke-opacity="${p?1:.3}"/><circle cx="${X}" cy="${Y}" r="9" fill="#c2683c" stroke="#0006"/><text x="${X}" y="140" text-anchor="middle" class="k">${tr('copper powder')}</text>
  <g transform="translate(${f1(dx)} ${f1(dy)}) rotate(${-t})"><rect x="0" y="-10" width="20" height="20" rx="3" fill="${p?'#2f9e44':'#8b95a3'}" stroke="#0006"/></g><text x="${f1(Math.min(300,dx+34))}" y="${f1(Math.max(14,dy+(t>60?4:4)))}" class="k">${tr('detector')}</text>
  <path d="M24 238H340" stroke="var(--ink)" stroke-width="1.4"/><path d="${Array.from({length:801},(_,i)=>20+i*.1).map((a,i)=>(i?'L':'M')+f1(px(a))+' '+f1(238-I(a)*.66)).join('')}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><path d="M${f1(px(t))} 162V238" stroke="#e8590c" stroke-width="2" stroke-dasharray="3 3"/>${[20,40,60,80,100].map(a=>`<text x="${f1(px(a))}" y="254" text-anchor="middle" class="k">${a}°</text>`).join('')}<text x="338" y="158" text-anchor="end" class="k">${tr('radiation counted')}</text>`,
  {opts:[30,...XRP.map(q=>q[0])].map(a=>[String(a),A.num(String(a))+'°','',a===t]),set:k=>{xrs=k},note:tr(p?'A strong beam arrives in the detector.':'Hardly anything arrives here.')+' '+tr('We choose the angle 2θ, and count what arrives. The lower curve is the whole scan; its shape is a sketch, the four angles are measured.'),
   alt:tr('The detector stands at 2θ = {0}°.',A.num(String(t)))+' '+tr(p?'A strong beam arrives in the detector.':'Hardly anything arrives here.')});
}
// the layers of a cube in three directions; d from the measured angle
const CBC={111:[43.2,3,p=>p[0]+p[1]+p[2],[1,2]],200:[50.5,4,p=>p[0],[0,.5,1]],220:[74.1,8,p=>p[0]+p[1],[.5,1,1.5]]};
function cubecut(){
  const[t,s,f,K]=CBC[cbc],L=112,P=([x,y,z])=>[34+x*L+z*46,170-y*L-z*34],V=[0,1].flatMap(x=>[0,1].flatMap(y=>[0,1].map(z=>[x,y,z]))),E2=V.flatMap((a,i)=>V.slice(i+1).filter(b=>a.reduce((n,v,j)=>n+Math.abs(v-b[j]),0)===1).map(b=>[a,b]));
  const cut=k=>{const Q=[];E2.forEach(([a,b])=>{const u=f(a),v=f(b);if(u===k)Q.push(a);if(v===k)Q.push(b);if((u-k)*(v-k)<0){const w=(k-u)/(v-u);Q.push(a.map((q,j)=>q+w*(b[j]-q)))}});const S=[...new Map(Q.map(q=>[q.map(n=>n.toFixed(3)).join(),P(q)])).values()],c=S.reduce((m,q)=>[m[0]+q[0]/S.length,m[1]+q[1]/S.length],[0,0]);return S.sort((a,b)=>Math.atan2(a[1]-c[1],a[0]-c[0])-Math.atan2(b[1]-c[1],b[0]-c[0]))};
  const at=[...V,[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]],d=xrd(t),q=Math.sqrt(s),n=(v,k=1)=>A.num(v.toFixed(k));
  const dia=cbc==='111'?`<path d="M${P([0,0,0]).map(f1).join(' ')}L${P([1,1,1]).map(f1).join(' ')}" stroke="#e8590c" stroke-width="2.6"/>${[0,1,2,3].map(i=>{const[a,b]=P([i/3,i/3,i/3]);return`<circle cx="${f1(a)}" cy="${f1(b)}" r="3.4" fill="#e8590c"/>`}).join('')}`:'';
  return out(`viewBox="0 0 354 206" aria-hidden="true" focusable="false">${E2.map(([a,b])=>`<path d="M${P(a).map(f1).join(' ')}L${P(b).map(f1).join(' ')}" stroke="var(--mute)" stroke-width="1.4"/>`).join('')}${K.map((k,i)=>`<path d="M${cut(k).map(p=>p.map(f1).join(' ')).join('L')}Z" fill="${['#4dabf7','#9775fa','#4dabf7'][i]}" fill-opacity=".34" stroke="#3b5bdb" stroke-width="1.3"/>`).join('')}${at.map(p=>{const[a,b]=P(p);return`<circle cx="${f1(a)}" cy="${f1(b)}" r="5.5" fill="#d98a5b" stroke="#0007"/>`}).join('')}${dia}
  ${sub(278,46,tr('distance of the layers'))}${ttl(278,66,n(d)+' pm',17)}${sub(278,96,`× √${s} = × ${n(q,3)}`)}${sub(278,132,tr('edge of the cube'))}${ttl(278,154,n(d*q)+' pm',19)}`,
  {opts:Object.keys(CBC).map(k=>[k,A.num(String(CBC[k][0]))+'°','',k===cbc]),set:k=>{cbc=k},note:tr(cbc==='111'?'These layers cut the cube at a slant. The body diagonal, √3 times the edge, crosses three gaps between them.':cbc==='200'?'These layers lie parallel to a face, one of them halfway, so the edge is two gaps long.':'These layers cut across the diagonal of a face. This diagonal, √2 times the edge, crosses four gaps.')+' '+tr('The edges differ a little because the angles were read to a tenth of a degree.'),
   alt:Object.values(CBC).map(([a,z])=>`2θ = ${A.num(String(a))}°: ${n(xrd(a))} pm × √${z} = ${n(xrd(a)*Math.sqrt(z))} pm`).join('; ')+'.'});
}
// the beam that is missing: a layer halfway cancels it
function halfway(){
  const h=hfw==='yes',ys=[34,66,98],wv=(y,ph,c)=>`<path d="${Array.from({length:61},(_,i)=>(i?'L':'M')+f1(196+i*2.4)+' '+f1(y-9*Math.sin(i*2.4/36*2*Math.PI+ph))).join('')}" fill="none" stroke="${c}" stroke-width="2.2"/>`,row=(y,c,o)=>Array.from({length:6},(_,i)=>`<circle cx="${18+i*28+(y===66?14:0)}" cy="${y}" r="8" fill="${c}" fill-opacity="${o}" stroke="#0006"/>`).join('');
  return out(`viewBox="0 0 354 172" aria-hidden="true" focusable="false">${row(34,'#d98a5b',1)}${h?row(66,'#9775fa',1):''}${row(98,'#d98a5b',1)}${wv(34,0,'#c2683c')}${h?wv(66,Math.PI,'#7048e8'):''}${wv(98,0,'#c2683c')}<path d="M4 122H350" class="g"/>${ttl(98,152,h?tr('together: nothing'):tr('together: strong'),14)}${h?'<path d="M196 147H340" stroke="var(--ink)" stroke-width="2.6"/>':`<path d="${Array.from({length:61},(_,i)=>(i?'L':'M')+f1(196+i*2.4)+' '+f1(147-17*Math.sin(i*2.4/36*2*Math.PI))).join('')}" fill="none" stroke="var(--ink)" stroke-width="2.6"/>`}`,
  {opts:[['no',tr('corners only'),'',!h],['yes',tr('with the layer halfway'),'',h]],set:k=>{hfw=k},note:tr(h?'The wave from the layer halfway lags by half a wavelength. It holds just as many atoms, so it wipes out the other: at 24.6° nothing is seen. This is what is measured in copper.':'If atoms sat only at the corners of the cube, there would be a strong beam at 24.6°. In copper it is missing.'),
   alt:tr(h?'With a layer halfway the waves cancel, and there is no beam at 24.6°.':'With atoms only at the corners the waves add up, and there is a strong beam at 24.6°.')});
}
// charges in Fe0.945O, counted for 200 oxide ions
function feocharge(){
  const R=fch==='real',k=.62,bar=(y,p)=>{let x=86;return p.map(([v,c,t])=>{const w=v*k,X=x;x+=w;return`<rect x="${f1(X)}" y="${y}" width="${f1(w)}" height="30" fill="${c}" stroke="#0006"/><text x="${f1(X+w/2)}" y="${y+20}" text-anchor="middle" style="${wt};font-size:12px;fill:#111">${t}</text>`}).join('')};
  return out(`viewBox="0 0 354 160" aria-hidden="true" focusable="false"><text x="80" y="36" text-anchor="end" class="k">200 O²⁻</text>${bar(16,[[400,'#ff9d8f','400 −']])}<text x="80" y="82" text-anchor="end" class="k">189 Fe</text>${bar(62,R?[[334,'#c9b39f','167 Fe²⁺: 334 +'],[66,'#fb923c','66 +']]:[[378,'#c9b39f','189 Fe²⁺: 378 +']])}${R?`<text x="${f1(86+367*k)}" y="108" text-anchor="middle" class="k" style="${wt}">22 Fe³⁺</text>`:`<text x="${f1(86+378*k)}" y="108" text-anchor="middle" class="k" style="${wt}">− 22</text>`}
  ${ttl(177,144,tr(R?'11 empty places, 22 Fe³⁺':'22 positive charges are missing'),14)}`,
  {opts:[['all',tr('only Fe²⁺'),'',!R],['real',tr('with Fe³⁺'),'',R]],set:q=>{fch=q},note:tr('Counted for 200 oxide ions of Fe₀.₉₄₅O. The crystal as a whole is neutral, so the positive and the negative charges must be equal.'),
   alt:tr(R?'200 O²⁻ carry 400 negative charges; 167 Fe²⁺ and 22 Fe³⁺ carry 334 + 66 = 400 positive ones.':'200 O²⁻ carry 400 negative charges; 189 Fe²⁺ would carry only 378 positive ones.')});
}
// ----- Avogadro's number
let oilk='on',sid='new';
const GRN=(()=>{let s=5;const u=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9;i++)u();return[56,28,14,7].flatMap((n,k)=>Array.from({length:n},()=>[u(),k+u()]))})();
function perrin(){
  const col=(x,c,r,t,u,n)=>`<rect x="${x}" y="8" width="84" height="168" fill="#8cc8f2" fill-opacity=".2" stroke="var(--ink)" stroke-width="1.4"/>${GRN.map(([a,b])=>`<circle cx="${f1(x+6+a*72)}" cy="${f1(172-b*41)}" r="${r}" fill="${c}"/>`).join('')}${[1,2,3].map(k=>`<path d="M${x} ${176-k*42}h84" stroke="var(--mute)" stroke-dasharray="3 3"/><text x="${x+90}" y="${180-k*42}" class="k">${t*k} ${u}</text>`).join('')}${sub(x+42,194,n)}`;
  return out(`viewBox="0 0 354 202" aria-hidden="true" focusable="false">${col(20,'#d9a400',2.6,6,'µm',tr('grains in water'))}${col(200,'#1c7ed6',1.6,5,'km',tr('oxygen in the air'))}`,
  {note:tr('Every step up halves the number. The two columns look the same, but one is thinner than a hair and the other reaches higher than any mountain.'),alt:tr('Grains in water: half as many every 6 µm. Oxygen in the air: half as much every 5 km.')});
}
// Perrin, Nobel lecture 1926: values in 10²²
const NWY=[['blue of the sky',65],['light of glowing bodies',64],['charge of dust grains',61],['radioactivity',62,70],['Brownian motion',64],['spin of the grains',65],['grains by height',68],['cloudy gas',75]];
function nways(){
  const X=v=>150+(v-40)*4.6;
  return out(`viewBox="0 0 354 ${NWY.length*22+36}" aria-hidden="true" focusable="false">${NWY.map(([n,a,b],i)=>`<text x="142" y="${20+i*22}" text-anchor="end" class="k">${tr(n)}</text>${b?`<path d="M${f1(X(a))} ${16+i*22}H${f1(X(b))}" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="${f1(X(a))}" cy="${16+i*22}" r="6" fill="#1c7ed6" stroke="#fff"/>`}<text x="${f1(X(b||a)+12)}" y="${20+i*22}" class="k" style="${wt}">${b?a+'–'+b:a}</text>`).join('')}<path d="M${f1(X(60.2))} 4V${NWY.length*22+8}" stroke="#e8590c" stroke-width="2" stroke-dasharray="4 3"/><text x="${f1(X(60.2))}" y="${NWY.length*22+24}" text-anchor="middle" class="k" style="${wt};fill:light-dark(#c2410c,#fb923c)">${tr('today')}: ${A.num('60.2')}</text>`,
  {note:tr('Values listed by Perrin in 1926, in units of 10²²: 60 means 6.0 × 10²³. The methods have nothing to do with each other, and yet they give nearly the same number.'),alt:NWY.map(([n,a,b])=>`${tr(n)}: ${b?a+'–'+b:a}`).join('; ')+`; ${tr('today')}: ${A.num('60.2')}.`});
}
function oildrop(){
  const on=oilk==='on',y=on?92:82;
  return out(`viewBox="0 0 354 194" aria-hidden="true" focusable="false"><rect x="60" y="30" width="190" height="10" rx="2" fill="#8b95a3"/><rect x="60" y="150" width="190" height="10" rx="2" fill="#8b95a3"/>${on?ttl(155,24,'+ + + + + +',14)+ttl(155,180,'− − − − − −',14):sub(155,24,tr('no voltage'))}${[[86,64],[118,128],[226,72],[208,134],[96,104]].map(([a,b])=>`<circle cx="${a}" cy="${b+(on?6:0)}" r="2.6" fill="#d9a400" opacity=".5"/>`).join('')}<circle cx="155" cy="${y}" r="11" fill="#f4cf63" stroke="#0007"/>${on?`<text x="155" y="${y+4}" text-anchor="middle" style="${wt};font-size:12px;fill:#111">−2</text>`:''}
  <path d="M155 ${y+14}v22" stroke="#495057" stroke-width="3"/><path d="M155 ${y+44}l-6 -10h12Z" fill="#495057"/><text x="166" y="${y+34}" class="k">${tr('weight')}</text>${on?`<path d="M155 ${y-14}v-22" stroke="#1c7ed6" stroke-width="3"/><path d="M155 ${y-44}l-6 10h12Z" fill="#1c7ed6"/><text x="166" y="${y-26}" class="k">${tr('electric force')}</text>`:''}
  <path d="M262 ${y}h26" stroke="var(--mute)" stroke-width="2"/><rect x="288" y="${y-10}" width="44" height="20" rx="4" fill="#3b4252"/>${sub(306,y+26,tr('microscope'))}`,
  {opts:[['off',tr('no voltage'),'',!on],['on',tr('voltage on'),'',on]],set:k=>{oilk=k},note:tr(on?'The voltage is set so that the drop hovers: then the electric force equals its weight, and its charge follows.':'Without voltage the drop sinks slowly through the air. From its speed and the viscosity of air comes its size, and so its weight.'),
   alt:tr(on?'A charged oil drop hovers between two metal plates: electric force up, weight down.':'An oil drop sinks slowly between two metal plates without voltage.')});
}
// a sphere of silicon of 1 kg; rounded, worked out from the density 2.329 g/cm³ and the cell edge 543.1 pm
function sisphere(){
  const L=[['diameter of the sphere','93.6 mm'],['volume of the sphere','429 cm³'],['volume of one cell','0.1602 nm³'],['atoms in one cell','8'],['atoms in the sphere','2.14 × 10²⁵']];
  return out(`viewBox="0 0 354 190" aria-hidden="true" focusable="false"><defs><radialGradient id="siG" cx=".35" cy=".3"><stop offset="0" stop-color="#f8f9fa"/><stop offset=".5" stop-color="#9aa5b1"/><stop offset="1" stop-color="#495057"/></radialGradient></defs><circle cx="70" cy="76" r="58" fill="url(#siG)" stroke="#0006"/>${ttl(70,158,'1 kg',16)}${sub(70,176,tr('one single crystal'))}
  ${L.map(([a,b],i)=>`<text x="148" y="${22+i*34}" class="k">${tr(a)}</text><text x="148" y="${38+i*34}" class="k" style="${wt};font-size:${i===4?16:14}px">${A.num(b)}</text>`).join('')}`,
  {note:tr('Volume of the sphere divided by the volume of the cell, times eight. Rounded numbers; the real measurement went to many more digits.'),alt:L.map(([a,b])=>`${tr(a)}: ${A.num(b)}`).join('; ')+'.'});
}
function sidef(){
  const N=sid==='new',bx=(x,y,w,t,u,c)=>`<rect x="${x}" y="${y}" width="${w}" height="44" rx="8" fill="${c}" stroke="#0005"/><text x="${x+w/2}" y="${y+19}" text-anchor="middle" style="${wt};font-size:12.5px;fill:#111">${t}</text><text x="${x+w/2}" y="${y+35}" text-anchor="middle" style="font-size:11px;fill:#111">${u}</text>`,ar=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="var(--ink)" stroke-width="2.4" marker-end="url(#sdA)"/>`,F='#ffe08a',M='#dbe4ec';
  const b=N?bx(8,12,150,tr('Planck constant'),tr('fixed number'),F)+ar(162,34,204,34)+bx(212,12,134,tr('kilogram'),tr('follows'),M)+bx(8,86,150,tr('Avogadro’s number'),tr('fixed number'),F)+ar(162,108,204,108)+bx(212,86,134,tr('mole'),tr('follows'),M)
    :bx(8,12,150,tr('metal cylinder'),tr('fixed: 1 kg'),F)+ar(162,34,204,34)+bx(212,12,134,'12 g ¹²C',tr('fixed: 1 mole'),F)+ar(279,60,279,80)+bx(212,86,134,tr('Avogadro’s number'),tr('must be measured'),M);
  return out(`viewBox="0 0 354 142" aria-hidden="true" focusable="false"><defs><marker id="sdA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--ink)"/></marker></defs>${b}`,
  {opts:[['old',tr('before 2019'),'',!N],['new',tr('since 2019'),'',N]],set:k=>{sid=k},note:tr(N?'Yellow: agreed once and for all. The mole no longer needs the kilogram.':'Yellow: agreed. The number of atoms in a mole hung on a piece of metal.'),
   alt:tr(N?'Since 2019 the Planck constant is fixed, and the kilogram follows from it; Avogadro’s number is fixed, and the mole follows from it.':'Before 2019 a metal cylinder fixed the kilogram, 12 g of carbon-12 fixed the mole, and Avogadro’s number had to be measured.')});
}
// ----- molecule or metal: the nearest neighbours and the next ones, in pm, from the lattices of lattice.js (a test compares them)
const NG={I:[273,353],Cu:[256,256],Se:[237,344],Te:[284,349],Po:[336,336],As:[252,312],Sb:[291,335],Bi:[307,353],Ga:[247,270]};
const gaps=(L,note)=>()=>{
  const X=v=>58+v*.58,Y=k=>40+k*48,H=Y(L.length-1)+46,rt=s=>A.num((NG[s][1]/NG[s][0]).toFixed(2)),dot=(x,y,c)=>`<circle cx="${f1(x)}" cy="${y}" r="11" fill="${c}" stroke="#0007"/>`;
  return out(`viewBox="0 0 354 ${H}" aria-hidden="true" focusable="false"><text x="4" y="14" class="k">${tr('distance in pm')}</text><text x="350" y="14" text-anchor="end" class="k">${tr('ratio')}</text>
  ${L.map((s,k)=>{const[a,b]=NG[s],y=Y(k),q=a===b,near=!q&&b-a<40;return`<text x="4" y="${y+5}" class="k" style="${wt};font-size:15px">${s}</text><path d="M${X(0)} ${y}H${f1(X(a))}" stroke="var(--ink)" stroke-width="4"/>${q?'':`<path d="M${f1(X(a))} ${y}H${f1(X(b))}" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="3 4"/>`}${dot(X(0),y,'#8fc1ff')}${dot(X(a),y,'#8fc1ff')}${q?'':dot(X(b),y,'#ffb45e')}<text x="${f1(X(a))+(near?4:0)}" y="${y+26}" text-anchor="${near?'end':'middle'}" class="k">${A.num(a)}</text>${q?'':`<text x="${f1(X(b))-(near?4:0)}" y="${y+26}" text-anchor="${near?'start':'middle'}" class="k">${A.num(b)}</text>`}<text x="350" y="${y+6}" text-anchor="end" class="k" style="${wt};font-size:16px">${rt(s)}</text>`}).join('')}`,
  {grp:L,note:tr('Blue: an atom and its nearest neighbour. Orange: the next neighbour. The ratio is the second distance divided by the first.')+(note?' '+tr(note):''),
   alt:L.map(s=>`${s}: ${A.num(NG[s][0])} pm, ${A.num(NG[s][1])} pm, ${tr('ratio')} ${rt(s)}`).join('; ')+'.'});
};
const gapmol=gaps(['I','Cu']),gapchain=gaps(['Se','Te','Po'],'In polonium all six neighbours are at the same distance.'),gaplayer=gaps(['As','Sb','Bi']),gappair=gaps(['I','Ga','Cu']);
// pressures in GPa, on a scale of powers of ten
const SQ=[['iodine becomes a metal',14,24,'#8fc1ff'],['the molecules of iodine break up',16,29,'#ffb45e'],['the centre of the Earth',364,364,'#c9ccd4'],['solid hydrogen: a metal? (disputed)',425,425,'#ff9d8f']];
function squeeze(){
  const X=p=>14+Math.log10(p/10)*163,Y=k=>40+k*42;
  return out(`viewBox="0 0 354 218" aria-hidden="true" focusable="false">${[10,100,1000].map(p=>`<path d="M${X(p)} 20V190" class="g"/><text x="${X(p)}" y="207" text-anchor="${p===1000?'end':p===10?'start':'middle'}" class="k">${A.num(p)}${p===1000?' GPa':''}</text>`).join('')}
  ${SQ.map(([n,a,b,c],k)=>`<text x="${a<100?14:340}" y="${Y(k)-7}" text-anchor="${a<100?'start':'end'}" class="k" style="${wt}">${tr(n)}</text>${a===b?`<circle cx="${f1(X(a))}" cy="${Y(k)+7}" r="7" fill="${c}" stroke="#0007"${k===3?' stroke-dasharray="3 2"':''}/><text x="${f1(X(a)-13)}" y="${Y(k)+12}" text-anchor="end" class="k">${A.num(a)}</text>`:`<rect x="${f1(X(a))}" y="${Y(k)}" width="${f1(X(b)-X(a))}" height="14" rx="4" fill="${c}" stroke="#0007"/><text x="${f1(X(b)+7)}" y="${Y(k)+12}" class="k">${A.num(a)}–${A.num(b)}</text>`}`).join('')}`,
  {note:tr('Each line is ten times more than the one before; 10 GPa is about 100,000 atmospheres. The value of hydrogen is the one reported in 2020.'),
   alt:SQ.map(([n,a,b])=>`${tr(n)}: ${A.num(a)}${a===b?'':'–'+A.num(b)} GPa`).join('; ')+'.'});
}
return{gapmol,gapchain,gaplayer,gappair,squeeze,xrdscan,cubecut,halfway,feocharge,perrin,nways,oildrop,sisphere,sidef,hcloud,rvdw,rion,bragg,volagree,feo,hform,cuox,eudio,gvol,cshare,heatm,entime,ensurplus,enmull,enpull,enrow,enmetals,kjump,cajump,lnout,hgcause,mnrow,mncol,boiltest,outcause,gasrate,boltz,hieq,no2eq,ecell,coulomb,moh2,mopi,modiag,econf,dilute,acidstr,oxchange,qgrid,sterng,spinbox,hundp,hundd,hundwhy,hundrules,dclouds,symlab,hilo,planck,ironph,mgostair,stackabc,stackab,shapes,dipoles,icewater,morder,mheat,dsplit,dsplit2,uchain,gcell,molvol,cuband,hundredn,decays,avogadro,ekasil,pairs,proton,phscale,zincstrip,scratch,flog,nebul,oldtable,foil,neutral,multi,slip,dgraph,fconf,fradii,fstates,astates,fvol,flife,cscale,cbands,cheat,cjunction,cgap,wbonds,whill,wspread,wlime,dcount,dalloy,dtrend,dstates,dcycle,p3atoms,p3build,p3matter,p3water,hplace,hgive,htake,hisotopes,spectrum,series,letters,shell3,displace,silver,hydrides,road,alktrend,alkwater,earthtrend,earthwater,limecycle,solubility,borontrend,sextet,amphoter,carbontrend,carbonds,dioxides,doping,pnictrend,triple,pnhydrides,nitroroad,nobletrend,rayleigh,nobletube,noblecomp,dropswet,drops,particles,balance,masses,states,isotopes,giving,sharing,pooling,hundred};
};
