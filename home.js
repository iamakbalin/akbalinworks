function makeHome({root,projects,link,mark,theme,contact,tools,tg,coArt,bizLogo,agLand,agBrand}){
function home(){
root.className='folio'
const pic=n=>'<img alt="" data-file="'+n+'">'
const covers={
  litehall:pic('tc-196568.webp')+'<strong>litehall</strong><small>Пространство для событий</small>',
  liteinvest:pic('tc-210483.webp')+'<strong>Lite Invest</strong>',
  immersion:pic('tc-205546.webp')+'<strong>Trading<br>Immersion</strong>',

  ruqi:pic('rq-word.svg')+pic('v-progress.svg')+pic('v-phone.svg'),
  startups:'<strong>Витрина<br>стартапов</strong>'+pic('st-253957.png'),
  aprel:pic('ap-517479.png')+'<strong>Апрель</strong><small>Портал коммуникаций</small>',
  agropoliya:agLand+agBrand,
  checkoffice:coArt+'<strong>CheckOffice</strong>',
  business:bizLogo+'<div class="pfDevice">'+pic('ab-888412.png')+'</div>',
  sequoia:'<strong>'+pic('sq-brand.png')+'Sequoia CRM</strong>'+pic('sq-dashboard.svg'),
  smena:pic('sm-cover.svg'), difc:pic('df-cover.svg'), newme:pic('nm-portrait.svg'),
  vakhta:pic('vk-cover.svg'),client:pic('rc-cover.svg'),
  wms:'<strong>WMS</strong>'+pic('03.png')+pic('04.png')
}
const titles={ruqi:'RUQI · Приложение',aprel:'Портал сети «Апрель»',client:'RUQI · Для бизнеса',wms:'Складской терминал'}
const label=k=>titles[k]||projects[k][0]
function card(k,ratio,order){
  return '<a href="'+link(k)+'" aria-label="'+label(k)+'" class="pfCard pfWork pf-'+k+'" style="--ratio:'+ratio+';--order:'+order+'"><div class="pfArt" aria-hidden="true">'+covers[k]+'</div><span class="pfCap"><span>↗</span> '+label(k)+'</span></a>'
}
const slides=[
  ['sequoia',pic('forest.jpg')+mark,'CRM для отдела продаж'],
  ['smena',pic('sm-calendar.svg'),'График работы вахтового персонала'],
  ['ruqi',pic('v-cover.svg'),'Приложение для поиска смен'],
  ['difc',pic('df-cover.svg'),'Стартапы и инвесторы в Дубае'],
  ['newme',pic('nm-cover.svg'),'Интерактивные новеллы']
]
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>'
const ai=`<span class="pfAI"><b>Claude</b><i>✳</i></span><span class="pfAI"><b>ChatGPT</b><i>◎</i></span><span class="pfAI"><b>Codex</b><i>›_</i></span>`
const album=[[7, "Осень на реке", 51], [9, "За рыбой в воду", 50], [2, "Чай на вершине", 32], [6, "На причале", 57], [14, "С дочкой на рыбалке", 50], [4, "Среди скал", 53], [12, "Вечер на велосипеде", 60], [16, "Туман на рассвете", 40], [13, "По пути к реке", 50], [3, "На каменистом берегу", 55], [1, "Верхом по долине", 54], [8, "На склоне", 66], [11, "Летний улов", 37], [5, "Среди сосен", 42], [10, "Тихая вода", 36], [15, "Со спиннингом и камерой", 46]]
root.innerHTML=`
<section class="pfCol">
<div class="pfCard pfBio">
 <div class="row"><span class="pfPic"><img alt="Айтуган Акбалин" data-file="Aytugan.webp"></span>${theme}</div>
 <h1>Айтуган Акбалин</h1>Продуктовый дизайнер
 <p>Больше шести лет в дизайне. По образованию инженер-эколог.</p>
 <p>Сначала разбираюсь, как устроен бизнес. Вникаю в технические детали, ищу, где люди теряют время и что можно упростить или автоматизировать.</p>
 <button class="pfResume" aria-haspopup="dialog">Опыт и образование <span>↗</span></button>
 <p>Пишу о дизайне в <a href="https://t.me/akbalinworks" target="_blank" rel="noopener">@akbalinworks</a>. А после работы <button class="rwGo">снимаю рыбалку ↓</button></p>
 <a class="pfFree" href="${tg}" target="_blank" rel="noopener">Открыт к предложениям</a>
 ${contact}
</div>
${card('aprel',1,4)}${card('client',1.78723,6)}${card('wms',1,14)}

</section>
<section class="pfCenter">
 <div class="pfCard pfShow" role="region" aria-label="Избранные проекты" aria-roledescription="Карусель">
 ${slides.map(([k,art,desc],i)=>`<a class="pfSlide" href="${link(k)}" aria-label="${projects[k][0]}. ${desc}"><div>${art}</div><span class="pfCap">↗ &nbsp;${projects[k][0]}<small>${desc}</small></span></a>`).join('')}
 <button class="pfArrow pfPrev" aria-label="Предыдущий слайд">${arrow}</button><button class="pfArrow pfNext" aria-label="Следующий слайд">${arrow}</button>
 <div class="pfPager">${slides.map(([k])=>`<button aria-label="Показать ${projects[k][0]}"></button>`).join('')}<button class="pfPause"></button></div>
 </div>
 <div class="pfPair">
 <div class="pfCard pfMini pfTools">Инструменты<div class="pfStrip"><div>${tools}</div><div aria-hidden="true">${tools}</div></div><div class="pfAIs">${ai}</div></div>
 <div class="pfCard pfMini pfTime"><canvas width="410" height="410" aria-hidden="true"></canvas>Уфа, Россия<time></time></div>
 </div>
 <div class="pfPair pfShelf">
 <div class="pfCol">${card('startups',.96,5)}${card('sequoia',1.04,1)}${card('agropoliya',1.13,7)}</div>
 <div class="pfCol">${card('smena',1.514,2)}${card('checkoffice',1.03,10)}${card('business',.81,11)}</div>
 </div>
</section>
<section class="pfCol">
 <button class="pfCard pfLake" style="--order:0" aria-describedby="pfHint">
 <canvas width="240" height="240" aria-hidden="true"></canvas>
 <span class="pfStatus" aria-live="polite"><b>Подсечка</b><span id="pfHint">Три заброса на Белой</span></span>
 <span class="pfAction">Играть</span>
</button>
 ${card('ruqi',1,3)}${card('difc',1.82609,8)}${card('newme',.75,12)}${card('vakhta',1.73196,13)}
</section>
<section class="tcRow" aria-label="Сайты и лендинги">${card('litehall',1.28,15)}${card('liteinvest',1.28,16)}${card('immersion',1.28,17)}</section>
<section id="afterWork" class="rwBand pfCard" aria-labelledby="rwName" aria-roledescription="карусель">
 <div class="rwIntro">
   <div class="rwBrand"><svg aria-hidden="true" width="36" height="17" viewBox="0 0 36 17" fill="none" stroke="#ff8447" stroke-width="2.5" stroke-linecap="round"><path d="M2 5Q6 1 10 5T18 5T26 5T34 5M2 12Q6 8 10 12T18 12T26 12T34 12"/></svg>RiverrWander</div>
   <h2 id="rwName">После работы</h2>
   <p>Беру удочку, термос и камеру. Иногда возвращаюсь с рыбой, иногда — только с кадрами.</p>
   <div class="rwLinks"><a href="https://t.me/riverrwander" target="_blank" rel="noopener">Telegram ↗</a><a href="https://www.youtube.com/@RiverrWanderr" target="_blank" rel="noopener">YouTube ↗</a></div>
 </div>
 <button class="rwFrame" aria-haspopup="dialog" aria-label="Открыть галерею">
   <span class="rwMedia"></span>
   <span class="rwCaption"></span>
   <span class="rwExpand"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-6 6M4 14v6h6m-6 0 6-6"/></svg></span>
 </button>
 <div class="rwControls">
   <button class="rwPrev" aria-label="Предыдущий кадр">${arrow}</button>
   <button class="rwToggle" aria-label="Пауза"></button>
   <button class="rwNext" aria-label="Следующий кадр">${arrow}</button>
   <div class="rwTrack" aria-hidden="true"><i></i></div>
   <span class="rwCount"></span>
 </div>
</section>
<dialog class="rwViewer" aria-label="После работы">
 <div class="rwBar"><span></span><button aria-label="Закрыть просмотр" autofocus class="rwClose">×</button></div>
 <div class="rwStage"></div>
 <div class="rwPhotoBar">
  <button class="rwPrev" aria-label="Предыдущий кадр">${arrow}</button><span aria-live="polite"></span><button class="rwNext" aria-label="Следующий кадр">${arrow}</button>
 </div>
</dialog>
<dialog class="pfCV" aria-labelledby="cvTitle">
 <form method="dialog" class="row"><h2 id="cvTitle">Опыт и образование</h2><button aria-label="Закрыть" autofocus>×</button></form>
 <div class="pfCVBody" tabindex="0" role="region" aria-label="Компании, проекты и образование">
 <p>Работаю с командами над веб-сервисами и мобильными приложениями.</p>
 <h3>Компании и проекты</h3>
 <dl>
 <dt>Секвойя</dt><dd><a href="sequoia.html">CRM для отдела продаж ↗</a><a href="smena.html">Управление вахтовым персоналом ↗</a></dd>
 <dt>Аптечная сеть «Апрель»</dt><dd><a href="aprel.html">Aprel Helper · Портал обращений сотрудников ↗</a><a href="business.html">Апрель.Бизнес · Приложение для арендодателей ↗</a></dd>
 <dt>RUQI</dt><dd><a href="ruqi.html">Приложение для исполнителей ↗</a><a href="client.html">Кабинет заказчика ↗</a></dd>
 <dt>CheckOffice</dt><dd><a href="checkoffice.html">Проверки, фотозадания и фотоотчёты ↗</a></dd>
 <dt>Лига Цифровой Экономики</dt><dd>CRM и система управления бизнес-процессами для СберТехнологий.</dd>
 <dt>Solution Pro</dt><dd>Платформа для самозанятых, система управления вахтовым персоналом и сервис для подбора сотрудников.</dd>
 <dt>Technaxis</dt><dd><span>«Ак Барс Медицина» — страховые и медицинские услуги онлайн.</span><span>НПП «Мелитта» — дистанционное управление станциями обеззараживания.</span><span>ERTC — электронная платёжная система.</span></dd>
 <dt>Стратегия роста</dt><dd>«Бибосс» — бизнес-портал и личный кабинет финансовой организации.</dd>
 <dt>RockyLabs</dt><dd>KazanExpress — карточка товара и оформление заказа на маркетплейсе.</dd>
 <dt>ГИС для аграриев · NDA</dt><dd>Мобильная версия системы и адаптация больших таблиц для работы в поле.</dd>
 <dt>Самостоятельный UX-концепт</dt><dd><a href="wms.html">WMS · Складской терминал для сборки заказов ↗</a></dd>
 </dl>
 <h3>Образование</h3>
 <p>Инженер-эколог. Магистр по направлению «Природообустройство и водопользование».</p>
 </div>
</dialog>
<button class="pfTop" aria-label="Наверх"><img data-file="Aytugan.webp" alt="">Айтуган Акбалин <span>↑</span></button>`
const $=s=>root.querySelector(s),show=$('.pfShow'),pages=[...show.querySelectorAll('.pfSlide')], dots=[...show.querySelectorAll('.pfPager button:not(.pfPause)')]
const cv=$('.pfCV'),viewer=$('.rwViewer')
$('.pfResume').onclick=()=>{cv.showModal();cv.querySelector('.pfCVBody').scrollTop=0}
cv.onclick=e=>{if(e.target.closest('a'))cv.close();if(e.target===cv){const r=cv.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cv.close()}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const events=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:events.signal})
let index=window.folioIndex||0,paused=window.folioPaused??reduced,timer,hover=false,inView=true,touch
function autoplay(){
 clearTimeout(timer)
 if(!cv.open&&!viewer.open&&!paused&&!hover&&inView&&!document.hidden&&!show.contains(document.activeElement))timer=setTimeout(()=>display(index+1),6200)
}
function display(i){
 index=window.folioIndex=(i+pages.length)%pages.length
 pages.forEach((s,j)=>{s.classList.toggle('pfCurrent',index===j);s.tabIndex=j===index?0:-1;s.setAttribute('aria-hidden',j!==index);dots[j].setAttribute('aria-current',j===index)})
 autoplay()
}
const pause=$('.pfPause')
function sync(){pause.setAttribute('aria-label',paused?'Включить автопоказ':'Приостановить автопоказ');pause.classList.toggle('pfStopped',paused);autoplay()}
pause.onclick=()=>{window.folioPaused=paused=!paused;pause.blur();sync()}
dots.forEach((d,i)=>d.onclick=()=>display(i))
$('.pfNext').onclick=()=>display(index+1)
$('.pfPrev').onclick=()=>display(index-1)
show.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();display(index+(e.key==='ArrowRight'?1:-1));dots[index].focus({preventScroll:true})}}
show.onpointerenter=e=>{hover=e.pointerType==='mouse';autoplay()}
show.onpointerleave=()=>{hover=false;autoplay()}
show.onfocusin=autoplay;show.onfocusout=()=>queueMicrotask(autoplay)
show.ontouchstart=e=>{touch=e.touches[0];clearTimeout(timer)}
show.ontouchend=e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>Math.max(35,Math.abs(dy)))display(index+(dx<0?1:-1));else autoplay();touch=null}
show.ontouchcancel=autoplay
on(document,'visibilitychange',autoplay)
const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;autoplay()})
observer.observe(show);cv.onclose=autoplay
display(index);sync()
const now=new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Yekaterinburg',hour:'2-digit',minute:'2-digit',second:'2-digit'})
const clock=()=>$('.pfTime time').textContent=now.format(new Date())
clock();window.tick=setInterval(clock,1000)
const top=$('.pfTop')
function scrollCheck(){window.folioScroll=scrollY;top.classList.toggle('visible',scrollY>$('.pfBio').offsetHeight+50)}
top.onclick=()=>{scrollTo({top:0,behavior:reduced?'instant':'smooth'});$('.theme').focus({preventScroll:true})}
on(window,'scroll',scrollCheck)
function setupAlbum(){
 const band=$('.rwBand'),card=$('.rwFrame'),media=$('.rwMedia'),stage=$('.rwStage')
 const caption=$('.rwCaption'),toggle=$('.rwToggle'),track=$('.rwTrack i'),count=$('.rwCount')
 const pad=n=>String(n).padStart(2,'0')
 let current=window.lifeIndex||0,stopped=window.lifeStopped??reduced,visible=false,clip=null
 let elapsed=0,previous=0,raf=0,blocked=false,dead=false,ignoreTap=0
 const active=()=>visible&&!document.hidden&&!stopped&&!viewer.open&&!cv.open&&!dead
 function progress(f){track.style.transform='scaleX('+Math.min(1,f||0)+')'}
 function tick(t){
   if(!active())return
   if(clip&&!blocked){
     if(clip.ended){go(1);return}
     progress(clip.currentTime/clip.duration)
   }else{
     if(previous)elapsed+=t-previous
     if(elapsed>=5200){go(1);return}
     progress(elapsed/5200)
   }
   previous=t
   raf=requestAnimationFrame(tick)
 }
 function update(){
   cancelAnimationFrame(raf)
   previous=0
   if(!active()){clip?.pause();return}
   if(clip){
     const video=clip
     video.play().catch(e=>{if(clip===video&&e.name!=='AbortError')blocked=true})
   }
   raf=requestAnimationFrame(tick)
 }
 function control(){
   toggle.setAttribute('aria-label',stopped?'Запустить автопоказ':'Приостановить автопоказ')
   toggle.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+(stopped?'M6 3l15 9-15 9z':'M5 3h5v18H5zm9 0h5v18h-5z')+'"/></svg>'
   count.setAttribute('aria-live',stopped?'polite':'off')
 }
 function makeMedia(large){
   const [id,title,y]=album[current],key='life-'+pad(id),movie=files[key+'.mp4']
   const el=document.createElement(movie?'video':'img')
   if(movie){
     el.playsInline=true
     el.muted=el.defaultMuted=true
     el.controls=large
     el.setAttribute('aria-label',title)
     el.poster=files[key+'.webp']
     el.src=movie
   }else{
     el.alt=title
     if(!large)el.loading="lazy"
     el.draggable=false
     el.src=files[key+'.webp']
   }
   el.style.setProperty('--focus',y+'%')
   return el
 }
 function paint(){
   if(dead)return
   const title=album[current][1],position=pad(current+1)+' / '+album.length
   if(viewer.open){
     stage.querySelector('video')?.pause()
     const el=makeMedia(true)
     stage.replaceChildren(el)
     if(el.tagName==='VIDEO')el.play().catch(()=>{})
     $('.rwBar span').textContent=title
     $('.rwPhotoBar span').textContent=position
     return
   }
   clip?.pause()
   elapsed=0;blocked=false;progress(0)
   const el=makeMedia(false),old=media.lastElementChild
   clip=el.tagName==='VIDEO'?el:null
   caption.textContent=title
   caption.classList.toggle('film',!!clip)
   card.setAttribute('aria-label',(clip?'Открыть видео. ':'Увеличить фото. ')+title)
   count.textContent=position
   media.replaceChildren(el)
   if(old&&!reduced&&visible){
     media.prepend(old)
     const fade=old.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-in-out'})
     old.style.zIndex='1'
     fade.onfinish=()=>old.remove()
   }
   update()
 }
 function go(step){
   current=window.lifeIndex=(current+step+album.length)%album.length
   paint()
 }
 function pause(){
   stopped=window.lifeStopped=!stopped
   if(!stopped)blocked=false
   control();update()
 }
 for(const area of [band,viewer]){
   area.querySelector('.rwPrev').onclick=()=>go(-1)
   area.querySelector('.rwNext').onclick=()=>go(1)
   area.onkeydown=e=>{
     if(e.target.tagName==='VIDEO'||e.altKey||e.ctrlKey||e.metaKey)return
     if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}
   }
 }
 for(const area of [card,stage]){
   let start
   on(area,'touchstart',e=>{
     start=null
     if(e.touches.length!==1)return
     const p=e.touches[0]
     if(e.target.controls&&p.clientY>area.getBoundingClientRect().bottom-68)return
     start=p
   })
   on(area,'touchcancel',()=>{start=null})
   on(area,'touchend',e=>{
     if(!start)return
     const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
     start=null
     if(Math.abs(dx)>Math.max(36,Math.abs(dy)*1.25)){
       ignoreTap=performance.now()+360
       go(dx<0?1:-1)
     }
   })
 }
 toggle.onclick=pause
 $('.rwGo').onclick=()=>{
   band.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'})
   card.focus({preventScroll:true})
 }
 let opened
 card.onclick=e=>{
   if(e.detail&&performance.now()<ignoreTap)return
   opened=current
   viewer.showModal()
   clearTimeout(timer)
   update();paint()
 }
 $('.rwClose').onclick=()=>viewer.close()
 viewer.onclick=e=>{
   if(e.target!==viewer)return
   const r=viewer.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()
 }
 viewer.onclose=()=>{
   stage.querySelector('video')?.pause()
   stage.replaceChildren()
   if(dead)return
   if(opened!==current)paint()
   else update()
   autoplay()
 }
 const observer=new IntersectionObserver(([entry])=>{
   band.classList.toggle("rwActive",entry.isIntersecting)
   visible=entry.isIntersecting&&entry.intersectionRatio>=.12
   update()
 },{threshold:[0,.12]})
 observer.observe(card)
 on(document,'visibilitychange',update)
 on(cv,'close',update)
 on($('.pfResume'),'click',update)
 control()
 queueMicrotask(paint)
 return ()=>{
   dead=true
   observer.disconnect()
   cancelAnimationFrame(raf)
   clip?.pause()
   stage.querySelector('video')?.pause()
 }
}
const endAlbum=setupAlbum()
const finishLake=lakeGame($('.pfLake'),on,reduced)
window.homeEnd=()=>{events.abort();clearTimeout(timer);observer.disconnect();endAlbum();finishLake()}
}

return home
}