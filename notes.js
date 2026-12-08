/* notes.js — Quick notes: write down what an owner said or what a dog did, straight away, from the phone.
   Saved to a "Notes" tab in the Google Sheet (created on first save): Date, Time, CustomerID, DogName, Type, Note, By.
   The latest notes show on the dog's profile. Opened from the + menu ("Quick note") or window.tlQuickNote(cid). */
(function(){
  const TAB='Notes',HDR=['Date','Time','CustomerID','DogName','Type','Note','By'];
  const TYPES=['Behaviour','Health','Owner said','Incident','Other'];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const me=()=>{try{return localStorage.getItem('tcl_me')||'';}catch(e){return'';}};
  let cache=null,cacheAt=0,ready=false;

  async function read(range){const f=(readSheet&&readSheet.fresh)||readSheet;return f(TAB,range);}
  async function ensureTab(){
    if(ready)return;
    let head=null;try{head=await read('A1:G1');}catch(e){head=null;}
    if(head&&head[0]&&head[0].some(v=>String(v||'').trim())){ready=true;return;}
    const t=await getToken();
    {await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+getSID()+':batchUpdate',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({requests:[{addSheet:{properties:{title:TAB}}}]})}).catch(()=>{});}
    const r=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+getSID()+'/values/'+encodeURIComponent(TAB+'!A1')+'?valueInputOption=RAW',{method:'PUT',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({values:[HDR]})});
    const d=await r.json().catch(()=>({}));if(d.error)throw new Error(d.error.message);ready=true;
  }
  async function loadAll(force){
    if(!force&&cache&&Date.now()-cacheAt<60000)return cache;
    try{const rows=await read('A2:G');cache=(rows||[]).filter(r=>r&&r[5]).map(r=>({date:r[0]||'',time:r[1]||'',cid:r[2]||'',dog:r[3]||'',type:r[4]||'',note:r[5]||'',by:r[6]||''}));}catch(e){cache=[];}
    cacheAt=Date.now();return cache;
  }

  // ---------- the sheet ----------
  let st={cid:'',type:'Behaviour',q:''};
  function close(){document.getElementById('tlNoteScrim')?.remove();}
  function dogsFor(q){
    const on=(typeof _fvOnSiteDogs==='function'?_fvOnSiteDogs():[]);
    if(!q)return on.length?on:(allDogs||[]).slice(0,6);
    const s=q.toLowerCase();return (allDogs||[]).filter(d=>(d.name||'').toLowerCase().includes(s)||(d.owner||'').toLowerCase().includes(s)||(d.cid||'').toLowerCase().includes(s)).slice(0,8);
  }
  function draw(){
    const box=document.getElementById('tlNoteBody');if(!box)return;
    const list=dogsFor(st.q);const sel=(allDogs||[]).find(d=>d.cid===st.cid);
    if(sel&&!list.some(d=>d.cid===sel.cid))list.unshift(sel);
    const label=st.q?'Matching dogs':'On site now';
    box.querySelector('#tlNoteDogs').innerHTML=(list.length?list.map(d=>`<button type="button" class="tl-nchip${d.cid===st.cid?' on':''}" data-cid="${esc(d.cid)}" aria-pressed="${d.cid===st.cid}">${esc(d.name)}</button>`).join(''):'<span class="tl-nmute">No dog found</span>');
    box.querySelector('#tlNoteDogLbl').textContent=label;
    box.querySelector('#tlNoteTypes').innerHTML=TYPES.map(t=>`<button type="button" class="tl-nchip sm${t===st.type?' on':''}" data-type="${esc(t)}" aria-pressed="${t===st.type}">${esc(t)}</button>`).join('');
  }
  window.tlQuickNote=function(cid){
    close();st={cid:cid||st.cid||'',type:'Behaviour',q:''};
    const s=document.createElement('div');s.className='tl-scrim';s.id='tlNoteScrim';
    s.innerHTML=`<div class="tl-sheet" role="dialog" aria-modal="true" aria-label="Quick note"><div id="tlNoteBody" class="tl-note">
      <div class="tl-note-hd"><h2>Quick note</h2><button type="button" class="tl-nx" aria-label="Close">✕</button></div>
      <input id="tlNoteQ" class="fi" type="search" placeholder="Find another dog or owner" autocomplete="off">
      <div class="tl-nlbl" id="tlNoteDogLbl">On site now</div><div class="tl-nrow" id="tlNoteDogs"></div>
      <div class="tl-nlbl">Type</div><div class="tl-nrow" id="tlNoteTypes"></div>
      <label class="tl-nlbl" for="tlNoteText">Note</label>
      <textarea id="tlNoteText" class="fi" rows="4" placeholder="e.g. Owner says he can have chicken now"></textarea>
      <button type="button" class="tl-nsave" id="tlNoteSave">Save note</button>
      <div class="tl-nmute" id="tlNoteMsg">Saved to the dog's profile and the Notes tab in the sheet.</div></div></div>`;
    document.body.appendChild(s);draw();
    s.addEventListener('click',e=>{
      if(e.target===s||e.target.closest('.tl-nx')){close();return;}
      const c=e.target.closest('[data-cid]');if(c){st.cid=c.dataset.cid;draw();return;}
      const t=e.target.closest('[data-type]');if(t){st.type=t.dataset.type;draw();return;}
      if(e.target.closest('#tlNoteSave'))save();
    });
    s.querySelector('#tlNoteQ').addEventListener('input',e=>{st.q=e.target.value.trim();draw();});
    setTimeout(()=>s.querySelector(st.cid?'#tlNoteText':'#tlNoteQ')?.focus(),80);
  };
  async function save(){
    const txt=(document.getElementById('tlNoteText')?.value||'').trim();const btn=document.getElementById('tlNoteSave');const msg=document.getElementById('tlNoteMsg');
    const dog=(allDogs||[]).find(d=>d.cid===st.cid);
    if(!dog){msg.textContent='Pick a dog first.';msg.classList.add('err');return;}
    if(!txt){msg.textContent='Write the note first.';msg.classList.add('err');document.getElementById('tlNoteText').focus();return;}
    btn.disabled=true;btn.textContent='Saving…';msg.classList.remove('err');
    const now=new Date();const date=(typeof todayStr==='function'?todayStr():now.toISOString().slice(0,10));const time=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
    try{
      await ensureTab();
      const safe=v=>/^[=+\-@]/.test(v)?"'"+v:v; // the sheet reads typed text as formulas otherwise
      await appendRow(TAB,[date,time,dog.cid,dog.name,st.type,safe(txt),me()]);
      if(cache)cache.push({date,time,cid:dog.cid,dog:dog.name,type:st.type,note:txt,by:me()});
      close();if(typeof toast==='function')toast('Note saved for '+dog.name,'ok');
      if(typeof curDog!=='undefined'&&curDog&&curDog.cid===dog.cid)showOnProfile(dog);
    }catch(e){btn.disabled=false;btn.textContent='Save note';msg.textContent='Could not save: '+e.message;msg.classList.add('err');}
  }

  // ---------- profile: latest notes ----------
  async function showOnProfile(dog){
    const anchor=document.getElementById('profCompat');if(!anchor||!dog)return;
    let box=document.getElementById('profNotes');if(!box){box=document.createElement('div');box.id='profNotes';anchor.before(box);}
    box.innerHTML=`<div class="tl-pn-hd"><b>Notes</b><button type="button" class="tl-pn-add">＋ Add note</button></div><div class="tl-nmute">Loading…</div>`;
    box.querySelector('.tl-pn-add').onclick=()=>window.tlQuickNote(dog.cid);
    const all=await loadAll(false);if(!document.getElementById('profNotes')||(typeof curDog!=='undefined'&&curDog&&curDog.cid!==dog.cid))return;
    const mine=all.filter(n=>n.cid===dog.cid).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,5);
    const list=box.querySelector('.tl-nmute');
    list.outerHTML=mine.length?'<div class="tl-pn-list">'+mine.map(n=>`<div class="tl-pn"><div class="tl-pn-meta"><span class="tl-pn-type">${esc(n.type)}</span>${esc(typeof fmtDateFull==='function'?fmtDateFull(n.date):n.date)} ${esc(n.time)}${n.by?' · '+esc(n.by):''}</div><div>${esc(n.note)}</div></div>`).join('')+'</div>':'<div class="tl-nmute">No notes yet.</div>';
  }
  if(typeof window.buildCompat==='function'){const f=window.buildCompat;window.buildCompat=function(dog){const r=f.apply(this,arguments);try{showOnProfile(dog);}catch(e){}return r;};}
  window.tlNotesReload=()=>loadAll(true);
})();
