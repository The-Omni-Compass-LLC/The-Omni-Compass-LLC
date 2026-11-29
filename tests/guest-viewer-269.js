const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({viewport:{width:390,height:844}});
 await c.addInitScript(()=>{ window.claude={use:async n=>n==='user'?{can:async()=>false,id:async()=>'u_test',isOwner:async()=>false}:null}; });
 const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
 await p.goto('http://localhost:8771/pub6/ptest.html'); await p.waitForTimeout(5000);
 await p.evaluate(()=>{ try{ sessionStorage.setItem('kanin-agree-s','1'); }catch(_){ } KACCT.open(); }); await p.waitForTimeout(1800);
 console.log('mode',await p.evaluate(()=>KGUEST.mode),'| note:',await p.evaluate(()=>{ const n=document.querySelector('#kAcct .kGuestNote'); return n?n.textContent.slice(0,140)+' | links '+[...n.querySelectorAll('a')].map(a=>a.href).join(' '):'none'; }));
 await p.screenshot({path:'shot_guest.png'}); console.log('errs',errs.join(' | ')); await b.close(); })();
