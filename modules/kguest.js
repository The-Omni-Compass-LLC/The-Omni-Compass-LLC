(()=>{ /* 👥 GUEST VIEWERS AND THE COMMUNITY (v269). Claude lets people outside the app owner's Claude organization open and use the
   app but not save to it: no profile, no posts, no saved work on the server. Before v269 such a visitor could fill in Create your
   account and only learn at the end that it would not save. Now, wherever the account, the people directory, the community or the
   forums open, a visitor whose access is view-only is told plainly what that means and where the members' community lives: the
   Omni-Galaxy website, where anyone can make a member profile, find people, follow and talk. They can still play, build, listen and
   download everything here. People who can save (the owner's organization and anyone given edit access) see nothing new. */
 const SITE='https://www.omni-galaxy.com';
 let mode='unknown';
 (async()=>{ try{ if(!window.claude||!claude.use) return; const u=await claude.use('user'); if(!u){ mode='signedout'; return; } let c=null; try{ c=await u.can('data.write'); }catch(_){ } mode=c===false?'view':c===true?'write':'unknown'; }catch(_){ } })();
 const css=document.createElement('style'); css.textContent=`
.kGuestNote{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(255,233,74,.16),rgba(127,227,255,.12));border:1px solid rgba(255,233,74,.6);color:#fff;font:15px/1.5 system-ui,sans-serif}
.kGuestNote b{color:#ffe94a}
.kGuestNote .gnRow{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.kGuestNote a{display:inline-flex;align-items:center;min-height:42px;padding:0 14px;border-radius:12px;background:#ffe94a;color:#14163a;font:800 14px system-ui,sans-serif;text-decoration:none}
.kGuestNote a.gn2{background:#16204d;color:#fff;border:1px solid #7fe3ff88}`;
 document.head.appendChild(css);
 const html=()=> mode==='signedout'
  ?'<b>👋 Sign in to Claude to make your Omni-Galaxy page here,</b> or make your member profile on the Omni-Galaxy website: that is where members find each other, follow and talk.'
  :'<b>👋 You are visiting as a guest viewer.</b> Claude lets people outside the Omni-Galaxy team play, build and download everything in this app, but not save a profile or posts in it. Make your member profile on the Omni-Galaxy website: that is where members find each other, follow, post and talk. Your work here can be downloaded and sent there from 📂 My Work.';
 function put(host,where){ if(!host||host.hidden||host.querySelector(':scope .kGuestNote')) return; const n=document.createElement('div'); n.className='kGuestNote'; n.innerHTML=html()+'<div class="gnRow"><a href="'+SITE+'/signup" target="_blank" rel="noopener">✨ Make my member profile</a><a class="gn2" href="'+SITE+'/social" target="_blank" rel="noopener">🌍 See the members</a><a class="gn2" href="'+SITE+'/forums" target="_blank" rel="noopener">💬 Forums</a></div>';
  const inner=where?host.querySelector(where):null; (inner||host).insertBefore(n,(inner||host).firstChild); }
 setInterval(()=>{ if(mode!=='view'&&mode!=='signedout') return; const a=document.getElementById('kAcct'); if(a&&!a.hidden){ put(a,':scope > div'); } },700);
 window.KGUEST={get mode(){ return mode; },SITE};
})();
