(()=>{ /* 🔞 AGE CHECK AND DISCLOSURE (v267). Omni-Galaxy is for adults 18 and older, because its casino, poker, slot-style, card, dice and
   game-show games (play chips only) and some 18+ story and comedy settings are for adults. The first visit on a browser shows the
   check before anything else: the date of birth (month, day, year) and the disclosure, with a box to tick. 18 or older: the app opens
   and the answer is kept on this browser; once the person signs in it is kept on their account as “18+ confirmed” with the date it was
   confirmed (never the birth date), so another device signed in to the same account does not ask again. Under 18: a friendly
   “come back when you are 18” page with free learning sites for younger people, and the answer is kept for a day. Where the browser
   keeps nothing (a private window), the check comes up on every visit. The disclosure can be read again any time from Legal & Safety,
   the Menu (🔞 Age & play chips) and the find box. This is a good-faith age check, as social casino sites use; it is not identity
   verification. */
 const K='omni-age18', DAY=864e5; const $=id=>document.getElementById(id);
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const say=m=>{ try{ toast(m); }catch(_){ } };
 const NOTICE='© 2026 The Omni-Compass LLC. All rights reserved. Evaluation and simulation use only. Any commercialization or monetization requires a signed, paid Omni-Compass Enterprise License. All patents, copyrights and trademarks filed in the USA. www.omni-compass.com';
 const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const DISC=[
  ['🔞','Adults only','Omni-Galaxy is for people 18 and older. Some stories, comedy and music settings are marked 18+ and appear only when you choose them.'],
  ['🪙','Play chips only','The casino, poker, slot-style, card, dice and game-show games use play chips. No real money is wagered, paid out or won. Chips cannot be bought, sold, traded or cashed out, have no value outside the app, and nothing in these games is a prize. Doing well here does not mean you will do well at real-money gambling.'],
  ['💛','Play responsibly','If gambling stops being fun for you or someone you know, free and confidential help is a call away in the United States: 1-800-GAMBLER (1-800-426-2537), 24 hours a day.'],
  ['ℹ️','Information, not advice','News, markets, health, legal, recipe, religious and science pages inform and entertain. They are not professional, financial, medical or legal advice.'],
  ['🔐','Your account','Signing in uses the sign-in you opened this page with. Your page, posts and game record are kept on your account. Your 18+ answer is kept on this browser and, once you sign in, on your account as “18+ confirmed” with the date: never your birth date.']];
 const KIDS=[['PBS Kids','https://pbskids.org'],['Khan Academy','https://www.khanacademy.org'],['NASA Space Place','https://spaceplace.nasa.gov'],['StoryWeaver free children’s books','https://storyweaver.org.in'],['Scratch: make games and stories','https://scratch.mit.edu']];
 const css=document.createElement('style'); css.textContent=`
#kAge{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:radial-gradient(ellipse at 50% 0%,#2a1760 0%,#0b0b2a 55%,#03040f 100%);color:#f3f1ff;font:16px/1.55 system-ui,-apple-system,Segoe UI,sans-serif;padding:calc(18px + env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-left,0px)) calc(24px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-right,0px))}
#kAge[hidden]{display:none!important}
#kAge .aIn{max-width:620px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
#kAge .aLogo{font:900 13px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#9fe8ff;text-align:center;margin-top:2vh}
#kAge h1{font:900 clamp(26px,6vw,38px)/1.12 system-ui,sans-serif;margin:0;text-align:center;color:#ffe94a;text-wrap:balance}
#kAge .aSub{text-align:center;margin:0;color:#d9d6ff}
#kAge .aBox{background:rgba(10,12,40,.82);border:1px solid rgba(255,233,74,.45);border-radius:18px;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.45)}
#kAge .aDob{display:grid;grid-template-columns:1.4fr .8fr 1fr;gap:8px}
#kAge label{display:flex;flex-direction:column;gap:4px;font:800 12px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#9fe8ff;min-width:0}
#kAge select{min-height:48px;border-radius:12px;padding:0 10px;font:600 16px system-ui,sans-serif;background:#0a1030;color:#fff;border:1px solid rgba(159,232,255,.55);min-width:0;width:100%}
#kAge .aD{display:flex;gap:10px;align-items:flex-start;margin:8px 0}
#kAge .aD b{display:block;color:#fff}
#kAge .aD span{font-size:14.5px;color:#d9d6ff}
#kAge .aD i{font-style:normal;font-size:22px;line-height:1.2;flex:0 0 28px;text-align:center}
#kAge .aChk{display:flex;flex-direction:row;gap:10px;align-items:flex-start;text-transform:none;letter-spacing:0;font:600 15px/1.45 system-ui,sans-serif;color:#fff;cursor:pointer}
#kAge .aChk input{width:22px;height:22px;flex:0 0 22px;margin-top:1px;accent-color:#ffe94a}
#kAge .aRow{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
#kAge button{min-height:50px;padding:0 22px;border-radius:14px;font:900 16px system-ui,sans-serif;cursor:pointer;border:1px solid rgba(159,232,255,.55);background:#141a4a;color:#fff}
#kAge button.aGo{background:#ffe94a;color:#14163a;border-color:#ffe94a;min-width:220px}
#kAge button.aGo:disabled{opacity:.42;cursor:not-allowed}
#kAge .aMsg{min-height:1.4em;text-align:center;font-weight:700;color:#ffb3c7;margin:0}
#kAge .aTel{font:900 18px ui-monospace,monospace;color:#ffe94a;user-select:all}
#kAge .aKids{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
#kAge .aKids a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;background:#141a4a;border:1px solid rgba(159,232,255,.5);color:#9fe8ff;text-decoration:none;font-weight:800}
#kAge .aFoot{font-size:11.5px;line-height:1.5;color:#a9a6d8;text-align:center;margin:4px 0 0}
@media (max-width:460px){ #kAge .aDob{grid-template-columns:1fr 1fr} #kAge .aDob label:first-child{grid-column:1 / -1} #kAge button.aGo{width:100%} }`;
 document.head.appendChild(css);
 function box(){ let d=$('kAge'); if(!d){ d=document.createElement('div'); d.id='kAge'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); (document.body||document.documentElement).appendChild(d); } d.removeAttribute('style'); d.setAttribute('aria-label','Age check and disclosure'); return d; }
 const discHTML=()=>DISC.map(([i,t,x])=>'<div class="aD"><i aria-hidden="true">'+i+'</i><div><b>'+esc(t)+'</b><span>'+(t==='Play responsibly'?esc(x).replace('1-800-GAMBLER (1-800-426-2537)','<span class="aTel">1-800-GAMBLER</span> (1-800-426-2537)'):esc(x))+'</span></div></div>').join('');
 const ageOn=(y,m,d)=>{ const n=new Date(); let a=n.getFullYear()-y; if(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d)) a--; return a; };
 const valid=(y,m,d)=>{ if(!y||!m||!d) return false; const t=new Date(y,m-1,d); return t.getFullYear()===y&&t.getMonth()===m-1&&t.getDate()===d&&t<=new Date(); };
 let mode=null;
 function gate(){ mode='gate'; const d=box(); d.hidden=false; const Y=new Date().getFullYear();
  d.innerHTML='<div class="aIn"><div class="aLogo">Omni-Galaxy Multi-Media Studios</div><h1>🔞 For adults 18 and older</h1><p class="aSub">Before you enter, tell us your date of birth and read the disclosure below. It takes a few seconds and this browser remembers it.</p>'+
   '<div class="aBox"><div class="aDob"><label>Month<select id="kAgeM" data-die="no" aria-label="Birth month"><option value="">Month</option>'+MONTHS.map((m,i)=>'<option value="'+(i+1)+'">'+m+'</option>').join('')+'</select></label>'+
   '<label>Day<select id="kAgeD" data-die="no" aria-label="Birth day"><option value="">Day</option>'+Array.from({length:31},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select></label>'+
   '<label>Year<select id="kAgeY" data-die="no" aria-label="Birth year"><option value="">Year</option>'+Array.from({length:111},(_,i)=>'<option>'+(Y-i)+'</option>').join('')+'</select></label></div></div>'+
   '<div class="aBox" id="kAgeDisc"><b style="font-size:17px;color:#ffe94a">Disclosure</b>'+discHTML()+'</div>'+
   '<div class="aBox"><label class="aChk"><input type="checkbox" id="kAgeOk"> I am 18 or older, and I have read and accept the disclosure above.</label></div>'+
   '<p class="aMsg" id="kAgeMsg" aria-live="polite"></p><div class="aRow"><button type="button" class="aGo" id="kAgeGo" disabled>Enter Omni-Galaxy</button><button type="button" id="kAgeU18">I am under 18</button></div>'+
   '<p class="aFoot">A good-faith age check, as social casino sites use; it is not identity verification. Your birth date is not stored: this browser keeps only the answer.<br>'+esc(NOTICE)+'</p></div>';
  const chk=()=>{ const y=+$('kAgeY').value, m=+$('kAgeM').value, dd=+$('kAgeD').value; const ok=valid(y,m,dd); const msg=$('kAgeMsg');
   if(y&&m&&dd&&!ok){ msg.textContent='That date does not exist. Check the day and the month.'; } else if(ok&&ageOn(y,m,dd)<18){ msg.textContent=''; } else msg.textContent='';
   $('kAgeGo').disabled=!(ok&&$('kAgeOk').checked); };
  ['kAgeY','kAgeM','kAgeD','kAgeOk'].forEach(id=>$(id).addEventListener('change',chk));
  $('kAgeGo').addEventListener('click',()=>{ const y=+$('kAgeY').value, m=+$('kAgeM').value, dd=+$('kAgeD').value; if(!valid(y,m,dd)) return chk();
   if(ageOn(y,m,dd)<18) return under(); pass('date'); });
  $('kAgeU18').addEventListener('click',under);
  setTimeout(()=>{ try{ $('kAgeM').focus({preventScroll:true}); }catch(_){ } },60); }
 function under(){ mode='under'; putLS(K,{no:1,t:Date.now()}); const d=box(); d.hidden=false;
  d.innerHTML='<div class="aIn"><div class="aLogo">Omni-Galaxy Multi-Media Studios</div><h1>🎂 Come back when you are 18</h1><p class="aSub">Omni-Galaxy is for adults, so it stays closed for now. Thank you for telling the truth. This browser remembers the answer for a day.</p>'+
   '<div class="aBox"><b style="color:#ffe94a">Free places to learn, read and make things in the meantime</b><div class="aKids" style="margin-top:10px">'+KIDS.map(([n,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+esc(n)+' ↗</a>').join('')+'</div></div>'+
   '<p class="aFoot">'+esc(NOTICE)+'</p></div>'; }
 function pass(how){ const rec={ok:1,t:Date.now(),how:how||'date'}; putLS(K,rec); const d=$('kAge'); if(d){ d.hidden=true; d.innerHTML=''; } mode=null; window.KAGE0&&(KAGE0.need=false);
  try{ dispatchEvent(new CustomEvent('kanin',{detail:'age-ok'})); }catch(_){ } if(how!=='account') say('✅ Welcome to Omni-Galaxy. Casino and card games use play chips only.'); syncAcct(); }
 /* the account: 18+ confirmed there opens the app on any device; confirmed here, it is written there once the person is signed in */
 function syncAcct(){ try{ if(!window.KACCT||!KACCT.signedIn) return; const a=KACCT.account||{}, p=a.play||{}; const loc=getLS(K,null);
   if(p.adult&&!(loc&&loc.ok)){ putLS(K,{ok:1,t:Date.now(),how:'account'}); if(mode) { pass('account'); say('✅ 18+ confirmed on your account.'); } return; }
   if(loc&&loc.ok&&!p.adult&&!syncAcct.busy){ syncAcct.busy=1; KACCT.savePlay({adult:true,adultAt:new Date().toISOString().slice(0,10)}).finally(()=>{ syncAcct.busy=0; }); } }catch(_){ } }
 addEventListener('kanin-acct',syncAcct); setInterval(syncAcct,15000);
 /* read the disclosure again: a page of its own with a Close button */
 function review(){ mode='review'; const d=box(); d.hidden=false; const loc=getLS(K,null), a=(window.KACCT&&KACCT.account)||{}, p=a.play||{};
  d.innerHTML='<div class="aIn"><div class="aLogo">Omni-Galaxy Multi-Media Studios</div><h1>🔞 Age & play chips</h1><p class="aSub">'+(loc&&loc.ok?'✅ 18+ confirmed on this browser'+(loc.t?' on '+new Date(loc.t).toLocaleDateString():''):'Not confirmed on this browser')+(p.adult?' · ✅ 18+ confirmed on your account'+(p.adultAt?' ('+esc(p.adultAt)+')':''):'')+'</p>'+
   '<div class="aBox"><b style="font-size:17px;color:#ffe94a">Disclosure</b>'+discHTML()+'</div><div class="aRow"><button type="button" class="aGo" id="kAgeClose">✕ Close</button></div><p class="aFoot">'+esc(NOTICE)+'</p></div>';
  $('kAgeClose').addEventListener('click',close); setTimeout(()=>{ try{ $('kAgeClose').focus({preventScroll:true}); }catch(_){ } },60); }
 function close(){ if(mode!=='review') return; const d=$('kAge'); if(d){ d.hidden=true; d.innerHTML=''; } mode=null; }
 addEventListener('keydown',e=>{ if(e.key==='Escape'&&mode==='review'){ e.preventDefault(); e.stopImmediatePropagation(); close(); } },true);
 /* first view */
 const st=getLS(K,null);
 if(st&&st.ok){ const d=$('kAge'); if(d) d.remove(); }
 else if(st&&st.no&&Date.now()-(+st.t||0)<DAY) under();
 else gate();
 (window.KFINDX=window.KFINDX||[]).push(add=>{ add('You','🔞','Age & play chips: the disclosure','Legal',()=>review()); });
 window.KAGE={review,close,gate,get ok(){ const s=getLS(K,null); return !!(s&&s.ok); },get mode(){ return mode; },DISC,NOTICE};
})();
