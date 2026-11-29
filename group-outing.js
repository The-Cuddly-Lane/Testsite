/* group-outing.js — #82 / #84 (requirement O, policy §7): logging a group outing or activity for several dogs.
   v86 logged every on-site dog at once. The policy says a group walk is at most 6 dogs, and only dogs whose
   owner gave GROUP WALK consent may go. Now "Log for all" opens a short list first:
   - Group outing: dogs with group-walk consent are ticked (first 6); dogs without it are shown but cannot be
     ticked ("No group-walk consent"); a 7th tick is refused. You type where they went.
   - Group activity (at home): every on-site dog can be ticked; no consent or limit applies.
   One Transport-Log (outing) or Activity-Log row is written per ticked dog, as before. Loaded after app.js. */
(function(){
  'use strict';
  if(typeof window.fvBulkLog!=='function')return;
  const _log=window.fvBulkLog,MAX=6;
  const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  window.fvBulkLog=function(kind,detail,chosen){
    if(chosen)return _log.apply(this,arguments);
    const dogs=_fvOnSiteDogs();if(!dogs.length){toast('No dogs on-site','warn');return;}
    const outing=kind==='travel';
    const rows=dogs.map(d=>({d,ok:!outing||_groupWalkOk(d.cid)}));
    let n=0;rows.forEach(r=>{r.on=r.ok&&(!outing||n<MAX);if(r.on)n++;});
    const old=document.getElementById('tlOutScrim');if(old)old.remove();
    const s=document.createElement('div');s.className='tl-scrim';s.id='tlOutScrim';
    s.innerHTML='<div class="tl-sheet" role="dialog" aria-modal="true" aria-labelledby="tlOutH">'+
      '<h2 id="tlOutH" style="margin:0 0 4px;font-size:20px;">'+(outing?'Group outing':'Group activity')+'</h2>'+
      '<p class="tl-out-sub">'+(outing?'Only dogs with group-walk consent can go, '+MAX+' at most (policy §7).':'Tick the dogs that joined in.')+'</p>'+
      '<label class="tl-out-lbl" for="tlOutWhat">'+(outing?'Where did they go?':'What did they do?')+'</label>'+
      '<input class="fi" id="tlOutWhat" placeholder="'+(outing?'e.g. Hengrove Park':'e.g. Snuffle mat')+'" value="'+esc(detail||'')+'">'+
      '<div class="tl-out-list">'+rows.map((r,i)=>'<label class="tl-out-row'+(r.ok?'':' tl-out-no')+'"><input type="checkbox" data-i="'+i+'"'+(r.on?' checked':'')+(r.ok?'':' disabled')+'><span><b>'+esc(r.d.name)+'</b>'+(r.ok?'':'<small>No group-walk consent</small>')+'</span></label>').join('')+'</div>'+
      '<div class="tl-out-count" id="tlOutCount"></div>'+
      '<div style="display:flex;gap:10px;margin-top:12px;"><button class="sbtn2 grey" style="flex:1;background:var(--gr5);color:var(--gr);" id="tlOutCancel">Cancel</button><button class="sbtn2" style="flex:1;" id="tlOutSave">Log it</button></div></div>';
    document.body.appendChild(s);
    const boxes=[...s.querySelectorAll('input[type=checkbox]')];const count=s.querySelector('#tlOutCount');
    const upd=()=>{const k=boxes.filter(b=>b.checked).length;count.textContent=k+' dog'+(k===1?'':'s')+' ticked'+(outing?' · max '+MAX:'');
      if(outing)boxes.forEach(b=>{if(!b.checked&&rows[+b.dataset.i].ok)b.disabled=k>=MAX;});};
    boxes.forEach(b=>b.addEventListener('change',upd));upd();
    const close=()=>s.remove();
    s.addEventListener('click',e=>{if(e.target===s)close();});
    s.querySelector('#tlOutCancel').onclick=close;
    s.querySelector('#tlOutSave').onclick=async()=>{
      const what=s.querySelector('#tlOutWhat').value.trim();const picked=boxes.filter(b=>b.checked).map(b=>rows[+b.dataset.i].d);
      if(!picked.length){toast('Tick at least one dog','warn');return;}
      if(outing&&picked.length>MAX){toast('A group outing is '+MAX+' dogs at most','err');return;}
      if(outing&&picked.some(d=>!_groupWalkOk(d.cid))){toast('Only dogs with group-walk consent can go','err');return;}
      if(!what){toast(outing?'Say where they went':'Say what they did','warn');s.querySelector('#tlOutWhat').focus();return;}
      close();await _log.call(this,kind,what,picked);
    };
    setTimeout(()=>s.querySelector('#tlOutWhat').focus(),50);
  };
})();
