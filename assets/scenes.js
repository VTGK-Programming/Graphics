/* ===== Сцены-«фотографии» (векторные) для иллюстраций ===== */
(function(){
let UID=0;
const uid=()=> 'u'+(++UID)+'_';

function rnd(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return ()=>{s=s*16807%2147483647;return (s-1)/2147483646;};}

/* ---------- Автомобиль ---------- */
function car(x,y,s,col,u){
  return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="52" cy="50" rx="58" ry="5" fill="rgba(0,0,0,.35)"/>
  <path d="M0 40 L6 26 Q10 20 18 19 L30 18 L42 6 Q46 3 52 3 L70 3 Q78 3 84 9 L94 19 L104 21 Q110 23 110 32 L110 44 L0 44 Z" fill="${col}"/>
  <path d="M0 40 L6 26 Q10 20 18 19 L30 18 L42 6 Q46 3 52 3 L70 3 Q78 3 84 9 L94 19 L104 21 Q110 23 110 32 L110 44 L0 44 Z" fill="url(#${u}cg)"/>
  <path d="M34 18 L45 8 Q47 6 51 6 L62 6 L62 18 Z" fill="#bfe3f7"/>
  <path d="M65 6 L71 6 Q77 6 81 10 L89 18 L65 18 Z" fill="#a9d6f0"/>
  <rect x="2" y="30" width="7" height="4" rx="1" fill="#ffd34d"/>
  <rect x="103" y="28" width="7" height="5" rx="1" fill="#ff4d4d"/>
  <line x1="63" y1="20" x2="63" y2="40" stroke="rgba(0,0,0,.25)"/>
  <rect x="50" y="24" width="7" height="2" rx="1" fill="rgba(0,0,0,.35)"/>
  ${[24,86].map(cx=>`<circle cx="${cx}" cy="44" r="10" fill="#1d1d1d"/><circle cx="${cx}" cy="44" r="5" fill="#b9bec7"/><circle cx="${cx}" cy="44" r="1.6" fill="#555"/>`).join('')}
  </g>`;
}
function carDefs(u){return `<linearGradient id="${u}cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>`;}

/* ---------- Горы ---------- */
const SKY={
 day:{a:'#4f9fe6',b:'#d4ecfb',far:'#7c91b6',near:'#4e7a4f',lake1:'#5b98cf',lake2:'#2f5f8a',snow:'#fff',tree:'#24452a'},
 sunset:{a:'#2d2363',b:'#ff9a52',far:'#5b4a7a',near:'#3b3a36',lake1:'#e98a5c',lake2:'#3a2c55',snow:'#ffd9c2',tree:'#1d1b22'},
 gray:{a:'#8f989f',b:'#c9ced2',far:'#7b828a',near:'#55654f',lake1:'#9aa3aa',lake2:'#5d666d',snow:'#e8e8e8',tree:'#2e3a2c'},
 night:{a:'#060d26',b:'#283a6b',far:'#243258',near:'#162016',lake1:'#1c2a52',lake2:'#070d22',snow:'#9fb2d9',tree:'#0b120c'},
 storm:{a:'#3a4250',b:'#7d8794',far:'#59606e',near:'#3d4a3a',lake1:'#5b6470',lake2:'#2c3138',snow:'#d0d4d8',tree:'#1d261c'}
};
function mountains(p,u){
  const c=SKY[p.sky||'day']; let s='';
  s+=`<defs><linearGradient id="${u}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient>
  <linearGradient id="${u}lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.lake1}"/><stop offset="1" stop-color="${c.lake2}"/></linearGradient>
  <clipPath id="${u}lc"><rect x="0" y="196" width="400" height="70"/></clipPath>${carDefs(u)}</defs>`;
  s+=`<rect width="400" height="200" fill="url(#${u}sk)"/>`;
  const sky=p.sky||'day';
  if(sky==='day'){s+=`<circle cx="320" cy="48" r="20" fill="#fff6c9"/><circle cx="320" cy="48" r="34" fill="#fff6c9" opacity=".25"/>
   <g fill="#fff" opacity=".9"><ellipse cx="90" cy="45" rx="38" ry="11"/><ellipse cx="115" cy="38" rx="24" ry="12"/><ellipse cx="230" cy="62" rx="30" ry="8"/></g>`;}
  if(sky==='sunset'){s+=`<circle cx="210" cy="122" r="30" fill="#ffd27a"/><circle cx="210" cy="122" r="55" fill="#ffb15c" opacity=".3"/>
   <g fill="#ff8f6b" opacity=".55"><ellipse cx="80" cy="60" rx="60" ry="6"/><ellipse cx="320" cy="45" rx="70" ry="7"/></g>`;}
  if(sky==='night'){const r=rnd(7);for(let i=0;i<60;i++)s+=`<circle cx="${(r()*400).toFixed(1)}" cy="${(r()*120).toFixed(1)}" r="${(r()*1.1+.3).toFixed(2)}" fill="#fff" opacity="${(r()*.7+.3).toFixed(2)}"/>`;
   s+=`<circle cx="310" cy="45" r="14" fill="#f4f1d8"/><circle cx="316" cy="41" r="13" fill="${c.a}"/>`;}
  if(sky==='gray'||sky==='storm'){s+=`<g fill="#6f777f" opacity=".6"><ellipse cx="100" cy="40" rx="120" ry="22"/><ellipse cx="300" cy="55" rx="130" ry="24"/></g>`;}
  const far="0,150 40,112 80,128 130,70 175,115 215,88 260,128 300,58 345,104 400,84 400,200 0,200";
  s+=`<polygon points="${far}" fill="${c.far}"/>`;
  s+=`<g fill="${c.snow}" opacity=".95"><polygon points="130,70 118,86 126,83 132,90 139,82 146,86"/><polygon points="300,58 286,76 294,73 301,80 308,72 316,76"/><polygon points="215,88 206,99 213,97 219,102 224,96"/></g>`;
  s+=`<path d="M0 176 Q60 140 120 165 T240 158 T400 150 L400 200 L0 200Z" fill="${c.near}"/>`;
  s+=`<rect y="196" width="400" height="70" fill="url(#${u}lk)"/>`;
  s+=`<g clip-path="url(#${u}lc)" opacity=".28"><g transform="translate(0,392) scale(1,-1)"><polygon points="${far}" fill="${c.far}"/></g></g>`;
  s+=`<g fill="#fff" opacity=".18"><rect x="40" y="215" width="70" height="1.5"/><rect x="180" y="230" width="90" height="1.5"/><rect x="290" y="210" width="60" height="1.2"/></g>`;
  let t='';for(let x=4;x<400;x+=9){const h=10+((x*37)%14);t+=`<polygon points="${x},${194-h} ${x-5},196 ${x+5},196"/>`;}
  s+=`<g fill="${c.tree}">${t}</g>`;
  if(p.car){s+=`<path d="M-10 262 Q150 205 410 214 L410 232 Q160 225 -10 268Z" fill="#555c63"/><path d="M0 263 Q150 214 400 222" stroke="#e8e2a0" stroke-dasharray="10 9" stroke-width="1.5" fill="none"/>`+car(150,170,0.95,p.carColor||'#d62828',u);}
  return s;
}

/* ---------- Город ночью ---------- */
function city(p,u){
  let s=`<defs><linearGradient id="${u}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081133"/><stop offset=".65" stop-color="#2b2f63"/><stop offset="1" stop-color="#7a4a78"/></linearGradient></defs>`;
  s+=`<rect width="400" height="260" fill="url(#${u}sk)"/>`;
  const r=rnd(3);for(let i=0;i<45;i++)s+=`<circle cx="${(r()*400).toFixed(1)}" cy="${(r()*90).toFixed(1)}" r="${(r()*.9+.3).toFixed(2)}" fill="#fff" opacity=".8"/>`;
  s+=`<circle cx="70" cy="45" r="15" fill="#f6f0cf"/>`;
  const R=rnd(11);let x=-5;
  while(x<400){const w=24+R()*30,h=60+R()*130,y=225-h,col=['#151a36','#1b2142','#20264a','#12162d'][Math.floor(R()*4)];
    s+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${col}"/>`;
    for(let wy=y+6;wy<220;wy+=9)for(let wx=x+4;wx<x+w-5;wx+=7){if(R()<.55)s+=`<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="3.5" height="4.5" fill="${R()<.8?'#ffd36b':'#9fd3ff'}" opacity="${(R()*.5+.5).toFixed(2)}"/>`;}
    x+=w+2;}
  s+=`<rect y="225" width="400" height="35" fill="#1a1a22"/><g stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M0 240 L400 236" stroke="#ff3b3b" opacity=".85"/><path d="M0 247 L400 244" stroke="#fff3c4" opacity=".85"/><path d="M0 252 L400 250" stroke="#ff7b3b" opacity=".6"/></g>`;
  s+=`<g fill="#e9e5c9">${[30,110,190,270,350].map(x=>`<rect x="${x}" y="200" width="2" height="25"/><circle cx="${x+1}" cy="200" r="3"/>`).join('')}</g>`;
  return s;
}

/* ---------- Море ---------- */
function sea(p,u){
  let s=`<defs><linearGradient id="${u}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28306e"/><stop offset=".6" stop-color="#e2735a"/><stop offset="1" stop-color="#ffc77a"/></linearGradient>
  <linearGradient id="${u}se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88d63"/><stop offset="1" stop-color="#2a3566"/></linearGradient></defs>`;
  s+=`<rect width="400" height="150" fill="url(#${u}sk)"/><circle cx="200" cy="146" r="26" fill="#ffe3a0"/><circle cx="200" cy="146" r="50" fill="#ffd27a" opacity=".25"/>`;
  s+=`<g fill="#ff9c7a" opacity=".5"><ellipse cx="90" cy="70" rx="70" ry="5"/><ellipse cx="310" cy="90" rx="80" ry="6"/></g>`;
  s+=`<rect y="148" width="400" height="70" fill="url(#${u}se)"/>`;
  for(let i=0;i<9;i++){const y=154+i*6.5,w=40-i*3+((i*7)%5);s+=`<rect x="${200-w/2}" y="${y}" width="${w}" height="1.6" rx=".8" fill="#ffe2a0" opacity="${.85-i*.07}"/>`;}
  s+=`<g stroke="#fff" opacity=".25">${[40,110,280,340].map((x,i)=>`<line x1="${x}" y1="${165+i*12}" x2="${x+40}" y2="${165+i*12}"/>`).join('')}</g>`;
  s+=`<path d="M0 215 Q100 205 200 212 T400 206 L400 260 L0 260Z" fill="#e2bf8d"/><path d="M0 215 Q100 205 200 212 T400 206" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`;
  s+=`<g fill="#c9a274" opacity=".6"><circle cx="60" cy="238" r="2"/><circle cx="300" cy="245" r="2.5"/><circle cx="160" cy="250" r="1.6"/></g>`;
  if(p.boat!==false){s+=`<g transform="translate(278,118)"><path d="M0 30 L44 30 L38 38 L6 38Z" fill="#2a1c28"/><path d="M22 0 L22 29 L4 29Z" fill="#f3e4d4"/><path d="M24 4 L24 29 L40 29Z" fill="#e9cdb8"/><line x1="22" y1="0" x2="22" y2="30" stroke="#2a1c28" stroke-width="1.2"/></g>`;}
  if(p.buoy!==false){s+=`<g transform="translate(105,172)"><ellipse cx="0" cy="6" rx="9" ry="2.5" fill="#000" opacity=".25"/><circle r="7" fill="#e63946"/><rect x="-7" y="-2" width="14" height="4" fill="#fff"/></g>`;}
  if(p.can!==false){s+=`<g transform="translate(250,232) rotate(-20)"><rect x="-7" y="-4" width="14" height="8" rx="2" fill="#c0c7cf"/><rect x="-4" y="-4" width="5" height="8" fill="#d62828"/></g>`;}
  s+=`<g fill="none" stroke="#2a1c28" stroke-width="1.4">${[[70,50],[86,58],[150,40]].map(([x,y])=>`<path d="M${x} ${y} q4 -4 8 0 q4 -4 8 0"/>`).join('')}</g>`;
  return s;
}

/* ---------- Фрукты ---------- */
function fruits(p,u){
  let defs=`<defs><radialGradient id="${u}ap" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".6" stop-color="${p.apple||'#c81d25'}"/><stop offset="1" stop-color="#6d0d12"/></radialGradient>
  <radialGradient id="${u}or" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#ffc163"/><stop offset=".6" stop-color="#f28c1a"/><stop offset="1" stop-color="#a14d06"/></radialGradient>
  <radialGradient id="${u}pe" cx=".35" cy=".4" r=".7"><stop offset="0" stop-color="#eef59a"/><stop offset=".6" stop-color="#b8c63a"/><stop offset="1" stop-color="#6b7618"/></radialGradient>
  <radialGradient id="${u}gr" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#b48ad8"/><stop offset="1" stop-color="#3f1d63"/></radialGradient>
  <linearGradient id="${u}wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe3cf"/><stop offset="1" stop-color="#cdb89a"/></linearGradient>
  <linearGradient id="${u}tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6a45"/><stop offset="1" stop-color="#5b3820"/></linearGradient>
  <filter id="${u}gs"><feColorMatrix type="saturate" values="0"/></filter>
  <filter id="${u}bb"><feGaussianBlur stdDeviation="${p.bgBlur||0}"/></filter></defs>`;
  const gs=p.pop?` filter="url(#${u}gs)"`:'';
  let bg=`<g${gs}><g${p.bgBlur?` filter="url(#${u}bb)"`:''}><rect width="400" height="185" fill="url(#${u}wl)"/><rect x="280" y="20" width="90" height="120" rx="4" fill="#b8a487" opacity=".5"/><rect x="290" y="30" width="70" height="100" fill="#8fb3c7" opacity=".6"/><path d="M20 185 L20 60 Q40 40 60 60 L60 185" fill="#a88f6e" opacity=".35"/></g>
  <rect y="180" width="400" height="80" fill="url(#${u}tb)"/><rect y="180" width="400" height="4" fill="#b88458"/></g>`;
  let others=`<g${gs}><ellipse cx="205" cy="212" rx="150" ry="12" fill="#000" opacity=".25"/>
   <circle cx="135" cy="178" r="32" fill="url(#${u}or)"/><circle cx="128" cy="166" r="2" fill="#a14d06" opacity=".5"/>
   <path d="M300 120 Q285 125 288 150 Q270 170 280 195 Q295 212 318 205 Q340 196 335 168 Q330 148 316 140 Q318 122 300 120Z" fill="url(#${u}pe)"/><path d="M302 122 L306 108" stroke="#4a3018" stroke-width="2.5"/>
   ${[[246,168],[258,175],[250,184],[262,188],[270,178],[255,196],[268,196],[262,207],[275,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="url(#${u}gr)"/>`).join('')}</g>`;
  let apple=`<g><path d="M205 135 Q180 122 168 148 Q158 180 182 202 Q196 212 208 205 Q220 212 234 202 Q256 180 246 148 Q234 122 210 135Z" fill="url(#${u}ap)"/>
   <ellipse cx="188" cy="152" rx="7" ry="11" fill="#fff" opacity=".35" transform="rotate(25 188 152)"/>
   <path d="M207 136 Q206 124 212 116" stroke="#4a3018" stroke-width="3" fill="none"/><path d="M212 122 Q226 110 236 118 Q224 128 212 122Z" fill="#4c8b2b"/></g>`;
  return defs+bg+others+apple;
}

/* ---------- Портрет ---------- */
function portrait(p,u){
  const skin=p.skin||'#f1c4a0', shirt=p.shirt||'#2f5d9e', hair=p.hair||'#3b2416';
  let defs=`<defs><radialGradient id="${u}bg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="${p.bgc1||'#7f9fb3'}"/><stop offset="1" stop-color="${p.bgc2||'#2c3e50'}"/></radialGradient>
  <radialGradient id="${u}sk" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="#d49a76"/></radialGradient>
  <filter id="${u}bb"><feGaussianBlur stdDeviation="${p.bgBlur||0}"/></filter><filter id="${u}sm"><feGaussianBlur stdDeviation="0.6"/></filter></defs>`;
  let bg='';
  if(p.bg==='park'){bg=`<rect width="400" height="260" fill="#5f8f4e"/><rect width="400" height="120" fill="#a9d0e8"/><path d="M0 120 Q100 90 200 115 T400 105 L400 260 L0 260Z" fill="#4f7d3f"/>
    ${[[40,60,40],[110,80,30],[330,70,45],[370,120,30],[60,140,25]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3d6b2e"/>`).join('')}
    <g fill="#fff" opacity=".55">${[[60,40,8],[300,30,10],[350,90,6],[90,110,7],[20,180,9],[380,200,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><rect y="205" width="400" height="55" fill="#c2a878"/>`;}
  else if(p.bg==='mountains'){bg=mountains({sky:'day'},u+'m');}
  else bg=`<rect width="400" height="260" fill="url(#${u}bg)"/>`;
  let s=defs+`<g${p.bgBlur?` filter="url(#${u}bb)"`:''}>${bg}</g>`;
  s+=`<path d="M92 262 Q98 204 160 192 L240 192 Q302 204 308 262Z" fill="${shirt}"/><path d="M178 192 L200 222 L222 192" fill="${skin}" opacity=".9"/><path d="M178 192 L200 222 L222 192" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
  s+=`<rect x="183" y="160" width="34" height="38" rx="10" fill="#d9a47f"/>`;
  s+=`<ellipse cx="152" cy="122" rx="7" ry="11" fill="#e3ae8a"/><ellipse cx="248" cy="122" rx="7" ry="11" fill="#e3ae8a"/>`;
  s+=`<ellipse cx="200" cy="118" rx="47" ry="58" fill="url(#${u}sk)"/>`;
  s+=`<path d="M150 118 Q144 52 200 48 Q258 50 252 118 Q250 88 232 78 Q200 92 168 80 Q154 92 150 118Z" fill="${hair}"/>`;
  s+=`<g fill="none" stroke="${hair}" stroke-width="3" stroke-linecap="round"><path d="M172 104 Q182 99 192 103"/><path d="M208 103 Q218 99 228 104"/></g>`;
  const iris=p.redeye?'#c11':'#5a3a22', pup=p.redeye?'#ff3030':'#111';
  s+=[182,218].map(x=>`<ellipse cx="${x}" cy="116" rx="8.5" ry="5.2" fill="#fff"/><circle cx="${x}" cy="116" r="4.4" fill="${iris}"/><circle cx="${x}" cy="116" r="2.2" fill="${pup}"/>${p.redeye?`<circle cx="${x}" cy="116" r="4" fill="#ff2020" opacity=".7"/>`:''}<circle cx="${x+1.5}" cy="114.5" r="1.1" fill="#fff"/>`).join('');
  s+=`<path d="M200 120 Q195 138 199 143 Q203 145 207 142" fill="none" stroke="#b9805e" stroke-width="2" stroke-linecap="round"/>`;
  s+=`<path d="M184 156 Q200 168 216 156 Q200 162 184 156Z" fill="#b5524a"/><g fill="#ef8f8f" opacity=".25"><circle cx="172" cy="140" r="9"/><circle cx="228" cy="140" r="9"/></g>`;
  if(p.blemish){s+=`<g fill="#c4473b">${[[170,142,2.4],[229,146,2.6],[211,92,2.1],[186,98,1.9],[233,130,2],[176,152,1.8],[219,152,2.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r*1.9}" opacity=".25"/>`).join('')}</g>`;}
  if(p.wrinkle){s+=`<g fill="none" stroke="#a46d50" stroke-width=".9" opacity=".7"><path d="M174 122 l-6 3 M174 125 l-6 5 M226 122 l6 3 M226 125 l6 5"/><path d="M180 88 Q200 84 220 88 M184 82 Q200 78 216 82"/></g>`;}
  return s;
}

/* ---------- Цветок ---------- */
function flower(p,u){
  const pc=p.petal||'#e83e8c';
  let s=`<defs><radialGradient id="${u}bg" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#9fcf72"/><stop offset="1" stop-color="#2b5a2a"/></radialGradient>
   <radialGradient id="${u}pt" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="${pc}" stop-opacity="0"/></radialGradient></defs>`;
  s+=`<rect width="400" height="260" fill="url(#${u}bg)"/>`;
  s+=`<g fill="#fff" opacity=".22">${[[50,50,22],[340,40,28],[370,200,18],[30,210,25],[300,120,12],[90,140,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
  [[70,170,.45,p.small||'#f4a261'],[330,175,.4,p.small||'#f4a261'],[345,80,.3,p.small2||'#e9c46a']].forEach(([x,y,sc,c])=>{
    s+=`<g transform="translate(${x},${y}) scale(${sc})" opacity=".85"><line x1="0" y1="0" x2="0" y2="200" stroke="#3a7d2c" stroke-width="8"/>${Array.from({length:8},(_,i)=>`<ellipse cx="0" cy="-34" rx="16" ry="32" fill="${c}" transform="rotate(${i*45})"/>`).join('')}<circle r="14" fill="#7a4a12"/></g>`;});
  s+=`<path d="M200 262 Q196 200 200 130" stroke="#2f6e23" stroke-width="7" fill="none"/><path d="M199 210 Q160 190 150 160 Q185 168 199 200Z" fill="#3f8a2e"/><path d="M201 190 Q240 172 254 146 Q216 150 201 180Z" fill="#3f8a2e"/>`;
  s+=`<g transform="translate(200,110)">${Array.from({length:12},(_,i)=>`<ellipse cx="0" cy="-42" rx="17" ry="40" fill="${pc}" transform="rotate(${i*30})"/><ellipse cx="0" cy="-42" rx="17" ry="40" fill="url(#${u}pt)" transform="rotate(${i*30})"/>`).join('')}
   <circle r="22" fill="#f2b705"/><circle r="22" fill="none" stroke="#c98a04" stroke-width="3"/>${Array.from({length:14},(_,i)=>`<circle cx="${(Math.cos(i*2.4)*i*1.2).toFixed(1)}" cy="${(Math.sin(i*2.4)*i*1.2).toFixed(1)}" r="1.6" fill="#8a5a03"/>`).join('')}</g>`;
  return s;
}

/* ---------- Авто на улице ---------- */
function carScene(p,u){
  let s=`<defs>${carDefs(u)}<pattern id="${u}ck" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><rect width="8" height="8" fill="#ccc"/><rect x="8" y="8" width="8" height="8" fill="#ccc"/></pattern>
  <linearGradient id="${u}wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c2c9"/><stop offset="1" stop-color="#8e979e"/></linearGradient></defs>`;
  if(p.cutout){s+=`<rect width="400" height="260" fill="${p.bgc||`url(#${u}ck)`}"/>`;}
  else if(p.bg==='mountains'){s+=mountains({sky:p.sky||'sunset'},u+'m');s+=`<path d="M-10 262 Q150 200 410 210 L410 262Z" fill="#4a4f55"/><path d="M0 250 Q150 212 400 216" stroke="#e8e2a0" stroke-dasharray="10 9" stroke-width="1.5" fill="none"/>`;}
  else{s+=`<rect width="400" height="170" fill="url(#${u}wl)"/>`;
    for(let y=10;y<170;y+=20)for(let x=(y/20%2)*20;x<400;x+=40)s+=`<rect x="${x}" y="${y}" width="38" height="18" fill="#a3acb3" opacity=".5"/>`;
    s+=`<rect x="40" y="40" width="70" height="90" fill="#5c6670"/><rect x="45" y="45" width="60" height="80" fill="#8fb4cc" opacity=".7"/><rect x="290" y="30" width="80" height="140" fill="#6d5544"/><circle cx="360" cy="100" r="3" fill="#e6c36a"/>
    <rect y="170" width="400" height="90" fill="#50565c"/><rect y="168" width="400" height="6" fill="#9aa1a7"/><g fill="#e8e8e8">${[20,110,200,290,380].map(x=>`<rect x="${x}" y="228" width="45" height="4"/>`).join('')}</g>`;}
  const sc=p.bg==='mountains'?1.25:1.9, cx=p.bg==='mountains'?135:95, cy=p.bg==='mountains'?168:122;
  s+=car(cx,cy,sc,p.carColor||'#d62828',u);
  return s;
}

/* ---------- Постер ---------- */
function poster(p,u){
  const st=p.stage??9;
  let s=`<defs><linearGradient id="${u}pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1446"/><stop offset="1" stop-color="#3a0f4f"/></linearGradient><clipPath id="${u}cc"><circle cx="305" cy="105" r="62"/></clipPath>
  <linearGradient id="${u}tg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd166"/><stop offset="1" stop-color="#ff6b9a"/></linearGradient></defs>`;
  s+=`<rect width="400" height="260" fill="${st>=1?`url(#${u}pg)`:'#fff'}"/>`;
  if(st===0||p.guides){s+=`<g stroke="#00c3ff" stroke-width=".8" opacity=".8"><line x1="20" y1="0" x2="20" y2="260"/><line x1="380" y1="0" x2="380" y2="260"/><line x1="0" y1="20" x2="400" y2="20"/><line x1="0" y1="240" x2="400" y2="240"/><line x1="200" y1="0" x2="200" y2="260"/></g>`;}
  if(st>=2){s+=`<circle cx="305" cy="105" r="74" fill="#ff7a59"/><circle cx="365" cy="235" r="34" fill="#ffd166" opacity=".9"/><circle cx="40" cy="30" r="60" fill="#6c5ce7" opacity=".5"/>`;}
  if(st>=3){s+=`<g clip-path="url(#${u}cc)"><svg x="225" y="43" width="160" height="124" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">${mountains({sky:'sunset'},u+'m')}</svg></g>`;}
  if(st>=4){s+=`<text x="28" y="78" font-family="Manrope,Arial" font-weight="800" font-size="25" fill="url(#${u}tg)">ФЕСТИВАЛЬ</text><text x="28" y="108" font-family="Manrope,Arial" font-weight="800" font-size="19" fill="#fff">ЦИФРОВОГО</text><text x="28" y="134" font-family="Manrope,Arial" font-weight="800" font-size="19" fill="#fff">ИСКУССТВА</text>`;}
  if(st>=5){s+=`<rect x="28" y="150" width="60" height="3" fill="#ffd166"/><text x="28" y="176" font-family="Inter,Arial" font-size="10.5" fill="#d9d4ff">15 марта · 14:00 · Актовый зал</text><text x="28" y="194" font-family="Inter,Arial" font-size="9" fill="#d9d4ff">Высший техническо-гуманитарный колледж</text>
   <rect x="28" y="208" width="110" height="26" rx="13" fill="#ffd166"/><text x="83" y="225" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="11" fill="#1b1446">ВХОД СВОБОДНЫЙ</text>`;}
  return s;
}

/* ---------- Логотип ---------- */
function logo(p,u){
  const st=p.stage??9;
  let s=`<defs><linearGradient id="${u}lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs><rect width="400" height="260" fill="#f4f6fb"/>`;
  if(p.grid){s+=`<g stroke="#00b7ff" stroke-width=".6" opacity=".5">${Array.from({length:21},(_,i)=>`<line x1="${i*20}" y1="0" x2="${i*20}" y2="260"/>`).join('')}${Array.from({length:14},(_,i)=>`<line x1="0" y1="${i*20}" x2="400" y2="${i*20}"/>`).join('')}</g>`;}
  if(st>=1)s+=`<circle cx="120" cy="130" r="62" fill="${st>=4?`url(#${u}lg)`:'#9aa3b5'}"/>`;
  if(st>=2)s+=`<path d="M70 158 L105 100 L122 126 L138 108 L170 158Z" fill="#fff"/>${st>=3?'':`<g fill="#fff" stroke="#00a2ff" stroke-width="1.5">${[[70,158],[105,100],[122,126],[138,108],[170,158]].map(([x,y])=>`<rect x="${x-3}" y="${y-3}" width="6" height="6"/>`).join('')}</g>`}`;
  if(st>=3)s+=`<text x="198" y="138" font-family="Manrope,Arial" font-weight="800" font-size="48" fill="${st>=4?'#1e1b4b':'#333'}">ВТГК</text>`;
  if(st>=4)s+=`<text x="200" y="162" font-family="Inter,Arial" font-size="12.5" fill="#4f46e5" letter-spacing="2">ДИЗАЙН · КОД · БУДУЩЕЕ</text><circle cx="143" cy="92" r="8" fill="#ffd166"/>`;
  return s;
}

/* ---------- Коллаж ---------- */
function collage(p,u){
  const st=p.stage??9;
  let s=`<rect width="400" height="260" fill="${st>=3?'#f3ede4':'#fff'}"/>`;
  const fr=[[12,12,180,140,'mountains',{sky:'day'}],[200,12,188,90,'sea',{}],[200,108,90,90,'flower',{}],[298,108,90,90,'city',{}],[12,160,180,88,'fruits',{}]];
  fr.forEach(([x,y,w,h,sc,pp],i)=>{
    if(st>=1&&st<2)s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d6d6d6" stroke="#9a9a9a"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" font-size="10" fill="#777" font-family="Arial">Рамка ${i+1}</text>`;
    if(st>=2)s+=`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">${SCENES[sc](pp,u+'c'+i)}</svg>`;
    if(st>=3)s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="4"/>`;
  });
  if(st>=4)s+=`<rect x="206" y="206" width="182" height="42" rx="6" fill="#1e1b4b"/><text x="297" y="233" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="17" fill="#fff">МОЁ ЛЕТО 2026</text>`;
  return s;
}

/* ---------- Двойная экспозиция ---------- */
function double(p,u){
  const st=p.stage??9;
  let s=`<defs><clipPath id="${u}hd"><ellipse cx="200" cy="118" rx="52" ry="62"/><path d="M92 262 Q98 204 160 192 L240 192 Q302 204 308 262Z"/><rect x="180" y="160" width="40" height="40"/></clipPath>
  <filter id="${u}gs"><feColorMatrix type="saturate" values="${st>=3?0.15:1}"/></filter></defs>`;
  s+=`<rect width="400" height="260" fill="#f4f1ea"/>`;
  if(st>=1){s+=`<g filter="url(#${u}gs)">${portrait({bg:'none',bgc1:'#f4f1ea',bgc2:'#f4f1ea'},u+'p')}</g>`;}
  if(st>=2){s+=`<g clip-path="url(#${u}hd)" style="mix-blend-mode:screen" opacity="${st>=3?1:.7}"><svg x="60" y="20" width="280" height="240" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">${mountains({sky:'sunset'},u+'m')}</svg></g>`;}
  if(st>=4){s+=`<rect width="400" height="260" fill="#ff9a52" opacity=".12" style="mix-blend-mode:multiply"/><text x="30" y="240" font-family="Manrope,Arial" font-weight="800" font-size="15" fill="#3b2a6b" letter-spacing="3">ALTAI · DREAMS</text>`;}
  return s;
}

/* ---------- Текст-маска ---------- */
function textclip(p,u){
  const st=p.stage??9;
  let s=`<defs><clipPath id="${u}tc"><text x="200" y="165" text-anchor="middle" font-family="Impact,'Arial Black',Arial" font-weight="900" font-size="118" letter-spacing="2">АЛТАЙ</text></clipPath></defs>`;
  if(st<=1){s+=mountains({sky:'day'},u+'m');}
  else s+=`<rect width="400" height="260" fill="#fbf7ef"/>`;
  if(st===1){s+=`<text x="200" y="165" text-anchor="middle" font-family="Impact,'Arial Black',Arial" font-weight="900" font-size="118" letter-spacing="2" fill="#fff">АЛТАЙ</text>`;}
  if(st>=2){s+=`<g clip-path="url(#${u}tc)">${mountains({sky:'day'},u+'m2')}</g>`;}
  if(st>=3){s+=`<text x="200" y="200" text-anchor="middle" font-family="Inter,Arial" font-size="13" letter-spacing="6" fill="#33475b">ВОСТОЧНЫЙ КАЗАХСТАН</text>`;}
  return s;
}

/* ---------- GIF-баннер ---------- */
function gif(p,u){
  const f=p.frame??3, an=p.anim;
  let s=`<defs><linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#db2777"/></linearGradient></defs><rect width="400" height="260" fill="url(#${u}g)"/>`;
  s+=`<g fill="#fff" opacity=".12"><circle cx="350" cy="40" r="70"/><circle cx="40" cy="230" r="60"/></g>`;
  const A=(vals)=>an?`<animate attributeName="opacity" values="${vals}" dur="3s" repeatCount="indefinite" calcMode="discrete"/>`:'';
  s+=`<text x="200" y="100" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="30" fill="#fff">ДЕНЬ ОТКРЫТЫХ</text><text x="200" y="136" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="30" fill="#ffd166">ДВЕРЕЙ</text>`;
  if(f>=2||an)s+=`<g opacity="${an?0:1}">${A('0;1;1')}<rect x="130" y="152" width="140" height="28" rx="14" fill="#fff"/><text x="200" y="171" text-anchor="middle" font-family="Manrope,Arial" font-weight="800" font-size="14" fill="#4f46e5">15 МАРТА</text></g>`;
  if(f>=3||an)s+=`<g opacity="${an?0:1}">${A('0;0;1')}<text x="200" y="212" text-anchor="middle" font-family="Inter,Arial" font-size="14" fill="#fff">ВТГК ждёт тебя! ★</text></g>`;
  return s;
}

const SCENES={mountains,city,sea,fruits,portrait,flower,car:carScene,poster,logo,collage,double,textclip,gif,
  blank:(p)=>`<rect width="400" height="260" fill="${p.fill||'#fff'}"/>`};

/* ---------- Оверлеи ---------- */
function overlay(o,u){
  switch(o.t){
    case 'ants':{
      let shp=o.r?`<rect x="${o.r[0]}" y="${o.r[1]}" width="${o.r[2]}" height="${o.r[3]}"/>`:o.e?`<ellipse cx="${o.e[0]}" cy="${o.e[1]}" rx="${o.e[2]}" ry="${o.e[3]}"/>`:`<path d="${o.d}"/>`;
      return `<g fill="none" stroke-width="1.3">${shp.replace('/>',' stroke="#fff"/>')}${shp.replace('/>',' stroke="#000" class="anim-ants"/>')}</g>`;}
    case 'crop':{const [x,y,w,h]=o.r;return `<path d="M0 0H400V260H0Z M${x} ${y}V${y+h}H${x+w}V${y}Z" fill="rgba(0,0,0,.55)" fill-rule="evenodd"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#fff" stroke-width="1.2"/>
      <g stroke="#fff" stroke-width=".6" opacity=".8"><line x1="${x+w/3}" y1="${y}" x2="${x+w/3}" y2="${y+h}"/><line x1="${x+2*w/3}" y1="${y}" x2="${x+2*w/3}" y2="${y+h}"/><line x1="${x}" y1="${y+h/3}" x2="${x+w}" y2="${y+h/3}"/><line x1="${x}" y1="${y+2*h/3}" x2="${x+w}" y2="${y+2*h/3}"/></g>
      <g fill="#fff">${[[x,y],[x+w,y],[x,y+h],[x+w,y+h],[x+w/2,y],[x+w/2,y+h],[x,y+h/2],[x+w,y+h/2]].map(([a,b])=>`<rect x="${a-3}" y="${b-3}" width="6" height="6"/>`).join('')}</g>`;}
    case 'tf':{const [x,y,w,h]=o.r;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#2b8cff" stroke-width="1"/><g fill="#fff" stroke="#2b8cff">${[[x,y],[x+w,y],[x,y+h],[x+w,y+h],[x+w/2,y],[x+w/2,y+h],[x,y+h/2],[x+w,y+h/2]].map(([a,b])=>`<rect x="${a-2.5}" y="${b-2.5}" width="5" height="5"/>`).join('')}</g><circle cx="${x+w/2}" cy="${y+h/2}" r="2.5" fill="none" stroke="#2b8cff"/>`;}
    case 'text':return `<text x="${o.x}" y="${o.y}" text-anchor="${o.a||'middle'}" font-family="${o.f||'Manrope,Arial'}" font-weight="${o.w||800}" font-size="${o.s||28}" fill="${o.fill||'#fff'}" ${o.stroke?`stroke="${o.stroke}" stroke-width="${o.sw||2}" paint-order="stroke"`:''} ${o.ls?`letter-spacing="${o.ls}"`:''} ${o.sh?`style="filter:drop-shadow(${o.sh})"`:''}>${o.v}</text>${o.cur?`<rect x="${o.cx}" y="${o.y-o.s*.8}" width="1.5" height="${o.s}" fill="#fff"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect>`:''}`;
    case 'brush':return `<circle cx="${o.x}" cy="${o.y}" r="${o.r||10}" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="${o.x}" cy="${o.y}" r="${o.r||10}" fill="none" stroke="#000" stroke-width=".5"/>${o.trail?`<path d="${o.trail}" stroke="${o.tc||'rgba(255,255,255,.55)'}" stroke-width="${(o.r||10)*1.6}" stroke-linecap="round" fill="none" opacity=".7"/>`:''}`;
    case 'scratch':{let s='<g stroke="#f4ecdc" stroke-linecap="round" fill="none" opacity=".85">';const r=rnd(5);
      for(let i=0;i<14;i++){const x=r()*400,y=r()*260,l=20+r()*90,a=(r()-.5)*1.2;s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(l*Math.cos(a)/2).toFixed(1)} ${(r()*8-4).toFixed(1)} ${(l*Math.cos(a)).toFixed(1)} ${(l*Math.sin(a)).toFixed(1)}" stroke-width="${(r()*1.4+.4).toFixed(2)}"/>`;}
      s+='</g><g>';for(let i=0;i<40;i++)s+=`<circle cx="${(r()*400).toFixed(1)}" cy="${(r()*260).toFixed(1)}" r="${(r()*2.2+.4).toFixed(2)}" fill="${r()<.5?'#fff7e6':'#2a1d10'}" opacity="${(r()*.5+.4).toFixed(2)}"/>`;
      s+=`</g><path d="M340 0 Q360 40 400 50 L400 0Z" fill="#f4ecdc" opacity=".8"/><path d="M0 220 Q30 240 25 260 L0 260Z" fill="#f4ecdc" opacity=".7"/>`;return s;}
    case 'vig':return `<defs><radialGradient id="${u}vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${o.o||.6}"/></radialGradient></defs><rect width="400" height="260" fill="url(#${u}vg)"/>`;
    case 'tint':return `<rect width="400" height="260" fill="${o.c}" opacity="${o.o||.3}" style="mix-blend-mode:${o.m||'color'}"/>`;
    case 'grid':return `<g stroke="#00c3ff" stroke-width=".6" opacity=".7">${[1,2].map(i=>`<line x1="${i*400/3}" y1="0" x2="${i*400/3}" y2="260"/><line x1="0" y1="${i*260/3}" x2="400" y2="${i*260/3}"/>`).join('')}</g>`;
    case 'pin':return `<g transform="translate(${o.x},${o.y})"><circle r="6" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M-10 0H-4M4 0H10M0 -10V-4M0 4V10" stroke="#fff" stroke-width="1.5"/>${o.n?`<text x="9" y="-7" font-size="9" fill="#fff" font-family="Arial" font-weight="700">${o.n}</text>`:''}</g>`;
    case 'rect':return `<rect x="${o.r[0]}" y="${o.r[1]}" width="${o.r[2]}" height="${o.r[3]}" rx="${o.rx||0}" fill="${o.fill||'none'}" opacity="${o.o??1}" ${o.stroke?`stroke="${o.stroke}" stroke-width="${o.sw||1}"`:''} ${o.dash?'stroke-dasharray="4 3"':''}/>`;
    case 'circ':return `<circle cx="${o.x}" cy="${o.y}" r="${o.r}" fill="${o.fill||'none'}" opacity="${o.o??1}" ${o.stroke?`stroke="${o.stroke}" stroke-width="${o.sw||1}"`:''}/>`;
    case 'path':return `<path d="${o.d}" fill="${o.fill||'none'}" stroke="${o.stroke||'none'}" stroke-width="${o.sw||1}" opacity="${o.o??1}" ${o.dash?'stroke-dasharray="4 3"':''}/>`;
    case 'redmask':return `<g fill="#ff0040" opacity=".45">${o.d?`<path d="${o.d}"/>`:`<rect x="${o.r[0]}" y="${o.r[1]}" width="${o.r[2]}" height="${o.r[3]}"/>`}</g>`;
    case 'pen':return `<path d="${o.d}" fill="none" stroke="#2b8cff" stroke-width="1.3"/><g fill="#fff" stroke="#2b8cff">${o.pts.map(([x,y])=>`<rect x="${x-2.5}" y="${y-2.5}" width="5" height="5"/>`).join('')}</g>`;
    case 'label':return `<g><rect x="${o.x-2}" y="${o.y-11}" width="${o.v.length*6.2+8}" height="15" rx="3" fill="rgba(0,0,0,.7)"/><text x="${o.x+2}" y="${o.y}" font-size="10" fill="#fff" font-family="Arial">${o.v}</text></g>`;
  }
  return '';
}

/* ---------- Главная функция рендера ---------- */
function renderScene(img,opt={}){
  img=img||{scene:'blank'};
  const u=uid(), p=img.p||{};
  const fn=SCENES[img.scene]||SCENES.blank;
  let inner=fn(p,u);
  let defs='';
  if(p.tilt){defs+=`<filter id="${u}tb"><feGaussianBlur stdDeviation="2.4"/></filter><linearGradient id="${u}tm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".38" stop-color="#000"/><stop offset=".62" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${u}mk"><rect width="400" height="260" fill="url(#${u}tm)"/></mask>`;
    inner=`<g id="${u}c">${inner}</g><g mask="url(#${u}mk)" filter="url(#${u}tb)"><use href="#${u}c"/></g>`;}
  if(p.paint){defs+=`<filter id="${u}pf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/><feGaussianBlur stdDeviation=".8"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 .3 .55 .8 1"/><feFuncG type="discrete" tableValues="0 .3 .55 .8 1"/><feFuncB type="discrete" tableValues="0 .3 .55 .8 1"/></feComponentTransfer></filter>
    <filter id="${u}pp"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="t"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .18"/></feComponentTransfer></filter>`;
    inner=`<g filter="url(#${u}pf)">${inner}</g><rect width="400" height="260" filter="url(#${u}pp)"/>`;}
  if(p.rot){inner=`<g transform="rotate(${p.rot} 200 130) scale(${p.rs||1})" transform-origin="200 130">${inner}</g>`;}
  if(p.flip){inner=`<g transform="translate(400,0) scale(-1,1)">${inner}</g>`;}
  const ov=(img.ov||[]).map(o=>overlay(o,u)).join('');
  const f=img.fx?` style="filter:${img.fx}"`:'';
  const par=opt.par||'xMidYMid slice';
  return `<div class="scw"><svg viewBox="0 0 400 260" preserveAspectRatio="${par}"${f}><defs>${defs}</defs>${inner}</svg>${ov?`<svg viewBox="0 0 400 260" preserveAspectRatio="${par}">${ov}</svg>`:''}</div>`;
}
window.CG_SCENES={renderScene,SCENES,uid};
})();
