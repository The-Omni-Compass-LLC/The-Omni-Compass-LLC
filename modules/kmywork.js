(()=>{ /* 📂 MY WORK (v268): one place for everything a person makes, and where it is kept.
   WHAT IS LISTED: 💾 My library (beats, songs, recorded takes, drawings, videos, files and posts kept on this device), the KAN-IN
   Book Library (every saved book), and the Music Studio's saved pattern slots, newest first, with search and a filter by kind.
   WHERE IT IS KEPT: always on this device (inside this browser). For a person whose Claude access lets them save to the app
   (the owner's team and anyone given edit access), every item is also copied to their own private drawer of the app's database
   (data/users/<their id>/, private even from the app's owner), checked every 30 seconds and whenever something new is saved, so it
   opens on any device they sign in from. Pictures, sounds and videos too large for the drawer go to the app's file store when the
   person may upload there; otherwise they stay on this device. Claude lets people outside the owner's organization view the app but
   not save to it: for them everything stays on their device, and ⬇ Download gives them a real file.
   EACH ITEM: ▶ Open (plays, shows, or opens the book or pattern where it was made), ⬇ Download, 📣 Post to my page, 🌐 Send to my
   Omni-Galaxy website account (downloads the file and opens the website's My Files page to upload it), 🗑 Delete (tap twice). */
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(_){ return false; } };
 const SITE='https://www.omni-galaxy.com/my-files';
 const KINDS={audio:['🎵','Beats, songs & takes'],image:['🖼','Pictures & drawings'],video:['🎬','Videos'],book:['📖','KAN-IN books'],pattern:['🥁','Beat patterns'],post:['📝','Posts & notes'],file:['📄','Files']};
 const ago=t=>{ const s=(Date.now()-t)/1000; return s<60?'just now':s<3600?Math.floor(s/60)+' min ago':s<86400?Math.floor(s/3600)+' h ago':new Date(t).toLocaleDateString(); };
 const extOf=(k,type)=>k==='book'||k==='pattern'?'.json':/wav/.test(type)?'.wav':/webm/.test(type)?'.webm':/mp4/.test(type)?'.mp4':/png/.test(type)?'.png':/jpe?g/.test(type)?'.jpg':/json/.test(type)?'.json':/plain|text/.test(type)?'.txt':'';
 const safeName=s=>String(s||'omni-galaxy').replace(/[\\/:*?"<>|]+/g,'-').slice(0,80);
 /* ---------- the cloud drawer ---------- */
 let db=null, uid=null, cloud='checking', cloudDocs={}, dls=null, assets=null;
 async function connect(){ try{ if(!window.claude||!claude.use){ cloud='none'; return; } const [d,u]=await Promise.all([claude.use('db').catch(()=>null),claude.use('user').catch(()=>null)]); if(!d||!u){ cloud='none'; return; } const id=await u.id().catch(()=>null); if(!id){ cloud='none'; return; } db=d; uid=id;
   let can=null; try{ can=await u.can('data.write'); }catch(_){ }
   if(can===false){ cloud='view'; return; }
   const snap=await db.collection('data/users/'+uid).get(); cloudDocs={}; snap.docs.forEach(x=>{ if(String(x.id).indexOf('w_')===0) cloudDocs[x.id]=x.data()||{}; }); cloud='on'; }catch(e){ cloud=e&&e.code==='invalid_argument'?'view':'none'; } }
 const cref=k=>db.collection('data/users/'+uid).doc('w_'+String(k).replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120));
 /* ---------- gather what is on this device ---------- */
 async function local(){ const L=[]; let inv=[]; try{ inv=await KLIB.list(); }catch(_){ }
  (inv||[]).forEach(x=>{ const k=KINDS[x.kind]?x.kind:'file'; L.push({key:'lib_'+x.id,kind:k,name:x.name||'Untitled',at:x.at||0,src:'lib',ref:x}); });
  (getLS('kanin-library-v1',[])||[]).forEach(b=>L.push({key:'book_'+b.id,kind:'book',name:(b.title||'Untitled book')+(b.ver>1?' · v'+b.ver:''),at:b.at||0,src:'book',ref:b,meta:(b.words||0)+' words'}));
  const P=getLS('kanin-pads',{})||{}; Object.keys(P).forEach(s=>{ const p=P[s]; L.push({key:'pads_'+s,kind:'pattern',name:'Beat pattern · slot '+s+(p&&p.bpm?' · '+p.bpm+' BPM':''),at:p&&p.at||0,src:'pads',ref:{slot:s,p}}); });
  return L; }
 /* ---------- copy to the drawer ---------- */
 const toDataURL=b=>new Promise(r=>{ const f=new FileReader(); f.onload=()=>r(f.result); f.onerror=()=>r(null); f.readAsDataURL(b); });
 async function bodyOf(it){ if(it.src==='book') return {json:JSON.stringify(it.ref)}; if(it.src==='pads') return {json:JSON.stringify(it.ref)};
  const x=it.ref, b=x.blob; const type=b&&b.type||''; if(!b) return {text:String(x.meta&&x.meta.text||'')};
  if(/^text\/|json/.test(type)&&b.size<180000) return {text:await b.text(),mime:type};
  if(/^image\//.test(type)&&b.size<170000){ const u=await toDataURL(b); if(u) return {data:u,mime:type}; }
  try{ assets=assets||await claude.use('assets'); if(assets){ const r=await assets.upload(b); if(r&&r.id) return {assetId:r.id,url:r.url,mime:type}; } }catch(_){ }
  return null; }
 let syncing=false;
 async function sync(quiet){ if(cloud!=='on'||syncing) return 0; syncing=true; let n=0; try{ const L=await local();
   for(const it of L){ const id='w_'+String(it.key).replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120); const have=cloudDocs[id]; if(have&&(have.at||0)>=(it.at||0)&&have.name===it.name) continue;
    const body=await bodyOf(it); if(!body){ continue; } const doc=Object.assign({kind:it.kind,name:String(it.name).slice(0,200),at:it.at||Date.now(),src:it.src,meta:it.meta||''},body);
    if(JSON.stringify(doc).length>240000){ continue; }
    try{ await cref(it.key).set(doc); cloudDocs[id]=doc; n++; }catch(e){ if(e&&e.code==='invalid_argument'&&!n){ cloud='view'; break; } if(e&&e.code==='quota_exceeded'){ if(!quiet) say('Your account drawer is full: delete some old work to keep saving there.'); break; } } }
  }catch(_){ } syncing=false; if(n&&!quiet) say('☁ '+n+' item'+(n===1?'':'s')+' saved to your account.'); paint(); return n; }
 setTimeout(()=>{ if(window.KGOV) KGOV.every(30000,()=>sync(true)); else setInterval(()=>sync(true),30000); },9000); /* v270: paced by the Omni-Compass governor */
 try{ KLIB.on(()=>{ clearTimeout(sync.t); sync.t=setTimeout(()=>sync(true),3000); if(isOpen()) paint(); }); }catch(_){ }
 /* ---------- the panel ---------- */
 const css=document.createElement('style'); css.textContent=`
#kMyWork{position:fixed;inset:0;right:var(--kRailW,58px);z-index:9650;overflow-y:auto;background:radial-gradient(ellipse at 30% 0%,#123047 0%,#0d1233 50%,#06081a 100%);color:#eef3ff;font:15px/1.55 system-ui,sans-serif;padding:calc(12px + env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-left,0px)) 48px}
#kMyWork[hidden]{display:none!important}
#kMyWork .mwIn{max-width:1100px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
#kMyWork .mwTop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#kMyWork h2{margin:0;font:900 30px/1.1 system-ui,sans-serif;color:#7fe3ff}
#kMyWork button,#kMyWork .mwA{min-height:42px;padding:0 13px;border-radius:12px;font:800 14px system-ui,sans-serif;background:#16204d;color:#fff;border:1px solid #7fe3ff66;cursor:pointer;display:inline-flex;align-items:center;gap:4px;text-decoration:none}
#kMyWork button.on{background:#7fe3ff;color:#06102a}
#kMyWork .mwWhere{background:rgba(0,0,0,.3);border:1px solid #7fe3ff55;border-radius:16px;padding:12px 14px}
#kMyWork .mwWhere b{color:#7fe3ff}
#kMyWork .mwRow{display:flex;flex-wrap:wrap;gap:6px}
#kMyWork input[type=search]{width:100%;box-sizing:border-box;min-height:46px;border-radius:12px;padding:0 14px;font:16px system-ui,sans-serif;background:#0a1030;color:#fff;border:1px solid #7fe3ff88}
#kMyWork .mwList{display:flex;flex-direction:column;gap:8px}
#kMyWork .mwItem{background:linear-gradient(160deg,rgba(22,36,80,.9),rgba(8,10,28,.92));border:1px solid #7fe3ff44;border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;min-width:0}
#kMyWork .mwHead{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
#kMyWork .mwHead .ic{font-size:24px}
#kMyWork .mwHead .nm{font-weight:800;flex:1 1 200px;min-width:0;overflow-wrap:anywhere}
#kMyWork .tag{font:700 12px system-ui,sans-serif;padding:2px 8px;border-radius:999px;background:#ffffff14;border:1px solid #ffffff22;white-space:nowrap}
#kMyWork .tag.cl{background:#7fe3ff22;border-color:#7fe3ff77;color:#bff3ff}
#kMyWork .mwPrev{max-width:100%}
#kMyWork .mwPrev img,#kMyWork .mwPrev video{max-width:100%;max-height:340px;border-radius:10px;display:block}
#kMyWork .mwPrev pre{white-space:pre-wrap;max-height:260px;overflow:auto;background:#0006;border-radius:10px;padding:8px;font:13px/1.45 ui-monospace,monospace;margin:0}
#kMyWork .mwNote{font-size:13px;opacity:.85}`;
 document.head.appendChild(css);
 let filter='all', q='', openKey=null, delArm=null, ITEMS=[];
 const isOpen=()=>{ const d=$('kMyWork'); return !!(d&&!d.hidden); };
 function box(){ let d=$('kMyWork'); if(d) return d; d=document.createElement('div'); d.id='kMyWork'; d.hidden=true; d.setAttribute('role','dialog'); d.setAttribute('aria-label','My Work'); document.body.appendChild(d);
  d.addEventListener('click',onClick); d.addEventListener('input',e=>{ if(e.target.id==='mwQ'){ q=e.target.value; paintList(); } }); return d; }
 function whereHTML(){ const c=cloud==='on'?'<b>☁ Saving to your account is ON.</b> Everything here is also kept in your own private drawer of the app (nobody else can read it, the app’s owner included) and opens on any device you sign in from. It is checked every 30 seconds and whenever you save something new.'
   :cloud==='view'?'<b>📱 Saved on this device.</b> Your Claude access lets you use and view the app but not save to it, so your work stays inside this browser. Use ⬇ Download to keep a real copy, or 🌐 Send it to your Omni-Galaxy website account.'
   :cloud==='checking'?'<b>Checking where your work can be saved…</b>':'<b>📱 Saved on this device.</b> Open the app signed in to Claude to also keep your work on your account. Use ⬇ Download to keep a real copy, or 🌐 Send it to your Omni-Galaxy website account.';
  let gv=''; try{ if(window.KGOV&&cloud==='on'){ const p=KGOV.pace(); gv='<br><span class="mwNote">🧭 Omni-Compass governor: device '+KGOV.state()+' · checking about every '+Math.round(30*p)+' s.</span>'; } }catch(_){ }
  return '<div class="mwWhere">'+c+' <span class="mwNote">Clearing this browser or using a private window removes what is only on this device.</span>'+gv+'</div>'; }
 function paint(){ const d=$('kMyWork'); if(!d||d.hidden) return; const counts={}; ITEMS.forEach(x=>{ counts[x.kind]=(counts[x.kind]||0)+1; });
  d.innerHTML='<div class="mwIn"><div class="mwTop"><h2>📂 My Work</h2><div class="mwRow">'+(cloud==='on'?'<button type="button" data-mw="sync" data-noul>☁ Save all to my account now</button>':'')+'<button type="button" data-mw="x" data-noul>✕ Close</button></div></div>'+whereHTML()+
   '<div class="mwRow" role="tablist"><button type="button" data-mw="f" data-v="all" class="'+(filter==='all'?'on':'')+'" data-noul>🌐 All '+ITEMS.length+'</button>'+Object.keys(KINDS).map(k=>'<button type="button" data-mw="f" data-v="'+k+'" class="'+(filter===k?'on':'')+'" data-noul>'+KINDS[k][0]+' '+KINDS[k][1]+' '+(counts[k]||0)+'</button>').join('')+'</div>'+
   '<input type="search" id="mwQ" placeholder="Search my work by name" aria-label="Search my work" value="'+esc(q)+'"><div class="mwList"></div>'+
   '<p class="mwNote">Make more: <button type="button" data-mw="go" data-v="studio" data-noul>🎛 Music Studio</button> <button type="button" data-mw="go" data-v="story" data-noul>📖 Story builder</button> <button type="button" data-mw="go" data-v="easel" data-noul>🎨 The Easel</button> <button type="button" data-mw="go" data-v="arts" data-noul>🖌 Paint & Sound studio</button> <button type="button" data-mw="go" data-v="kara" data-noul>🎤 Karaoke</button></p></div>';
  paintList(); }
 function paintList(){ const d=$('kMyWork'); const g=d&&d.querySelector('.mwList'); if(!g) return; const L=ITEMS.filter(x=>(filter==='all'||x.kind===filter)&&(!q||x.name.toLowerCase().includes(q.toLowerCase())));
  g.innerHTML=L.map(x=>{ const K=KINDS[x.kind]||KINDS.file; const where=(x.here?'<span class="tag">📱 This device</span>':'')+(x.cloud?'<span class="tag cl">☁ My account</span>':'');
   return '<div class="mwItem"><div class="mwHead"><span class="ic">'+K[0]+'</span><span class="nm">'+esc(x.name)+' <span class="mwNote">· '+ago(x.at)+(x.meta?' · '+esc(x.meta):'')+'</span></span>'+where+'</div>'+
    '<div class="mwRow"><button type="button" data-mw="open" data-k="'+esc(x.key)+'" data-noul>'+(openKey===x.key?'■ Close':'▶ Open')+'</button><button type="button" data-mw="dl" data-k="'+esc(x.key)+'" data-noul>⬇ Download</button>'+(x.here&&x.src==='lib'?'<button type="button" data-mw="post" data-k="'+esc(x.key)+'" data-noul>📣 Post to my page</button>':'')+
    '<a class="mwA" data-mw="site" data-k="'+esc(x.key)+'" href="'+SITE+'" target="_blank" rel="noopener">🌐 Send to my website account</a>'+(x.cloud&&!x.here?'<button type="button" data-mw="here" data-k="'+esc(x.key)+'" data-noul>📱 Put on this device</button>':'')+'<button type="button" data-mw="del" data-k="'+esc(x.key)+'" data-noul>'+(delArm===x.key?'🗑 Tap again to delete':'🗑 Delete')+'</button></div>'+
    (openKey===x.key?'<div class="mwPrev" data-prev="'+esc(x.key)+'"></div>':'')+'</div>'; }).join('')||'<p>'+(ITEMS.length?'Nothing matches.':'Nothing saved yet. Make a beat, a story, a song or a drawing and press 💾 Save: it shows up here.')+'</p>';
  if(openKey){ const it=ITEMS.find(x=>x.key===openKey); const p=g.querySelector('.mwPrev'); if(it&&p) preview(it,p); } }
 async function refresh(){ const L=await local(); const M={}; L.forEach(x=>{ x.here=true; M[x.key]=x; });
  Object.keys(cloudDocs).forEach(id=>{ const c=cloudDocs[id]; const key=id.slice(2); const m=M[key]||Object.keys(M).map(k=>M[k]).find(x=>'w_'+String(x.key).replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)===id);
   if(m){ m.cloud=true; m.cdoc=c; } else M[key]={key,kind:c.kind||'file',name:c.name||'Untitled',at:c.at||0,src:c.src||'lib',cloud:true,cdoc:c,meta:c.meta||''}; });
  ITEMS=Object.keys(M).map(k=>M[k]).sort((a,b)=>(b.at||0)-(a.at||0)); paint(); }
 async function blobOf(it){ if(it.here&&it.src==='lib'&&it.ref.blob) return it.ref.blob; if(it.here&&(it.src==='book'||it.src==='pads')) return new Blob([JSON.stringify(it.ref,null,1)],{type:'application/json'});
  const c=it.cdoc||{}; if(c.json) return new Blob([c.json],{type:'application/json'}); if(c.text!=null) return new Blob([c.text],{type:c.mime||'text/plain'});
  if(c.data){ const m=String(c.data).match(/^data:([^;,]+);base64,(.*)$/); if(m){ const bin=atob(m[2]), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return new Blob([u],{type:m[1]}); } } if(c.assetId){ const r=await fetch('/_blob/'+c.assetId); return r.blob(); } if(it.ref&&it.ref.meta&&it.ref.meta.text) return new Blob([it.ref.meta.text],{type:'text/plain'}); return null; }
 async function preview(it,p){ try{ if(it.src==='book'){ const b=it.here?it.ref:JSON.parse(it.cdoc.json||'{}'); p.innerHTML='<p class="mwNote">'+esc(b.title||'')+' · '+(b.words||0)+' words · '+(b.landed||0)+' canvases</p><button type="button" data-mw="openbook" data-k="'+esc(it.key)+'" data-noul>📖 Open in the story builder</button>'; return; }
   if(it.src==='pads'){ p.innerHTML='<button type="button" data-mw="openpads" data-k="'+esc(it.key)+'" data-noul>🎛 Load it in the Music Studio</button>'; return; }
   const b=await blobOf(it); if(!b){ p.innerHTML='<p class="mwNote">This item has no file to show.</p>'; return; } const u=URL.createObjectURL(b); const t=b.type||'';
   if(/^audio\//.test(t)||it.kind==='audio') p.innerHTML='<audio controls src="'+u+'" style="width:100%"></audio>'; else if(/^image\//.test(t)) p.innerHTML='<img src="'+u+'" alt="">'; else if(/^video\//.test(t)) p.innerHTML='<video controls src="'+u+'"></video>'; else { const tx=await b.text(); p.innerHTML='<pre></pre>'; p.querySelector('pre').textContent=tx.slice(0,20000); } }catch(_){ p.innerHTML='<p class="mwNote">This item could not be shown here; ⬇ Download it instead.</p>'; } }
 async function download(it){ const b=await blobOf(it); if(!b) return say('This item has no file to download.'); const fn=safeName(it.name)+extOf(it.kind,b.type||'');
  try{ dls=dls||await claude.use('downloads'); if(!dls) throw {code:'unavailable'}; await dls.save({filename:fn,data:b}); say('⬇ Saved '+fn+'.'); return true; }catch(e){ say(e&&e.code==='declined'?'Not saved.':'This view cannot save files.'); return false; } }
 async function onClick(e){ const b=e.target.closest('[data-mw]'); if(!b) return; const k=b.dataset.mw; const it=ITEMS.find(x=>x.key===b.dataset.k);
  if(k!=='site'){ e.preventDefault(); } e.stopPropagation();
  if(k==='x') return close(); if(k==='f'){ filter=b.dataset.v; return paint(); } if(k==='sync'){ say('☁ Saving to your account…'); return sync(false).then(refresh); }
  if(k==='go'){ const v=b.dataset.v; close(); setTimeout(()=>{ try{ if(v==='studio') PADSTUDIO.open(); else if(v==='story') GOHOME(); else if(v==='easel') KEASEL.open(); else if(v==='arts') KARTS.open(); else if(v==='kara') KKARA.open(); }catch(_){ } },60); return; }
  if(!it) return;
  if(k==='open'){ openKey=openKey===it.key?null:it.key; return paintList(); }
  if(k==='dl') return download(it);
  if(k==='site'){ download(it); say('🌐 Your file is downloading and your Omni-Galaxy website account opens in a new tab: upload it on My Files.'); return; }
  if(k==='post'){ try{ await KACCT.postItem(it.ref.id); }catch(_){ say('Sign in to post to your page.'); } return; }
  if(k==='here'){ const c=it.cdoc||{}; if(it.src==='book'&&c.json){ const bk=JSON.parse(c.json); const a=(getLS('kanin-library-v1',[])||[]).filter(x=>x.id!==bk.id); a.unshift(bk); putLS('kanin-library-v1',a); }
   else if(it.src==='pads'&&c.json){ const o=JSON.parse(c.json); const P=getLS('kanin-pads',{})||{}; P[o.slot]=o.p; putLS('kanin-pads',P); }
   else { const bl=await blobOf(it); if(bl){ try{ await KLIB.save({kind:it.kind==='file'||it.kind==='post'?it.kind:it.kind,name:it.name,blob:bl}); }catch(_){ } } }
   say('📱 '+it.name+' is on this device too.'); return refresh(); }
  if(k==='openbook'){ const bk=it.here?it.ref:JSON.parse((it.cdoc||{}).json||'{}'); if(!it.here){ const a=(getLS('kanin-library-v1',[])||[]).filter(x=>x.id!==bk.id); a.unshift(bk); putLS('kanin-library-v1',a); } close(); setTimeout(()=>{ try{ GOHOME(); }catch(_){ } setTimeout(()=>{ try{ if(typeof window.libOpen==='function') window.libOpen(bk.id); else { const el=$('s-lib'); if(el) el.scrollIntoView({block:'start',behavior:'smooth'}); say('Pick “'+(bk.title||'your book')+'” in the Book Library.'); } }catch(_){ } },500); },60); return; }
  if(k==='openpads'){ const o=it.here?it.ref:JSON.parse((it.cdoc||{}).json||'{}'); const P=getLS('kanin-pads',{})||{}; if(!P[o.slot]){ P[o.slot]=o.p; putLS('kanin-pads',P); } close(); setTimeout(()=>{ try{ PADSTUDIO.open(); }catch(_){ } setTimeout(()=>{ const s=$('padSlot'), l=$('padLoad'); if(s&&l){ s.value=String(o.slot); s.dispatchEvent(new Event('change')); l.click(); } },700); },60); return; }
  if(k==='del'){ if(delArm!==it.key){ delArm=it.key; return paintList(); } delArm=null;
   if(it.here){ if(it.src==='lib'){ try{ await KLIB.del(it.ref.id); }catch(_){ } } else if(it.src==='book'){ putLS('kanin-library-v1',(getLS('kanin-library-v1',[])||[]).filter(x=>x.id!==it.ref.id)); } else if(it.src==='pads'){ const P=getLS('kanin-pads',{})||{}; delete P[it.ref.slot]; putLS('kanin-pads',P); } }
   if(it.cloud&&cloud==='on'){ try{ await cref(it.key).delete(); delete cloudDocs['w_'+String(it.key).replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)]; }catch(_){ } }
   say('🗑 Deleted: '+it.name); return refresh(); } }
 let openedAt=0;
 async function open(){ const d=box(); try{ LAUNCHPAD.fold(); }catch(_){ } d.hidden=false; d.scrollTop=0; openedAt=performance.now(); openKey=null; paint(); if(cloud==='checking') await connect(); await refresh(); if(cloud==='on') sync(true).then(refresh); }
 function close(){ const d=$('kMyWork'); if(d) d.hidden=true; openKey=null; }
 document.addEventListener('click',e=>{ if(!isOpen()) return; if(e.target.closest&&e.target.closest('#rDock button,#kdHome,#lpMenu')) close(); },true);
 addEventListener('keydown',e=>{ if(e.key==='Escape'&&isOpen()){ e.preventDefault(); e.stopImmediatePropagation(); close(); } },true);
 /* buttons where work is made and kept */
 setInterval(()=>{ const ps=$('padSave'); if(ps&&!$('mwPadBtn')){ const b=document.createElement('button'); b.type='button'; b.id='mwPadBtn'; b.setAttribute('data-noul',''); b.textContent='📂 My Work'; b.title='Everything you have made, and where it is kept'; b.addEventListener('click',e=>{ e.stopPropagation(); open(); }); ps.insertAdjacentElement('afterend',b); }
  const sl=document.querySelector('#s-lib h3'); if(sl&&!$('mwLibBtn')){ const b=document.createElement('button'); b.type='button'; b.id='mwLibBtn'; b.setAttribute('data-noul',''); b.textContent='📂 My Work'; b.style.cssText='margin-left:8px;min-height:34px;padding:0 10px;border-radius:8px;font:800 13px system-ui,sans-serif'; b.addEventListener('click',e=>{ e.stopPropagation(); open(); }); sl.appendChild(b); }
  const lb=document.querySelector('#kAcct [data-ka="lib"]'); if(lb&&!document.querySelector('#kAcct [data-mwacct]')){ const b=document.createElement('button'); b.type='button'; b.dataset.mwacct='1'; b.setAttribute('data-noul',''); b.textContent='📂 My Work'; b.addEventListener('click',e=>{ e.stopPropagation(); e.preventDefault(); try{ KACCT.close(); }catch(_){ } open(); }); lb.insertAdjacentElement('beforebegin',b); } },1200);
 (window.KFINDX=window.KFINDX||[]).push(add=>{ add('You','📂','My Work: everything I made, where it is kept, open, download, send to the website','My Work',()=>open()); });
 setTimeout(()=>{ connect().then(()=>sync(true)); },8000);
 window.KMYWORK={open,close,sync:()=>sync(false),get cloud(){ return cloud; },items:()=>ITEMS.slice()};
})();
