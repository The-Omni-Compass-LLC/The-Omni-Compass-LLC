(()=>{ /* 🧭 OMNI-COMPASS PACE GOVERNOR (v270). The app's background work (saving to the account, the game record, autosave) is paced by
   how the device is doing, in the Omni-Compass manner: a band the device should stay inside, cushions before its edges, and a smooth
   response instead of on-off switching, so the work goes fast while the device is calm and backs off as it gets busy, never past
   the point where the person feels it. It reads the main thread's delay every second (a timer that should fire every 1,000 ms and is
   late when the page is busy), whether the page is hidden, and the browser's data-saver flag. It writes nothing on its own; other
   parts ask it for a pace. This uses general control mathematics; the Omni-Compass engine's own source is not in the app. */
 const BAND=40, SOFT=18; let lag=0, last=performance.now(), hidden=document.hidden, ticks=0;
 setInterval(()=>{ const now=performance.now(), late=Math.max(0,now-last-1000); last=now; lag=lag*0.8+Math.min(late,1000)*0.2; ticks++; },1000);
 document.addEventListener('visibilitychange',()=>{ hidden=document.hidden; last=performance.now(); });
 const save=()=>{ try{ return !!(navigator.connection&&navigator.connection.saveData); }catch(_){ return false; } };
 /* pace: 1 when calm, rising smoothly toward 8 as the delay passes the band */
 function pace(){ if(hidden) return 8; const x=(lag-BAND)/SOFT; const p=1+7*(0.5+0.5*Math.tanh(x)); return Math.min(8,Math.max(1,p*(save()?2:1))); }
 const state=()=>{ const p=pace(); return hidden?'resting (page hidden)':p<1.5?'calm':p<4?'busy, slowing background work':'very busy, background work held back'; };
 /* every(base, fn): run fn about every base ms, stretched by the pace */
 function every(base,fn){ let t=null; const go=()=>{ t=setTimeout(async()=>{ try{ await fn(); }catch(_){ } go(); },Math.round(base*pace())); }; go(); return ()=>clearTimeout(t); }
 window.KGOV={pace,every,state,get lag(){ return Math.round(lag); },get hidden(){ return hidden; }};
})();
