// Figures inside the tour card: a step of tours.js names one with `fig`. Drawn as SVG, in the language of the page.
// Used by index.html: const TF=window.TOURFIGS({tr,wl,sel,flame}); TF.spectrum() gives {svg, alt, note, pick}
//   sel(): the chosen element {s, name} or null; flame(): the elements of the flame view, [[symbol, colour, name]]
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
return{spectrum};
};
