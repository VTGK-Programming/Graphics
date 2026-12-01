/* ===== Мини-3D движок для иллюстраций Blender ===== */
(function(){
const {cos,sin,PI,sqrt,max,min}=Math;
const hex=h=>{h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];};
const norm=v=>{const l=sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];};

/* --- генераторы --- */
function box(cx,cy,cz,sx,sy,sz,c){const x0=cx-sx/2,x1=cx+sx/2,y0=cy-sy/2,y1=cy+sy/2,z0=cz-sz/2,z1=cz+sz/2;
  return [
   {p:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],n:[0,0,1],c},
   {p:[[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]],n:[0,0,-1],c},
   {p:[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],n:[0,-1,0],c},
   {p:[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]],n:[0,1,0],c},
   {p:[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],n:[-1,0,0],c},
   {p:[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],n:[1,0,0],c}];}
function cyl(cx,cy,z0,r,h,seg,c,o={}){const f=[],rt=o.rTop??r;
  for(let i=0;i<seg;i++){const a0=i/seg*2*PI,a1=(i+1)/seg*2*PI,am=(a0+a1)/2;
    const P=(a,rr,z)=>[cx+cos(a)*rr,cy+sin(a)*rr,z];
    const n=o.inner?[-cos(am),-sin(am),0]:norm([cos(am),sin(am),(r-rt)/h]);
    f.push({p:[P(a0,r,z0),P(a1,r,z0),P(a1,rt,z0+h),P(a0,rt,z0+h)],n,c,side:1});
    if(o.top!==false&&!o.inner)f.push({p:[[cx,cy,z0+h],P(a0,rt,z0+h),P(a1,rt,z0+h)],n:[0,0,1],c,cap:1,top:1});
    if(o.bot!==false&&!o.inner)f.push({p:[[cx,cy,z0],P(a1,r,z0),P(a0,r,z0)],n:[0,0,-1],c,cap:1});}
  return f;}
function ring(cx,cy,z,r0,r1,seg,c){const f=[];for(let i=0;i<seg;i++){const a0=i/seg*2*PI,a1=(i+1)/seg*2*PI;
  f.push({p:[[cx+cos(a0)*r0,cy+sin(a0)*r0,z],[cx+cos(a0)*r1,cy+sin(a0)*r1,z],[cx+cos(a1)*r1,cy+sin(a1)*r1,z],[cx+cos(a1)*r0,cy+sin(a1)*r0,z]],n:[0,0,1],c,top:1});}return f;}
function torus(R,r,su,sv,c,o={}){const f=[];
  for(let i=0;i<su;i++)for(let j=0;j<sv;j++){
    const u0=i/su*2*PI,u1=(i+1)/su*2*PI,v0=j/sv*2*PI,v1=(j+1)/sv*2*PI,um=(u0+u1)/2,vm=(v0+v1)/2;
    const rr=o.wave?(u)=>r*(1+0.08*sin(u*7)):()=>r;
    const P=(u,v)=>{const q=rr(u);return [(R+q*cos(v))*cos(u),(R+q*cos(v))*sin(u),q*sin(v)];};
    if(o.filter&&!o.filter(um,vm))continue;
    f.push({p:[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],n:[cos(vm)*cos(um),cos(vm)*sin(um),sin(vm)],c});}
  return f;}
function sphere(cx,cy,cz,r,su,sv,c){const f=[];
  for(let i=0;i<su;i++)for(let j=0;j<sv;j++){
    const u0=i/su*2*PI,u1=(i+1)/su*2*PI,v0=-PI/2+j/sv*PI,v1=-PI/2+(j+1)/sv*PI,um=(u0+u1)/2,vm=(v0+v1)/2;
    const P=(u,v)=>[cx+r*cos(v)*cos(u),cy+r*cos(v)*sin(u),cz+r*sin(v)];
    f.push({p:[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],n:[cos(vm)*cos(um),cos(vm)*sin(um),sin(vm)],c});}
  return f;}
function plane(cx,cy,z,sx,sy,c){return [{p:[[cx-sx/2,cy-sy/2,z],[cx+sx/2,cy-sy/2,z],[cx+sx/2,cy+sy/2,z],[cx-sx/2,cy+sy/2,z]],n:[0,0,1],c,floor:1}];}
function xf(fs,o){const rz=(o.rz||0)*PI/180,rx=(o.rx||0)*PI/180,ry=(o.ry||0)*PI/180,s=o.s||[1,1,1],t=o.t||[0,0,0];
  const R=v=>{let [x,y,z]=v;let y1=y*cos(rx)-z*sin(rx),z1=y*sin(rx)+z*cos(rx);y=y1;z=z1;
    let x2=x*cos(ry)+z*sin(ry),z2=-x*sin(ry)+z*cos(ry);x=x2;z=z2;
    let x3=x*cos(rz)-y*sin(rz),y3=x*sin(rz)+y*cos(rz);return [x3,y3,z];};
  return fs.map(f=>({...f,p:f.p.map(v=>{const q=R([v[0]*s[0],v[1]*s[1],v[2]*s[2]]);return [q[0]+t[0],q[1]+t[1],q[2]+t[2]];}),n:norm(R([f.n[0]/s[0],f.n[1]/s[1],f.n[2]/s[2]]))}));}
