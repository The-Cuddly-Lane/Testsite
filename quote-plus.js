/* quote-plus.js — easier, clearer quotes.
   #87 Multi-dog: "Same owner" chips to add the owner's other dogs in one tap; per-line dog chips (one dog can have
       different dates: untick it on one line, add another line for it); a per-dog subtotal in the price panel and message.
   #80 Loyalty in the quote: for each selected dog, the benefits it has earned this year (free night, free day care day,
       past-customer %) are offered as ticks, applied to the price, shown in the message, and the free night/day is
       written to the new booking's DiscountNotes so it is not given twice. Price-lock is shown as a reminder only.
   Price panel: light card with per-dog groups, savings, total, prepayment / balance.
   Boarding pick-up time defaults to the drop-off time, with a warning when a later pick-up adds the extra-hours charge.
   Wraps the app's own functions (calcMultiQ, renderSvcLines, _syncDogsToLines, onMLSvc); the maths for each service
   line is unchanged. */
(function(){
  if(typeof window.calcMultiQ!=='function')return;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const SETTLED=['Booked','Prepaid','Fully Paid','Credit','Completed'];
  const phoneKey=p=>{const d=String(p||'').replace(/\D/g,'');return d.length>=9?d.slice(-10):'';};
  const ownerKey=o=>String(o||'').trim().toLowerCase().replace(/\s+/g,' ');
  const dogBy=cid=>(allDogs||[]).find(d=>d.cid===cid);
  const reNm=n=>new RegExp(' - '+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?: |$)');

  // ---------- #87 same owner ----------
  function sameOwnerDogs(){
    const sel=_selDogs||[];if(!sel.length)return {owner:'',dogs:[]};
    const keys=new Set(),names=new Set();let owner='';
    sel.forEach(c=>{const d=dogBy(c);if(!d)return;const k=phoneKey(d.phone||d.phone1);if(k)keys.add(k);const o=ownerKey(d.owner);if(o){names.add(o);owner=owner||d.owner;}});
    const dogs=(allDogs||[]).filter(d=>!sel.includes(d.cid)&&!/inactive|archiv|deceas/i.test(d.status||'')&&((keys.size&&keys.has(phoneKey(d.phone||d.phone1)))||(names.size&&names.has(ownerKey(d.owner)))));
    return {owner,dogs};
  }
  function renderOwnerBar(){
    const ms=document.getElementById('q_dog_ms');if(!ms)return;
    let bar=document.getElementById('tlQOwner');if(!bar){bar=document.createElement('div');bar.id='tlQOwner';ms.before(bar);}
    const {owner,dogs}=sameOwnerDogs();
    if(!dogs.length){bar.innerHTML='';bar.style.display='none';return;}
    bar.style.display='';
    bar.innerHTML=`<div class="tlq-own-t">Same owner${owner?' ('+esc(owner)+')':''} — add their other dog${dogs.length>1?'s':''}:</div><div class="tlq-chips">`+
      dogs.map(d=>`<button type="button" class="tlq-chip" data-add="${esc(d.cid)}">＋ ${esc(d.name)}</button>`).join('')+
      (dogs.length>1?`<button type="button" class="tlq-chip tlq-all" data-add="*">Add all ${dogs.length}</button>`:'')+`</div>`;
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('#tlQOwner [data-add]');if(!b)return;
    const ids=b.dataset.add==='*'?sameOwnerDogs().dogs.map(d=>d.cid):[b.dataset.add];
    ids.forEach(cid=>{const i=(allDogs||[]).findIndex(d=>d.cid===cid);if(i>=0&&!_selDogs.includes(cid))toggleQDog(i);});
  });

  // ---------- #87 per-line dog chips (override) ----------
  const _sync=window._syncDogsToLines;
  window._syncDogsToLines=function(){
    const ordered=_orderedSel();
    (_svcLines||[]).forEach(l=>{if(l.svc==='extra'||l.svc==='taxi')return;
      if(l.custom){l.dogs=ordered.filter(c=>(l.dogs||[]).includes(c));if(!l.dogs.length){l.dogs=[...ordered];l.custom=false;}}else l.dogs=[...ordered];});
  };
  const _rsl=window.renderSvcLines;
  window.renderSvcLines=function(){
    const r=_rsl.apply(this,arguments);
    try{const c=document.getElementById('svcLines');if(!c||!(_svcLines||[]).length)return r;
      const rows=[...c.children];const sel=_orderedSel();
      (_svcLines||[]).forEach((l,i)=>{const row=rows[i];if(!row)return;
        const strong=row.querySelector('span[style*="color:var(--gr3)"]');
        if(strong&&l.dogs&&l.dogs.length)strong.textContent=strong.textContent.replace(l.dogs.join(' & '),l.dogs.map(_nm).join(' & '));
        if(l.svc==='extra'||l.svc==='taxi'||sel.length<2)return;
        const chips=document.createElement('div');chips.className='tlq-ldogs';
        chips.innerHTML='<span>Dogs on this line:</span>'+sel.map(cid=>`<button type="button" class="tlq-chip sm${(l.dogs||[]).includes(cid)?' on':''}" data-line="${i}" data-dog="${esc(cid)}" aria-pressed="${(l.dogs||[]).includes(cid)}">${esc(_nm(cid))}</button>`).join('');
        row.after(chips);});
    }catch(e){}
    return r;
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('.tlq-ldogs [data-line]');if(!b)return;
    const l=_svcLines[+b.dataset.line];if(!l)return;const cid=b.dataset.dog;const has=(l.dogs||[]).includes(cid);
    if(has&&l.dogs.length===1){if(typeof toast==='function')toast('A line needs at least one dog — remove the line instead','err');return;}
    const set=new Set(l.dogs||[]);has?set.delete(cid):set.add(cid);l.dogs=_orderedSel().filter(c=>set.has(c));l.custom=true;
    renderSvcLines();calcMultiQ();
  });

  // ---------- boarding pick-up default + extra-hours warning ----------
  let etTouched=false;
  function hint(){
    const w=document.getElementById('ml_date_wrap');if(!w)return;let h=document.getElementById('tlqHrs');
    if(!h){h=document.createElement('div');h.id='tlqHrs';h.className='tlq-hint';w.appendChild(h);}
    const svc=document.getElementById('ml_svc')?.value,st=document.getElementById('ml_st')?.value||'09:00',et=document.getElementById('ml_et')?.value||'09:00';
    if(svc!=='boarding'&&svc!=='dogsit'){h.style.display='none';return;}
    const {exHrs}=stayNightsHrs('2026-01-01',st,'2026-01-02',et);
    h.style.display='';h.className='tlq-hint'+(exHrs>0?' warn':'');
    h.textContent=exHrs>0?`Pick-up ${et} is ${exHrs.toFixed(1)}h after drop-off ${st}, so the last day is charged as extra hours (${exHrs<8?'+50%':'+100%, a full night'}).`:`Pick-up by ${st} (the drop-off time) — no extra-hours charge.`;
  }
  if(typeof window.onMLSvc==='function'){const f=window.onMLSvc;window.onMLSvc=function(){const r=f.apply(this,arguments);
    try{const svc=document.getElementById('ml_svc')?.value,st=document.getElementById('ml_st'),et=document.getElementById('ml_et');
      if(!etTouched&&st&&et){if(svc==='boarding'||svc==='dogsit')et.value=st.value||'09:00';else if(svc==='daycare')et.value='18:00';}hint();}catch(e){}return r;};}
  document.addEventListener('input',e=>{if(e.target.id==='ml_et'){etTouched=true;hint();}else if(e.target.id==='ml_st'){const svc=document.getElementById('ml_svc')?.value,et=document.getElementById('ml_et');if(!etTouched&&et&&(svc==='boarding'||svc==='dogsit'))et.value=e.target.value;hint();}});
  const _add=window.addSvcLine;window.addSvcLine=function(){const r=_add.apply(this,arguments);etTouched=false;return r;};

  // ---------- #80 loyalty ----------
  const offOff=new Set();// "cid|kind" the user unticked
  function nightRate(l,cid,r){const add=_addDogs.includes(cid);const hd=getHolDates(l.sd,l.ed);const {nights}=stayNightsHrs(l.sd,l.st2||'09:00',l.ed,l.et||'18:00');
    let s=0,d=new Date(l.sd+'T12:00:00');for(let i=0;i<nights;i++){if(!hd.includes(d.toISOString().split('T')[0]))s++;d.setDate(d.getDate()+1);}
    if(add)return s>0?r.board_add:holRate(r.board_add);return l.rate>0?l.rate:(s>0?r.board_std:holRate(r.board_std));}
  function offers(){
    const cfg=getLoyalty();const r=getRates();const out=[];const today=(typeof todayStr==='function'?todayStr():new Date().toISOString().slice(0,10));
    if(!(cfg.free||cfg.dc||cfg.disc||cfg.lock))return {cfg,out};
    _orderedSel().forEach(cid=>{
      const li=loyaltyInfo(cid);const name=_nm(cid);
      const bl=(_svcLines||[]).findIndex(l=>(l.svc==='boarding')&&l.sd&&l.ed&&(l.dogs||[]).includes(cid));
      if(li.free&&li.free.avail>0&&bl>=0){const v=nightRate(_svcLines[bl],cid,r);out.push({cid,name,kind:'night',line:bl,amt:v,label:`1 free night for ${name}`,note:'Loyalty free night',why:`${li.free.count} nights this year · ${li.free.avail} free night${li.free.avail>1?'s':''} earned`});}
      const dl=(_svcLines||[]).findIndex(l=>/daycare/.test(l.svc)&&l.sd&&(l.dogs||[]).includes(cid));
      if(li.dc&&li.dc.avail>0&&dl>=0){const l=_svcLines[dl];const hol=isHol(l.sd);const add=_addDogs.includes(cid);const v=add?(hol?holRate(r.day_add):r.day_add):(l.rate>0?l.rate:(hol?holRate(r.day_std):r.day_std));
        out.push({cid,name,kind:'day',line:dl,amt:v,label:`1 free day care day for ${name}`,note:'Loyalty free day',why:`${li.dc.count} days this year · ${li.dc.avail} free day${li.dc.avail>1?'s':''} earned`});}
      if(cfg.disc&&cfg.discP>0){const past=(bookings||[]).some(b=>b.customerId===cid&&(b.ch||'TCL')!=='Rover'&&SETTLED.includes(b.status)&&(b.ed||b.sd)&&(b.ed||b.sd)<today);
        if(past)out.push({cid,name,kind:'pct',pct:cfg.discP,label:`${cfg.discP}% past-customer discount for ${name}`,note:'Past-customer '+cfg.discP+'%',why:'Has stayed with you before'});}
    });
    return {cfg,out};
  }

  // ---------- price panel + apply ----------
  const _calc=window.calcMultiQ;
  window.calcMultiQ=function(){
    const r=_calc.apply(this,arguments);
    try{apply();}catch(e){console.error('quote-plus',e);}
    try{renderOwnerBar();}catch(e){}
    return r;
  };
  function apply(){
    const res=document.getElementById('q_result');
    if(!_svcLines.length||!_cr||!_cr.lines){const p=document.getElementById('tlqPrice');if(p)p.innerHTML='';return;}
    const sel=_orderedSel();const names=sel.map(_nm);
    // group base lines (everything before the manual discount line) by dog
    const base=_cr.lines.filter(l=>!/^Discount/.test(l[0]));const disc=_cr.lines.filter(l=>/^Discount/.test(l[0]));
    const groups=names.map((n,i)=>({cid:sel[i],name:n,add:_addDogs.includes(sel[i]),lines:[],sum:0}));const shared={name:'Shared',lines:[],sum:0};
    base.forEach(l=>{const g=groups.find(g=>reNm(g.name).test(l[0]));(g||shared).lines.push(l);(g||shared).sum+=l[1];});
    groups.forEach(g=>g.gross=g.sum);
    // loyalty
    const {cfg,out}=offers();let save=0;const used=[];
    out.forEach(o=>{const key=o.cid+'|'+o.kind;o.on=!offOff.has(key);if(!o.on)return;
      const g=groups.find(g=>g.cid===o.cid);let a=roundGBP(o.kind==='pct'?(g?g.sum:0)*o.pct/100:o.amt);a=Math.min(a,g?g.sum:a);o.val=a;if(a<=0)return;
      save+=a;used.push(o);if(g)g.sum-=a;if(_cr.dogRevMap&&_cr.dogRevMap[o.cid]!=null)_cr.dogRevMap[o.cid]=Math.max(0,_cr.dogRevMap[o.cid]-a);});
    out.forEach(o=>{if(o.val==null&&o.kind==='pct'){const g=groups.find(g=>g.cid===o.cid);o.val=roundGBP((g?g.sum:0)*o.pct/100);}});
    if(save>0){
      const total=Math.max(0,_cr.total-save);const pct=parseInt(document.getElementById('q_prepay_pct')?.value)||50;const prepay=roundGBP(total*pct/100);
      used.forEach(o=>_cr.lines.push(['🎁 '+o.label,-roundGBP(o.val)]));
      _cr.total=total;_cr.prepayAmt=prepay;_cr.finalAmt=total-prepay;
      const ll='🎁 Loyalty: '+used.map(o=>o.label+' (-'+fmtGBP(roundGBP(o.val))+')').join(', ');
      _cr.discLine=(_cr.discLine?_cr.discLine+'\n':'')+ll;
      document.getElementById('q_total').textContent=fmtGBP(total);document.getElementById('q_prepay_show').textContent=fmtGBP(prepay);document.getElementById('q_final_show').textContent=fmtGBP(total-prepay);
    }
    // notes for bookings created from this quote (free night/day must be recorded so it is not given twice)
    window._tlQuoteNotes={};used.forEach(o=>{const k=o.cid+'|'+(o.kind==='pct'?'*':o.line);window._tlQuoteNotes[k]=(window._tlQuoteNotes[k]?window._tlQuoteNotes[k]+'; ':'')+o.note+' (-'+fmtGBP(roundGBP(o.val))+', quote '+(typeof todayStr==='function'?todayStr():'')+')';});
    // per-dog block in the customer message when 2+ dogs
    if(groups.length>1&&Array.isArray(_cr.descParts)&&!_cr.descParts.some(p=>/^Per dog:/.test(p)))_cr.descParts.push('Per dog:\n'+groups.map(g=>g.name+': '+fmtGBP(roundGBP(g.gross))).join('\n')+(shared.lines.length?'\nShared: '+fmtGBP(roundGBP(shared.sum)):''));

    {const ap=document.getElementById('q_actual_prepay');if(ap&&!ap.value)ap.placeholder='Defaults to '+fmtGBP(_cr.prepayAmt);}
    // ----- render -----
    let host=document.getElementById('tlqPrice');if(!host){host=document.createElement('div');host.id='tlqPrice';res.prepend(host);res.classList.add('tlq-on');}
    const clean=(t,g)=>{t=t.replace(/^\S+\s/,'');if(g&&g.cid)t=t.replace(reNm(g.name),' ').replace(/\((primary|additional)\)/,'').replace(/\s{2,}/g,' ').trim();return t;};
    const row=(l,g)=>`<div class="tlq-ln"><span>${esc(clean(l[0],g))}</span><b>${l[1]<0?'−':''}${fmtGBP(Math.abs(l[1]))}</b></div>`;
    const grp=g=>g.lines.length?`<div class="tlq-grp"><div class="tlq-grp-hd"><span>${esc(g.name)}${g.add===true?' <em>additional dog</em>':g.add===false&&groups.length>1?' <em>primary</em>':''}</span><b>${fmtGBP(roundGBP(g.sum))}</b></div>${g.lines.map(l=>row(l,g)).join('')}${used.filter(o=>o.cid===g.cid).map(o=>`<div class="tlq-ln save"><span>🎁 ${esc(o.label.replace(' for '+g.name,''))}</span><b>−${fmtGBP(roundGBP(o.val))}</b></div>`).join('')}</div>`:'';
    const loy=out.length||cfg.lock?`<div class="tlq-loy"><div class="tlq-loy-t">Loyalty this year</div>${out.map(o=>`<label class="tlq-loy-r"><input type="checkbox" data-loy="${esc(o.cid+'|'+o.kind)}"${o.on?' checked':''}><span><b>${esc(o.label)}</b> <em>−${fmtGBP(roundGBP(o.val||0))}</em><small>${esc(o.why)}</small></span></label>`).join('')}${cfg.lock?`<div class="tlq-hint">Price-lock is on: a dog returning within ${cfg.lockM} months keeps last year's rate. Old rates aren't stored, so type last year's rate in "Manual rate" if it applies.</div>`:''}</div>`:'';
    host.innerHTML=`<div class="tlq-card">
      <div class="tlq-tot"><div><div class="tlq-lbl">Total to quote</div><div class="tlq-big">${fmtGBP(_cr.total)}</div>${save>0?`<div class="tlq-saved">Includes ${fmtGBP(save)} loyalty saving</div>`:''}</div>
        <div class="tlq-pay"><div><span>Prepayment</span><b>${esc(document.getElementById('q_prepay_show').textContent)}</b></div><div><span>Balance later</span><b>${esc(document.getElementById('q_final_show').textContent)}</b></div></div></div>
      ${groups.map(grp).join('')}${grp(shared)}
      ${disc.map(l=>`<div class="tlq-ln disc"><span>${esc(l[0])}</span><b>−${fmtGBP(Math.abs(l[1]))}</b></div>`).join('')}
      ${loy}</div>`;
  }
  document.addEventListener('change',e=>{const c=e.target.closest('#tlqPrice [data-loy]');if(!c)return;c.checked?offOff.delete(c.dataset.loy):offOff.add(c.dataset.loy);calcMultiQ();});
  window.tlQuoteDiscNote=function(cid,lineIdx){const n=window._tlQuoteNotes||{};return [n[cid+'|'+lineIdx],n[cid+'|*']].filter(Boolean).join('; ');};
})();
