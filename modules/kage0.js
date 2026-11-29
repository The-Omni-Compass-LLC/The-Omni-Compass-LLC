/* 🔞 v267 AGE SHIELD (runs first): a person who has not confirmed 18+ on this browser sees an opaque cover at once, before anything else
   draws, and keys pressed outside it go nowhere. The age check itself (kage.js) builds inside the cover; if it has not loaded after
   nine seconds, a plain yes / no check stands in so nobody is locked out. */
(function(){ /* v272: every key press is announced first (kanin-key), so on-screen key maps can light the key the person pressed */ try{ ['keydown','keyup'].forEach(function(t,i){ window.addEventListener(t,function(e){ try{ dispatchEvent(new CustomEvent('kanin-key',{detail:{k:e.key,d:i===0}})); }catch(_){} },true); }); }catch(_){}
 var K='omni-age18', st=null; try{ st=JSON.parse(localStorage.getItem(K)||'null'); }catch(e){ st=null; }
 window.KAGE0={need:!(st&&st.ok),st:st}; if(st&&st.ok) return;
 var cv=document.createElement('div'); cv.id='kAge'; cv.setAttribute('role','dialog'); cv.setAttribute('aria-modal','true'); cv.setAttribute('aria-label','Age check: adults 18 and older');
 cv.style.cssText='position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:radial-gradient(ellipse at 50% 0%,#2a1760 0%,#0b0b2a 55%,#03040f 100%);color:#f3f1ff;font:16px/1.55 system-ui,-apple-system,Segoe UI,sans-serif';
 cv.innerHTML='<div style="max-width:560px;margin:14vh auto 0;padding:0 16px;text-align:center"><div style="font:900 30px/1.15 system-ui,sans-serif;color:#ffe94a">🔞 Omni-Galaxy is for adults 18 and older</div><p style="opacity:.85">Loading the age check…</p></div>';
 (document.body||document.documentElement).appendChild(cv);
 document.addEventListener('DOMContentLoaded',function(){ if(document.body&&cv.parentNode!==document.body&&!cv.hidden) document.body.appendChild(cv); });
 var block=function(e){ var g=document.getElementById('kAge'); if(!g||g.hidden||!g.isConnected) return; if(e.target&&g.contains(e.target)) return; e.stopImmediatePropagation(); if(e.key!=='Tab') e.preventDefault(); };
 ['keydown','keyup','keypress'].forEach(function(t){ window.addEventListener(t,block,true); });
 setTimeout(function(){ if(window.KAGE||cv.hidden) return; cv.innerHTML='<div style="max-width:560px;margin:12vh auto 0;padding:0 16px;text-align:center"><div style="font:900 28px/1.2 system-ui,sans-serif;color:#ffe94a">🔞 Are you 18 or older?</div><p>Omni-Galaxy is for adults. Its casino and card games use play chips only: no real money is wagered, paid out or won.</p><p><button type="button" id="kAge0y" style="min-height:48px;padding:0 22px;border-radius:12px;font:800 16px system-ui;background:#ffe94a;color:#14163a;border:0">Yes, I am 18 or older</button> <button type="button" id="kAge0n" style="min-height:48px;padding:0 22px;border-radius:12px;font:800 16px system-ui;background:#1c2050;color:#fff;border:1px solid #8f8fd8">No</button></p></div>';
  document.getElementById('kAge0y').onclick=function(){ try{ localStorage.setItem(K,JSON.stringify({ok:1,t:Date.now(),how:'yes'})); }catch(e){} cv.hidden=true; cv.remove(); };
  document.getElementById('kAge0n').onclick=function(){ try{ localStorage.setItem(K,JSON.stringify({no:1,t:Date.now()})); }catch(e){} cv.innerHTML='<div style="max-width:560px;margin:14vh auto 0;padding:0 16px;text-align:center"><div style="font:900 28px/1.2 system-ui,sans-serif;color:#ffe94a">🎂 Come back when you are 18</div><p>Omni-Galaxy is for adults.</p></div>'; };
 },9000);
})();