const col=(fs,c)=>fs.map(f=>({...f,c}));

/* --- сцены по объектам --- */
function build(v){
  const st=v.st??1, O=[];
  const add=(faces,o={})=>O.push({faces,sel:!!o.sel,name:o.name});
  const G='#c9c9c9';
  switch(v.obj){
    case 'cube':add(box(0,0,0,2,2,2,v.col||G),{sel:v.sel!==false});break;
    case 'intro':{
      const rz=st>=2?25:0, onF=st>=3;
      if(st>=3)add(plane(0,0,0,9,9,st>=5?'#d9d4cc':G));
      add(xf(box(0,0,0,2,2,2,st>=5?'#d63a3a':G),{rz,t:[st>=2?-1:0,0,onF?1:0]}),{sel:v.sel==='cube'||(st<4&&v.sel!==false)});
      if(st>=4)add(sphere(1.9,1.2,0.9,0.9,26,14,st>=5?'#3a6fd6':G),{sel:v.sel==='sphere'||st===4});
      if(st>=6)add(xf(cyl(0,0,0,0.6,1.6,20,'#f2c14e'),{t:[-1.4,2.6,0]}));
      break;}
    case 'donut':{
      const lp=st<=1, sm=st>=2, dc=st>=4?'#c98a4b':G, ic=st>=4?'#f29bbf':'#d8d8d8';
      let d=torus(1,0.45,lp?12:40,lp?6:18,dc,{wave:sm});
      if(st>=6)add(cyl(0,0,-0.48,2.1,0.06,40,'#f4f4f4'));
      add(d.map(f=>({...f,p:f.p.map(q=>[q[0],q[1],q[2]])})),{sel:v.sel!==false&&st<3});
      if(st>=3)add(torus(1,0.49,40,18,ic,{wave:true,filter:(u,vv)=>sin(vv)>-0.05+0.12*sin(u*5)}).map(f=>({...f,p:f.p.map(q=>[q[0],q[1],q[2]+0.015])})),{sel:v.sel!==false&&st===3});
      if(st>=5){const cs=['#ffffff','#5ec3ff','#ffd84d','#7be07b','#ff6b6b'];let k=0;
        for(let i=0;i<46;i++){const u=i*2.39996,vv=0.35+((i*0.37)%1)*1.0;const R=1+0.49*cos(vv),x=R*cos(u),y=R*sin(u),z=0.49*sin(vv)+0.03;
          add(xf(box(0,0,0,0.16,0.04,0.04,cs[k++%5]),{rz:(i*47)%180,t:[x,y,z]}));}}
      break;}
    case 'mug':{
      const c=st>=4?(v.col||'#2f7dd6'):G, seg=st>=4?40:24;
      if(st>=5)add(plane(0,0,-0.01,8,8,'#c8b49a'));
      if(st<2)add(cyl(0,0,0,1,2.2,seg,c),{sel:true});
      else{add(cyl(0,0,0,1,2.2,seg,c,{top:false}),{sel:st<3});add(cyl(0,0,0.25,0.85,1.95,seg,st>=4?'#f2f2f2':c,{inner:true}));add(ring(0,0,2.2,0.85,1,seg,c));
        add(cyl(0,0,0.25,0.85,0.001,seg,st>=4?'#4a2a14':'#b0b0b0',{bot:false}).filter(f=>f.top));
        if(v.selTop)O[O.length-1].faces.forEach(f=>f.sel=1);}
      if(st>=3)add(xf(torus(0.55,0.13,st>=4?28:14,st>=4?12:6,c,{filter:(u)=>cos(u)>-0.05}),{rx:90,rz:-50,t:[Math.cos(-50*PI/180),Math.sin(-50*PI/180),1.1]}),{sel:st===3});
      if(v.selTop&&st<2)O[0].faces.forEach(f=>{if(f.top)f.sel=1;});
      break;}
    case 'tree':{
      const tc=st>=3?'#7a4b2a':G, lc=st>=3?'#4caf50':G;
      const tree=(x,y,s,cl)=>{add(xf(cyl(0,0,0,0.25,1.4,6,tc,{rTop:0.16}),{s:[s,s,s],t:[x,y,0]}),{sel:st<=2&&x===0});
        if(st>=2)add(xf(sphere(0,0,0,0.9,7,5,cl||lc),{s:[s,s,s*1.1],t:[x,y,1.9*s]}),{sel:st===2&&x===0});};
      if(st>=4){add(plane(0,0,0,9,9,st>=5?'#8fcf6b':G));}
      tree(0,0,1);
      if(st>=4){tree(2.3,1.2,0.8,'#3f9b46');tree(-1.8,2,0.7,'#5cbf5a');tree(1.5,-1.8,0.6,'#3f9b46');
        add(xf(sphere(0,0,0,0.4,6,4,'#9e9e9e'),{s:[1.2,1,0.6],t:[-1.6,-0.9,0.15]}));add(xf(sphere(0,0,0,0.3,6,4,'#8a8a8a'),{s:[1,1.2,0.6],t:[0.9,1.9,0.1]}));}
      break;}
    case 'ball':{
      add(plane(0,0,0,10,4,st>=2?'#7fb2e5':G));
      const z=(f)=>{const t=((f-1)%24)/24;return 0.5+2.6*Math.abs(cos(t*PI));};
      const xpos=(f)=>-3+((f-1)/120)*6;
      if(v.ghost){for(let f=1;f<=v.frame;f+=6)add(sphere(xpos(f),0,z(f),0.5,14,8,'#ffb3b3'));}
      const fr=v.frame||1;
      const sq=v.squash&&z(fr)<0.6?[1.2,1.2,0.75]:[1,1,1];
      add(xf(sphere(0,0,0,0.5,22,12,st>=2?'#e53935':G),{s:sq,t:[xpos(fr),0,z(fr)*(sq[2]<1?0.8:1)]}),{sel:true});
      break;}
  }
  return O;
}

