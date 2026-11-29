(()=>{ /* 🎮 GAMES ON YOUR ACCOUNT (v267). The Games screen knows who is playing. Signed in, it shows “Playing as @handle” with the
   avatar, and every game opened and every best score is kept on the person's own account (people/<id>, under play.games), so the
   record follows them to any device: a best score set on a phone is the best shown on a laptop. 📊 My games lists what they play most
   with each best and a ▶ Play button; 📣 Post my score puts the current game's best on their page. A guest plays as before (scores on
   this browser) with one button to sign in and keep them. Under the bar, one line says the casino and card games use play chips only. */
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const css=document.createElement('style'); css.textContent=`
.kPlayAs{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin:8px 0 4px;padding:8px 12px;border-radius:14px;background:linear-gradient(135deg,rgba(42,26,106,.85),rgba(12,27,74,.85));border:1px solid rgba(255,233,74,.45);font:600 14px/1.4 system-ui,sans-serif;color:#fff}
.kPlayAs .pa{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:20px;background:#1a1f55;border:2px solid #ffe94a;overflow:hidden;flex:0 0 34px}
.kPlayAs .pa img{width:100%;height:100%;object-fit:cover}
.kPlayAs .pw{flex:1 1 200px;min-width:0}
.kPlayAs .pw b{color:#ffe94a}
.kPlayAs .ps{display:block;font-size:12.5px;color:#cfd3ff}
.kPlayAs button{min-height:40px;padding:0 12px;border-radius:10px;font:800 13.5px system-ui,sans-serif;background:#141a4a;color:#fff;border:1px solid rgba(159,232,255,.55);cursor:pointer}
.kPlayAs button.pg{background:#ffe94a;color:#14163a;border-color:#ffe94a}
.kPlayChips{font:600 12.5px system-ui,sans-serif;color:#cfd3ff;margin:0 0 6px;padding:0 4px}
.kPlayChips b{color:#ffe94a}
.kPlayMine{margin:0 0 8px;padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.35);border:1px solid rgba(159,232,255,.35)}
.kPlayMine[hidden]{display:none!important}
.kPlayMine .pm{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.07)}
.kPlayMine .pm span{flex:1;min-width:0}
.kPlayMine .pm small{color:#cfd3ff}
.kPlayMine .pm button{min-height:36px;padding:0 10px;border-radius:9px;font:800 13px system-ui,sans-serif;background:#ffe94a;color:#14163a;border:0;cursor:pointer}`;
 document.head.appendChild(css);
 const LOC='kanin-play';
 const local=()=>Object.assign({played:{},last:[]},getLS(LOC,{}));
 const acct=()=>{ try{ return window.KACCT&&KACCT.signedIn?KACCT.account:null; }catch(_){ return null; } };
 const accRec=()=>{ const a=acct(); const g=(a&&a.play&&a.play.games)||{}; return {played:g.played||{},best:g.best||{},last:g.last||[]}; };
 const games=()=>{ try{ return GAMES.list||[]; }catch(_){ return []; } };
 const nameOf=id=>{ const g=games().find(x=>x.id===id); return g?g.name:id; };
 const bestLocal=id=>+getLS('kanin-best-'+id,0)||0;
 const allBestLocal=()=>{ const o={}; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.indexOf('kanin-best-')===0){ const v=+getLS(k,0)||0; if(v>0) o[k.slice(11)]=v; } } }catch(_){ } return o; };
 /* the merged record: this browser's and the account's, each game's count and best the larger of the two */
 function rec(){ const L=local(), A=accRec(), B=allBestLocal(); const played=Object.assign({},A.played); Object.keys(L.played).forEach(k=>{ played[k]=Math.max(played[k]||0,L.played[k]||0); });
  const best=Object.assign({},A.best); Object.keys(B).forEach(k=>{ best[k]=Math.max(best[k]||0,B[k]); }); const last=[...new Set([].concat(L.last,A.last))].slice(0,12); return {played,best,last}; }
 let dirty=false, lastW=0, busy=false;
 function flush(force){ if(!dirty||busy) return; const a=acct(); if(!a) return; if(!force&&Date.now()-lastW<8000) return;
  const r=rec(); const keys=Object.keys(r.played).sort((x,y)=>r.played[y]-r.played[x]).slice(0,300); const played={}; keys.forEach(k=>{ played[k]=r.played[k]; });
  const bk=Object.keys(r.best).sort((x,y)=>r.best[y]-r.best[x]).slice(0,200); const best={}; bk.forEach(k=>{ best[k]=r.best[k]; });
  busy=true; lastW=Date.now(); dirty=false; KACCT.savePlay({games:{played,best,last:r.last,at:Date.now()}}).finally(()=>{ busy=false; }); }
 setTimeout(()=>{ if(window.KGOV) KGOV.every(4000,()=>flush(false)); else setInterval(()=>flush(false),4000); },3000); /* v270: paced by the Omni-Compass governor */
 /* the account's bests come down to this browser, so a game's own best line shows the larger */
 function pullBest(){ const A=accRec(); Object.keys(A.best).forEach(k=>{ if((+A.best[k]||0)>bestLocal(k)) putLS('kanin-best-'+k,+A.best[k]); }); }
 addEventListener('kanin-acct',()=>{ pullBest(); const B=allBestLocal(), A=accRec(); if(Object.keys(B).some(k=>B[k]>(+A.best[k]||0))) dirty=true; paint(); });
 /* a game started: counted once per start */
 let lastId=null, lastAt=0;
 function started(id){ if(!id) return; const now=Date.now(); if(id===lastId&&now-lastAt<1500) return; lastId=id; lastAt=now; const L=local(); L.played[id]=(L.played[id]||0)+1; L.last=[id].concat(L.last.filter(x=>x!==id)).slice(0,12); putLS(LOC,L); dirty=true; paint(); }
 let bestSeen={}; setInterval(()=>{ const d=$('gamesDock'); if(!d||d.hidden) return; const B=allBestLocal(); let ch=false; Object.keys(B).forEach(k=>{ if(B[k]!==bestSeen[k]){ if(bestSeen[k]!=null) ch=true; bestSeen[k]=B[k]; } }); if(ch){ dirty=true; paint(); } },2000);
 function curId(){ return getLS('kanGamesLast',null)||(function(){ try{ return localStorage.getItem('kanGamesLast'); }catch(_){ return null; } })(); }
 function barHTML(){ const a=acct(); const r=rec(); const nPlayed=Object.values(r.played).reduce((s,v)=>s+(+v||0),0), nBest=Object.keys(r.best).length; let st='none'; try{ st=KACCT.state; }catch(_){ }
  if(a){ const av=a.photo&&/^https:\/\//.test(a.photo)?'<img src="'+esc(a.photo)+'" alt="">':esc(a.av||'🙂');
   return '<span class="pa">'+av+'</span><span class="pw">Playing as <b>@'+esc(a.handle||'you')+'</b><span class="ps">▶ '+nPlayed+' game'+(nPlayed===1?'':'s')+' played · 🏆 '+nBest+' best score'+(nBest===1?'':'s')+' · kept on your account, on every device</span></span><button type="button" data-pl="mine" data-noul>📊 My games</button><button type="button" class="pg" data-pl="post" data-noul>📣 Post my score</button>'; }
  return '<span class="pa">👤</span><span class="pw">Playing as a <b>guest</b><span class="ps">Your scores stay on this browser'+(nPlayed?' · ▶ '+nPlayed+' played here':'')+'.'+(st==='none'?'':' Sign in and they go on your page, on every device.')+'</span></span><button type="button" data-pl="mine" data-noul>📊 My games</button>'+(st==='none'?'':'<button type="button" class="pg" data-pl="sign" data-noul>🔐 Sign in to keep them</button>'); }
 function paint(){ const h=barHTML(); document.querySelectorAll('.kPlayAs').forEach(bar=>{ if(bar.innerHTML!==h) bar.innerHTML=h; }); document.querySelectorAll('.kPlayMine').forEach(m=>{ if(!m.hidden) mine(m); }); }
 function mine(m){ const r=rec(); const ids=Object.keys(r.played).sort((x,y)=>r.played[y]-r.played[x]).slice(0,12);
  m.innerHTML='<b style="color:#ffe94a">📊 My games</b>'+(ids.length?ids.map(id=>'<div class="pm"><span>'+esc(nameOf(id))+' <small>· played '+r.played[id]+'×'+(r.best[id]?' · best '+(+r.best[id]).toLocaleString():'')+'</small></span><button type="button" data-pl="play" data-id="'+esc(id)+'" data-noul>▶ Play</button></div>').join(''):'<p style="margin:6px 0 0">No games played yet. Pick one, or press 🎲 Surprise me.</p>'); }
 function onClick(e){ const b=e.target.closest&&e.target.closest('[data-pl]'); if(!b) return; e.stopPropagation(); const k=b.dataset.pl, w=b.closest('.kPlayWrap'), mineB=w&&w.querySelector('.kPlayMine');
  if(k==='mine'){ if(mineB){ mineB.hidden=!mineB.hidden; if(!mineB.hidden) mine(mineB); } return; }
  if(k==='play'){ if(mineB) mineB.hidden=true; try{ KGSIMPLE.hide(); }catch(_){ } try{ GAMES.start(b.dataset.id); }catch(_){ } return; }
  if(k==='sign'){ try{ KACCT.open(); }catch(_){ say('Sign-in is still loading.'); } return; }
  if(k==='disc'){ try{ KAGE.review(); }catch(_){ } return; }
  if(k==='post'){ const id=curId(); if(!id) return say('Open a game first.'); const nm=nameOf(id), bs=Math.max(bestLocal(id),+(accRec().best[id]||0));
   const text=bs>0?'🎮 My best in '+nm+': '+bs.toLocaleString()+' points. Can you beat it? 🕹 Omni-Galaxy Games':'🎮 I am playing '+nm+' in Omni-Galaxy Games 🕹';
   flush(true); KACCT.postText(text,'games').then(ok=>say(ok?'📣 Posted to your page: '+text:'Sign in to post to your page.')); } }
 function mkWrap(sfx){ const w=document.createElement('div'); w.className='kPlayWrap'; w.id='kPlayWrap'+sfx;
  w.innerHTML='<div class="kPlayAs" id="kPlayAs'+sfx+'"></div><p class="kPlayChips">🪙 <b>Play chips only.</b> Casino, poker and card games use play chips: no real money is wagered, paid out or won. 18+. <button type="button" data-pl="disc" data-noul style="min-height:30px;padding:0 8px;border-radius:8px;font:700 12px system-ui;background:transparent;color:#9fe8ff;border:1px solid rgba(159,232,255,.45);cursor:pointer">Read the disclosure</button></p><div class="kPlayMine" hidden></div>';
  w.addEventListener('click',onClick); w.querySelector('.kPlayAs').innerHTML=barHTML(); return w; }
 /* the Games screen: above the game's title */
 function mount(){ const d=$('gamesDock'); if(!d) return; const t=$('gmTitle'); if(!t||$('kPlayWrap')) return; d.insertBefore(mkWrap(''),t);
  new MutationObserver(()=>started(curId())).observe(t,{childList:true,characterData:true,subtree:true}); if(t.textContent) started(curId()); }
 /* the simple game picker repaints itself: the bar goes back under its heading each time */
 function mountPick(){ const g=$('gsPick'); if(!g||g.__kpl) return; g.__kpl=1; const put=()=>{ if(g.querySelector('#kPlayWrapP')) return; const w=mkWrap('P'); const h2=g.querySelector('h2'); if(h2&&h2.parentNode) h2.insertAdjacentElement('afterend',w); else g.insertBefore(w,g.firstChild); };
  put(); new MutationObserver(put).observe(g,{childList:true,subtree:true}); }
 const tm=setInterval(()=>{ mount(); mountPick(); if($('kPlayWrap')&&$('gsPick')&&$('gsPick').__kpl) clearInterval(tm); },800);
 window.KPLAY={rec,paint,flush:()=>flush(true),started};
})();
