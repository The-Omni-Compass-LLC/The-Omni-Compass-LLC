(()=>{ /* 👥 MEMBERS & ZODIAC COMMUNITIES (v271).
   EVERY MEMBER IN A COMMUNITY: every account saved in the app belongs to the community of its sun sign, from the birthday on the
   page (tropical dates, as in LuvMyZodiac). The birthday is now required to create or save an account; a member who has not given
   one yet is listed under 🎂 Birthday needed and asked to add it. A private page is still listed (picture, name, @handle, sign,
   🔒) but its bio and posts stay hidden, as other social platforms do.
   👥 MEMBERS: everyone, grouped by the twelve signs, with search.
   ♈ COMMUNITIES: twelve community forums, one per sign. Each lists its members and holds its own forum of many topics, each topic
   with its replies. Everyone can read; the members of that sign start topics and reply. The topics live in each author's own
   forum record, the same as the 💬 Forums page, where the twelve communities also appear.
   👋 REQUESTS: a member request (a friend request) is sent from any member card. The other member sees it under 👋 Requests here
   and in their page's tabs, with ✅ Accept, ✖ Deny and ⛔ Block; a toast tells them when a new one arrives. Accepting connects
   the two: each follows the other. A request can be cancelled; a connection can be removed; ⛔ Block hides both from each other.
   ➕ Follow stays one-way and instant, for following someone's public posts without a request.
   Each member writes only their own records: a request lives in the sender's record until the other accepts in theirs. */
 const $=id=>document.getElementById(id); const say=m=>{ try{ toast(m); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const SIGNS=[['aries','♈','Aries','21 Mar – 19 Apr','Fire','Cardinal',[3,21]],['taurus','♉','Taurus','20 Apr – 20 May','Earth','Fixed',[4,20]],['gemini','♊','Gemini','21 May – 20 Jun','Air','Mutable',[5,21]],['cancer','♋','Cancer','21 Jun – 22 Jul','Water','Cardinal',[6,21]],['leo','♌','Leo','23 Jul – 22 Aug','Fire','Fixed',[7,23]],['virgo','♍','Virgo','23 Aug – 22 Sep','Earth','Mutable',[8,23]],['libra','♎','Libra','23 Sep – 22 Oct','Air','Cardinal',[9,23]],['scorpio','♏','Scorpio','23 Oct – 21 Nov','Water','Fixed',[10,23]],['sagittarius','♐','Sagittarius','22 Nov – 21 Dec','Fire','Mutable',[11,22]],['capricorn','♑','Capricorn','22 Dec – 19 Jan','Earth','Cardinal',[12,22]],['aquarius','♒','Aquarius','20 Jan – 18 Feb','Air','Fixed',[1,20]],['pisces','♓','Pisces','19 Feb – 20 Mar','Water','Mutable',[2,19]]];
 const ELC={Fire:'#ff7a45',Earth:'#7bc96f',Air:'#7fd7ff',Water:'#6f8bff'}; const SG=k=>SIGNS.find(s=>s[0]===k);
 function signOf(birth){ const m=String(birth||'').match(/(\d{1,2})-(\d{1,2})$/); if(!m) return null; const mo=+m[1], d=+m[2]; if(!(mo>=1&&mo<=12&&d>=1&&d<=31)) return null; const v=mo*100+d;
  const S=[...SIGNS].sort((a,b)=>(a[6][0]*100+a[6][1])-(b[6][0]*100+b[6][1])); let pick=S[S.length-1]; for(const s of S){ if(v>=s[6][0]*100+s[6][1]) pick=s; } return pick[0]; }
 /* ---------- data: every member and every member's record, live ---------- */
 let db=null, state='boot', people={}, walls={}, subd=false, tab='members', sign=null, topic=null, newTopic=false, q='', tryBirth={m:'',d:''}, lastIn=-1;
 async function connect(){ if(subd) return; try{ if(!window.claude||!claude.use){ state='none'; return; } db=await claude.use('db').catch(()=>null); if(!db){ state='none'; paint(); return; } subd=true;
   db.collection('people').limit(500).onSnapshot(s=>{ people={}; s.docs.forEach(x=>{ people[x.id]=x.data()||{}; }); state='ok'; changed(); },()=>{ state='err'; paint(); });
   db.collection('wall').limit(500).onSnapshot(s=>{ walls={}; s.docs.forEach(x=>{ walls[x.id]=x.data()||{}; }); changed(); },()=>{}); }catch(_){ state='err'; } }
 const me=()=>{ try{ return KACCT.signedIn?KACCT.uid:null; }catch(_){ return null; } };
 const myP=()=>{ try{ return (KACCT.signedIn&&KACCT.account)||{}; }catch(_){ return {}; } };
 const myW=()=>{ const u=me(); try{ return Object.assign({},walls[u]||{},KACCT.wall||{}); }catch(_){ return walls[u]||{}; } };
 const arr=v=>Array.isArray(v)?v:[];
 const blockedEither=id=>{ const u=me(); return arr(myW().blocked).includes(id)||arr((walls[id]||{}).blocked).includes(u); };
 const reqOutOf=id=>arr((walls[id]||{}).reqOut).map(r=>r&&r.to);
 function rel(id){ const u=me(); if(!u) return 'guest'; if(id===u) return 'me'; if(blockedEither(id)) return 'blocked'; const mf=arr(myP().friends), tf=arr((people[id]||{}).friends);
  if(mf.includes(id)&&tf.includes(u)) return 'connected'; if(tf.includes(u)&&arr(myW().reqOut).some(r=>r&&r.to===id)) return 'connected';
  if(mf.includes(id)) return 'accepted'; if(arr(myW().reqOut).some(r=>r&&r.to===id)) return 'requested';
  if(reqOutOf(id).includes(u)&&!arr(myW().reqDeny).includes(id)) return 'incoming'; return 'none'; }
 const incoming=()=>{ const u=me(); if(!u) return []; return Object.keys(people).filter(id=>id!==u&&rel(id)==='incoming'); };
 const following=id=>arr(myP().following).includes(id);
 /* when the other member has accepted, finish the connection on this side: follow back, close the request */
 let syncBusy=false;
 async function autoConnect(){ const u=me(); if(!u||syncBusy) return; const done=Object.keys(people).filter(id=>id!==u&&arr((people[id]||{}).friends).includes(u)&&arr(myW().reqOut).some(r=>r&&r.to===id)&&!arr(myP().friends).includes(id)); if(!done.length) return; syncBusy=true;
  try{ const P=myP(); await KACCT.writeMe({friends:[...new Set(arr(P.friends).concat(done))],following:[...new Set(arr(P.following).concat(done))]}); await KACCT.writeWall({reqOut:arr(myW().reqOut).filter(r=>!(r&&done.includes(r.to)))}); done.forEach(id=>say('✅ You and @'+((people[id]||{}).handle||'a member')+' are connected.')); }catch(_){ } syncBusy=false; }
 function changed(){ autoConnect(); const n=incoming().length; if(lastIn>=0&&n>lastIn){ const id=incoming().find(Boolean); say('👋 New member request'+(id?' from @'+((people[id]||{}).handle||'a member'):'')+'. Open 👥 Members → 👋 Requests.'); } else if(lastIn<0&&n>0) say('👋 You have '+n+' member request'+(n===1?'':'s')+'.'); lastIn=n; tabBadge(); if(isOpen()) paint(); }
 /* ---------- actions ---------- */
 async function act(k,id){ const u=me(); if(!u){ say('Sign in to send member requests and follow.'); return; } const P=myP(), W=myW(); let ok=true;
  try{ if(k==='req'){ ok=await KACCT.writeWall({reqOut:arr(W.reqOut).filter(r=>r&&r.to!==id).concat([{to:id,at:Date.now()}]).slice(-200)}); if(ok) say('👋 Member request sent to @'+((people[id]||{}).handle||'')+'.'); }
   else if(k==='cancel'){ ok=await KACCT.writeWall({reqOut:arr(W.reqOut).filter(r=>r&&r.to!==id)}); if(ok) say('Request cancelled.'); }
   else if(k==='accept'){ ok=await KACCT.writeMe({friends:[...new Set(arr(P.friends).concat([id]))],following:[...new Set(arr(P.following).concat([id]))]}); if(ok&&arr(W.reqDeny).includes(id)) await KACCT.writeWall({reqDeny:arr(W.reqDeny).filter(x=>x!==id)}); if(ok) say('✅ Accepted: you and @'+((people[id]||{}).handle||'')+' now follow each other.'); }
   else if(k==='deny'){ ok=await KACCT.writeWall({reqDeny:[...new Set(arr(W.reqDeny).concat([id]))]}); if(ok) say('Request denied.'); }
   else if(k==='block'){ ok=await KACCT.writeWall({blocked:[...new Set(arr(W.blocked).concat([id]))],reqOut:arr(W.reqOut).filter(r=>r&&r.to!==id)}); if(ok) await KACCT.writeMe({friends:arr(P.friends).filter(x=>x!==id),following:arr(P.following).filter(x=>x!==id)}); if(ok) say('⛔ Blocked: neither of you sees the other.'); }
   else if(k==='unblock'){ ok=await KACCT.writeWall({blocked:arr(W.blocked).filter(x=>x!==id)}); if(ok) say('Unblocked.'); }
   else if(k==='remove'){ ok=await KACCT.writeMe({friends:arr(P.friends).filter(x=>x!==id),following:arr(P.following).filter(x=>x!==id)}); if(ok) say('Connection removed.'); }
   else if(k==='follow'){ ok=await KACCT.writeMe({following:[...new Set(arr(P.following).concat([id]))]}); if(ok) say('➕ Following @'+((people[id]||{}).handle||'')+'.'); }
   else if(k==='unfollow'){ ok=await KACCT.writeMe({following:arr(P.following).filter(x=>x!==id)}); if(ok) say('Unfollowed.'); } }catch(_){ ok=false; }
  if(!ok) say('That did not save. Your Claude access may let you view the app but not save in it.'); setTimeout(paint,300); }
 /* ---------- the page ---------- */
 const css=document.createElement('style'); css.textContent=`
#kZodComm{position:fixed;inset:0;right:var(--kRailW,58px);z-index:9660;overflow-y:auto;background:radial-gradient(ellipse at 50% 0%,#2a1450 0%,#120c33 50%,#05061a 100%);color:#f2efff;font:15px/1.55 system-ui,sans-serif;padding:calc(12px + env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-left,0px)) 48px}
#kZodComm[hidden]{display:none!important}
#kZodComm .zcIn{max-width:1150px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
#kZodComm .zcTop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#kZodComm h2{margin:0;font:900 clamp(22px,4.5vw,30px)/1.1 system-ui,sans-serif;color:#ffd36b}
#kZodComm h3{margin:6px 0 4px;font:900 18px system-ui,sans-serif}
#kZodComm button{min-height:40px;padding:0 12px;border-radius:12px;font:800 14px system-ui,sans-serif;background:#1c1550;color:#fff;border:1px solid #ffd36b66;cursor:pointer}
#kZodComm button.on,#kZodComm button.pri{background:#ffd36b;color:#1a1033}
#kZodComm button.ok{background:#2bb673;border-color:#2bb673;color:#04130a}
#kZodComm button.no{background:#3a1430;border-color:#ff6b9a88}
#kZodComm .zcRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#kZodComm .zcNote{font-size:13.5px;opacity:.86}
#kZodComm .zcBox{background:rgba(0,0,0,.3);border:1px solid #ffd36b55;border-radius:16px;padding:12px 14px}
#kZodComm input[type=search],#kZodComm input[type=text],#kZodComm textarea,#kZodComm select{min-height:44px;border-radius:12px;padding:0 12px;font:16px system-ui,sans-serif;background:#0d0b2e;color:#fff;border:1px solid #ffd36b88;box-sizing:border-box}
#kZodComm input[type=search],#kZodComm input[type=text],#kZodComm textarea{width:100%}
#kZodComm textarea{min-height:96px;padding:10px 12px}
#kZodComm .zcGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:10px}
#kZodComm .zcCol{background:linear-gradient(170deg,rgba(40,26,96,.92),rgba(10,8,30,.95));border:1px solid #ffffff22;border-top:4px solid var(--el);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:6px;min-width:0}
#kZodComm .zcCol .g{font-size:40px;line-height:1}
#kZodComm .zcCol b{font:900 20px system-ui,sans-serif}
#kZodComm .meta{font-size:13px;color:#d8d2ff}
#kZodComm .faces{display:flex;gap:4px;flex-wrap:wrap;min-height:34px}
#kZodComm .face{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#241c5e;border:2px solid var(--el,#ffd36b);overflow:hidden;font-size:17px;flex:0 0 auto}
#kZodComm .face img{width:100%;height:100%;object-fit:cover}
#kZodComm .zcMem{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px}
#kZodComm .mem{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.05);border:1px solid #ffffff1f;border-left:4px solid var(--el,#ffd36b);border-radius:14px;padding:10px;min-width:0}
#kZodComm .mem .face{width:46px;height:46px;font-size:24px}
#kZodComm .mem .t{min-width:0;flex:1}
#kZodComm .mem .n{font-weight:800;overflow-wrap:anywhere}
#kZodComm .mem .h{font-size:13px;color:#cfc8ff}
#kZodComm .grpH{display:flex;align-items:center;gap:8px;margin:12px 0 6px;padding-bottom:4px;border-bottom:2px solid var(--el,#ffd36b55)}
#kZodComm .grpH .g{font-size:26px}
#kZodComm .topic,#kZodComm .reply{background:rgba(255,255,255,.05);border-left:3px solid var(--el,#ffd36b);border-radius:4px 12px 12px 4px;padding:10px 12px;overflow-wrap:anywhere}
#kZodComm .topic{cursor:pointer}
#kZodComm .topic b{font-size:16px}
#kZodComm .badge{display:inline-block;min-width:20px;padding:0 6px;border-radius:999px;background:#ff3d71;color:#fff;font:900 12px/20px system-ui,sans-serif;text-align:center;margin-left:4px}`;
 document.head.appendChild(css);
 const isOpen=()=>{ const d=$('kZodComm'); return !!(d&&!d.hidden); };
 function box(){ let d=$('kZodComm'); if(d) return d; d=document.createElement('div'); d.id='kZodComm'; d.hidden=true; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Members and zodiac communities'); document.body.appendChild(d);
  d.addEventListener('click',onClick); d.addEventListener('input',e=>{ if(e.target.id==='zcQ'){ q=e.target.value; paintBody(); } }); d.addEventListener('change',e=>{ if(e.target.dataset.zb){ tryBirth[e.target.dataset.zb]=e.target.value; paint(); } }); return d; }
 const av=P=>P.photo&&/^https:\/\//.test(P.photo)?'<img src="'+esc(P.photo)+'" alt="">':esc(P.av||'🙂');
 const nm=id=>{ const P=people[id]||{}; return {name:P.name||P.handle||'Member',handle:P.handle||'',av:av(P),pub:P.pub!==false,sign:signOf(P.birth)}; };
 const visible=id=>!blockedEither(id);
 const allIds=()=>Object.keys(people).filter(visible);
 const inSign=k=>allIds().filter(id=>signOf(people[id].birth)===k).sort((a,b)=>nm(a).name.localeCompare(nm(b).name));
 const noBirth=()=>allIds().filter(id=>!signOf(people[id].birth));
 function actions(id){ const r=rel(id); if(r==='me') return '<span class="zcNote">This is you</span>'; if(r==='guest') return '';
  let h=''; if(r==='none') h+='<button type="button" class="pri" data-zc="act" data-k="req" data-id="'+esc(id)+'" data-noul>👋 Member request</button>';
  if(r==='requested') h+='<button type="button" data-zc="act" data-k="cancel" data-id="'+esc(id)+'" data-noul>⏳ Requested · cancel</button>';
  if(r==='incoming') h+='<button type="button" class="ok" data-zc="act" data-k="accept" data-id="'+esc(id)+'" data-noul>✅ Accept</button><button type="button" class="no" data-zc="act" data-k="deny" data-id="'+esc(id)+'" data-noul>✖ Deny</button>';
  if(r==='connected') h+='<span class="zcNote">✅ Connected</span><button type="button" data-zc="act" data-k="remove" data-id="'+esc(id)+'" data-noul>Remove</button>';
  if(r==='accepted') h+='<span class="zcNote">✅ Accepted · waiting for them to sync</span>';
  if(r!=='connected') h+=following(id)?'<button type="button" data-zc="act" data-k="unfollow" data-id="'+esc(id)+'" data-noul>✔ Following</button>':'<button type="button" data-zc="act" data-k="follow" data-id="'+esc(id)+'" data-noul>➕ Follow</button>';
  h+='<button type="button" class="no" data-zc="act" data-k="block" data-id="'+esc(id)+'" data-noul>⛔ Block</button>'; return h; }
 function memHTML(id){ const P=people[id]||{}, n=nm(id), s=SG(n.sign); return '<div class="mem" style="--el:'+(s?ELC[s[4]]:'#ffd36b')+'"><span class="face">'+n.av+'</span><div class="t"><div class="n">'+esc(n.name)+(s?' <span title="'+s[2]+'">'+s[1]+'</span>':' 🎂')+(n.pub?'':' 🔒')+'</div><div class="h">@'+esc(n.handle)+(s?' · '+s[2]+' community':' · birthday not given yet')+'</div>'+(n.pub&&P.bio?'<div class="zcNote">'+esc(String(P.bio).slice(0,140))+'</div>':(n.pub?'':'<div class="zcNote">Private page</div>'))+'<div class="zcRow" style="margin-top:6px"><button type="button" data-zc="page" data-id="'+esc(id)+'" data-noul>👤 Page</button>'+actions(id)+'</div></div></div>'; }
 function topHTML(){ const u=me(), n=incoming().length; let g=''; try{ g=KGUEST.mode; }catch(_){ }
  let h='<div class="zcTop"><h2>👥 Members & Zodiac Communities</h2><div class="zcRow"><button type="button" data-zc="lmz" data-noul>♈ LuvMyZodiac</button><button type="button" data-zc="x" data-noul>✕ Close</button></div></div>';
  h+='<div class="zcRow" role="tablist"><button type="button" data-zc="tab" data-v="members" class="'+(tab==='members'?'on':'')+'" data-noul>👥 Members '+(state==='ok'?allIds().length:'')+'</button><button type="button" data-zc="tab" data-v="communities" class="'+(tab==='communities'?'on':'')+'" data-noul>♈ 12 Communities</button><button type="button" data-zc="tab" data-v="requests" class="'+(tab==='requests'?'on':'')+'" data-noul>👋 Requests'+(n?'<span class="badge">'+n+'</span>':'')+'</button></div>';
  const WL=u=>'<a href="https://www.omni-galaxy.com'+u[0]+'" target="_blank" rel="noopener" style="color:#ffd36b;font-weight:800;white-space:nowrap">'+u[1]+' ↗</a>'; h+='<div class="zcBox">🌐 <b>Members who signed up on www.omni-galaxy.com</b> are in the website’s community, which keeps its own member list, forums and requests. Open it: '+[['/social','Members'],['/zodiac-communities','Zodiac communities'],['/forums','Forums'],['/profile','My requests & profile']].map(WL).join(' · ')+'</div>';
  if(state==='none') h+='<div class="zcBox">Sign in to Claude to see the members, or join the members’ community on the website: <a href="https://www.omni-galaxy.com/social" target="_blank" rel="noopener" style="color:#ffd36b;font-weight:800">www.omni-galaxy.com ↗</a></div>';
  else if(g==='view') h+='<div class="zcBox">👋 You can see every member and community. To be a member here, with requests and your own page, make your member profile on the website: <a href="https://www.omni-galaxy.com/signup" target="_blank" rel="noopener" style="color:#ffd36b;font-weight:800">Make my member profile ↗</a></div>';
  else if(u&&!signOf(myP().birth)) h+='<div class="zcBox">🎂 <b>Add your birthday</b> to join your zodiac community: every member belongs to the community of their sign (only the month and day show). <button type="button" class="pri" data-zc="bday" data-noul>🎂 Add my birthday</button></div>';
  else if(!u&&state==='ok') h+='<div class="zcBox">Sign in on your 👤 page to send member requests, follow and post in your community’s forum.</div>';
  return h; }
 function paint(){ const d=$('kZodComm'); if(!d||d.hidden) return; d.innerHTML='<div class="zcIn">'+topHTML()+'<div class="zcBody"></div></div>'; paintBody(); }
 function paintBody(){ const d=$('kZodComm'); const g=d&&d.querySelector('.zcBody'); if(!g) return; if(state==='boot'){ g.innerHTML='<p>Loading the members…</p>'; return; }
  if(tab==='members'){ let h='<input type="search" id="zcQ" placeholder="Search every member by name or @handle" aria-label="Search members" value="'+esc(q)+'">';
   const t=q.trim().toLowerCase().replace(/^@/,''); const match=id=>!t||nm(id).name.toLowerCase().includes(t)||nm(id).handle.toLowerCase().includes(t);
   h+='<p class="zcNote">'+allIds().length+' member'+(allIds().length===1?'':'s')+' · every member is in the community of their sign.</p>';
   SIGNS.forEach(s=>{ const L=inSign(s[0]).filter(match); if(t&&!L.length) return; h+='<div class="grpH" style="--el:'+ELC[s[4]]+'"><span class="g">'+s[1]+'</span><b>'+s[2]+'</b><span class="zcNote">'+s[3]+' · '+L.length+' member'+(L.length===1?'':'s')+'</span><button type="button" data-zc="open" data-v="'+s[0]+'" data-noul>Community & forum →</button></div><div class="zcMem">'+(L.map(memHTML).join('')||'<p class="zcNote">No '+s[2]+' members yet.</p>')+'</div>'; });
   const NB=noBirth().filter(match); if(NB.length) h+='<div class="grpH"><span class="g">🎂</span><b>Birthday needed</b><span class="zcNote">'+NB.length+' member'+(NB.length===1?'':'s')+' will join their community once they add a birthday</span></div><div class="zcMem">'+NB.map(memHTML).join('')+'</div>';
   g.innerHTML=h; const inp=g.querySelector('#zcQ'); if(inp&&document.activeElement!==inp&&q) { inp.focus(); inp.setSelectionRange(q.length,q.length); } return; }
  if(tab==='requests'){ const u=me(); if(!u){ g.innerHTML='<div class="zcBox">Sign in on your 👤 page to see and send member requests.</div>'; return; }
   const IN=incoming(), OUT=arr(myW().reqOut).map(r=>r&&r.to).filter(id=>people[id]&&rel(id)==='requested'), CON=allIds().filter(id=>rel(id)==='connected'), BL=arr(myW().blocked).filter(id=>people[id]);
   g.innerHTML='<h3>👋 Requests to you ('+IN.length+')</h3><div class="zcMem">'+(IN.map(memHTML).join('')||'<p class="zcNote">No requests right now.</p>')+'</div>'+
    '<h3>⏳ Requests you sent ('+OUT.length+')</h3><div class="zcMem">'+(OUT.map(memHTML).join('')||'<p class="zcNote">None waiting.</p>')+'</div>'+
    '<h3>✅ Connected ('+CON.length+')</h3><div class="zcMem">'+(CON.map(memHTML).join('')||'<p class="zcNote">Send a member request from 👥 Members to connect.</p>')+'</div>'+
    (BL.length?'<h3>⛔ Blocked ('+BL.length+')</h3><div class="zcMem">'+BL.map(id=>'<div class="mem"><span class="face">'+nm(id).av+'</span><div class="t"><div class="n">'+esc(nm(id).name)+'</div><div class="zcRow"><button type="button" data-zc="act" data-k="unblock" data-id="'+esc(id)+'" data-noul>Unblock</button></div></div></div>').join('')+'</div>':''); return; }
  /* communities */
  if(!sign){ const ts=tryBirth.m&&tryBirth.d?signOf(tryBirth.m+'-'+tryBirth.d):null; const T=ts&&SG(ts);
   g.innerHTML='<p class="zcNote">Twelve community forums, one for each sign. Everyone can read; the members of a sign start topics and reply in its forum.</p><div class="zcGrid">'+SIGNS.map(s=>{ const M=inSign(s[0]), n=topicsOf(s[0]).length; return '<div class="zcCol" style="--el:'+ELC[s[4]]+'"><span class="g">'+s[1]+'</span><b>'+s[2]+(signOf(myP().birth)===s[0]?' · yours':'')+'</b><span class="meta">'+s[3]+' · '+s[4]+' · '+s[5]+'</span><div class="faces">'+M.slice(0,8).map(id=>'<span class="face" title="'+esc(nm(id).name)+'">'+nm(id).av+'</span>').join('')+(M.length>8?'<span class="zcNote">+'+(M.length-8)+'</span>':'')+'</div><span class="zcNote">'+M.length+' member'+(M.length===1?'':'s')+' · '+n+' topic'+(n===1?'':'s')+'</span><button type="button" data-zc="open" data-v="'+s[0]+'" data-noul>Open the '+s[2]+' community →</button></div>'; }).join('')+'</div>'+
    '<div class="zcBox"><b>🔎 Find a sign by birthday</b> <span class="zcNote">(nothing is saved)</span><div class="zcRow" style="margin-top:6px"><select data-zb="m" data-die="no" aria-label="Month"><option value="">Month</option>'+['January','February','March','April','May','June','July','August','September','October','November','December'].map((x,i)=>'<option value="'+(i+1)+'"'+(String(i+1)===tryBirth.m?' selected':'')+'>'+x+'</option>').join('')+'</select><select data-zb="d" data-die="no" aria-label="Day"><option value="">Day</option>'+Array.from({length:31},(_,i)=>'<option'+(String(i+1)===tryBirth.d?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select>'+(T?'<button type="button" class="pri" data-zc="open" data-v="'+T[0]+'" data-noul>'+T[1]+' '+T[2]+' community →</button>':'')+'</div></div>'; return; }
  const s=SG(sign), M=inSign(sign), mine=me()&&signOf(myP().birth)===sign;
  let h='<div class="zcRow"><button type="button" data-zc="back" data-noul>◀ All 12 communities</button>'+(topic?'<button type="button" data-zc="tback" data-noul>◀ '+s[1]+' '+s[2]+' forum</button>':'')+'</div>';
  h+='<div class="zcBox" style="border-color:'+ELC[s[4]]+'"><span style="font-size:42px">'+s[1]+'</span> <b style="font-size:22px">'+s[2]+' community</b><div class="zcNote">'+s[3]+' · element '+s[4]+' · '+s[5]+' sign · '+M.length+' member'+(M.length===1?'':'s')+(mine?' · you are a member':'')+'</div></div>';
  if(topic){ const T=topicsOf(sign).find(t=>t.by===topic.by&&t.id===topic.id); if(!T){ topic=null; return paintBody(); } const R=repliesTo(T).sort((a,b)=>(a.at||0)-(b.at||0));
   h+='<div class="topic" style="--el:'+ELC[s[4]]+';cursor:default"><b>'+esc(T.t)+'</b><div class="zcNote">'+nm(T.by).av+' @'+esc(nm(T.by).handle)+' · '+new Date(T.at||0).toLocaleString()+'</div><div style="white-space:pre-wrap;margin-top:6px">'+esc(T.b||'')+'</div></div><h3>💬 Replies ('+R.length+')</h3>'+(R.map(r=>'<div class="reply" style="--el:'+ELC[s[4]]+'"><div class="zcNote">'+nm(r.by).av+' @'+esc(nm(r.by).handle)+' · '+new Date(r.at||0).toLocaleString()+'</div><div style="white-space:pre-wrap">'+esc(r.text||'')+'</div></div>').join('')||'<p class="zcNote">No replies yet.</p>')+
    (mine?'<textarea id="zcReply" maxlength="1000" placeholder="Write your reply to the '+s[2]+' community…"></textarea><div class="zcRow"><button type="button" class="pri" data-zc="reply" data-noul>💬 Reply</button></div>':'<p class="zcNote">Only '+s[2]+' members reply here.</p>'); g.innerHTML=h; return; }
  h+='<h3>💬 The '+s[2]+' forum</h3>'+(mine?(newTopic?'<input type="text" id="zcTT" maxlength="120" placeholder="Topic title"><textarea id="zcTB" maxlength="2000" placeholder="What do you want to talk about?"></textarea><div class="zcRow"><button type="button" class="pri" data-zc="post" data-noul>📣 Post the topic</button><button type="button" data-zc="nonew" data-noul>Cancel</button></div>':'<div class="zcRow"><button type="button" class="pri" data-zc="new" data-noul>＋ New topic</button></div>'):'<p class="zcNote">Everyone can read; '+s[2]+' members start topics and reply.</p>');
  const TS=topicsOf(sign).sort((a,b)=>(b.last||b.at||0)-(a.last||a.at||0)); h+=TS.map(t=>'<div class="topic" style="--el:'+ELC[s[4]]+'" data-zc="topic" data-by="'+esc(t.by)+'" data-id="'+esc(t.id)+'"><b>'+esc(t.t)+'</b><div class="zcNote">@'+esc(nm(t.by).handle)+' · '+repliesTo(t).length+' repl'+(repliesTo(t).length===1?'y':'ies')+' · '+new Date(t.last||t.at||0).toLocaleDateString()+'</div></div>').join('')||'<p class="zcNote">No topics yet'+(mine?': start the first one.':'.')+'</p>';
  h+='<h3>👥 Members</h3><div class="zcMem">'+(M.map(memHTML).join('')||'<p class="zcNote">No members yet.</p>')+'</div>'; g.innerHTML=h; }
 function topicsOf(k){ const out=[]; allIds().forEach(id=>{ const f=(walls[id]||{}).forum; arr(f&&f.topics).forEach(t=>{ if(t&&t.c==='z_'+k) out.push(Object.assign({by:id},t)); }); }); out.forEach(t=>{ const R=repliesTo(t); t.last=Math.max(t.at||0,...R.map(r=>r.at||0)); }); return out; }
 function repliesTo(t){ const out=[]; allIds().forEach(id=>{ const f=(walls[id]||{}).forum; arr(f&&f.replies).forEach(r=>{ if(r&&r.to&&r.to.by===t.by&&r.to.id===t.id) out.push(Object.assign({by:id},r)); }); }); return out; }
 async function onClick(e){ const b=e.target.closest('[data-zc]'); if(!b) return; e.stopPropagation(); const k=b.dataset.zc;
  if(k==='x') return close(); if(k==='tab'){ tab=b.dataset.v; sign=null; topic=null; newTopic=false; return paint(); }
  if(k==='open'){ tab='communities'; sign=b.dataset.v; topic=null; newTopic=false; paint(); $('kZodComm').scrollTop=0; return; }
  if(k==='back'){ sign=null; topic=null; return paint(); } if(k==='tback'){ topic=null; return paintBody(); }
  if(k==='topic'){ topic={by:b.dataset.by,id:b.dataset.id}; paintBody(); $('kZodComm').scrollTop=0; return; }
  if(k==='new'){ newTopic=true; paintBody(); const t=$('zcTT'); if(t) t.focus(); return; } if(k==='nonew'){ newTopic=false; return paintBody(); }
  if(k==='post'){ const t=($('zcTT')||{}).value||'', bd=($('zcTB')||{}).value||''; if(t.trim().length<3) return say('Give the topic a title (3 letters or more).'); const ok=await KACCT.forumNew({c:'z_'+sign,t:t.trim(),b:bd.trim()}); if(ok){ newTopic=false; say('📣 Your topic is up in the '+SG(sign)[2]+' community.'); } else say('That did not save. Your Claude access may let you view the app but not save in it.'); setTimeout(paint,400); return; }
  if(k==='reply'){ const t=(($('zcReply')||{}).value||'').trim(); if(!t) return say('Write your reply first.'); const ok=await KACCT.forumReply({to:{by:topic.by,id:topic.id},text:t}); say(ok?'💬 Replied.':'That did not save.'); setTimeout(paintBody,400); return; }
  if(k==='act') return act(b.dataset.k,b.dataset.id);
  if(k==='page'){ const id=b.dataset.id; close(); setTimeout(()=>{ try{ KACCT.openPerson(id); }catch(_){ try{ KACCT.open('people'); }catch(__){ } } },60); return; }
  if(k==='lmz'){ close(); setTimeout(()=>{ try{ KRAIL.goTo('zodDock'); }catch(_){ } },60); return; }
  if(k==='bday'){ close(); setTimeout(()=>{ try{ KACCT.open('set'); setTimeout(()=>{ const ed=document.querySelector('#kAcct [data-ka="edit"]'); if(ed) ed.click(); setTimeout(()=>{ const bi=document.querySelector('#kAcct [data-f="birth"]'); if(bi){ bi.scrollIntoView({block:'center'}); bi.focus(); } },300); },300); }catch(_){ } },60); return; } }
 async function open(v){ const d=box(); try{ LAUNCHPAD.fold(); }catch(_){ } if(v==='requests'||v==='members'||v==='communities'){ tab=v; sign=null; } else if(v&&SG(v)){ tab='communities'; sign=v; } topic=null; d.hidden=false; d.scrollTop=0; paint(); await connect(); paint(); }
 function close(){ const d=$('kZodComm'); if(d) d.hidden=true; }
 document.addEventListener('click',e=>{ if(!isOpen()) return; if(e.target.closest&&e.target.closest('#rDock button,#kdHome,#lpMenu')) close(); },true);
 addEventListener('keydown',e=>{ if(e.key==='Escape'&&isOpen()){ e.preventDefault(); e.stopImmediatePropagation(); close(); } },true);
 /* the requests and members tabs on the person's own page, and the way in from LuvMyZodiac */
 function tabBadge(){ const tabs=document.querySelector('#kAcct .kaTabs'); if(!tabs) return; const n=incoming().length; let b=tabs.querySelector('[data-zcreq]'); if(!b){ b=document.createElement('button'); b.type='button'; b.dataset.zcreq='1'; b.setAttribute('data-noul',''); b.addEventListener('click',e=>{ e.stopPropagation(); e.preventDefault(); try{ KACCT.close(); }catch(_){ } open('requests'); }); tabs.appendChild(b);
   const m=document.createElement('button'); m.type='button'; m.dataset.zcmem='1'; m.setAttribute('data-noul',''); m.textContent='👥 Members by zodiac'; m.addEventListener('click',e=>{ e.stopPropagation(); e.preventDefault(); try{ KACCT.close(); }catch(_){ } open('members'); }); tabs.appendChild(m); }
  const t='👋 Requests'+(n?' ('+n+')':''); if(b.textContent!==t) b.textContent=t; b.style.background=n?'#ff3d71':''; }
 setInterval(()=>{ tabBadge(); const z=$('zodDock'); if(z&&!z.hidden&&!$('zcZodBtn')){ const h=z.querySelector('h2,h3,.ptop'); if(h){ const b=document.createElement('button'); b.type='button'; b.id='zcZodBtn'; b.setAttribute('data-noul',''); b.textContent='👥 Members & Zodiac Communities'; b.style.cssText='margin:6px;min-height:40px;padding:0 12px;border-radius:12px;font:800 14px system-ui,sans-serif'; b.addEventListener('click',e=>{ e.stopPropagation(); open('communities'); }); h.insertAdjacentElement('afterend',b); } } },900);
 /* listen for requests once signed in, so a new one is announced on any screen */
 const w8=setInterval(()=>{ try{ if(KACCT.signedIn){ connect(); clearInterval(w8); } }catch(_){ } },3000);
 (window.KFINDX=window.KFINDX||[]).push(add=>{ add('You','👥','Members & Zodiac Communities: every member by sign, 12 community forums, member requests','Members',()=>open('members')); add('You','👋','Member requests: accept, deny, block','Members',()=>open('requests')); SIGNS.forEach(s=>add('Zodiac Communities',s[1],s[2]+' community and forum','Members',()=>open(s[0]))); });
 const c2=document.createElement('style'); c2.textContent='#kCannonBtn{display:none!important}'; document.head.appendChild(c2);
 window.KZODCOMM={open,close,signOf,SIGNS,rel,incoming};
})();
