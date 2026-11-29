/* failed-trial.js — customer request (Katie & Osbert, 29 Nov 2026):
   "Failed trial log (e.g. Bruno): make sure it shows that the dog failed if the owner sends a booking request again,
   with the reason for the failure."
   A dog has FAILED a trial when any Compatibility (Trial-Log) record involving it has a bad result
   (Fight, Not suitable or Not good: the same rule the compatibility engine already uses). The reason is that
   record's Observations. The warning shows wherever a new request for that dog is handled:
   - the booking form, as soon as the dog is picked (new or edited booking);
   - Check dates, when the dog is picked and when the dates are checked;
   - Bookings list rows, Today cards (a "⛔ Failed trial" flag, from app.js) and the top of the dog's profile.
   Read-only: nothing is written. Loaded after app.js. */
(function(){
  'use strict';
  const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  // every bad compatibility record involving this dog, newest first: {date, result, reason, with}
  function failedTrials(cid){
    if(!cid||typeof trialLogs==='undefined')return [];
    const out=[];
    trialLogs.forEach(t=>{
      const result=String(t.suitable||'').trim();if(!result||!_compatMeta(result).bad)return;
      const owner=_dogByCid(t.cid)||allDogs.find(d=>(d.name||'').toLowerCase()===(t.dog||'').toLowerCase());
      const parties=[owner?owner.cid:(t.cid||'')];const names=[owner?owner.name:(t.dog||'')];
      String(t.mixedWith||'').split(/[,;]+/).map(x=>x.trim()).filter(Boolean).forEach(tok=>{const d=_resolveParty(tok);parties.push(d?d.cid:'');names.push(d?d.name:tok);});
      const i=parties.indexOf(cid);if(i<0)return;
      const others=names.filter((n,j)=>j!==i&&n).join(', ');
      out.push({date:t.date||'',result,reason:String(t.obs||'').trim(),with:others});
    });
    return out.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  }
  function text(cid){const f=failedTrials(cid);if(!f.length)return '';const x=f[0];
    return 'Failed trial'+(x.date?' on '+fmtDate(x.date):'')+(x.with?' with '+x.with:'')+': '+x.result+(x.reason?' — '+x.reason:' — no reason recorded')+(f.length>1?' (+'+(f.length-1)+' more)':'');}
  window.tlFailedTrials=failedTrials;window.tlFailedTrialText=text;

  function banner(cid){
    const f=failedTrials(cid);if(!f.length)return '';const d=_dogByCid(cid)||{};
    return '<div class="tl-fail-banner" role="alert"><div class="tl-fail-h">⛔ '+esc(d.name||'This dog')+' failed a trial before</div>'+
      f.slice(0,3).map(x=>'<div class="tl-fail-row"><b>'+esc(x.result)+'</b>'+(x.with?' with '+esc(x.with):'')+(x.date?' · '+esc(fmtDate(x.date)):'')+
        '<div class="tl-fail-why">'+(x.reason?'Reason: '+esc(x.reason):'No reason recorded — add it in the Compatibility log')+'</div></div>').join('')+
      (f.length>3?'<div class="tl-fail-why">+'+(f.length-3)+' more on the dog\'s profile</div>':'')+'</div>';
  }
  function put(hostAfter,id,html){
    let el=document.getElementById(id);
    if(!html){if(el)el.remove();return;}
    if(!el){el=document.createElement('div');el.id=id;hostAfter.after(el);}
    el.innerHTML=html;
  }

  // booking form: whenever the dog changes (also called when the form opens)
  if(typeof window.updateDogIdHint==='function'){const f=window.updateDogIdHint;window.updateDogIdHint=function(){const r=f.apply(this,arguments);
    try{const sel=document.getElementById('bm_dog');const anchor=document.getElementById('bm_dog_id')||sel;if(sel&&anchor)put(anchor,'tlFailBk',banner(sel.value));}catch(e){}return r;};}

  // Check dates: when a dog is picked, and on every check
  function avBanner(){try{const cid=(document.getElementById('av_dog')||{}).value||'';const host=document.getElementById('av_dog_search');
    if(host)put(host.closest('div')||host,'tlFailAv',banner(cid));}catch(e){}}
  ['pickAvDog','runAvailCheck'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){const r=f.apply(this,arguments);avBanner();return r;};});

  // profile: banner above the Compatibility card
  if(typeof window.buildCompat==='function'){const f=window.buildCompat;window.buildCompat=function(dog){const r=f.apply(this,arguments);
    try{const el=document.getElementById('profCompat');if(el&&dog)put(el,'tlFailProf',banner(dog.cid));if(el&&document.getElementById('tlFailProf'))el.before(document.getElementById('tlFailProf'));}catch(e){}return r;};}

  // Bookings list: mark the dog's name
  if(typeof window.renderBk==='function'){const f=window.renderBk;window.renderBk=function(){const r=f.apply(this,arguments);
    try{document.querySelectorAll('#bkBody tr').forEach(tr=>{const oc=tr.getAttribute('onclick')||'';const m=oc.match(/'([^']+)'/);if(!m)return;
      const bk=bookings.find(b=>b.id===m[1]);if(!bk||!failedTrials(bk.customerId).length)return;const td=tr.querySelector('td');
      if(td&&!td.querySelector('.tl-fail-tag'))td.insertAdjacentHTML('beforeend',' <span class="tl-fail-tag" title="'+esc(text(bk.customerId))+'">⛔ Failed trial</span>');});}catch(e){}return r;};}
})();
