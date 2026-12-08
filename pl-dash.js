/* pl-dash.js — a cleaner P&L dashboard on top of the app's own numbers.
   Wraps updatePL(): the original still fills the targets table (so Save Targets works as before);
   this draws a hero card, a smooth cash-in vs costs chart with hover, profit by month and cash-in by service.
   Same maths as drawChart(): booking revenue split across months, Rover commission and Costs tab as costs. */
(function(){
  if(typeof window.updatePL!=='function')return;
  const ACTIVE=['Prepaid','Fully Paid','Credit'];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const gbp=n=>(n<0?'−':'')+'£'+Math.round(Math.abs(n)).toLocaleString('en-GB');
  const gbpK=n=>{const a=Math.abs(n);return (n<0?'−':'')+'£'+(a>=1000?(a/1000).toFixed(a>=10000?0:1)+'k':Math.round(a));};

  function monthly(yr){
    const m={};MOS.forEach(k=>m[k]={rev:0,cost:0});const svc={};
    (bookings||[]).forEach(r=>{const rev=actualRev(r),rov=r.roverAmt||0,isA=ACTIVE.includes(r.status);
      bkMonthFractions(r).forEach(s=>{if(String(s.y)!==String(yr)||!m[s.mo])return;m[s.mo].rev+=rev*s.frac;if(isA)m[s.mo].cost+=rov*s.frac;const k=r.svc||'Other';svc[k]=(svc[k]||0)+rev*s.frac;});});
    (costs||[]).forEach(c=>{const nd=normDate(c.date);if(!nd||!nd.startsWith(String(yr)))return;const mo=MOS[new Date(nd+'T12:00:00').getMonth()];if(m[mo])m[mo].cost+=(c.amount||0);});
    return {m,svc};
  }
  // monotone cubic (Fritsch–Carlson) so the curve never overshoots below zero
  function smooth(pts){
    const n=pts.length;if(n<2)return'';const dx=[],dy=[],s=[];for(let i=0;i<n-1;i++){dx[i]=pts[i+1][0]-pts[i][0];dy[i]=pts[i+1][1]-pts[i][1];s[i]=dy[i]/dx[i];}
    const t=[s[0]];for(let i=1;i<n-1;i++)t[i]=s[i-1]*s[i]<=0?0:(s[i-1]+s[i])/2;t[n-1]=s[n-2];
    for(let i=0;i<n-1;i++){if(s[i]===0){t[i]=t[i+1]=0;continue;}const a=t[i]/s[i],b=t[i+1]/s[i],h=a*a+b*b;if(h>9){const k=3/Math.sqrt(h);t[i]=k*a*s[i];t[i+1]=k*b*s[i];}}
    let d='M'+pts[0][0].toFixed(1)+','+pts[0][1].toFixed(1);
    for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=' C'+(pts[i][0]+h).toFixed(1)+','+(pts[i][1]+t[i]*h).toFixed(1)+' '+(pts[i+1][0]-h).toFixed(1)+','+(pts[i+1][1]-t[i+1]*h).toFixed(1)+' '+pts[i+1][0].toFixed(1)+','+pts[i+1][1].toFixed(1);}
    return d;
  }
  const niceMax=v=>{if(v<=0)return 100;const p=Math.pow(10,Math.floor(Math.log10(v)));const f=v/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p;};

  function host(){
    let h=document.getElementById('plDash');if(h)return h;
    const pg=document.querySelector('#sc-pl .pg');if(!pg)return null;
    h=document.createElement('div');h.id='plDash';
    const kpi=pg.querySelector('.kpi-g');(kpi||pg.firstElementChild).before(h);
    document.getElementById('sc-pl').classList.add('tl-pl-new');
    return h;
  }

  function draw(){
    const h=host();if(!h)return;
    const yr=document.getElementById('plYear')?.value||String(new Date().getFullYear());
    const now=new Date(),cy=String(now.getFullYear());const isCur=yr===cy;const upto=isCur?now.getMonth():11;
    const {m,svc}=monthly(yr);const prev=monthly(String(+yr-1)).m;const tg=getTargets(yr);
    const rev=MOS.map(k=>m[k].rev),cost=MOS.map(k=>m[k].cost),net=rev.map((v,i)=>v-cost[i]);
    const sum=a=>a.reduce((x,y)=>x+y,0);
    const tRev=sum(rev),tCost=sum(cost),tNet=tRev-tCost;
    const pRevYtd=MOS.slice(0,upto+1).reduce((x,k)=>x+prev[k].rev,0),pCostYtd=MOS.slice(0,upto+1).reduce((x,k)=>x+prev[k].cost,0);
    const yRevYtd=sum(rev.slice(0,upto+1)),yCostYtd=sum(cost.slice(0,upto+1));
    const pNet=pRevYtd-pCostYtd,yNet=yRevYtd-yCostYtd,dNet=yNet-pNet;const hasPrev=pRevYtd>0||pCostYtd>0;
    const revTgt=sum(MOS.map(k=>tg[k].rev)),costTgt=sum(MOS.map(k=>tg[k].cost));
    const margin=tRev>0?Math.round(tNet/tRev*100):0;
    const act=MOS.filter((k,i)=>rev[i]>0||cost[i]>0).length||1;
    const period=isCur?'Jan–'+now.toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'full year';
    const bar=(v,t)=>t>0?`<div class="pl-prog" role="img" aria-label="${Math.round(v/t*100)}% of target"><i style="width:${Math.min(100,v/t*100).toFixed(1)}%"></i></div><div class="pl-sub">${Math.round(v/t*100)}% of ${gbp(t)} target</div>`:`<div class="pl-sub">No target set</div>`;

    // ---- main chart ----
    const W=Math.max(320,Math.min(1100,Math.round((h.clientWidth||1000)-36))),H=W<560?220:270,L=W<560?40:50,R=16,T=16,B=28,cw=W-L-R,ch=H-T-B;
    const hasT=MOS.some(k=>tg[k].rev>0);
    const max=niceMax(Math.max(...rev,...cost,...(hasT?MOS.map(k=>tg[k].rev):[0]),1));
    const x=i=>L+i*cw/11,y=v=>T+ch-Math.max(0,v)/max*ch;
    const shown=isCur?upto+1:12;
    const pr=rev.slice(0,shown).map((v,i)=>[x(i),y(v)]),pc=cost.slice(0,shown).map((v,i)=>[x(i),y(v)]);
    let grid='';for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);grid+=`<line x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}" class="pl-grid"/><text x="${L-8}" y="${yy+4}" class="pl-ax" text-anchor="end">${gbpK(v)}</text>`;}
    const xl=MOS.map((k,i)=>`<text x="${x(i)}" y="${H-8}" class="pl-ax${i===upto&&isCur?' now':''}" text-anchor="middle">${W<560?k[0]:k}</text>`).join('');
    const tline=hasT?`<path d="${smooth(MOS.map((k,i)=>[x(i),y(tg[k].rev)]))}" class="pl-tgt"/>`:'';
    const area=pr.length>1?`<path d="${smooth(pr)} L${pr[pr.length-1][0]},${T+ch} L${pr[0][0]},${T+ch} Z" fill="url(#plRevFill)"/>`:'';
    const last=pr.length-1;
    const endLbl=pr.length?`<text x="${Math.min(pr[last][0]+6,W-R-40)}" y="${pr[last][1]-8}" class="pl-end rev">Cash in</text><text x="${Math.min(pc[last][0]+6,W-R-40)}" y="${pc[last][1]+16}" class="pl-end cost">Costs</text>`:'';
    const chart=`<svg viewBox="0 0 ${W} ${H}" class="pl-svg" role="img" aria-label="Cash in and costs by month, ${esc(yr)}">
      <defs><linearGradient id="plRevFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--pl-rev);stop-opacity:.28"/><stop offset="1" style="stop-color:var(--pl-rev);stop-opacity:0"/></linearGradient></defs>
      ${grid}${xl}${tline}${area}
      ${pr.length>1?`<path d="${smooth(pc)}" class="pl-line cost"/><path d="${smooth(pr)}" class="pl-line rev"/>`:''}
      ${pr.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="0" class="pl-dot rev" data-i="${i}"/>`).join('')}
      ${pc.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="0" class="pl-dot cost" data-i="${i}"/>`).join('')}
      <line class="pl-cross" x1="0" x2="0" y1="${T}" y2="${T+ch}" style="opacity:0"/>
      ${endLbl}
      ${MOS.slice(0,shown).map((k,i)=>`<rect x="${x(i)-cw/22}" y="${T}" width="${cw/11}" height="${ch}" fill="transparent" data-hit="${i}"/>`).join('')}
    </svg>`;

    // ---- profit by month (diverging around zero) ----
    const pmax=niceMax(Math.max(...net.map(Math.abs),1));const anyNeg=net.slice(0,shown).some(v=>v<0),anyPos=net.slice(0,shown).some(v=>v>0);const PW=Math.max(280,Math.min(560,Math.round(((h.clientWidth||1000)>760?(h.clientWidth-12)/2:h.clientWidth)-36))),PH=140,pz=anyNeg&&anyPos?PH/2:anyNeg?8:PH-2,span=anyNeg&&anyPos?PH/2-14:PH-16;
    const pb=net.map((v,i)=>{const bw=PW/12-6,bx=i*PW/12+3,hgt=Math.abs(v)/pmax*span;if(i>=shown)return`<rect x="${bx}" y="${pz-1}" width="${bw}" height="2" rx="1" class="pl-pnone"/>`;
      return `<rect x="${bx}" y="${v>=0?pz-hgt:pz}" width="${bw}" height="${Math.max(2,hgt)}" rx="4" class="${v>=0?'pl-pos':'pl-neg'}"><title>${MOS[i]}: ${gbp(v)}</title></rect>`;}).join('');
    const pl=MOS.map((k,i)=>`<text x="${i*PW/12+PW/24}" y="${PH+12}" class="pl-ax" text-anchor="middle">${k[0]}</text>`).join('');
    let best=-1,worst=-1;net.slice(0,shown).forEach((v,i)=>{if(rev[i]||cost[i]){if(best<0||v>net[best])best=i;if(worst<0||v<net[worst])worst=i;}});

    // ---- cash in by service ----
    const sv=Object.entries(svc).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]);const smax=sv.length?sv[0][1]:1;
    const svHtml=sv.length?sv.map(([k,v])=>`<div class="pl-svc"><div class="pl-svc-t"><span>${esc(k)}</span><b>${gbp(v)}</b></div><div class="pl-svc-b"><i style="width:${(v/smax*100).toFixed(1)}%"></i></div><div class="pl-sub">${tRev>0?Math.round(v/tRev*100):0}% of cash in</div></div>`).join(''):'<div class="pl-sub">No bookings in '+esc(yr)+' yet.</div>';

    h.innerHTML=`
    <section class="pl-hero">
      <div class="pl-hero-main">
        <div class="pl-lbl">Net profit · ${esc(yr)}</div>
        <div class="pl-big ${tNet<0?'neg':''}">${gbp(tNet)}</div>
        <div class="pl-chips">
          <span class="pl-chip">${margin}% margin</span>
          ${hasPrev?`<span class="pl-chip ${dNet>=0?'up':'down'}">${dNet>=0?'▲':'▼'} ${gbp(Math.abs(dNet))} vs ${+yr-1} (${period})</span>`:`<span class="pl-chip">No ${+yr-1} figures to compare</span>`}
        </div>
      </div>
      <div class="pl-kpis">
        <div class="pl-kpi"><div class="pl-lbl"><i class="pl-key rev"></i>Cash in</div><div class="pl-val">${gbp(tRev)}</div>${bar(tRev,revTgt)}</div>
        <div class="pl-kpi"><div class="pl-lbl"><i class="pl-key cost"></i>Costs</div><div class="pl-val">${gbp(tCost)}</div>${bar(tCost,costTgt)}</div>
        <div class="pl-kpi"><div class="pl-lbl">Average profit / month</div><div class="pl-val">${gbp(tNet/act)}</div><div class="pl-sub">over ${act} active month${act===1?'':'s'}</div></div>
      </div>
    </section>
    <section class="pl-card">
      <div class="pl-card-hd"><h3>Cash in vs costs</h3><div class="pl-legend"><span><i class="pl-key rev"></i>Cash in</span><span><i class="pl-key cost"></i>Costs</span>${hasT?'<span><i class="pl-key tgt"></i>Cash-in target</span>':''}</div></div>
      <div class="pl-chart">${chart}<div class="pl-tip" role="status" aria-live="polite"></div></div>
    </section>
    <div class="pl-two">
      <section class="pl-card"><div class="pl-card-hd"><h3>Profit by month</h3></div>
        <svg viewBox="0 -4 ${PW} ${PH+20}" class="pl-svg" role="img" aria-label="Profit by month"><line x1="0" x2="${PW}" y1="${pz}" y2="${pz}" class="pl-zero"/>${pb}${pl}</svg>
        <div class="pl-sub">${best>=0?`Best: <b>${MOS[best]}</b> ${gbp(net[best])}`:''}${worst>=0&&worst!==best?` · Lowest: <b>${MOS[worst]}</b> ${gbp(net[worst])}`:''}</div></section>
      <section class="pl-card"><div class="pl-card-hd"><h3>Cash in by service</h3></div>${svHtml}</section>
    </div>
    <div class="pl-tbl-hd">Monthly targets and actuals</div>`;

    // hover: crosshair + tooltip
    const svg=h.querySelector('.pl-chart svg'),tip=h.querySelector('.pl-tip'),cross=svg.querySelector('.pl-cross');
    const show=i=>{cross.setAttribute('x1',x(i));cross.setAttribute('x2',x(i));cross.style.opacity=1;
      svg.querySelectorAll('.pl-dot').forEach(d=>d.setAttribute('r',+d.dataset.i===i?5:0));
      tip.innerHTML=`<b>${MOS[i]} ${esc(yr)}</b><div><i class="pl-key rev"></i>Cash in <span>${gbp(rev[i])}</span></div><div><i class="pl-key cost"></i>Costs <span>${gbp(cost[i])}</span></div><div class="pl-tip-net">Profit <span>${gbp(net[i])}</span></div>`;
      const left=x(i)/W*100;tip.style.left=left+'%';tip.style.transform=left>70?'translateX(calc(-100% - 12px))':'translateX(12px)';tip.classList.add('on');};
    const hide=()=>{cross.style.opacity=0;tip.classList.remove('on');svg.querySelectorAll('.pl-dot').forEach(d=>d.setAttribute('r',0));};
    svg.querySelectorAll('[data-hit]').forEach(r=>{const i=+r.dataset.hit;r.addEventListener('mouseenter',()=>show(i));r.addEventListener('click',()=>show(i));});
    svg.addEventListener('mouseleave',hide);
  }

  const orig=window.updatePL;
  window.updatePL=function(){const r=orig.apply(this,arguments);try{draw();}catch(e){console.error('pl-dash',e);}return r;};
  let rt,lw=0;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const h=document.getElementById('plDash');if(h&&h.offsetParent&&Math.abs(h.clientWidth-lw)>40){lw=h.clientWidth;try{draw();}catch(e){}}},200);});
})();
