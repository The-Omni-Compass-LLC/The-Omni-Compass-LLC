const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const out=[];
 const run=async(vp,name)=>{ const c=await b.newContext({viewport:vp}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('http://localhost:8771/pub6/ptest_age.html'); await p.waitForTimeout(2500);
  const s1=await p.evaluate(()=>{ const g=document.getElementById('kAge'); return {shown:!!(g&&!g.hidden&&g.getClientRects().length), z:g&&getComputedStyle(g).zIndex, hasDob:!!document.getElementById('kAgeY'), go:document.getElementById('kAgeGo')&&document.getElementById('kAgeGo').disabled, w:document.documentElement.scrollWidth, iw:innerWidth}; });
  out.push([name,'initial',JSON.stringify(s1)]);
  await p.screenshot({path:'shot_age_'+name+'.png'});
  // a key pressed outside the gate goes nowhere; an under-17 date blocks
  const y=new Date().getFullYear();
  await p.selectOption('#kAgeM','6'); await p.selectOption('#kAgeD','15'); await p.selectOption('#kAgeY',String(y-16)); await p.check('#kAgeOk');
  const dis=await p.$eval('#kAgeGo',x=>x.disabled); await p.click('#kAgeGo'); await p.waitForTimeout(400);
  const s2=await p.evaluate(()=>({h1:(document.querySelector('#kAge h1')||{}).textContent, ls:localStorage.getItem('omni-age18')}));
  out.push([name,'16yo',dis,JSON.stringify(s2)]);
  await p.reload(); await p.waitForTimeout(2000);
  out.push([name,'reload-under',await p.evaluate(()=>(document.querySelector('#kAge h1')||{}).textContent)]);
  // reset; a February 30 says the date does not exist; an adult enters
  await p.evaluate(()=>localStorage.removeItem('omni-age18')); await p.reload(); await p.waitForTimeout(2000);
  await p.selectOption('#kAgeM','2'); await p.selectOption('#kAgeD','30'); await p.selectOption('#kAgeY','1990');
  out.push([name,'feb30',await p.$eval('#kAgeMsg',x=>x.textContent)]);
  await p.selectOption('#kAgeD','14'); const dis2=await p.$eval('#kAgeGo',x=>x.disabled); await p.check('#kAgeOk'); const dis3=await p.$eval('#kAgeGo',x=>x.disabled);
  await p.click('#kAgeGo'); await p.waitForTimeout(600);
  const s3=await p.evaluate(()=>{ const g=document.getElementById('kAge'); return {gone:!g||g.hidden, ls:localStorage.getItem('omni-age18'), agree:!!(document.getElementById('kAgree')&&!document.getElementById('kAgree').hidden)}; });
  out.push([name,'adult',dis2,dis3,JSON.stringify(s3)]);
  await p.reload(); await p.waitForTimeout(2500);
  out.push([name,'reload-adult',await p.evaluate(()=>{ const g=document.getElementById('kAge'); return !g||g.hidden; })]);
  // the disclosure again, from the find box API
  await p.evaluate(()=>KAGE.review()); await p.waitForTimeout(300);
  out.push([name,'review',await p.evaluate(()=>({h1:document.querySelector('#kAge h1').textContent,n:document.querySelectorAll('#kAge .aD').length}))]);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  out.push([name,'esc',await p.evaluate(()=>{ const g=document.getElementById('kAge'); return !g||g.hidden; })]);
  out.push([name,'legal',await p.evaluate(()=>(document.getElementById('kLegalBar')||{}).textContent||'none')]);
  out.push([name,'errs',errs.slice(0,5).join(' | ')]); await c.close(); };
 await run({width:1280,height:800},'desk'); await run({width:390,height:844},'phone');
 out.forEach(x=>console.log(x.join(' · '))); await b.close(); })();
