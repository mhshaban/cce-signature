// Horse profile shell and tab controller.
(function(){
  window.CCE=window.CCE||{}; CCE.horseProfile=CCE.horseProfile||{};
  const tabs=[['overview','Overview'],['medical','Medical'],['vaccines','Vaccinations'],['care','Care & Alerts'],['movement','Movement'],['timeline','Timeline']];
  CCE.horseProfile.selectTab=function(tab){
    document.querySelectorAll('.horse-profile-tab').forEach(x=>x.classList.toggle('active',x.dataset.tab===tab));
    document.querySelectorAll('.horse-profile-pane').forEach(x=>x.hidden=x.id!==`hpp-${tab}`);
    CCE.events?.emit('horse-profile:tab-changed',{tab});
  };
  CCE.horseProfile.render=function(h,p){
    const score=healthScore(h);
    const nav=tabs.map(([id,label],i)=>`<button class="horse-profile-tab ${i?'':'active'}" data-tab="${id}" onclick="profileTab(${h.id},'${id}')">${label}</button>`).join('');
    const panes=tabs.map(([id])=>`<section class="horse-profile-pane" id="hpp-${id}" ${id==='overview'?'':'hidden'}>${CCE.horseProfile.panels[id](h,p)}</section>`).join('');
    const ar=currentLang==='ar';
    const isDemoPhoto=String(h.id)==='1' && String(h.horse_name)==='Royal Champion' && window.CCEPreviewStorage;
    const photo=isDemoPhoto?'<img src="assets/signature/hero.jpg" alt="Illustrative horse photograph"><small>'+(ar?'صورة توضيحية':'Illustrative photo')+'</small>':cceIcon('horse');
    const born=h.birth_date?new Date(h.birth_date):null;
    const elapsed=born&&Number.isFinite(born.getTime())?Math.floor((Date.now()-born.getTime())/(365.25*86400000)):null;
    const meta=[h.breed,h.sex,elapsed!==null&&elapsed>=0?elapsed+(ar?' سنوات':' years'):null,(ar?'إسطبل ':'Stable ')+(h.stable_no||'—')].filter(Boolean).map(esc).join(' · ');
    return `<div class="horse-profile-shell"><div class="horse-profile-hero sig-passport-header"><div class="sig-passport-photo">${photo}</div><div class="sig-passport-info"><span class="sig-passport-label">${ar?'جواز الخيل':'Horse passport'}</span><h3>${esc(h.horse_name)}</h3><p>${meta}</p><div class="sig-passport-badges"><span class="badge">${esc(h.status||'—')}</span>${healthStatusHTML(p.health_status||'Healthy')}</div><div class="horse-profile-score ${scoreClass(score)}"><b>${score}</b><span>${ar?'مؤشر الصحة':'Health score'}</span></div></div></div><div class="horse-profile-tabs">${nav}</div>${panes}</div>`;
  };
  CCE.horseProfile.open=function(id){
    const h=CCE.horses.find(horses,id); if(!h)return;
    const p=healthProfileFor(id)||{};
    openModal('Horse Profile — '+h.horse_name,CCE.horseProfile.render(h,p));
    document.querySelector('#modalOverlay .modal')?.classList.add('horse-profile-modal');
    CCE.events?.emit('horse-profile:opened',{horseId:id});
  };
})();
