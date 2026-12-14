/* Подсечка. Пиксельный пейзаж и анимация поплавка */
function lakeGame(el,on,reduced){
 const canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d')
 const title=el.querySelector('b'),hint=el.querySelector('#pfHint'),action=el.querySelector('.pfAction')
 let seed=97
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 const sky=document.createElement('canvas')
 sky.width=sky.height=240
 let pen=sky.getContext('2d')
 function rect(x,y,w,h,c){pen.fillStyle=c;pen.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function disk(x,y,r,c){for(let j=-r;j<=r;j++){let v=Math.round(Math.sqrt(r*r-j*j));rect(x-v,y+j,2*v+1,1,c)}}
 function grad(y,end,colors){const g=pen.createLinearGradient(0,y,0,end);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));rect(0,y,240,end-y,g)}
 grad(0,115,['#efa4a1','#ffd39c','#ff9265'])
 for(let i=0;i<32;i++)rect(rng()*240,52+rng()*46,3+rng()*32,1+rng()*2,'#ffecb263')
 disk(155,91,23,'#fff8bc')
 for(let i=0;i<3;i++){
  const color=['#ce7980','#925574','#563963'][i]
  for(let x=0;x<240;x++){
   const h=82+12*i+7*Math.sin(x*.038+i)+4*Math.cos(x*.073+i)-Math.abs(120-x)*.065-rng()*3
   rect(x,h,1,118-h,color)
  }
 }
 function fir(x,y,h,color){
  rect(x-1,y-h,2,h,color)
  for(let i=0;i<h*.9;i++){let w=Math.floor((i*.19+1)*(.64+.36*Math.sin(i*.62))+.97*rng());rect(x-w,y-h+i,2*w+1,2,color)}
 }
 for(let x=0;x<240;x++){
  const distance=Math.abs(128-x),h=Math.max(0,(distance-17)*.09+Math.sin(x*.064)*2)
  rect(x,116-h,1,h+3,'#392b50')
  if(distance>24&&rng()>.52)fir(x,117-h,Math.floor(rng()*h*1.6)+3,'#392b50')
 }
 for(let x of [1,8,15,20,29,39,49,206,217,225,230,238])fir(x,118,Math.round((Math.abs(x-127)-55)*(.36+.6*rng())),'#251f40')
 grad(118,240,['#ef8370','#a45178','#563b6b','#201f41'])
 const ripples=Array.from({length:225},()=>[rng()*240,120+Math.floor(rng()*116),rng()*10+1,rng()*6])
 const grass=document.createElement('canvas');grass.width=grass.height=240;pen=grass.getContext('2d')
 for(let j=0;j<110;j++){
  const x=rng()*240, h=Math.max(3,Math.floor((Math.abs(120-x)-64)*rng()*1.34)),dx=rng()*.66-.33
  for(let y=0;y<h;y++)rect(x+y*dx,240-y,2,1,'#1b1935')
  if(h>26&&rng()>.6)rect(x+h*dx-1,240-h-7,4,11,'#1b1935')
 }
 pen=ctx
 const species=[['Окунь',190,440,'#96cc74'],['Язь',410,830,'#efaf68'],['Голавль',250,1050,'#83cfc7'],['Лещ',600,1340,'#fdcb54'],['Щука',1050,2150,'#a8c94c']]
 let stage='intro',time=0,start=0,last=0,frame,active=false,round=0,total=0,best=0,until,fish,weight,got=false,blink=0
 try{best=Number(localStorage.getItem('akbalin.belaya'))||0}catch{}
 const kg=g=>(g/1000).toFixed(2).replace('.',',')+' кг'
 const score=()=>total?'Улов '+kg(total):'Пока без улова'
 function status(s,a,b,c){stage=el.dataset.stage=s;title.textContent=a;hint.textContent=b;action.textContent=c;start=time;paint()}
 function cast(){
  round++;fish=species[Math.floor(Math.random()*species.length)]
  weight=Math.round((fish[1]+Math.random()*fish[2])/10)*10
  until=2250+Math.random()*2450
  got=false;status('wait','Заброс '+round+' / 3','Жди, пока поплавок скроется','Подсечь')
 }
 function result(won){
  got=won
  const report=won?fish[0]+' · '+weight+' г':stage==='wait'?'Рановато!':'Сорвалась!'
  if(won)total+=weight
  status('result',report,won?'Рыба отпущена · '+kg(total):stage==='wait'?'Поплавок ещё на воде':'В следующий раз чуть быстрее',round<3?'Забросить ещё':'Итоги')
 }
 function tap(){
  if(stage==='intro'||stage==='end'){round=0;total=0;cast()}
  else if(stage==='wait'||stage==='bite'){if(time-start>230||stage==='bite')result(stage==='bite')}
  else if(time-start>240){
   if(round<3)cast()
   else{
    const record=total>best
    if(record){best=total;try{localStorage.setItem('akbalin.belaya',best)}catch{}}
    status('end',score(),record?'Новый рекорд!':best?'Рекорд · '+kg(best):'Бывает и так. Ещё три заброса?','Ещё раз')
   }
  }
  play()
 }
 el.onclick=tap
 el.onkeydown=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)tap()}}
 function paint(){
  const elapsed=time-start,t=reduced?0:time/1000
  ctx.drawImage(sky,0,0)
  for(let y=118;y<177;y++){
   let k=y-118
   ctx.globalAlpha=.7*(1-k/59)
   ctx.drawImage(sky,0,117-k,240,1,Math.round(Math.sin(k*272+t*2)*(1+k*.11)),y,240,1)
  }
  ctx.globalAlpha=1
  for(let [x,y,w,p] of ripples){
   const shine=Math.abs(x-153)<17+(y-118)*.09&&y<198
   rect(x+Math.sin(p+t)*4,y,w*(shine?1.45:1),1,shine?'#fff5b8ab':p>3?'#ffc39754':'#271d4955')
  }
  for(let k=0;k<3;k++){
   let x=Math.round(68+14*k+Math.sin(t*.21)*14),y=Math.round(69-4*k+Math.sin(k*5+t)*3)
   for(let i=-1;i<=1;i++)rect(x+i*2,y+(i?Math.round(Math.sin(t*3+k))-1:0),2,1,'#482b46')
  }
  const dip=stage==='wait'?Math.max(0,Math.sin(elapsed*.006-2.6))**9:0
  let x=118+Math.sin(t*.85)*4,y=161+Math.sin(t*3)*1.5
  for(let i=0;i<2;i++){
   let f=(t*.63+i*.5)%1,r=9+24*f
   ctx.strokeStyle='rgba(255,230,188,'+(.82-f*.8)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,r,1+r*.17,0,0,7);ctx.stroke()
  }
  if(stage==='bite'||stage==='result'&&got){
   for(let i=-7;i<=7;i++){let m=Math.min(1,elapsed/570);rect(x+i*m*4,y-Math.sin(m*Math.PI)*(19+10*Math.cos(i*7)),2,3,'#fff7ca')}
   if(got){
    const jump=reduced?1:Math.min(1,elapsed/530),u=x-33,v=y-jump*23-Math.sin(jump*Math.PI)*29
    const pixels=['       33333          ','      3333333         ','    111111111111    1 ','  111222222221111  11 ',' 11122222222222111111 ','11240212212212221111  ','1222221221221222211   ',' 2222212222222222111  ','233333333333333311111 ','  33333333333333   11 ','     33343334       1 ','        44            ']
    pixels.forEach((line,j)=>[...line].forEach((n,i)=>{if(n!==' ')rect(u+3*i,v+3*j-19,3,3,['#161627','#30334d',fish[3],'#ffe5ab','#ff693a'][n])}))
   }
  }else{
   const offset=stage==='wait'&&!reduced?Math.max(0,1-elapsed/430):0
   x+=offset*64;y-=offset*89+Math.sin(offset*3.14)*28
   const dy=dip*8
   rect(x-2,y-22+dy,5,21-dy,'#241f37');rect(x-1,y-21+dy,3,8,'#ff452e');rect(x-1,y-13+dy,3,5,'#fffdda')
   rect(x-4,y-8+dy,9,9-dy,'#231d39');rect(x-3,y-7+dy,7,5,'#ff6037');rect(x-3,y-3+dy,7,2,'#ffeaba')
   rect(x-7,y+1,15,1,'#ffdda0');rect(x-2,y+3,5,3,'#281d3a80')
  }
  ctx.drawImage(grass,0,0)
 }
 function step(now){
  frame=0
  if(!active||document.hidden)return
  time+=last?Math.min(now-last,100):0;last=now
  if(stage==='wait'&&time-start>=until)status('bite','Клюёт!','Жми сейчас','Подсечь!')
  else if(stage==='bite'&&time-start>1120-100*round)result(false)
  if(time-blink>32){paint();blink=time}
  if(!reduced||stage==='wait'||stage==='bite'||stage==='result'&&time-start<750)play()
 }
 function play(){if(!frame&&active&&!document.hidden)frame=requestAnimationFrame(step)}
 const watcher=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;last=0;play()},{threshold:.45})
 watcher.observe(el);on(document,'visibilitychange',()=>{last=0;play()})
 if(best)hint.textContent='Белая · Рекорд '+kg(best)
 paint()
 return ()=>{active=false;watcher.disconnect();cancelAnimationFrame(frame)}
}
