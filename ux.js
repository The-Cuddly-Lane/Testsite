/* ux.js — small usability fixes on top of the app. Loaded last. Only wraps or adds UI; no data changes.
   - Section chips without emoji (cleaner, matches the sidebar's line icons)
   - "+ New" header button on desktop (opens the same action sheet as the floating +)
   - Booking filters: search and status always visible, the rest behind "More filters" on phones */
(function(){
  const EMO=/^[\p{Extended_Pictographic}️‍\s]+/u;
  function cleanTabs(){document.querySelectorAll('#subTabs .subtab').forEach(b=>{const t=b.textContent.replace(EMO,'');if(t!==b.textContent)b.textContent=t;});}
  const rs=window.renderSubTabs;
  if(typeof rs==='function')window.renderSubTabs=function(){const r=rs.apply(this,arguments);try{cleanTabs();}catch(e){}return r;};

  function addNew(){const h=document.querySelector('.hdr');if(!h||document.getElementById('tlNew'))return;
    const b=document.createElement('button');b.id='tlNew';b.className='hbtn tl-new';b.type='button';b.textContent='＋ New';
    b.onclick=()=>document.getElementById('tlFab')?.click();
    h.insertBefore(b,document.getElementById('refreshBtn')||null);}

  function bkFilters(){const fb=document.querySelector('#sc-bookings .fbar');if(!fb||fb.dataset.tl)return;fb.dataset.tl='1';fb.classList.add('tl-fc');
    const btn=document.createElement('button');btn.type='button';btn.className='tl-fmore';fb.appendChild(btn);
    const ids=['bkVF','bkFrom','bkTo'];
    const upd=()=>{const n=ids.filter(id=>document.getElementById(id)?.value).length;btn.textContent=fb.classList.contains('tl-fc')?('More filters'+(n?' ('+n+' on)':'')):'Fewer filters';btn.setAttribute('aria-expanded',String(!fb.classList.contains('tl-fc')));};
    btn.onclick=()=>{fb.classList.toggle('tl-fc');upd();};
    ids.forEach(id=>{const el=document.getElementById(id);if(el){el.addEventListener('input',upd);el.addEventListener('change',upd);}});
    upd();}

  function boot(){addNew();bkFilters();cleanTabs();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
  setTimeout(boot,500);
})();
