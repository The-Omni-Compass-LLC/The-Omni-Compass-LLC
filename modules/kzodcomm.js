(()=>{ /* ♈ ZODIAC COMMUNITIES (v270): the members grouped by their sun sign. Every public page whose owner gave a birthday belongs to
   the community of that sign (tropical sun-sign dates, the same as LuvMyZodiac). Twelve columns, one per sign, each with its glyph,
   dates, element and quality, its member count and faces; open a community to see its members (avatar, name, @handle, bio) and its
   column: the newest public posts by its members. Search finds any member by name or @handle; Find my sign works from a birthday
   typed here (nothing is saved). Anyone who can open the app can look; private pages are never listed. Guests who cannot save are
   pointed to the website, where anyone can make a member page. Astrology here is for fun and community, not science. */
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const SIGNS=[['aries','♈','Aries','21 Mar – 19 Apr','Fire','Cardinal',[3,21]],['taurus','♉','Taurus','20 Apr – 20 May','Earth','Fixed',[4,20]],['gemini','♊','Gemini','21 May – 20 Jun','Air','Mutable',[5,21]],['cancer','♋','Cancer','21 Jun – 22 Jul','Water','Cardinal',[6,21]],['leo','♌','Leo','23 Jul – 22 Aug','Fire','Fixed',[7,23]],['virgo','♍','Virgo','23 Aug – 22 Sep','Earth','Mutable',[8,23]],['libra','♎','Libra','23 Sep – 22 Oct','Air','Cardinal',[9,23]],['scorpio','♏','Scorpio','23 Oct – 21 Nov','Water','Fixed',[10,23]],['sagittarius','♐','Sagittarius','22 Nov – 21 Dec','Fire','Mutable',[11,22]],['capricorn','♑','Capricorn','22 Dec – 19 Jan','Earth','Cardinal',[12,22]],['aquarius','♒','Aquarius','20 Jan – 18 Feb','Air','Fixed',[1,20]],['pisces','♓','Pisces','19 Feb – 20 Mar','Water','Mutable',[2,19]]];
 const ELC={Fire:'#ff7a45',Earth:'#7bc96f',Air:'#7fd7ff',Water:'#6f8bff'};
 function signOf(birth){ const m=String(birth||'').match(/(\d{1,2})-(\d{1,2})$/); if(!m) return null; const mo=+m[1], d=+m[2]; if(!(mo>=1&&mo<=12&&d>=1&&d<=31)) return null; const v=mo*100+d;
  const S=[...SIGNS].sort((a,b)=>(a[6][0]*100+a[6][1])-(b[6][0]*100+b[6][1])); let pick=S[S.length-1]; for(const s of S){ if(v>=s[6][0]*100+s[6][1]) pick=s; } return pick[0]; }
 let db=null, state='boot', people={}, walls={}, view='all', q='', mySign=null, tryBirth={m:'',d:''};
 async function load(){ try{ if(!window.claude||!claude.use){ state='none'; return; } db=await claude.use('db').catch(()=>null); if(!db){ state='none'; return; }
   const [P,W]=await Promise.all([db.collection('people').limit(500).get(),db.collection('wall').limit(500).get().catch(()=>({docs:[]}))]);
   people={}; P.docs.forEach(x=>{ const v=x.data()||{}; if(v.pub===false) return; people[x.id]=v; }); walls={}; W.docs.forEach(x=>{ if(people[x.id]) walls[x.id]=x.data()||{}; }); state='ok';
   try{ const a=KACCT.account; mySign=a&&signOf(a.birth); }catch(_){ } }catch(_){ state='err'; } }
 const members=k=>Object.keys(people).filter(id=>signOf(people[id].birth)===k).map(id=>Object.assign({id},people[id])).sort((a,b)=>String(a.name||a.handle||'').localeCompare(String(b.name||b.handle||'')));
 const nosign=()=>Object.keys(people).filter(id=>!signOf(people[id].birth)).length;
 const av=P=>P.photo&&/^https:\/\//.test(P.photo)?'<img src="'+esc(P.photo)+'" alt="">':esc(P.av||'🙂');
 const css=document.createElement('style'); css.textContent=`
#kZodComm{position:fixed;inset:0;right:var(--kRailW,58px);z-index:9660;overflow-y:auto;background:radial-gradient(ellipse at 50% 0%,#2a1450 0%,#120c33 50%,#05061a 100%);color:#f2efff;font:15px/1.55 system-ui,sans-serif;padding:calc(12px + env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-left,0px)) 48px}
#kZodComm[hidden]{display:none!important}
#kZodComm .zcIn{max-width:1150px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
#kZodComm .zcTop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#kZodComm h2{margin:0;font:900 30px/1.1 system-ui,sans-serif;color:#ffd36b}
#kZodComm button{min-height:42px;padding:0 13px;border-radius:12px;font:800 14px system-ui,sans-serif;background:#1c1550;color:#fff;border:1px solid #ffd36b66;cursor:pointer}
#kZodComm button.on{background:#ffd36b;color:#1a1033}
#kZodComm .zcRow{display:flex;flex-wrap:wrap;gap:6px}
#kZodComm .zcNote{font-size:13.5px;opacity:.85}
#kZodComm .zcBox{background:rgba(0,0,0,.3);border:1px solid #ffd36b55;border-radius:16px;padding:12px 14px}
#kZodComm input[type=search],#kZodComm select{min-height:44px;border-radius:12px;padding:0 12px;font:16px system-ui,sans-serif;background:#0d0b2e;color:#fff;border:1px solid #ffd36b88}
#kZodComm input[type=search]{width:100%;box-sizing:border-box}
#kZodComm .zcGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px}
#kZodComm .zcCol{background:linear-gradient(170deg,rgba(40,26,96,.92),rgba(10,8,30,.95));border:1px solid #ffffff22;border-top:4px solid var(--el);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:6px;min-width:0}
#kZodComm .zcCol .g{font-size:40px;line-height:1}
#kZodComm .zcCol b{font:900 20px system-ui,sans-serif}
#kZodComm .zcCol .meta{font-size:13px;color:#d8d2ff}
#kZodComm .faces{display:flex;gap:4px;flex-wrap:wrap;min-height:34px}
#kZodComm .face{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#241c5e;border:2px solid var(--el,#ffd36b);overflow:hidden;font-size:17px}
#kZodComm .face img{width:100%;height:100%;object-fit:cover}
#kZodComm .zcMem{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:8px}
#kZodComm .mem{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.05);border:1px solid #ffffff1f;border-radius:14px;padding:10px;min-width:0}
#kZodComm .mem .face{width:46px;height:46px;font-size:24px;flex:0 0 46px}
#kZodComm .mem .t{min-width:0;flex:1}
#kZodComm .mem .n{font-weight:800;overflow-wrap:anywhere}
#kZodComm .mem .h{font-size:13px;color:#cfc8ff}
#kZodComm .post{background:rgba(255,255,255,.05);border-left:3px solid var(--el,#ffd36b);border-radius:4px 12px 12px 4px;padding:8px 10px;overflow-wrap:anywhere}
#kZodComm .post small{color:#cfc8ff}`;
 document.head.appendChild(css);
 const isOpen=()=>{ const d=$('kZodComm'); return !!(d&&!d.hidden); };
 function box(){ let d=$('kZodComm'); if(d) return d; d=document.createElement('div'); d.id='kZodComm'; d.hidden=true; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Zodiac Communities'); document.body.appendChild(d);
  d.addEventListener('click',onClick); d.addEventListener('input',e=>{ if(e.target.id==='zcQ'){ q=e.target.value; paintBody(); } }); d.addEventListener('change',e=>{ if(e.target.dataset.zb){ tryBirth[e.target.dataset.zb]=e.target.value; paint(); } }); return d; }
 function guestHTML(){ let g=''; try{ g=KGUEST.mode; }catch(_){ } if(state==='none') return '<div class="zcBox">Sign in to Claude to see the members, or join the members’ community on the website: <a href="https://www.omni-galaxy.com/social" target="_blank" rel="noopener" style="color:#ffd36b;font-weight:800">www.omni-galaxy.com ↗</a></div>';
  if(g==='view') return '<div class="zcBox">👋 You can look at every community. To be listed in one, make your member page on the website: <a href="https://www.omni-galaxy.com/signup" target="_blank" rel="noopener" style="color:#ffd36b;font-weight:800">Make my member profile ↗</a></div>'; return ''; }
 function finder(){ const ts=tryBirth.m&&tryBirth.d?signOf(tryBirth.m+'-'+tryBirth.d):null; const T=ts&&SIGNS.find(s=>s[0]===ts);
  return '<div class="zcBox"><b>🔎 Find a sign by birthday</b> <span class="zcNote">(nothing is saved)</span><div class="zcRow" style="margin-top:6px"><select data-zb="m" data-die="no" aria-label="Month"><option value="">Month</option>'+['January','February','March','April','May','June','July','August','September','October','November','December'].map((n,i)=>'<option value="'+(i+1)+'"'+(String(i+1)===tryBirth.m?' selected':'')+'>'+n+'</option>').join('')+'</select><select data-zb="d" data-die="no" aria-label="Day"><option value="">Day</option>'+Array.from({length:31},(_,i)=>'<option'+(String(i+1)===tryBirth.d?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select>'+(T?'<button type="button" data-zc="sign" data-v="'+T[0]+'" class="on" data-noul>'+T[1]+' '+T[2]+' community →</button>':'')+'</div></div>'; }
 function paint(){ const d=$('kZodComm'); if(!d||d.hidden) return; const tot=Object.keys(people).length;
  d.innerHTML='<div class="zcIn"><div class="zcTop"><h2>♈ Zodiac Communities</h2><div class="zcRow"><button type="button" data-zc="lmz" data-noul>♈ LuvMyZodiac</button><button type="button" data-zc="comm" data-noul>🌍 Community</button><button type="button" data-zc="x" data-noul>✕ Close</button></div></div>'+
   '<p class="zcNote" style="margin:0">Every member with a public page and a birthday belongs to the community of their sun sign. '+(state==='ok'?tot+' member'+(tot===1?'':'s')+' with public pages'+(nosign()?' ('+nosign()+' without a birthday yet)':'')+'.':state==='boot'?'Loading the members…':'')+(mySign?' Your community: '+SIGNS.find(s=>s[0]===mySign)[1]+' '+SIGNS.find(s=>s[0]===mySign)[2]+'.':'')+' For fun and community; astrology is not science.</p>'+guestHTML()+
   '<div class="zcRow" role="tablist"><button type="button" data-zc="sign" data-v="all" class="'+(view==='all'?'on':'')+'" data-noul>🌐 All 12</button>'+SIGNS.map(s=>'<button type="button" data-zc="sign" data-v="'+s[0]+'" class="'+(view===s[0]?'on':'')+'" data-noul>'+s[1]+' '+s[2]+' '+(state==='ok'?members(s[0]).length:'')+'</button>').join('')+'</div>'+
   '<input type="search" id="zcQ" placeholder="Search members in every community by name or @handle" aria-label="Search members" value="'+esc(q)+'"><div class="zcBody"></div>'+finder()+'</div>';
  paintBody(); }
 function memHTML(P){ const s=SIGNS.find(x=>x[0]===signOf(P.birth)); return '<div class="mem" style="--el:'+(s?ELC[s[4]]:'#ffd36b')+'"><span class="face">'+av(P)+'</span><div class="t"><div class="n">'+esc(P.name||P.handle||'Member')+(s?' <span title="'+esc(s[2])+'">'+s[1]+'</span>':'')+'</div><div class="h">@'+esc(P.handle||'')+(P.location?' · '+esc(P.location):'')+'</div>'+(P.bio?'<div class="zcNote">'+esc(String(P.bio).slice(0,140))+'</div>':'')+'<div class="zcRow" style="margin-top:6px"><button type="button" data-zc="page" data-id="'+esc(P.id)+'" data-noul>👤 Open page</button></div></div></div>'; }
 function paintBody(){ const d=$('kZodComm'); const g=d&&d.querySelector('.zcBody'); if(!g) return;
  if(q.trim()){ const t=q.trim().toLowerCase().replace(/^@/,''); const L=Object.keys(people).map(id=>Object.assign({id},people[id])).filter(P=>String(P.name||'').toLowerCase().includes(t)||String(P.handle||'').toLowerCase().includes(t)); g.innerHTML='<div class="zcMem">'+(L.map(memHTML).join('')||'<p>No member matches “'+esc(q)+'”.</p>')+'</div>'; return; }
  if(view==='all'){ g.innerHTML='<div class="zcGrid">'+SIGNS.map(s=>{ const M=state==='ok'?members(s[0]):[]; return '<div class="zcCol" style="--el:'+ELC[s[4]]+'"><span class="g">'+s[1]+'</span><b>'+s[2]+(mySign===s[0]?' · you':'')+'</b><span class="meta">'+s[3]+' · '+s[4]+' · '+s[5]+'</span><div class="faces">'+M.slice(0,8).map(P=>'<span class="face" title="'+esc(P.name||P.handle||'')+'">'+av(P)+'</span>').join('')+(M.length>8?'<span class="zcNote">+'+(M.length-8)+'</span>':'')+'</div><span class="zcNote">'+M.length+' member'+(M.length===1?'':'s')+'</span><button type="button" data-zc="sign" data-v="'+s[0]+'" data-noul>Open the '+s[2]+' community →</button></div>'; }).join('')+'</div>'; return; }
  const s=SIGNS.find(x=>x[0]===view), M=members(view); const posts=[]; M.forEach(P=>{ const w=walls[P.id]; (w&&w.posts||[]).forEach(p=>posts.push({p,P})); }); posts.sort((a,b)=>(b.p.at||0)-(a.p.at||0));
  g.innerHTML='<div class="zcBox" style="--el:'+ELC[s[4]]+';border-color:'+ELC[s[4]]+'"><span style="font-size:44px">'+s[1]+'</span> <b style="font-size:22px">'+s[2]+' community</b><div class="zcNote">'+s[3]+' · element '+s[4]+' · '+s[5]+' sign · '+M.length+' member'+(M.length===1?'':'s')+'</div><div class="zcRow" style="margin-top:6px"><button type="button" data-zc="lmz" data-noul>♈ Read about '+s[2]+' in LuvMyZodiac</button></div></div>'+
   '<h3 style="margin:4px 0">👥 Members</h3><div class="zcMem">'+(M.map(memHTML).join('')||'<p>No members in this community yet. Members join by adding their birthday to their page.</p>')+'</div>'+
   '<h3 style="margin:8px 0 4px">📝 The '+s[2]+' column</h3><div class="zcNote" style="margin-bottom:6px">The newest public posts by '+s[2]+' members.</div>'+(posts.slice(0,30).map(({p,P})=>'<div class="post" style="--el:'+ELC[s[4]]+'"><small>@'+esc(P.handle||'')+' · '+new Date(p.at||0).toLocaleDateString()+'</small><div>'+esc(String(p.text||'').slice(0,500))+'</div></div>').join('')||'<p class="zcNote">No posts yet.</p>'); }
 function onClick(e){ const b=e.target.closest('[data-zc]'); if(!b) return; e.stopPropagation(); const k=b.dataset.zc;
  if(k==='x') return close(); if(k==='sign'){ view=b.dataset.v; q=''; paint(); $('kZodComm').scrollTop=0; return; }
  if(k==='lmz'){ close(); setTimeout(()=>{ try{ KRAIL.goTo('zodDock'); }catch(_){ } },60); return; }
  if(k==='comm'){ close(); setTimeout(()=>{ try{ KACCT.open('people'); }catch(_){ } },60); return; }
  if(k==='page'){ const id=b.dataset.id; close(); setTimeout(()=>{ try{ KACCT.openPerson(id); }catch(_){ try{ KACCT.open('people'); }catch(__){ } } },60); return; } }
 async function open(sign){ const d=box(); try{ LAUNCHPAD.fold(); }catch(_){ } if(sign) view=sign; d.hidden=false; d.scrollTop=0; paint(); await load(); paint(); }
 function close(){ const d=$('kZodComm'); if(d) d.hidden=true; }
 document.addEventListener('click',e=>{ if(!isOpen()) return; if(e.target.closest&&e.target.closest('#rDock button,#kdHome,#lpMenu')) close(); },true);
 addEventListener('keydown',e=>{ if(e.key==='Escape'&&isOpen()){ e.preventDefault(); e.stopImmediatePropagation(); close(); } },true);
 /* the way in: LuvMyZodiac, the Community page's tabs, the find box */
 setInterval(()=>{ const z=$('zodDock'); if(z&&!z.hidden&&!$('zcZodBtn')){ const h=z.querySelector('h2,h3,.ptop'); if(h){ const b=document.createElement('button'); b.type='button'; b.id='zcZodBtn'; b.setAttribute('data-noul',''); b.textContent='👥 Zodiac Communities'; b.style.cssText='margin:6px;min-height:40px;padding:0 12px;border-radius:12px;font:800 14px system-ui,sans-serif'; b.addEventListener('click',e=>{ e.stopPropagation(); open(); }); h.insertAdjacentElement('afterend',b); } }
  const tabs=document.querySelector('#kAcct .kaTabs'); if(tabs&&!tabs.querySelector('[data-zcacct]')){ const b=document.createElement('button'); b.type='button'; b.dataset.zcacct='1'; b.setAttribute('data-noul',''); b.textContent='♈ By zodiac'; b.addEventListener('click',e=>{ e.stopPropagation(); e.preventDefault(); try{ KACCT.close(); }catch(_){ } open(); }); tabs.appendChild(b); } },900);
 (window.KFINDX=window.KFINDX||[]).push(add=>{ add('You','♈','Zodiac Communities: members by sign, each sign’s column','Zodiac Communities',()=>open()); SIGNS.forEach(s=>add('Zodiac Communities',s[1],s[2]+' community','Zodiac Communities',()=>open(s[0]))); });
 /* v270: the floating 💥 Cannon button is retired; the cannon stays in the Menu (💥 Fire the cannon) and inside every game */
 const c2=document.createElement('style'); c2.textContent='#kCannonBtn{display:none!important}'; document.head.appendChild(c2);
 window.KZODCOMM={open,close,signOf,SIGNS};
})();
