(()=>{ /* 🎨 ART GAMES (v268): five games of our own for the Arts & Cultures platform, in the Games screen under 🎨 Art games.
   COLOR MIXER: mix red, green and blue light to match a target colour; scored by the CIE 1976 colour difference ΔE*ab.
   SPOT THE DIFFERENCE: two paintings drawn by the game; find what changed on the right before the clock runs out.
   MASTERPIECE SLIDE: a sliding-tile puzzle of a painting the game makes (mandala, colour grid, sunset, circles).
   ART TIMELINE: put works and movements in order of time, oldest first.
   CULTURE QUEST: match each art or craft to the culture that made it.
   Every best score is kept on this browser and, signed in, on the account (🎮 My games). */
 const CAT='Art';
 const rnd=n=>Math.floor(Math.random()*n), rr=(a,b)=>a+Math.random()*(b-a), shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const best=(id,s)=>{ const b=+getLS('kanin-best-'+id,0)||0; if(s>b){ putLS('kanin-best-'+id,Math.round(s)); return true; } return false; };
 function reg(id,name,how,init){ const go=()=>{ if(!window.GAMES||!GAMES.reg||!GAMES.lib) return false; GAMES.reg(id,name,CAT,how,init); return true; }; if(!go()){ let n=0; const t=setInterval(()=>{ if(go()||++n>60) clearInterval(t); },500); } }
 const el=(tag,css,txt)=>{ const e=document.createElement(tag); if(css) e.style.cssText=css; if(txt!=null) e.textContent=txt; return e; };
 const BTN='min-height:44px;padding:0 16px;border-radius:12px;font:800 15px system-ui,sans-serif;background:#ff9bd2;color:#1a0f2a;border:0;cursor:pointer';
 const BTN2='min-height:44px;padding:0 14px;border-radius:12px;font:700 14px system-ui,sans-serif;background:#1b1f4a;color:#fff;border:1px solid #ff9bd288;cursor:pointer';
 const PANEL='display:flex;flex-direction:column;gap:10px;align-items:center;padding:12px;border-radius:16px;background:linear-gradient(160deg,#20123a,#0b1030);color:#fff;font:15px/1.5 system-ui,sans-serif;max-width:900px;margin:0 auto';

 /* ---------- 1 · COLOR MIXER ---------- */
 const lin=c=>{ c/=255; return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4); };
 function lab([r,g,b]){ const R=lin(r),G=lin(g),B=lin(b); let X=(R*.4124+G*.3576+B*.1805)/.95047, Y=(R*.2126+G*.7152+B*.0722), Z=(R*.0193+G*.1192+B*.9505)/1.08883; const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116; X=f(X); Y=f(Y); Z=f(Z); return [116*Y-16,500*(X-Y),200*(Y-Z)]; }
 const dE=(a,b)=>{ const A=lab(a),B=lab(b); return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]); };
 function hsl2rgb(h,s,l){ s/=100; l/=100; const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l), f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))); return [f(0),f(8),f(4)].map(v=>Math.round(v*255)); }
 reg('art_mix','🎨 Color Mixer','Mix red, green and blue light with the three sliders until your colour matches the target, then press Match. Eight colours a game; each scores up to 100, by how close you are (the colour difference ΔE). Easy tells you which way to move each slider.',ctx=>{
  const P=el('div',PANEL); ctx.area.appendChild(P); let round=0,total=0,target,over=false; const N=8;
  const row=el('div','display:flex;gap:14px;flex-wrap:wrap;justify-content:center'); const T=el('div','width:min(40vw,180px);height:min(40vw,180px);border-radius:18px;border:3px solid #fff3'); const M=el('div','width:min(40vw,180px);height:min(40vw,180px);border-radius:18px;border:3px solid #fff3');
  const tl=el('div','text-align:center;font-weight:800'); tl.append(T,el('div','',' Target')); const ml=el('div','text-align:center;font-weight:800'); ml.append(M,el('div','',' Your mix')); row.append(tl,ml); P.appendChild(row);
  const S=[['Red','#ff4d6d'],['Green','#4dff88'],['Blue','#4d9bff']].map(([n,c])=>{ const w=el('label','display:flex;align-items:center;gap:8px;width:min(92vw,420px);font-weight:700'); const s=el('input'); s.type='range'; s.min=0; s.max=255; s.value=128; s.style.cssText='flex:1;accent-color:'+c+';min-height:36px'; const v=el('span','width:34px;text-align:right'); w.append(el('span','width:52px;color:'+c,n),s,v); P.appendChild(w); s.addEventListener('input',paint); return [s,v]; });
  const info=el('div','min-height:1.6em;text-align:center;font-weight:700'); const go=el('button',BTN,'✅ Match'); go.type='button'; P.append(go,info);
  function mix(){ return S.map(([s])=>+s.value); }
  function paint(){ const m=mix(); M.style.background='rgb('+m.join(',')+')'; S.forEach(([s,v])=>v.textContent=s.value); }
  function next(){ if(round>=N){ over=true; const nb=best('art_mix',total); ctx.status('🎨 Game over: '+total+' of '+N*100+' points.'+(nb?' A new best!':'')+' Press New game to play again.'); info.textContent='Final score '+total; go.disabled=true; ctx.beep(880,.2); return; } round++; target=hsl2rgb(rnd(360),45+rnd(50),30+rnd(40)); T.style.background='rgb('+target.join(',')+')'; ctx.status('Colour '+round+' of '+N+' · score '+total); }
  go.addEventListener('click',()=>{ if(over) return; const d=dE(mix(),target), sc=Math.max(0,Math.round(100-d*1.4)); total+=sc; ctx.beep(sc>80?990:sc>50?660:330,.12);
   let hint=''; if(ctx.diff===0){ const m=mix(); hint=' '+['red','green','blue'].map((n,i)=>Math.abs(m[i]-target[i])<16?'':(m[i]<target[i]?'more ':'less ')+n).filter(Boolean).join(', '); }
   info.textContent='ΔE '+d.toFixed(1)+' → '+sc+' points.'+(ctx.diff===2?'':hint?' Next time:'+hint+'.':''); next(); });
  paint(); next(); return {}; });

 /* ---------- 2 · SPOT THE DIFFERENCE ---------- */
 const PAL=['#ff6b6b','#ffd166','#06d6a0','#118ab2','#ef476f','#8338ec','#ff9f1c','#2ec4b6','#e76f51','#90be6d'];
 function scene(){ const O=[]; let id=0; const add=o=>{ o.id=id++; O.push(o); };
  const sky=[['#7ec8ff','#ffe8c2'],['#2b1055','#ff7e5f'],['#a1c4fd','#c2e9fb'],['#0f2027','#2c5364']][rnd(4)];
  add({t:'sun',x:rr(.12,.88),y:rr(.1,.3),s:rr(.05,.08),c:'#ffd23f'});
  for(let i=0;i<3;i++) add({t:'cloud',x:rr(.08,.92),y:rr(.06,.32),s:rr(.05,.08),c:'#ffffff'});
  add({t:'mount',x:rr(.2,.4),y:.62,s:rr(.22,.3),c:'#5b6c8f'}); add({t:'mount',x:rr(.6,.85),y:.62,s:rr(.2,.28),c:'#46597a'});
  add({t:'house',x:rr(.35,.6),y:.78,s:rr(.09,.12),c:PAL[rnd(10)],r:PAL[rnd(10)]});
  for(let i=0;i<4;i++) add({t:'tree',x:[.1,.25,.75,.9][i]+rr(-.04,.04),y:.8,s:rr(.06,.09),c:'#2d6a4f'});
  for(let i=0;i<5;i++) add({t:'flower',x:rr(.06,.94),y:rr(.88,.96),s:.025,c:PAL[rnd(10)]});
  add({t:'bird',x:rr(.2,.8),y:rr(.15,.4),s:.03,c:'#222'}); add({t:'bird',x:rr(.2,.8),y:rr(.15,.4),s:.025,c:'#222'});
  return {sky,O}; }
 function drawScene(g,w,h,sc){ const gr=g.createLinearGradient(0,0,0,h*.7); gr.addColorStop(0,sc.sky[0]); gr.addColorStop(1,sc.sky[1]); g.fillStyle=gr; g.fillRect(0,0,w,h); g.fillStyle='#7cb342'; g.fillRect(0,h*.62,w,h*.38);
  sc.O.forEach(o=>{ if(o.gone) return; const x=o.x*w,y=o.y*h,s=o.s*w; g.fillStyle=o.c; g.strokeStyle=o.c;
   if(o.t==='sun'){ g.beginPath(); g.arc(x,y,s,0,7); g.fill(); }
   else if(o.t==='cloud'){ g.beginPath(); g.arc(x,y,s*.6,0,7); g.arc(x+s*.6,y+s*.1,s*.5,0,7); g.arc(x-s*.6,y+s*.1,s*.45,0,7); g.fill(); }
   else if(o.t==='mount'){ g.beginPath(); g.moveTo(x-s*1.4,y); g.lineTo(x,y-s*1.2); g.lineTo(x+s*1.4,y); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(x-s*.3,y-s*.95); g.lineTo(x,y-s*1.2); g.lineTo(x+s*.3,y-s*.95); g.fill(); }
   else if(o.t==='house'){ g.fillRect(x-s,y-s*1.2,s*2,s*1.2); g.fillStyle=o.r; g.beginPath(); g.moveTo(x-s*1.2,y-s*1.2); g.lineTo(x,y-s*2); g.lineTo(x+s*1.2,y-s*1.2); g.fill(); g.fillStyle='#4a2c1a'; g.fillRect(x-s*.25,y-s*.6,s*.5,s*.6); g.fillStyle='#bde0fe'; g.fillRect(x+s*.45,y-s*.95,s*.35,s*.3); }
   else if(o.t==='tree'){ g.fillStyle='#6b4226'; g.fillRect(x-s*.12,y-s*.7,s*.24,s*.7); g.fillStyle=o.c; g.beginPath(); g.arc(x,y-s*1,s*.55,0,7); g.fill(); }
   else if(o.t==='flower'){ for(let k=0;k<5;k++){ const a=k*1.2566; g.beginPath(); g.arc(x+Math.cos(a)*s*.5,y+Math.sin(a)*s*.5,s*.4,0,7); g.fill(); } g.fillStyle='#ffd23f'; g.beginPath(); g.arc(x,y,s*.3,0,7); g.fill(); }
   else if(o.t==='bird'){ g.lineWidth=Math.max(1.5,s*.18); g.beginPath(); g.moveTo(x-s,y); g.quadraticCurveTo(x-s*.5,y-s*.6,x,y); g.quadraticCurveTo(x+s*.5,y-s*.6,x+s,y); g.stroke(); } }); }
 reg('art_diff','🔍 Spot the Difference','Two paintings, one changed: a colour, a size, a missing or moved object. Tap the right-hand painting (or the lower one on a phone) where you see a difference. Find them all before the clock runs out; wrong taps cost points.',ctx=>{
  const L=GAMES.lib, W=ctx.W(), side=W>=700, pw=side?Math.floor((W-12)/2):W, ph=Math.round(pw*.66);
  const wrap=el('div','display:flex;flex-wrap:wrap;gap:12px;justify-content:center'); ctx.area.appendChild(wrap);
  const A=L.mkCanvas(ctx,pw,ph,wrap), B=L.mkCanvas(ctx,pw,ph,wrap); [A,B].forEach(x=>{ x.cv.style.borderRadius='12px'; x.cv.style.maxWidth='100%'; x.cv.style.touchAction='manipulation'; });
  const n=[5,6,7][ctx.diff]||5, secs=[120,90,60][ctx.diff]||90; const sc=scene(), sc2={sky:sc.sky,O:sc.O.map(o=>Object.assign({},o))};
  const cand=shuf(sc2.O.map((o,i)=>i)).slice(0,n); const D=cand.map(i=>{ const o=sc2.O[i], k=['color','gone','size','move'][rnd(4)]; const hit={x:o.x,y:o.y-(o.t==='house'?o.s*1:o.t==='tree'?o.s*.9:o.t==='mount'?o.s*.7:0),r:Math.max(.05,o.s*1.3)};
   if(k==='color'){ let c; do{ c=PAL[rnd(10)]; }while(c===o.c); o.c=c; } else if(k==='gone') o.gone=true; else if(k==='size') o.s*=rnd(2)?1.6:.55; else { o.x=Math.min(.95,Math.max(.05,o.x+(rnd(2)?.07:-.07))); hit.x=(hit.x+o.x)/2; hit.r+=.04; }
   return {hit,found:false,k}; });
  let found=0,miss=0,left=secs,over=false;
  function draw(){ drawScene(A.g,pw,ph,sc); drawScene(B.g,pw,ph,sc2); D.forEach(d=>{ if(!d.found) return; [A,B].forEach(X=>{ X.g.lineWidth=3; X.g.strokeStyle='#ff2d75'; X.g.beginPath(); X.g.arc(d.hit.x*pw,d.hit.y*ph,d.hit.r*pw,0,7); X.g.stroke(); }); }); }
  function end(win){ over=true; const score=Math.max(0,found*200+(win?left*5:0)-miss*50); const nb=best('art_diff',score); ctx.status((win?'🎉 All '+n+' found!':'⏰ Time is up: '+found+' of '+n+' found.')+' Score '+score+(nb?' · a new best!':'')+'. Press New game for another painting.'); if(!win){ D.forEach(d=>d.found=true); draw(); } }
  const tap=(x,y)=>{ if(over) return; const nx=x/pw, ny=y/ph; const d=D.find(d=>!d.found&&Math.hypot(d.hit.x-nx,(d.hit.y-ny)*.66)<d.hit.r*1.15); if(d){ d.found=true; found++; ctx.beep(880,.1); draw(); if(found===n) end(true); } else { miss++; ctx.beep(200,.12); } ctx.status('Found '+found+' of '+n+' · '+left+' s left · '+miss+' wrong taps'); };
  L.onTap(B,tap); L.onTap(A,tap);
  ctx.every(1000,()=>{ if(over) return; left--; ctx.status('Found '+found+' of '+n+' · '+left+' s left · '+miss+' wrong taps'); if(left<=0) end(false); });
  draw(); ctx.status('Find '+n+' differences · '+left+' s'); return {}; });

 /* ---------- 3 · MASTERPIECE SLIDE ---------- */
 function makeArt(S){ const c=document.createElement('canvas'); c.width=c.height=S; const g=c.getContext('2d'); const st=rnd(4);
  if(st===0){ g.fillStyle='#120a2a'; g.fillRect(0,0,S,S); const cx=S/2; for(let ring=6;ring>=1;ring--){ const n=6+ring*2, r=ring*S/14; g.fillStyle=PAL[(ring*3)%10]; for(let k=0;k<n;k++){ const a=k*Math.PI*2/n; g.beginPath(); g.ellipse(cx+Math.cos(a)*r*.7,cx+Math.sin(a)*r*.7,r*.32,r*.14,a,0,7); g.fill(); } } g.fillStyle='#ffd23f'; g.beginPath(); g.arc(cx,cx,S/16,0,7); g.fill(); return [c,'Mandala']; }
  if(st===1){ g.fillStyle='#f4f1e8'; g.fillRect(0,0,S,S); const xs=[0,.28,.62,1].map(v=>v*S), ys=[0,.35,.7,1].map(v=>v*S); const C=['#d62828','#003f88','#ffd60a','#f4f1e8','#f4f1e8','#f4f1e8']; for(let i=0;i<3;i++) for(let j=0;j<3;j++){ g.fillStyle=C[rnd(6)]; g.fillRect(xs[i],ys[j],xs[i+1]-xs[i],ys[j+1]-ys[j]); } g.strokeStyle='#111'; g.lineWidth=S/40; xs.concat(ys).forEach((v,k)=>{ g.beginPath(); if(k<4){ g.moveTo(v,0); g.lineTo(v,S); } else { g.moveTo(0,v); g.lineTo(S,v); } g.stroke(); }); return [c,'Colour grid']; }
  if(st===2){ const gr=g.createLinearGradient(0,0,0,S); ['#2b1055','#d53a9d','#ff7e5f','#feb47b'].forEach((col,i)=>gr.addColorStop(i/3,col)); g.fillStyle=gr; g.fillRect(0,0,S,S); g.fillStyle='#ffe066'; g.beginPath(); g.arc(S/2,S*.55,S/6,0,7); g.fill(); for(let k=0;k<7;k++){ g.fillStyle='rgba(20,10,60,'+(.35+k*.08)+')'; g.beginPath(); g.moveTo(0,S*(.6+k*.06)); for(let x=0;x<=S;x+=S/20) g.lineTo(x,S*(.6+k*.06)+Math.sin(x/S*8+k)*S*.015); g.lineTo(S,S); g.lineTo(0,S); g.fill(); } return [c,'Sunset waves']; }
  g.fillStyle='#1d1b2f'; g.fillRect(0,0,S,S); const n=4, q=S/n; for(let i=0;i<n;i++) for(let j=0;j<n;j++){ g.fillStyle=PAL[(i*3+j)%10]; g.fillRect(i*q,j*q,q,q); for(let r=3;r>=1;r--){ g.fillStyle=PAL[(i+j*2+r*3)%10]; g.beginPath(); g.arc(i*q+q/2,j*q+q/2,q*r/7,0,7); g.fill(); } } return [c,'Circles in squares']; }
 reg('art_slide','🧩 Masterpiece Slide','A painting is cut into tiles with one missing. Tap a tile next to the gap (or use the arrow keys) to slide it, until the picture is whole. 👁 Peek shows the finished picture for a moment. Fewer moves and less time score higher.',ctx=>{
  const L=GAMES.lib, N=[3,4,5][ctx.diff]||4, S=Math.min(ctx.sq(),520); const [art,name]=makeArt(S); const B=L.mkCanvas(ctx,S,S); B.cv.style.borderRadius='12px'; B.cv.style.maxWidth='100%'; B.cv.style.touchAction='manipulation';
  const bar=el('div','display:flex;gap:8px;justify-content:center;margin-top:8px'); const pk=el('button',BTN2,'👁 Peek'); pk.type='button'; bar.appendChild(pk); ctx.area.appendChild(bar);
  let T=[...Array(N*N).keys()], blank=N*N-1, moves=0, t0=Date.now(), over=false, peek=false; const q=S/N;
  const nb=i=>{ const r=Math.floor(i/N),c=i%N, o=[]; if(r>0)o.push(i-N); if(r<N-1)o.push(i+N); if(c>0)o.push(i-1); if(c<N-1)o.push(i+1); return o; };
  for(let k=0;k<N*N*40;k++){ const o=nb(blank), j=o[rnd(o.length)]; [T[blank],T[j]]=[T[j],T[blank]]; blank=j; }
  function draw(){ const g=B.g; g.fillStyle='#0b0d2a'; g.fillRect(0,0,S,S); if(peek||over){ g.drawImage(art,0,0,S,S); if(!over) return; }
   if(!over) T.forEach((t,i)=>{ if(t===N*N-1) return; const sx=(t%N)*q, sy=Math.floor(t/N)*q, dx=(i%N)*q, dy=Math.floor(i/N)*q; g.drawImage(art,sx,sy,q,q,dx+1,dy+1,q-2,q-2); }); }
  function move(j){ if(over||!nb(blank).includes(j)) return; [T[blank],T[j]]=[T[j],T[blank]]; blank=j; moves++; ctx.beep(520,.04); draw(); const secs=Math.round((Date.now()-t0)/1000);
   if(T.every((t,i)=>t===i)){ over=true; draw(); const score=Math.max(100,Math.round((3000-moves*8-secs*3)*N/3)); const b=best('art_slide',score); ctx.status('🖼 '+name+' is whole in '+moves+' moves and '+secs+' s. Score '+score+(b?' · a new best!':'')+'. Press New game for another.'); ctx.beep(990,.25); }
   else ctx.status(name+' · '+moves+' moves · '+secs+' s'); }
  L.onTap(B,(x,y)=>move(Math.floor(y/q)*N+Math.floor(x/q)));
  ctx.key((e,down)=>{ if(!down) return; const r=Math.floor(blank/N),c=blank%N; const m={ArrowUp:r<N-1?blank+N:-1,ArrowDown:r>0?blank-N:-1,ArrowLeft:c<N-1?blank+1:-1,ArrowRight:c>0?blank-1:-1}[e.key]; if(m!=null&&m>=0){ e.preventDefault&&e.preventDefault(); move(m); } });
  pk.addEventListener('click',()=>{ if(over) return; peek=true; draw(); setTimeout(()=>{ peek=false; draw(); },1500); });
  draw(); ctx.status(name+' · '+N+' × '+N+' · slide the tiles to rebuild it'); return {}; });

 /* ---------- 4 · ART TIMELINE ---------- */
 const TL=[['Lascaux cave paintings',-17000,'c. 17,000 BC'],['Great Pyramid of Giza',-2560,'c. 2560 BC'],['Bust of Nefertiti',-1345,'c. 1345 BC'],['Parthenon',-447,'447 BC'],['Terracotta Army',-210,'c. 210 BC'],['Pantheon, Rome',125,'c. 125'],['Hagia Sophia',537,'537'],['Book of Kells',800,'c. 800'],['Chartres Cathedral',1194,'1194'],['Birth of Venus (Botticelli)',1485,'c. 1485'],['David (Michelangelo)',1501,'1501'],['Melencolia I (Dürer)',1514,'1514'],['Taj Mahal',1632,'1632'],['The Night Watch',1642,'1642'],['Las Meninas',1656,'1656'],['The first photograph',1826,'c. 1826'],['The Great Wave off Kanagawa',1831,'c. 1831'],['First Impressionist exhibition',1874,'1874'],['The Starry Night',1889,'1889'],['The Scream',1893,'1893'],['Cubism begins',1907,'c. 1907'],['Dada',1916,'1916'],['Surrealist manifesto',1924,'1924'],['American Gothic',1930,'1930'],['Guernica',1937,'1937'],['Marilyn Diptych (Warhol)',1962,'1962'],['Sydney Opera House',1973,'1973'],['Guggenheim Bilbao',1997,'1997'],['Cloud Gate',2006,'2006']];
 reg('art_time','⏳ Art Timeline','Tap the works and movements in order of time, oldest first. A right tap shows its year; a wrong one costs a heart. Six rounds, three hearts.',ctx=>{
  const P=el('div',PANEL); ctx.area.appendChild(P); const k=[4,5,6][ctx.diff]||5; let round=0,score=0,hearts=3,over=false;
  const head=el('div','font:800 16px system-ui,sans-serif'); const grid=el('div','display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px;width:100%'); P.append(head,grid);
  function next(){ if(round>=6||hearts<=0){ over=true; const b=best('art_time',score); ctx.status('⏳ '+(hearts<=0?'Out of hearts. ':'All rounds done. ')+'Score '+score+(b?' · a new best!':'')+'. Press New game to play again.'); return; } round++; const pick=shuf(TL).slice(0,k); const order=pick.slice().sort((a,b)=>a[1]-b[1]); let at=0; grid.innerHTML='';
   head.textContent='Round '+round+' of 6 · ❤️'.repeat(1)+' '+hearts+' · tap the oldest first';
   pick.forEach(it=>{ const b=el('button',BTN2+';text-align:left;padding:10px 12px;min-height:56px',it[0]); b.type='button'; b.addEventListener('click',()=>{ if(over||b.disabled) return; if(it===order[at]){ at++; score+=50; b.disabled=true; b.style.background='#1f7a4d'; b.textContent=it[0]+' · '+it[2]; ctx.beep(660+at*80,.08); if(at===order.length){ score+=100; ctx.status('Round '+round+' right! Score '+score); setTimeout(next,900); } } else { hearts--; ctx.beep(180,.15); b.style.background='#7a1f33'; setTimeout(()=>{ if(!b.disabled) b.style.background=''; },500); head.textContent='Round '+round+' of 6 · ❤️ '+hearts+' · tap the oldest first'; if(hearts<=0){ order.forEach((o,i)=>{}); next(); } } }); grid.appendChild(b); });
   ctx.status('Round '+round+' · score '+score); }
  next(); return {}; });

 /* ---------- 5 · CULTURE QUEST ---------- */
 const CQ=[['Kente cloth','Ghana'],['Batik','Indonesia'],['Ukiyo-e woodblock prints','Japan'],['Alebrijes','Mexico'],['Matryoshka nesting dolls','Russia'],['Pysanky decorated eggs','Ukraine'],['Mola cloth panels','Panama'],['Bògòlanfini mud cloth','Mali'],['Delftware','Netherlands'],['Thangka scroll paintings','Tibet'],['Totem poles','Pacific Northwest of North America'],['Nazca Lines','Peru'],['Whakairo carving','Aotearoa New Zealand'],['Moai statues','Rapa Nui (Easter Island)'],['İznik tiles','Türkiye'],['Persian miniatures','Iran'],['Goryeo celadon','Korea'],['Nok terracottas','Nigeria'],['Ndebele house painting','South Africa'],['Murano glass','Italy'],['Bayeux Tapestry','France'],['Quilts of Gee’s Bend','Alabama, USA'],['Papunya Tula dot painting','Australia'],['Chinese paper cutting','China'],['Navajo weaving','American Southwest'],['Ajanta cave paintings','India'],['Ishtar Gate','Babylon (Iraq)'],['Book of Kells','Ireland']];
 reg('art_quiz','🌍 Culture Quest','Each card names an art or a craft. Pick the place or people that made it from the four choices. Ten cards; streaks earn bonus points.',ctx=>{
  const P=el('div',PANEL); ctx.area.appendChild(P); const Q=shuf(CQ).slice(0,10); let i=0,score=0,streak=0,over=false; const ans=[...new Set(CQ.map(x=>x[1]))];
  const q=el('div','font:900 clamp(20px,4vw,28px)/1.2 system-ui,sans-serif;text-align:center;color:#ffd6ee'); const grid=el('div','display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:8px;width:100%'); const fb=el('div','min-height:1.5em;font-weight:700;text-align:center'); P.append(q,grid,fb);
  function show(){ if(i>=Q.length){ over=true; const b=best('art_quiz',score); ctx.status('🌍 Done: '+score+' points.'+(b?' A new best!':'')+' Press New game to play again.'); q.textContent='Score '+score; grid.innerHTML=''; return; } const [item,right]=Q[i]; q.textContent=item; grid.innerHTML='';
   const ch=shuf([right].concat(shuf(ans.filter(a=>a!==right)).slice(0,3)));
   ch.forEach(c=>{ const b=el('button',BTN2+';min-height:52px',c); b.type='button'; b.addEventListener('click',()=>{ if(over) return; grid.querySelectorAll('button').forEach(x=>x.disabled=true); if(c===right){ streak++; score+=100+(streak>1?streak*20:0); b.style.background='#1f7a4d'; fb.textContent='✔ Right'+(streak>1?' · streak '+streak:''); ctx.beep(880,.1); } else { streak=0; b.style.background='#7a1f33'; [...grid.children].find(x=>x.textContent===right).style.background='#1f7a4d'; fb.textContent='✘ '+item+' comes from '+right+'.'; ctx.beep(200,.15); } i++; ctx.status('Card '+Math.min(i+1,10)+' of 10 · score '+score); setTimeout(show,ctx.diff===0?1600:1000); }); grid.appendChild(b); });
   ctx.status('Card '+(i+1)+' of 10 · score '+score); }
  show(); return {}; });
 window.KARTGAMES={ids:['art_mix','art_diff','art_slide','art_time','art_quiz']};
})();
