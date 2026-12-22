// Figures inside the tour card: a step of tours.js names one with `fig`. Drawn as SVG, in the language of the page.
// Used by index.html: const TF=window.TOURFIGS({tr,wl}); TF.spectrum() gives {svg, alt, note}
window.TOURFIGS=A=>{
const{tr,wl}=A,D=window.QDATA||{S:{}};
// how a line spectrum is made: lamp, slit, prism and screen from above; below, what the screen shows, with the measured lines of quantum-data.js
function spectrum(){
  const W=354,L=70,R=346,X=w=>L+(w-400)/300*(R-L),F=n=>n.toFixed(1),lines=s=>(D.S[s]||[]).filter(([w,a])=>w>400&&w<700&&a>=.15);
  const out=[[616.1,82],[589,95],[568.8,106]]; // red light is bent least; the spread is drawn wider than it is
  const band=(y,name,inner)=>`<text x="${L-8}" y="${y+18}" text-anchor="end" class="k">${name}</text><rect x="${L}" y="${y}" width="${R-L}" height="26" rx="4" fill="#0b0d12"/>${inner}`;
  const row=(y,s)=>[...lines(s)].reverse().map(([w,a])=>`<path d="M${F(X(w))} ${y+1}v24" stroke="${wl(w)}" stroke-width="${F(1.4+a)}" stroke-opacity="${(.4+.6*a).toFixed(2)}"/>`).join('');
  const svg=`<svg class="tf" viewBox="0 0 ${W} 284" aria-hidden="true" focusable="false"><defs><linearGradient id="tfW">${Array.from({length:31},(_,i)=>`<stop offset="${F(i/.3)}%" stop-color="${wl(400+i*10)}"/>`).join('')}</linearGradient><radialGradient id="tfL"><stop offset="0" stop-color="#fff6d0"/><stop offset=".45" stop-color="${wl(589)}"/><stop offset="1" stop-color="${wl(589)}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="140" rx="8" fill="#0b0d12"/>
  <text x="10" y="18" class="d">${tr('Seen from above')}</text>
  <path d="M32 91L88 73V85Z" fill="${wl(589)}" opacity=".35"/><circle cx="32" cy="91" r="22" fill="url(#tfL)"/>
  <path d="M88 32V75M88 84V116" stroke="#c9d1dc" stroke-width="5"/>
  <path d="M88 79.5L164 63" stroke="${wl(589)}" stroke-width="2.4"/>
  <path d="M186 22L226 98H146Z" fill="#9fc3e8" fill-opacity=".22" stroke="#9fc3e8" stroke-width="1.5" stroke-linejoin="round"/>
  ${out.map(([w,y],i)=>`<path d="M164 63L${F(205+i*.8)} ${F(58.5+i*1.6)}L320 ${y}" stroke="${wl(w)}" stroke-width="${i===1?2.4:1.5}" fill="none"/><circle cx="320" cy="${y}" r="${i===1?3.4:2.6}" fill="${wl(w)}"/>`).join('')}
  <path d="M324 34V122" stroke="#c9d1dc" stroke-width="5"/>
  <text x="8" y="132" class="d">${tr('sodium lamp')}</text><text x="104" y="132" class="d" text-anchor="middle">${tr('slit')}</text><text x="186" y="118" class="d" text-anchor="middle">${tr('prism')}</text><text x="322" y="26" class="d" text-anchor="middle">${tr('screen')}</text>
  <text x="${L}" y="160" class="k">${tr('What appears on the screen')}</text>
  ${band(168,tr('white light'),`<rect x="${L}" y="169" width="${R-L}" height="24" rx="3" fill="url(#tfW)"/>`)}
  ${band(200,tr('sodium'),row(200,'Na'))}${band(232,tr('hydrogen'),row(232,'H'))}
  ${[400,500,600,700].map(w=>`<text x="${F(X(w))}" y="276" text-anchor="${w===700?'end':w===400?'start':'middle'}" class="k">${w}</text>`).join('')}<text x="${L-8}" y="276" text-anchor="end" class="k">nm</text></svg>`;
  return{svg,alt:tr('Seen from above: the light of a sodium lamp passes through a narrow slit and a prism, which sends each colour to its own place on a screen. Below, what the screen shows: white light gives an unbroken rainbow, sodium a bright yellow line with a few weak ones, hydrogen a red, a blue-green and two violet lines.'),
    note:tr('Measured lines (NIST); the weak ones are drawn stronger than they are.')};
}
return{spectrum};
};
