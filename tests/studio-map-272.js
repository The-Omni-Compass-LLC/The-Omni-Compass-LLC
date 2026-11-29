const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}); const out=[];
 for(const [n,vp] of [['desk',{width:1366,height:820}],['phone',{width:390,height:844}]]){ const c=await b.newContext({viewport:vp}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
  await p.goto('http://localhost:8771/pub6/ptest.html'); await p.waitForTimeout(5000);
  await p.evaluate(()=>{ try{ sessionStorage.setItem('kanin-agree-s','1'); }catch(_){ } document.body.classList.remove('gated'); try{ KACCT.close(); }catch(_){ } PADSTUDIO.open(); }); await p.waitForTimeout(2500);
  out.push([n,'map',await p.evaluate(()=>{ const m=document.getElementById('kStudioMap'); return m?{keys:m.querySelectorAll('kbd').length,w:document.documentElement.scrollWidth>innerWidth+2,top:Math.round(m.getBoundingClientRect().top)}:'none'; })]);
  if(n==='desk'){ await p.mouse.click(700,600); await p.keyboard.down('q'); await p.waitForTimeout(60); out.push([n,'Q lit',await p.evaluate(()=>!!document.querySelector('#kStudioMap kbd.lit[data-smk="q"]'))]); await p.keyboard.up('q'); }
  await p.screenshot({path:'shot_map_'+n+'.png'});
  await p.evaluate(()=>document.querySelector('#kStudioMap [data-sm="fold"]').click()); await p.waitForTimeout(1000);
  out.push([n,'folded',await p.evaluate(()=>!document.getElementById('kStudioMap')&&!!document.getElementById('kStudioMapBtn'))]);
  await p.evaluate(()=>{ PADSTUDIO.close&&PADSTUDIO.close(); KZODCOMM.open('members'); }); await p.waitForTimeout(800);
  out.push([n,'bridge',await p.evaluate(()=>[...document.querySelectorAll('#kZodComm .zcBox a')].map(a=>a.getAttribute('href')).join(' '))]);
  out.push([n,'errs',errs.slice(0,3).join(' | ')]); await c.close(); }
 out.forEach(x=>console.log(x.map(v=>typeof v==='string'?v:JSON.stringify(v)).join(' · '))); await b.close(); })();
