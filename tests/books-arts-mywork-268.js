const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const out=[];
 for(const [name,vp] of [['desk',{width:1280,height:800}],['phone',{width:390,height:844}]]){
 const c=await b.newContext({viewport:vp}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto('http://localhost:8771/pub6/ptest.html'); await p.waitForTimeout(5000);
 await p.evaluate(()=>{ try{ sessionStorage.setItem('kanin-agree-s','1'); }catch(_){ } document.body.classList.remove('gated'); });
 // Books
 await p.evaluate(()=>KBOOKS.open()); await p.waitForTimeout(700);
 out.push([name,'books',JSON.stringify(await p.evaluate(()=>({vis:!document.getElementById('kBooks').hidden,cards:document.querySelectorAll('#kBooks .pCard').length,tabs:document.querySelectorAll('#kBooks [data-p="cab"]').length,links:document.querySelectorAll('#kBooks .bkA').length,w:document.documentElement.scrollWidth>innerWidth+2})))]);
 await p.fill('#bkQ','Toni Morrison'); out.push([name,'search href',await p.evaluate(()=>document.querySelector('#kBooks .bkA').href)]);
 await p.click('#kBooks [data-p="cab"][data-v="business"]'); await p.waitForTimeout(300);
 out.push([name,'business',await p.evaluate(()=>({n:document.querySelectorAll('#kBooks .pCard').length,first:document.querySelector('#kBooks .pCard h3').textContent,q:document.getElementById('bkQ').value}))].map(x=>typeof x==='string'?x:JSON.stringify(x)));
 await p.click('#kBooks .pCard [data-p="rl"]'); await p.waitForTimeout(200);
 out.push([name,'reading list',await p.evaluate(()=>localStorage.getItem('kanin-reading')+' | '+document.querySelector('#kBooks .pCard [data-p="rl"]').textContent)]);
 if(name==='phone') await p.screenshot({path:'shot_books_phone.png'});
 // Arts
 await p.evaluate(()=>KARTS.open()); await p.waitForTimeout(800);
 const cv=await p.$('#kArts .arCv'); const bx=await cv.boundingBox();
 await p.mouse.move(bx.x+bx.width*.3,bx.y+bx.height*.3); await p.mouse.down(); for(let i=0;i<12;i++) await p.mouse.move(bx.x+bx.width*(.3+i*.03),bx.y+bx.height*(.3+Math.sin(i)*.1)); await p.mouse.up();
 await p.selectOption('#kArts .arSym','8'); await p.mouse.move(bx.x+bx.width*.6,bx.y+bx.height*.6); await p.mouse.down(); await p.mouse.move(bx.x+bx.width*.7,bx.y+bx.height*.5); await p.mouse.up();
 out.push([name,'arts',JSON.stringify(await p.evaluate(()=>({vis:!document.getElementById('kArts').hidden,cards:document.querySelectorAll('#kArts .pCard').length,mus:document.querySelectorAll('#kArts .arA').length,games:document.querySelectorAll('#kArts [data-p="game"]').length,dice:document.querySelectorAll('#kArts .dieBtn').length,w:document.documentElement.scrollWidth>innerWidth+2})))]);
 // paint check: some non-background pixels
 out.push([name,'painted',await p.evaluate(()=>{ const c=document.querySelector('#kArts .arCv'); const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let n=0; for(let i=0;i<d.length;i+=40) if(d[i]>60||d[i+1]>60) n++; return n; })]);
 if(name==='desk') await p.screenshot({path:'shot_arts_desk.png'});
 if(name==='phone') await p.screenshot({path:'shot_arts_phone.png'});
 // Art games
 for(const id of ['art_mix','art_diff','art_slide','art_time','art_quiz']){ await p.evaluate(id=>{ KARTS.close(); GAMES.start(id); try{ KGSIMPLE.hide(); }catch(_){ } },id); await p.waitForTimeout(700);
  const r=await p.evaluate(()=>({title:document.getElementById('gmTitle').textContent,status:document.getElementById('gmStatus').textContent.slice(0,80),kids:document.getElementById('gmArea').children.length}));
  out.push([name,id,JSON.stringify(r)]); }
 await p.evaluate(()=>GAMES.start('art_mix')); await p.waitForTimeout(400); for(let i=0;i<8;i++){ await p.evaluate(()=>{ const b=[...document.querySelectorAll('#gmArea button')].find(x=>/Match/.test(x.textContent)); b&&b.click(); }); await p.waitForTimeout(80); }
 out.push([name,'mix end',await p.evaluate(()=>document.getElementById('gmStatus').textContent+' | best '+localStorage.getItem('kanin-best-art_mix'))]);
 out.push([name,'picker art group',await p.evaluate(()=>{ KGSIMPLE.show(); return [...document.querySelectorAll('#gsPick button')].some(b=>/Art games/.test(b.textContent)); })]);
 await p.evaluate(()=>{ KGSIMPLE.hide(); GAMES.close&&GAMES.close(); });
 // My Work
 await p.evaluate(async()=>{ await KLIB.save({kind:'post',name:'Test note',blob:new Blob(['hello world'],{type:'text/plain'})}); localStorage.setItem('kanin-pads',JSON.stringify({'1':{bpm:96,pads:[],at:Date.now()}})); });
 await p.evaluate(()=>KMYWORK.open()); await p.waitForTimeout(1500);
 out.push([name,'mywork',JSON.stringify(await p.evaluate(()=>({vis:!document.getElementById('kMyWork').hidden,items:document.querySelectorAll('#kMyWork .mwItem').length,where:document.querySelector('#kMyWork .mwWhere').textContent.slice(0,60),cloud:KMYWORK.cloud,w:document.documentElement.scrollWidth>innerWidth+2})))]);
 await p.click('#kMyWork [data-mw="open"]'); await p.waitForTimeout(500);
 out.push([name,'mywork open',await p.evaluate(()=>(document.querySelector('#kMyWork .mwPrev')||{}).textContent||'no prev')]);
 if(name==='phone') await p.screenshot({path:'shot_mywork_phone.png'});
 await p.keyboard.press('Escape');
 // menu + now bar
 out.push([name,'nowbar',await p.evaluate(()=>[...document.querySelectorAll('#kNowBar button')].map(b=>b.textContent).join('|'))]);
 out.push([name,'errs',errs.slice(0,6).join(' || ')]); await c.close(); }
 out.forEach(x=>console.log(x.join(' · '))); await b.close(); })();
