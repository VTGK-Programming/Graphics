/* ===== Логика сайта ===== */
(function(){
const S=window.CG_SCENES,U=window.CG_UI,B=window.CG_B3D;
const D=window.CG_DATA;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PROG={
 ps:{name:'Adobe Photoshop',short:'Photoshop',ab:'Ps',col:'#31a8ff',dark:'#001e36',grad:'linear-gradient(135deg,#001e36,#0b3a66 60%,#0f5a9c)'},
 bl:{name:'Blender',short:'Blender',ab:'Bl',col:'#ea7600',dark:'#1f1206',grad:'linear-gradient(135deg,#1c1007,#4a2405 60%,#8a4300)'},
 pr:{name:'Adobe Premiere Pro',short:'Premiere Pro',ab:'Pr',col:'#9b8cff',dark:'#00005b',grad:'linear-gradient(135deg,#00003d,#1d1a7a 60%,#3b33b5)'}
};
/* ---------- прогресс ---------- */
let DONE={};try{DONE=JSON.parse(localStorage.getItem('cg-done')||'{}');}catch(e){}
const saveDone=()=>{try{localStorage.setItem('cg-done',JSON.stringify(DONE));}catch(e){}};
const isDone=(p,i)=>!!DONE[p+'-'+i];

/* ---------- накопление состояния шагов ---------- */
function resolve(prog,ex){
  if(ex._res)return ex._res;
  const inh={ps:['tool','layers','fg','bg','blend','opacity','timeline'],bl:['mode','ws','tool','outl','active','frame','kf','end','nodes','links','selmode'],pr:['tool','tl','proj','wsn']}[prog];
  let cur={},img=JSON.parse(JSON.stringify(ex.start||{scene:'blank'})),v=JSON.parse(JSON.stringify(ex.v0||{obj:'cube'}));
  let pov=img.ov||[];delete img.ov;
  ex._res=ex.steps.map(st=>{
    const o={...st};
    inh.forEach(k=>{if(st[k]===undefined&&cur[k]!==undefined)o[k]=cur[k];if(st[k]!==undefined)cur[k]=st[k];});
    if(prog==='bl'){if(st.v)v={...v,...st.v};o._v={...v};}
    else{if(st.img){const s=st.img;if(s.scene)img.scene=s.scene;if(s.p)img.p={...(img.p||{}),...s.p};if(s.fx!==undefined)img.fx=s.fx;if(s.pov)pov=s.pov;}
      o._img={...img,ov:[...pov,...((st.img&&st.img.ov)||[])]};}
    return o;});
  return ex._res;
}
function mockFor(prog,st,ex,o){return prog==='ps'?U.psMock(st,ex,o):prog==='bl'?U.blMock(st,ex,o):U.prMock(st,ex,o);}
function visual(prog,x,opt={}){ // сцена или 3D
  if(!x)return '';
  if(prog==='bl')return `<div class="scw" style="background:#3d3d3d">${B.render({...x})}</div>`;
  return S.renderScene(x,opt);
}

/* ---------- шапка ---------- */
function header(){
  return `<div class="in"><a class="brand" href="#/"><span class="logo">✦</span><span>Компьютерная графика</span></a>
   <nav class="nav" id="nav">${Object.entries(PROG).map(([k,p])=>`<a href="#/${k}" data-n="${k}"><i class="dot" style="background:${p.col}"></i>${p.short}</a>`).join('')}</nav>
   <div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="q" placeholder="Поиск урока или инструмента…" autocomplete="off"><div class="sres" id="sres"></div></div>
   <button class="iconbtn" id="theme" title="Тема">◐</button><button class="iconbtn burger" id="burger">☰</button></div>`;
}
function initHeader(){
  $('#top').innerHTML=header();
  $('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'':'dark';try{localStorage.setItem('cg-theme',d.dataset.theme);}catch(e){}};
  try{const t=localStorage.getItem('cg-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}
  $('#burger').onclick=()=>$('#nav').classList.toggle('open');
  const q=$('#q'),r=$('#sres');
  q.oninput=()=>{const s=q.value.trim().toLowerCase();if(s.length<2){r.classList.remove('open');return;}
    const res=[];Object.keys(PROG).forEach(p=>D[p].forEach((e,i)=>{const hay=(e.title+' '+e.goal+' '+(e.tools||[]).join(' ')+' '+e.cat).toLowerCase();if(hay.includes(s))res.push([p,i,e]);}));
    r.innerHTML=res.length?res.slice(0,14).map(([p,i,e])=>`<a href="#/${p}/${i+1}"><span class="tg" style="background:${PROG[p].col}">${PROG[p].ab}</span><span>${i+1}. ${esc(e.title)}</span></a>`).join(''):'<div style="padding:10px;color:var(--muted)">Ничего не найдено</div>';
    r.classList.add('open');};
  document.addEventListener('click',e=>{if(!e.target.closest('.search'))r.classList.remove('open');});
  r.addEventListener('click',()=>{r.classList.remove('open');q.value='';});
}

/* ---------- главная ---------- */
function pageHome(){
  const cards=Object.entries(PROG).map(([k,p])=>{
    const n=D[k].length,d=D[k].filter((_,i)=>isDone(k,i)).length;
    const last=D[k][k==='ps'?13:k==='bl'?1:2];
    const desc={ps:'Растровая графика: фотокоррекция, ретушь, реставрация, фотомонтаж, работа с цветом, текстом и фильтрами.',bl:'3D-графика: интерфейс, моделирование, модификаторы, материалы, свет, рендер и анимация.',pr:'Видеомонтаж: проект и эпизод, нарезка, переходы, титры, звук, цвет, ключевые кадры и экспорт.'}[k];
    return `<a class="pcard" href="#/${k}"><div class="cov">${visual(k,k==='bl'?{...last.after}:last.after)}</div><div class="badge" style="background:${p.dark};color:${p.col}">${p.ab}</div>
     <div class="bd"><h3>${p.name}</h3><p>${desc}</p><div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px"><b>${n} ${k==='ps'?'примеров':k==='bl'?'примеров':'примеров'}</b><span class="muted">выполнено ${d}/${n}</span></div><div class="bar"><i style="width:${d/n*100}%;background:${p.col}"></i></div></div></a>`;}).join('');
  return `<section class="hero"><div class="kick">🎓 Учебный практикум · ПМ 04 «Разработка дизайна графического и мультимедийного проектов»</div>
   <h1>Компьютерная графика: <span>от первого клика до готового проекта</span></h1>
   <p>Пошаговые примеры для начинающих: каждый шаг показан на схеме интерфейса программы — где нажать, что выбрать и что получится. К каждому уроку есть анимированная видео-демонстрация и подборка видеоуроков.</p>
   <div class="cta"><a class="btn pri" href="#/ps/1">▶ Начать с Photoshop</a><a class="btn gh" href="#/ps/i">Интерфейс и инструменты</a></div>
   <div class="college">Высший техническо-гуманитарный колледж · Жоғары техникалық гуманитарлық колледжі<br>Специальность 06130100 «Программное обеспечение»</div>
   <div class="orbit"><div class="chip3" style="left:20px;top:30px;background:#001e36;color:#31a8ff;border:3px solid #31a8ff">Ps</div><div class="chip3" style="left:170px;top:0;background:#1f1206;color:#ea7600;border:3px solid #ea7600;animation-delay:-2s">Bl</div><div class="chip3" style="left:110px;top:160px;background:#00005b;color:#9b8cff;border:3px solid #9b8cff;animation-delay:-4s">Pr</div></div></section>
   <div class="h2row"><h2>Три программы — три раздела</h2><span class="muted">Прогресс сохраняется в браузере</span></div>
   <div class="prog-cards">${cards}</div>
   <div class="h2row"><h2>Как работать с уроком</h2></div>
   <div class="howto"><div><b>1</b><strong>Посмотрите результат</strong><p>Сравните «до» и «после», перетаскивая ползунок, — так станет понятна цель урока.</p></div>
   <div><b>2</b><strong>Включите демонстрацию</strong><p>Анимированный ролик покажет весь путь: курсор сам нажмёт нужные кнопки.</p></div>
   <div><b>3</b><strong>Повторяйте по шагам</strong><p>Откройте программу и повторяйте шаги. Красная рамка показывает, куда нажать.</p></div>
   <div><b>4</b><strong>Закрепите</strong><p>Выполните самостоятельное задание и отметьте урок как пройденный.</p></div></div>`;
}

/* ---------- раздел ---------- */
let FILTER={};
function pageSection(p){
  const P=PROG[p],L=D[p];
  const cats=['Все',...new Set(L.map(e=>e.cat))];
  const f=FILTER[p]||'Все';
  const intro={ps:'25 примеров от простого к сложному. Начните с урока 1 и раздела «Интерфейс и инструменты» — так вы постепенно освоите все основные инструменты Photoshop.',bl:'5 подробных проектов: от первого кубика до анимации. Каждый проект добавляет новые инструменты моделирования, материалы и рендер.',pr:'8 примеров видеомонтажа: как устроен проект, как резать и собирать клипы, добавлять переходы, титры, музыку, цвет и выводить готовое видео.'}[p];
  return `<section class="sec-hero" style="background:${P.grad}"><div class="big" style="color:${P.col};background:${P.dark}">${P.ab}</div><div><h1>${P.name}</h1><p>${intro}</p>
   <div class="acts"><a class="btn pri" href="#/${p}/1">▶ Первый урок</a><a class="btn gh" href="#/${p}/i">Интерфейс и инструменты</a></div></div></section>
   <div class="chips" id="chips">${cats.map(c=>`<button class="chip${c===f?' on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
   <div class="grid">${L.map((e,i)=>({e,i})).filter(({e})=>f==='Все'||e.cat===f).map(({e,i})=>`<a class="ecard" href="#/${p}/${i+1}"><div class="th">${visual(p,e.after)}<span class="num">${P.ab} · ${String(i+1).padStart(2,'0')}</span>${isDone(p,i)?'<span class="ok">✓ пройдено</span>':''}</div>
     <div class="bd"><h3>${esc(e.title)}</h3><p>${esc(e.goal)}</p><div class="meta"><span class="tag">${esc(e.cat)}</span><span class="tag l${e.level||1}">${['','Начальный','Средний','Продвинутый'][e.level||1]}</span><span class="tag">⏱ ${e.time||'20 мин'}</span><span class="tag">${e.steps.length} шагов</span></div></div></a>`).join('')}</div>`;
}

/* ---------- интерфейс ---------- */
function pageIface(p){
  const P=PROG[p],I=D[p+'_iface'];
  return `<div class="crumbs"><a href="#/">Главная</a> / <a href="#/${p}">${P.name}</a> / Интерфейс и инструменты</div>
   <div class="lhead"><h1>${P.name}: интерфейс и инструменты</h1><p class="goal">${I.intro}</p></div>
   <div class="block"><h2><span class="ic" style="background:${P.col}">▦</span>Из чего состоит окно программы</h2><div class="smock" id="ifm"></div><div class="legend">${I.zones.map((z,i)=>`<div><b class="nb">${i+1}</b><span><b>${z[1]}</b><br><span class="muted">${z[2]}</span></span></div>`).join('')}</div></div>
   ${I.tables.map(t=>`<div class="block"><h2><span class="ic" style="background:${P.col}">⌘</span>${t.title}</h2>${t.note?`<p class="muted">${t.note}</p>`:''}<table class="tools"><tr>${t.head.map(h=>`<th>${h}</th>`).join('')}</tr>${t.rows.map(r=>`<tr>${r.map((c,j)=>`<td>${j===0&&r.ic?'':''}${c}</td>`).join('')}</tr>`).join('')}</table></div>`).join('')}
   ${I.tips?`<div class="block task"><h2>💡 Советы новичку</h2><ul>${I.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}`;
}
function afterIface(p){
  const I=D[p+'_iface'],h=$('#ifm');
  const ex={file:'пример.psd',proj:I.mock.proj,projName:'Мой_проект'};
  const st=resolve(p,{steps:[I.mock],start:I.mock.img0,v0:I.mock.v0})[0];
  h.innerHTML=`<div class="mock">${mockFor(p,st,ex,{})}</div>`;
  requestAnimationFrame(()=>{const mk=h.querySelector('.mk');const R=mk.getBoundingClientRect();
    I.zones.forEach((z,i)=>{const el=mk.querySelector(`[data-k="${CSS.escape(z[0])}"]`);if(!el)return;const r=el.getBoundingClientRect();
      const n=document.createElement('div');n.className='mk-num';n.textContent=i+1;
      n.style.left=((r.left+r.width*(z[3]??0.5))-R.left)/R.width*100+'%';n.style.top=((r.top+r.height*(z[4]??0.5))-R.top)/R.height*100+'%';mk.appendChild(n);});});
}

/* ---------- урок ---------- */
function ytUrl(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q);}
function pageLesson(p,i){
  const P=PROG[p],L=D[p],e=L[i];if(!e)return '<p>Урок не найден</p>';
  const steps=resolve(p,e);
  const prev=L[i-1],next=L[i+1];
  return `<div class="crumbs"><a href="#/">Главная</a> / <a href="#/${p}">${P.name}</a> / Пример ${i+1}</div>
  <div class="lesson">
   <aside class="side"><h4>Шаги урока</h4><ol id="slist">${e.steps.map((s,j)=>`<li><a href="#s${j+1}" data-j="${j}">${esc(s.t)}</a></li>`).join('')}</ol>
    <button class="btn ${isDone(p,i)?'done':'acc'}" id="donebtn">${isDone(p,i)?'✓ Урок пройден':'Отметить как пройденный'}</button>
    <a class="btn line" style="margin-top:8px" href="${ytUrl(e.yt||e.title)}" target="_blank" rel="noopener">▶ Видеоуроки на YouTube</a></aside>
   <div>
    <div class="lhead"><div class="meta"><span class="tag" style="background:${P.col};color:#fff">${P.ab} · Пример ${i+1}</span><span class="tag">${esc(e.cat)}</span><span class="tag l${e.level||1}">${['','Начальный','Средний','Продвинутый'][e.level||1]}</span><span class="tag">⏱ ${e.time||'20 мин'}</span></div>
     <h1>${esc(e.title)}</h1><p class="goal">${e.goal}</p></div>
    <div class="learn"><b>Инструменты и команды урока</b><div class="tlist">${(e.tools||[]).map(t=>`<span>${t}</span>`).join('')}</div></div>
    <div class="twocol">
     <div class="block"><h2><span class="ic" style="background:#ff2d6f">▶</span>Видео-демонстрация</h2><div class="player" id="player"></div>
      <a class="yt" href="${ytUrl(e.yt||e.title)}" target="_blank" rel="noopener"><span class="ico"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span><span><b>Смотреть видеоуроки по теме на YouTube</b><span>Поиск: «${esc(e.yt||e.title)}»</span></span></a></div>
     <div class="block"><h2><span class="ic" style="background:${P.col}">◑</span>Результат: до и после</h2><div class="ba" id="ba"><div class="baB">${visual(p,e.before)}</div><div class="baA">${visual(p,e.after)}</div><div class="hd"></div><span class="lb l">${e.baL||'До'}</span><span class="lb r">${e.baR||'После'}</span></div>
      <p class="muted" style="font-size:14px;margin:10px 0 0">Перетащите ползунок, чтобы сравнить. ${e.result||''}</p>
      ${e.prep?`<div class="tip info"><span>📁</span><span><b>Подготовка.</b> ${e.prep}</span></div>`:''}</div>
    </div>
    <div class="block"><h2><span class="ic" style="background:#4f46e5">☰</span>Пошаговое выполнение</h2>
     ${steps.map((s,j)=>`<div class="step" id="s${j+1}"><div class="n" style="background:${P.col}">${j+1}</div><div><h3>${esc(s.t)}</h3><div class="txt">${s.d}</div>
      ${s.keys?`<div class="keys">Клавиши: ${s.keys.map(k=>k.startsWith('~')?`<span>${k.slice(1)}</span>`:k.split(/\+(?!$)/).map(x=>`<kbd>${x}</kbd>`).join('+')).join(' ')}</div>`:''}
      ${s.tip?`<div class="tip"><span>💡</span><span>${s.tip}</span></div>`:''}
      <div class="smock" data-j="${j}"></div></div></div>`).join('')}
    </div>
    ${e.task?`<div class="block task"><h2>✍ Самостоятельное задание</h2><div>${e.task}</div></div>`:''}
    ${e.check?`<div class="block"><h2>❓ Проверьте себя</h2><ol>${e.check.map(c=>`<li style="margin:6px 0">${c}</li>`).join('')}</ol></div>`:''}
    <div class="pager">${prev?`<a href="#/${p}/${i}"><small>← Предыдущий</small><b>${esc(prev.title)}</b></a>`:'<span></span>'}${next?`<a class="nx" href="#/${p}/${i+2}"><small>Следующий →</small><b>${esc(next.title)}</b></a>`:`<a class="nx" href="#/${p}"><small>Раздел</small><b>Все примеры ${P.short}</b></a>`}</div>
   </div></div>`;
}
let IO=null,PLAYER=null;
function afterLesson(p,i){
  const e=D[p][i],steps=resolve(p,e);
  // до/после
  const ba=$('#ba');const set=x=>{x=Math.max(0,Math.min(100,x));ba.querySelector('.baA').style.clipPath=`inset(0 0 0 ${x}%)`;ba.querySelector('.hd').style.left=x+'%';};
  let drag=false;const mv=ev=>{const r=ba.getBoundingClientRect();const cx=(ev.touches?ev.touches[0].clientX:ev.clientX);set((cx-r.left)/r.width*100);};
  ba.addEventListener('pointerdown',ev=>{drag=true;mv(ev);});window.addEventListener('pointerup',()=>drag=false);ba.addEventListener('pointermove',ev=>{if(drag)mv(ev);});
  // ленивые макеты шагов
  if(IO)IO.disconnect();
  IO=new IntersectionObserver(ents=>ents.forEach(en=>{if(!en.isIntersecting)return;const h=en.target;IO.unobserve(h);const j=+h.dataset.j;
    h.innerHTML=`<div class="mock">${mockFor(p,steps[j],e,{})}</div>`;requestAnimationFrame(()=>U.mark(h,steps[j],{num:j+1}));}),{rootMargin:'300px'});
  document.querySelectorAll('.smock').forEach(h=>IO.observe(h));
  // подсветка текущего шага в оглавлении
  const links=[...document.querySelectorAll('#slist a')];
  const so=new IntersectionObserver(ents=>ents.forEach(en=>{if(en.isIntersecting){links.forEach(a=>a.classList.remove('cur'));const a=links[+en.target.id.slice(1)-1];a&&a.classList.add('cur');}}),{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('.step').forEach(s=>so.observe(s));
  links.forEach(a=>a.onclick=ev=>{ev.preventDefault();document.getElementById('s'+(+a.dataset.j+1)).scrollIntoView({behavior:'smooth'});});
  $('#donebtn').onclick=()=>{const k=p+'-'+i;if(DONE[k])delete DONE[k];else DONE[k]=1;saveDone();const b=$('#donebtn');b.className='btn '+(DONE[k]?'done':'acc');b.textContent=DONE[k]?'✓ Урок пройден':'Отметить как пройденный';};
  PLAYER=new Player($('#player'),p,e,steps);
}

/* ---------- видео-плеер (анимированная демонстрация) ---------- */
const CUR=`<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1 3.8 7.2-2.8 1.4-3.8-7.3L4 20z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
class Player{
  constructor(el,p,e,steps){this.el=el;this.p=p;this.e=e;this.steps=steps;this.i=0;this.play=false;this.speed=1;this.tm=[];
    el.innerHTML=`<div class="pstage"><div class="mock"></div>${CUR}<div class="ripple"></div><div class="pcap"></div></div>
     <div class="pctl"><button class="pp" title="Воспроизвести">▶</button><button class="pv" title="Назад">⏮</button><button class="nx" title="Вперёд">⏭</button><div class="segs">${steps.map((_,j)=>`<i data-j="${j}"></i>`).join('')}</div><span class="tc"></span><select title="Скорость"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select><button class="fs" title="Во весь экран">⛶</button></div>`;
    this.m=el.querySelector('.mock');this.cur=el.querySelector('.cur');this.rip=el.querySelector('.ripple');this.cap=el.querySelector('.pcap');
    el.querySelector('.pp').onclick=()=>this.toggle();el.querySelector('.pv').onclick=()=>this.go(this.i-1,true);el.querySelector('.nx').onclick=()=>this.go(this.i+1,true);
    el.querySelectorAll('.segs i').forEach(s=>s.onclick=()=>this.go(+s.dataset.j,true));
    el.querySelector('select').onchange=ev=>{this.speed=+ev.target.value;};
    el.querySelector('.fs').onclick=()=>{const st=el;if(document.fullscreenElement)document.exitFullscreen();else st.requestFullscreen&&st.requestFullscreen();};
    this.cur.style.left='50%';this.cur.style.top='50%';
    this.show(0,false);}
  clear(){this.tm.forEach(clearTimeout);this.tm=[];}
  at(ms,f){this.tm.push(setTimeout(f,ms/this.speed));}
  toggle(){this.play=!this.play;this.el.querySelector('.pp').textContent=this.play?'❚❚':'▶';if(this.play){if(this.i>=this.steps.length-1&&this.ended)this.i=0;this.ended=false;this.show(this.i,true);}else{this.clear();this.el.querySelectorAll('.segs i.now').forEach(x=>x.classList.add('paused'));}}
  go(j,user){if(j<0||j>=this.steps.length)return;this.show(j,this.play);}
  move(pos){if(!pos)return;this.cur.style.left=pos.x+'%';this.cur.style.top=pos.y+'%';}
  click(pos){if(!pos)return;this.rip.style.left=pos.x+'%';this.rip.style.top=pos.y+'%';this.rip.classList.remove('go');void this.rip.offsetWidth;this.rip.classList.add('go');}
  show(j,auto){
    this.clear();this.i=j;const st=this.steps[j],p=this.p,e=this.e;
    const segs=this.el.querySelectorAll('.segs i');segs.forEach((s,k)=>{s.className=k<j?'done':k===j?(auto?'now':''):'';});
    const dur=Math.max(3800,Math.min(7000,(st.t.length+st.d.replace(/<[^>]+>/g,'').length)*22))/this.speed;
    if(auto)segs[j].style.setProperty('--d',dur+'ms');
    this.el.querySelector('.tc').textContent=`${j+1} / ${this.steps.length}`;
    const first=st.d.replace(/<[^>]+>/g,'').split(/(?<=[.!?])\s/)[0];this.cap.innerHTML=`<b>Шаг ${j+1}. ${esc(st.t)}</b><br><span style="opacity:.85">${esc(first.length>170?first.slice(0,167)+'…':first)}</span>`;
    const hasMenu=!!st.menu;
    this.m.innerHTML=mockFor(p,st,e,{menuClosed:hasMenu,noDlg:hasMenu});
    requestAnimationFrame(()=>{
      const pos=U.mark(this.m,st,{menuClosed:hasMenu,ring:false});
      this.at(150,()=>this.move(pos));
      if(hasMenu){this.at(1100,()=>{this.click(pos);this.m.innerHTML=mockFor(p,st,e,{noDlg:!!st.dlg});requestAnimationFrame(()=>{const p2=U.mark(this.m,st,{ring:false});this.at(250,()=>this.move(p2));this.at(1300,()=>{this.click(p2);
        if(st.dlg)this.at(500,()=>{const s2={...st,menu:null};this.m.innerHTML=mockFor(p,s2,e,{});requestAnimationFrame(()=>{const p3=U.mark(this.m,s2,{ring:false});this.at(200,()=>this.move(p3));});});});});});}
      else this.at(1150,()=>this.click(pos));
    });
    if(auto){this.at(dur,()=>{if(j+1<this.steps.length)this.show(j+1,true);else{this.play=false;this.ended=true;this.el.querySelector('.pp').textContent='↻';segs[j].className='done';}});}
  }
}

/* ---------- роутер ---------- */
function route(){
  const h=location.hash.replace(/^#\/?/,'');const parts=h.split('/');const m=$('#app');
  if(PLAYER){PLAYER.clear();PLAYER=null;}
  document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.n===parts[0]));
  $('#nav').classList.remove('open');
  if(!parts[0]){m.innerHTML=pageHome();}
  else if(PROG[parts[0]]&&!parts[1]){m.innerHTML=pageSection(parts[0]);
    $('#chips').onclick=ev=>{const b=ev.target.closest('.chip');if(!b)return;FILTER[parts[0]]=b.dataset.c;route();};}
  else if(PROG[parts[0]]&&parts[1]==='i'){m.innerHTML=pageIface(parts[0]);afterIface(parts[0]);}
  else if(PROG[parts[0]]){const i=parseInt(parts[1])-1;m.innerHTML=pageLesson(parts[0],i);afterLesson(parts[0],i);}
  else m.innerHTML=pageHome();
  if(!location.hash.includes('#s'))window.scrollTo(0,0);
  document.title=(PROG[parts[0]]?PROG[parts[0]].short+' — ':'')+'Компьютерная графика · ВТГК';
}
window.addEventListener('hashchange',()=>{if(/^#s\d+$/.test(location.hash))return;route();});
initHeader();route();
})();
