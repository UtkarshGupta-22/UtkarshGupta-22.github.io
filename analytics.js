'use strict';
// Replace only this empty value with your GA4 Web stream Measurement ID (G-...).
const PORTFOLIO_GA4_ID = 'G-LMRPBTXDP9';
(() => {
  if (!/^G-[A-Z0-9]+$/.test(PORTFOLIO_GA4_ID) || !/^https?:$/.test(location.protocol)) return;
  const id=PORTFOLIO_GA4_ID, key='portfolio_analytics_consent_v1';
  let enabled=false, loaded=false, choice=null;
  try { choice=localStorage.getItem(key); } catch {}
  const canonical='https://utkarshgupta.me/';
  const referrer=(()=>{try{return document.referrer?new URL(document.referrer).origin:''}catch{return ''}})();
  const context={page_location:canonical,page_referrer:referrer,page_title:document.title};
  const footer=document.querySelector('.footer');
  const settings=document.createElement('button');
  settings.type='button';settings.className='analytics-settings';settings.textContent='Analytics preferences';
  footer.append(settings);
  const panel=document.createElement('aside');
  panel.className='analytics-panel';panel.hidden=true;panel.setAttribute('aria-label','Analytics preferences');
  panel.innerHTML='<strong>Optional website analytics</strong><p>Allow Google Analytics to measure visits and interactions with my portfolio? Your choice is optional. <a href="/privacy.html">Privacy details</a>.</p><div class="analytics-actions"><button type="button" class="button dark" data-analytics-consent="yes">Allow analytics</button><button type="button" class="button outline" data-analytics-consent="no">No thanks</button></div>';
  document.body.append(panel);
  function start(){
    if(loaded)return;
    enabled=true;loaded=true;window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());
    window.gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false});
    window.gtag('config',id,{send_page_view:false,...context});
    window.gtag('event','page_view',context);
    const script=document.createElement('script');script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    document.head.append(script);
  }
  function choose(value){
    const wasEnabled=enabled;
    choice=value;try{localStorage.setItem(key,value)}catch{}
    panel.hidden=true;settings.focus({preventScroll:true});
    if(value==='yes'){start();return}
    enabled=false;window['ga-disable-'+id]=true;
    for(const entry of document.cookie.split(';')){
      const name=entry.trim().split('=')[0];
      if(/^_ga(?:_|$)/.test(name)){
        document.cookie=name+'=; Max-Age=0; path=/';
        document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname;
      }
    }
    if(wasEnabled)location.reload();
  }
  settings.addEventListener('click',()=>{panel.hidden=!panel.hidden;if(!panel.hidden)panel.querySelector('button').focus({preventScroll:true})});
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-analytics-consent]');if(b)choose(b.dataset.analyticsConsent)});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;settings.focus({preventScroll:true})}});
  if(choice==='yes')start();else if(choice!=='no')panel.hidden=false;
  function track(name,params={}){
    if(enabled&&window.gtag)window.gtag('event',name,{...context,...params});
  }
  const projects=new Set(['neurobin','meetmind','ali','taxi','cinematch','cybershield','classroom']);
  const albums=new Set(['itu','delhi','vbyld','iifm','evolothon','india','boeing','iconsdg','iitf','press']);
  document.addEventListener('click',e=>{
    const b=e.target.closest('a,button');if(!b)return;
    if(projects.has(b.dataset.openProject))track('case_study_open',{project_id:b.dataset.openProject});
    else if(albums.has(b.dataset.photoGroup))track('evidence_album_open',{album_id:b.dataset.photoGroup});
    else if(b.classList.contains('brief-trigger'))track('review_brief_open');
    else if(b.id==='copy-brief'||b.id==='print-brief')track('review_brief_action',{action_type:b.id==='copy-brief'?'copy':'print'});
    else if(b.matches('a[download]')){
      const file=(b.getAttribute('href')||'').split('/').pop();
      const files={'Utkarsh_Gupta_Resume.pdf':'resume','Utkarsh_Gupta_Innovator_Profile.pdf':'innovator_profile','Utkarsh_Gupta_Research_and_Recognition.pdf':'recognition_summary','NeuroBin_Technical_Overview.pdf':'technical_overview'};
      if(files[file])track('resource_download',{resource_id:files[file]});
    }else if(b.matches('a[href^="mailto:"]'))track('contact_click',{contact_method:'email'});
    else if(b.matches('a[href^="tel:"]'))track('contact_click',{contact_method:'phone'});
    else if(b.classList.contains('copy-contact'))track('contact_click',{contact_method:'copy'});
    else if(b.matches('a[href*="github.com/"]'))track('github_click');
    else if(b.matches('a[href*="linkedin.com/"]'))track('linkedin_click');
  },true);
  document.addEventListener('play',e=>{
    if(e.target instanceof HTMLVideoElement){
      const file=(e.target.currentSrc||'').split('/').pop();
      if(['apple.mp4','cardboard.mp4','tetrapack.mp4'].includes(file))track('prototype_video_play',{demo_id:file.replace('.mp4','')});
    }
  },true);
})();
