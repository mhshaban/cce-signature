/* CCE concept 2: bank-style overview derived from the current demo records. */
(function(){
window.renderSignatureDashboard=function(){
  const el=document.getElementById('signatureBankOverview'),quick=document.getElementById('signatureQuickActions');
  if(!el||!quick)return;
  const ar=currentLang==='ar',now=new Date(),lang=ar?'ar-BH':'en-GB';
  const h=now.getHours(), salut=ar?(h<12?'صباح الخير':'مساء الخير'):(h<12?'Good morning':'Good evening');
  const name=window.CCE_MEMBER?.profile?.full_name||'';
  const display=name==='Preview Administrator'?(ar?'المستخدم التجريبي':'Demo Administrator'):name.split(' ')[0];
  const label=new Intl.DateTimeFormat(lang,{weekday:'long',day:'numeric',month:'long'}).format(now);
  const year=now.getFullYear(),month=now.getMonth()+1,day=now.getDate(),monthKey=year+'-'+String(month).padStart(2,'0');
  const showFinance=typeof window.canUser==='function'&&window.canUser('dashboard.financial_summary.view');
  const vals=Array.from({length:day},(_,i)=>{const date=monthKey+'-'+String(i+1).padStart(2,'0');return income.filter(r=>String(r.date||'').slice(0,10)===date).reduce((sum,r)=>sum+incomeStableShare(r),0)});
  let accumulated=0;const cumulative=[0,...vals.map(v=>(accumulated+=v))];const maximum=Math.max(...cumulative,1), minimum=Math.min(...cumulative,0), range=Math.max(maximum-minimum,1);
  const points=cumulative.map((v,i)=>[4+(i/Math.max(cumulative.length-1,1))*312,82-((v-minimum)/range)*71]);
  const poly=points.map(p=>p.map(n=>n.toFixed(2)).join(',')).join(' ');
  const area='4,88 '+poly+' 316,88';const last=points[points.length-1];
  const periodRows=income.filter(r=>rowMonthKey(r)===monthKey),rev=calcIncomeReceived(periodRows);
  const dateMonth=new Intl.DateTimeFormat(lang,{month:'long'}).format(now);
  el.innerHTML='<div class="sig-bank-greeting"><div><div class="sig-bank-brand">CCE · STABLEOS</div><h2>'+esc(salut+(display?', '+display:''))+'</h2><div class="sig-bank-date">'+esc(label)+'</div></div><img src="icons/logo-gold.png" alt="CCE"></div>'+
  (showFinance?'<div class="sig-bank-total"><div><small>'+ (ar?'إيرادات الشهر':'Monthly stable revenue')+'</small><div class="sig-bank-number"><i>BHD</i>'+Number(rev||0).toLocaleString('en-BH',{minimumFractionDigits:3,maximumFractionDigits:3})+'</div><div class="sig-bank-summary">'+esc(dateMonth)+' · '+(ar?'الإيراد المحصّل بعد حصة المدرب':'Collected revenue after instructor share')+'</div></div><div class="sig-bank-chart" dir="ltr"><svg role="img" aria-label="'+(ar?'الإيراد التراكمي خلال الشهر':'Cumulative stable revenue this month')+'" viewBox="0 0 320 92" preserveAspectRatio="none"><path d="M4 88H316 M4 48H316 M4 11H316" stroke="#FFFFFF" stroke-opacity=".15" fill="none" stroke-width="1"/><polygon points="'+area+'" fill="#C9A24C" fill-opacity=".13"/><polyline points="'+poly+'" fill="none" stroke="#E4C572" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="3.5" fill="#E4C572"/></svg><div class="sig-bank-chart-labels"><span>1 '+esc(dateMonth)+'</span><span>'+day+' '+esc(dateMonth)+'</span></div></div></div>':'');
  const actions=[['horses','horse',ar?'الخيول':'Horses'],['schedule','calendar',ar?'الجدول':'Schedule'],['bookings','clipboard',ar?'الحجوزات':'Bookings'],['reports','file',ar?'التقارير':'Reports']];
  const can=typeof window.cceCanOpenDashPage==='function'?window.cceCanOpenDashPage:()=>false;
  quick.innerHTML=actions.filter(([id])=>can(id)).map(([id,ic,label])=>'<button type="button" class="sig-quick-action" onclick="showDashPage(\''+id+'\',document.getElementById(\'nav-'+id+'\'))">'+cceIcon(ic)+'<span>'+esc(label)+'</span></button>').join('');
};
})();
