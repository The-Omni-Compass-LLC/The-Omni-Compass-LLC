(()=>{ /* ⌨ THE STUDIO, MADE PLAIN (v272): a card at the top of the Beat Maker that shows, at a glance, how the computer keyboard is split
   and how to make a beat. LEFT HAND · DUBY Pad: 1 2 3 4 / Q W E R / A S D F / Z X C V are the 16 pads, laid out as the keys sit.
   RIGHT HAND · piano: Y U I O P [ ] \ are the white keys, 7 8 0 - = the black keys. CONTROLS: H ⏮ rewind, J ▶ play, K ■ stop,
   L ● record, ; ↶ undo, N / M pad bank, , / . octave, ' pad sounds, / keyboard sounds, Space play/stop. Each key on the card lights
   when it is pressed, so a person sees the key reach the instrument. Below it, a beat in four steps. The card folds to one button. */
 const $=id=>document.getElementById(id);
 const getLS=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(_){ return d; } }, putLS=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(_){ } };
 const PADR=[['1','2','3','4'],['q','w','e','r'],['a','s','d','f'],['z','x','c','v']];
 const WH=['y','u','i','o','p','[',']','\\'], BL=['7','8','','0','-','='];
 const CTL=[['h','⏮','Rewind'],['j','▶','Play'],['k','■','Stop'],['l','●','Record'],[';','↶','Undo'],['n','◀','Pad bank'],['m','▶','Pad bank'],[',','−','Octave'],['.','+','Octave'],["'",'⬇','Pad sounds'],['/','⬇','Key sounds'],[' ','␣','Play / stop']];
 const css=document.createElement('style'); css.textContent=`
#kStudioMap{margin:8px 0;padding:10px 12px;border-radius:16px;background:linear-gradient(135deg,rgba(255,233,74,.12),rgba(127,227,255,.10));border:1px solid rgba(255,233,74,.55);color:#fff;font:14px/1.45 system-ui,sans-serif}
#kStudioMap .smTop{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#kStudioMap .smTop b{font:900 16px system-ui,sans-serif;color:#ffe94a}
#kStudioMap .smGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px;margin-top:8px}
#kStudioMap .smBox{background:rgba(0,0,0,.3);border-radius:12px;padding:8px 10px}
#kStudioMap .smBox h4{margin:0 0 6px;font:900 13px system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#9fe8ff}
#kStudioMap .pads{display:grid;grid-template-columns:repeat(4,34px);gap:4px}
#kStudioMap kbd{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;padding:0 6px;border-radius:8px;background:#241f62;border:1px solid #8f86ff;box-shadow:0 2px 0 #0a0820;font:900 14px ui-monospace,monospace;color:#fff;transition:background .08s,transform .08s}
#kStudioMap kbd.lit{background:#ffe94a;color:#14163a;transform:translateY(1px)}
#kStudioMap .piano{display:flex;flex-direction:column;gap:4px}
#kStudioMap .piano .row{display:flex;gap:4px;flex-wrap:wrap}
#kStudioMap .piano .bl kbd{background:#0b0a1f;border-color:#555}
#kStudioMap .piano .bl kbd.gap{visibility:hidden}
#kStudioMap .ctl{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:4px 8px;align-items:center;font-size:13px}
#kStudioMap .steps{margin:8px 0 0;padding-left:20px}
#kStudioMap .steps li{margin:2px 0;font-size:13.5px}
#kStudioMap button{min-height:36px;padding:0 12px;border-radius:10px;font:800 13px system-ui,sans-serif}
#kStudioMapBtn{margin:6px 0;min-height:36px;padding:0 12px;border-radius:10px;font:800 13px system-ui,sans-serif}`;
 document.head.appendChild(css);
 const kb=k=>'<kbd data-smk="'+(k===' '?'space':k)+'">'+(k===' '?'Space':k.toUpperCase())+'</kbd>';
 function html(){ return '<div class="smTop"><b>⌨ Your keyboard is split in two · left hand plays the DUBY Pad, right hand plays the piano</b><button type="button" data-sm="fold" data-noul>▁ Fold</button></div>'+
  '<div class="smGrid"><div class="smBox"><h4>🥁 Left hand · DUBY Pad (16 pads)</h4><div class="pads">'+PADR.flat().map(kb).join('')+'</div></div>'+
  '<div class="smBox"><h4>🎹 Right hand · piano</h4><div class="piano"><div class="row bl">'+BL.map(k=>k?kb(k):'<kbd class="gap">·</kbd>').join('')+'</div><div class="row">'+WH.map(kb).join('')+'</div></div><div style="margin-top:6px;font-size:12.5px;opacity:.85">Black keys on top (7 8 0 - =), white keys below. , and . change the octave.</div></div>'+
  '<div class="smBox"><h4>🎛 Controls</h4><div class="ctl">'+CTL.map(([k,i,t])=>kb(k)+'<span>'+i+' '+t+'</span>').join('')+'</div></div></div>'+
  '<div class="smBox" style="margin-top:10px"><h4>🎵 Make a beat in four steps</h4><ol class="steps"><li><b>Hear the sounds:</b> tap the pads, or press the left-hand keys. Change the kit or bank at the top if you want other sounds.</li><li><b>Write the beat:</b> click squares in the Beat Machine grid (each row is one pad, each square a step), or press L to record while you play.</li><li><b>Play it:</b> press J (or Space) to play and K to stop. Play the piano with your right hand over the beat.</li><li><b>Mix and keep it:</b> turn the 🎚 Volume knobs, then press 💾 Save. Everything you save is in 📂 My Work.</li></ol></div>'; }
 function place(){ const pad=$('pad'); if(!pad||pad.hidden||!pad.getClientRects().length) return; const top=pad.querySelector('.ptop'); if(!top) return;
  const folded=getLS('kanin-studiomap','open')==='fold'; let card=$('kStudioMap'), btn=$('kStudioMapBtn');
  if(folded){ if(card) card.remove(); if(!btn){ btn=document.createElement('button'); btn.type='button'; btn.id='kStudioMapBtn'; btn.setAttribute('data-noul',''); btn.textContent='⌨ Keyboard map & how to make a beat'; btn.addEventListener('click',e=>{ e.stopPropagation(); putLS('kanin-studiomap','open'); btn.remove(); place(); }); const bb2=$('bbBar'); if(bb2&&pad.contains(bb2)) bb2.insertAdjacentElement('beforebegin',btn); else top.insertAdjacentElement('afterend',btn); } return; }
  if(btn) btn.remove(); const bb=$('bbBar'); const anchor=bb&&pad.contains(bb)?bb:null; if(card&&anchor&&card.nextElementSibling!==anchor) card.remove(), card=null; if(!card){ card=document.createElement('div'); card.id='kStudioMap'; card.innerHTML=html(); card.addEventListener('click',e=>{ const b=e.target.closest('[data-sm]'); if(!b) return; e.stopPropagation(); if(b.dataset.sm==='fold'){ putLS('kanin-studiomap','fold'); place(); } }); if(anchor) anchor.insertAdjacentElement('beforebegin',card); else top.insertAdjacentElement('afterend',card); } }
 let wasVis=false; setInterval(()=>{ place(); const pad=$('pad'); const vis=!!(pad&&!pad.hidden&&pad.getClientRects().length); if(vis&&!wasVis){ setTimeout(()=>{ const c=$('kStudioMap')||$('kStudioMapBtn'); if(c) try{ c.scrollIntoView({block:'start'}); }catch(_){ } },900); } wasVis=vis; },500); /* v272: the studio opens on the map, the beat grid right under it */
 const lite=(e,on)=>{ const card=$('kStudioMap'); if(!card) return; const k=e.key===' '?'space':String(e.key||'').toLowerCase(); card.querySelectorAll('kbd[data-smk="'+CSS.escape(k)+'"]').forEach(x=>x.classList.toggle('lit',on)); };
 addEventListener('kanin-key',ev=>{ const d=ev.detail||{}; lite({key:d.k},!!d.d); }); /* v272: announced by the first script on the page, ahead of the key router */ addEventListener('blur',()=>{ const c=$('kStudioMap'); if(c) c.querySelectorAll('kbd.lit').forEach(x=>x.classList.remove('lit')); });
 window.KSTUDIOMAP={place};
})();
