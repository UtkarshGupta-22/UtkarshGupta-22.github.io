'use strict';
(() => {
 const groups = [
  {id:'itu',title:'ITU AI for Good',context:'Official publication · 2026',category:'publication',description:'Use Case 10 · AI for Good Innovate for Impact Interim Report',photos:[
   ['itu-report-cover.webp','Cover of the 2026 ITU AI for Good Innovate for Impact Interim Report.'],
   ['itu-use-case.webp','Page 665: NeuroBin, Use Case 10, with Utkarsh Gupta named as the primary contact.']
  ]},
  {id:'delhi',title:'Delhi Nxt',context:'Government showcase · Delhi',category:'showcases',description:'Invited to present NeuroBin to Delhi government leadership and officials.',photos:[
   ['delhi-presentation.webp','Presenting the prototype validation to the Delhi Nxt Chief Minister’s team and officials.'],
   ['delhi-mcd.webp','Presenting the solution to Municipal Corporation of Delhi officials.'],
   ['delhi-delegation.webp','Delhi Nxt group photograph with the Chief Minister of Delhi and participating teams.']
  ]},
  {id:'vbyld',title:'VBYLD 2026',context:'National finalist · 10–12 Jan 2026',category:'showcases',description:'Representing Uttar Pradesh at MyBharat Hack for Social Cause, Bharat Mandapam.',photos:[
   ['vbyld-booth.webp','At Team Binnovators’ Uttar Pradesh exhibition booth at Bharat Mandapam.'],
   ['vbyld-discussion.webp','Discussing NeuroBin at the MyBharat Hack for Social Cause exhibition.'],
   ['vbyld-booth-evening.webp','Another view of the Uttar Pradesh exhibition booth and NeuroBin presentation.'],
   ['vbyld-delegation.webp','Delegation group photograph from the dinner event with the Defence Minister.']
  ]},
  {id:'iifm',title:'Srijan Tech Hackathon',context:'National first place · IIFM Bhopal',category:'awards',description:'Technology and climate innovation at Coalescence ’25.',photos:[
   ['iifm-award.webp','Team Binnovators receiving recognition at Srijan Tech Hackathon, IIFM Bhopal.'],
   ['iifm-demonstration.webp','Demonstrating the work and discussing the prototype with evaluators at IIFM Bhopal.']
  ]},
  {id:'evolothon',title:'EVOLOTHON 1.0',context:'Category winner · Lucknow',category:'awards',description:'Recognition for the Binnovators’ hardware-AI waste segregation prototype.',photos:[
   ['evolothon-award.webp','Utkarsh with the category winner trophy and certificate at EVOLOTHON 1.0.']
  ]},
  {id:'india',title:'India Innovates 2026',context:'2nd · Urban Solutions',category:'awards',description:'Competition across 5,000+ teams overall, organized by MCD Delhi, DTU and NSUT via Unstop.',photos:[
   ['india-innovates.webp','India Innovates 2026 at Bharat Mandapam, New Delhi.']
  ]},
  {id:'boeing',title:'Boeing BUILD 5.0',context:'Regional finalist · T-Hub Hyderabad',category:'showcases',description:'Top 12 of 1,055+ teams.',photos:[
   ['boeing-t-hub.webp','Group photograph from Boeing BUILD 5.0 at T-Hub, Hyderabad.']
  ]},
  {id:'iconsdg',title:'ICONSDG 2025',context:'₹10,000 reward · PSIT Kanpur',category:'prototype',description:'Demonstrating the original AI-powered smart waste segregation system.',photos:[
   ['iconsdg-prototype.webp','Utkarsh with the smart waste segregation prototype, presentation and embedded hardware.']
  ]},
  {id:'iitf',title:'India International Trade Fair',context:'Innovation pitch · Nov 2026',category:'showcases',description:'Pitching the solution to an audience at IITF.',photos:[
   ['iitf-pitch.webp','Utkarsh pitching on stage at India International Trade Fair.']
  ]},
  {id:'press',title:'In the press',context:'News coverage · VBYLD 2026',category:'media',description:'Varanasi media coverage of national finalist participation and the NeuroBin prototype.',photos:[
   ['press-jagran.webp','Jagran newspaper feature covering the smart waste segregation prototype and VBYLD participation.'],
   ['press-varanasi.webp','Varanasi newspaper clipping covering the recognition of the waste management model.']
  ]}
 ];
 const grid=document.getElementById('evidence-grid');
 const dialog=document.getElementById('photo-dialog');
 const full=document.getElementById('photo-full');
 const prev=document.getElementById('photo-prev'),next=document.getElementById('photo-next');
 let current=null,index=0,opener=null;
 const path=file=>'evidence/'+file;
 const responsiveSources={"press-jagran.webp":"evidence/thumbs/press-jagran-480.webp 480w, evidence/thumbs/press-jagran-768.webp 768w, evidence/press-jagran.webp 800w","delhi-presentation.webp":"evidence/thumbs/delhi-presentation-480.webp 480w, evidence/thumbs/delhi-presentation-768.webp 768w, evidence/delhi-presentation.webp 1280w","iconsdg-prototype.webp":"evidence/thumbs/iconsdg-prototype-480.webp 480w, evidence/thumbs/iconsdg-prototype-768.webp 768w, evidence/iconsdg-prototype.webp 1280w","vbyld-discussion.webp":"evidence/thumbs/vbyld-discussion-480.webp 480w, evidence/thumbs/vbyld-discussion-768.webp 768w, evidence/vbyld-discussion.webp 1280w","evolothon-award.webp":"evidence/thumbs/evolothon-award-480.webp 480w, evidence/thumbs/evolothon-award-768.webp 768w, evidence/evolothon-award.webp 1280w","india-innovates.webp":"evidence/thumbs/india-innovates-480.webp 480w, evidence/thumbs/india-innovates-768.webp 768w, evidence/india-innovates.webp 1280w","delhi-mcd.webp":"evidence/thumbs/delhi-mcd-480.webp 480w, evidence/thumbs/delhi-mcd-768.webp 768w, evidence/delhi-mcd.webp 1280w","vbyld-booth.webp":"evidence/thumbs/vbyld-booth-480.webp 480w, evidence/thumbs/vbyld-booth-768.webp 768w, evidence/vbyld-booth.webp 800w","vbyld-delegation.webp":"evidence/thumbs/vbyld-delegation-480.webp 480w, evidence/thumbs/vbyld-delegation-768.webp 768w, evidence/vbyld-delegation.webp 1280w","iifm-demonstration.webp":"evidence/thumbs/iifm-demonstration-480.webp 480w, evidence/thumbs/iifm-demonstration-768.webp 768w, evidence/iifm-demonstration.webp 1280w","press-varanasi.webp":"evidence/thumbs/press-varanasi-480.webp 480w, evidence/thumbs/press-varanasi-768.webp 768w, evidence/press-varanasi.webp 1079w","delhi-delegation.webp":"evidence/thumbs/delhi-delegation-480.webp 480w, evidence/thumbs/delhi-delegation-768.webp 768w, evidence/delhi-delegation.webp 1280w","boeing-t-hub.webp":"evidence/thumbs/boeing-t-hub-480.webp 480w, evidence/thumbs/boeing-t-hub-768.webp 768w, evidence/boeing-t-hub.webp 1080w","iitf-pitch.webp":"evidence/thumbs/iitf-pitch-480.webp 480w, evidence/thumbs/iitf-pitch-768.webp 768w, evidence/iitf-pitch.webp 800w","iifm-award.webp":"evidence/thumbs/iifm-award-480.webp 480w, evidence/thumbs/iifm-award-768.webp 768w, evidence/iifm-award.webp 1280w"};
 const thumbnailAttributes=file=>responsiveSources[file]?' srcset="'+responsiveSources[file]+'" sizes="(max-width: 560px) 94vw, (max-width: 850px) 47vw, 420px" decoding="async"':' decoding="async"';
 function render(filter='all'){
  const selected=groups.filter(g=>g.category!=='publication'&&(filter==='all'||g.category===filter));
  grid.innerHTML=selected.map(g=>`<button type="button" class="evidence-card ${g.category==='media'?'press-card':''} ${g.id==='iitf'||g.id==='vbyld'?'portrait-card':''}" data-photo-group="${g.id}"><div class="evidence-image"><img src="${path(g.photos[0][0])}"${thumbnailAttributes(g.photos[0][0])} alt="${g.photos[0][1]}" loading="lazy"><span class="album-count">${g.photos.length} ${g.photos.length===1?'photo':'photos'}</span><span class="album-open" aria-hidden="true">View</span></div><div class="evidence-copy"><span class="mono">${g.context}</span><h3>${g.title}</h3><p>${g.description}</p></div></button>`).join('');
  const count=selected.reduce((n,g)=>n+g.photos.length,0);
  document.getElementById('evidence-count').textContent=selected.length+' ALBUM'+(selected.length===1?'':'S')+' · '+count+' PHOTO'+(count===1?'':'S');
 }
 function show(){
  const [file,caption]=current.photos[index];
  full.src=path(file);full.alt=caption;
  document.getElementById('photo-title').textContent=current.title;
  document.getElementById('photo-context').textContent=current.context;
  document.getElementById('photo-caption').textContent=caption;
  document.getElementById('photo-position').textContent=(index+1)+' / '+current.photos.length;
  document.getElementById('photo-original').href=path(file);
  prev.disabled=index===0;next.disabled=index===current.photos.length-1;
 }
 function move(delta){if(!current)return;const n=index+delta;if(n>=0&&n<current.photos.length){index=n;show()}}
 document.addEventListener('click',e=>{
  const f=e.target.closest('[data-photo-filter]');
  if(f){document.querySelectorAll('[data-photo-filter]').forEach(b=>{b.classList.toggle('active',b===f);b.setAttribute('aria-pressed',b===f)});render(f.dataset.photoFilter);return}
  const b=e.target.closest('[data-photo-group]');
  if(b){
   current=groups.find(g=>g.id===b.dataset.photoGroup);if(!current)return;
   opener=b;index=Math.max(0,Math.min(current.photos.length-1,Number(b.dataset.photoIndex)||0));show();
   if(!dialog.open)dialog.showModal();
   dialog.querySelector('.photo-close').focus();
  }
 });
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 dialog.querySelector('.photo-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}else if(e.key==='ArrowRight'){e.preventDefault();move(1)}});
 dialog.addEventListener('close',()=>{if(opener?.isConnected)opener.focus({preventScroll:true});current=null;full.removeAttribute('src')});
 render();
})();