/* --- проекция и отрисовка --- */
function render(v){
  const a=(v.yaw??38)*PI/180,b=(v.pitch??26)*PI/180,k=v.zoom??38,cx=200,cy=v.cy??150;
  const shade=v.shade||'solid', edit=v.mode==='Edit Mode', rendered=shade==='render';
  const L=norm(v.light||[-0.55,-0.55,0.75]);
  const prj=p=>{const x1=p[0]*cos(a)-p[1]*sin(a),y1=p[0]*sin(a)+p[1]*cos(a);return [cx+x1*k,cy-(p[2]*cos(b)+y1*sin(b))*k,y1*cos(b)-p[2]*sin(b)];};
  const rot=n=>[n[0]*cos(a)-n[1]*sin(a),n[0]*sin(a)+n[1]*cos(a),n[2]];
  const V=[0,-cos(b),sin(b)];
  let out='';
  // фон
  if(rendered){out+=`<defs><radialGradient id="rbg" cx=".5" cy=".35" r=".85"><stop offset="0" stop-color="${v.world||'#5d6b7a'}"/><stop offset="1" stop-color="#1c2028"/></radialGradient></defs><rect x="-200" y="-100" width="800" height="460" fill="url(#rbg)"/>`;}
  else if(v.grid!==false){let g='';for(let i=-8;i<=8;i++){const p1=prj([i,-8,0]),p2=prj([i,8,0]),q1=prj([-8,i,0]),q2=prj([8,i,0]);
      g+=`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}"/><line x1="${q1[0].toFixed(1)}" y1="${q1[1].toFixed(1)}" x2="${q2[0].toFixed(1)}" y2="${q2[1].toFixed(1)}"/>`;}
    const xa1=prj([-8,0,0]),xa2=prj([8,0,0]),ya1=prj([0,-8,0]),ya2=prj([0,8,0]);
    out+=`<g stroke="#4a4a4a" stroke-width=".6">${g}</g><line x1="${xa1[0]}" y1="${xa1[1]}" x2="${xa2[0]}" y2="${xa2[1]}" stroke="#a5423f" stroke-width="1"/><line x1="${ya1[0]}" y1="${ya1[1]}" x2="${ya2[0]}" y2="${ya2[1]}" stroke="#6b9a2e" stroke-width="1"/>`;}
  const objs=build(v);
  // тень
  if(rendered){const sh=prj([0.4,0.3,0]);out+=`<defs><filter id="rsb"><feGaussianBlur stdDeviation="8"/></filter></defs><ellipse cx="${sh[0]}" cy="${sh[1]+4}" rx="${k*1.6}" ry="${k*0.55}" fill="#000" opacity=".45" filter="url(#rsb)"/>`;}
  let faces=[];
  objs.forEach((o,oi)=>o.faces.forEach(f=>{const n=rot(f.n);const vis=(n[0]*V[0]+n[1]*V[1]+n[2]*V[2])>-0.02;
    if(!vis&&shade!=='wire')return;
    const P=f.p.map(prj);const d=f.floor?1e9:P.reduce((s,q)=>s+q[2],0)/P.length;
    faces.push({P,d,n,f,o,oi});}));
  faces.sort((x,y)=>y.d-x.d);
  // контур выделения
  if(!edit&&shade!=='wire'&&!rendered){objs.forEach((o,oi)=>{if(!o.sel)return;
    out+=`<g fill="#f5a623" stroke="#f5a623" stroke-width="${o.faces.length>400?3.4:3}" stroke-linejoin="round">${faces.filter(q=>q.oi===oi).map(q=>`<polygon points="${q.P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}"/>`).join('')}</g>`;});}
  let fg='';
  faces.forEach(q=>{
    const pts=q.P.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
    if(shade==='wire'){fg+=`<polygon points="${pts}" fill="none" stroke="${q.o.sel?'#f5a623':'#0b0b0b'}" stroke-width=".7"/>`;return;}
    let base=(shade==='solid')?'#cfcfcf':q.f.c;
    if(shade==='solid'&&q.f.floor)base='#bdbdbd';
    let [r,g,bb]=hex(base);
    const dif=max(0,q.n[0]*L[0]+q.n[1]*L[1]+q.n[2]*L[2]);
    let I=(rendered?0.28:0.42)+(rendered?0.85:0.62)*dif;
    if(rendered){const H=norm([L[0]+V[0],L[1]+V[1],L[2]+V[2]]);const sp=Math.pow(max(0,q.n[0]*H[0]+q.n[1]*H[1]+q.n[2]*H[2]),28)*0.55;r=r*I+255*sp;g=g*I+255*sp;bb=bb*I+255*sp;}
    else{r*=I;g*=I;bb*=I;}
    if(edit&&q.f.sel){r=r*.6+245*.4;g=g*.6+166*.4;bb=bb*.6+35*.4;}
    const c=`rgb(${min(255,r)|0},${min(255,g)|0},${min(255,bb)|0})`;
    const st=edit?`stroke="${q.f.sel?'#ffb43c':'#111'}" stroke-width="${q.f.sel?1:.55}"`:`stroke="${c}" stroke-width=".6"`;
    fg+=`<polygon points="${pts}" fill="${c}" ${st} stroke-linejoin="round"/>`;
  });
  out+=fg;
  if(edit){const seen=new Set();let vs='';faces.forEach(q=>q.P.forEach((p,i)=>{const key=(p[0]|0)+'_'+(p[1]|0);if(seen.has(key))return;seen.add(key);vs+=`<rect x="${(p[0]-1.3).toFixed(1)}" y="${(p[1]-1.3).toFixed(1)}" width="2.6" height="2.6" fill="${q.f.sel?'#ffb43c':'#000'}"/>`;}));if(faces.length<700)out+=vs;}
  // гизмо: камера и свет
  if(!rendered&&v.gizmo!==false){const lp=prj([-3.2,2.5,3.6]),lg=prj([-3.2,2.5,0]);
    out+=`<g stroke="#111" fill="none" stroke-width="1"><line x1="${lp[0]}" y1="${lp[1]}" x2="${lg[0]}" y2="${lg[1]}" stroke-dasharray="3 3"/><circle cx="${lp[0]}" cy="${lp[1]}" r="5" fill="#ffd34d"/><circle cx="${lp[0]}" cy="${lp[1]}" r="9"/></g>`;
    const cp=prj([5.5,-4.5,3]);out+=`<g transform="translate(${cp[0]},${cp[1]})" stroke="#111" fill="none" stroke-width="1"><path d="M0 0 L-16 -8 L-16 10 Z M0 0 L-24 -2 L-16 -8 M-24 -2 L-16 10"/><path d="M-20 -13 L-14 -18 L-8 -13Z" fill="#111"/></g>`;}
  // 3D-курсор
  if(!rendered&&v.cursor!==false){const c0=prj([0,0,0]);out+=`<g transform="translate(${c0[0]},${c0[1]})"><circle r="6" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/><circle r="6" fill="none" stroke="#d33" stroke-width="1.6" stroke-dasharray="3 3" stroke-dashoffset="3"/></g>`;}
  if(v.arrow){const s=prj(v.arrow[0]),e=prj(v.arrow[1]);out+=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${v.arrowC||'#ff4d4d'}"/></marker></defs><line x1="${s[0]}" y1="${s[1]}" x2="${e[0]}" y2="${e[1]}" stroke="${v.arrowC||'#ff4d4d'}" stroke-width="2.5" marker-end="url(#ah)"/>`;}
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet">${out}</svg>`;
}
window.CG_B3D={render};
})();
