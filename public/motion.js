const q=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const mobile=matchMedia('(max-width:720px)')
const clamp=x=>Math.min(1,Math.max(x,0)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const nav=q('nav'),toggle=q('#toggle'),head=q('header')
let lastY=scrollY,paused=reduced.matches,scheduled=false,update=()=>{}
function menu(open){
 nav.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}})
function draw(){
 scheduled=false
 if(Math.abs(scrollY-lastY)>4){
  head.classList.toggle('away',scrollY>100&&scrollY>lastY&&!nav.classList.contains('open')&&!head.querySelector(':focus-visible'))
  lastY=scrollY
 }
 update()
}
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
addEventListener('scroll',refresh,{passive:true})
addEventListener('resize',refresh)
head.onfocusin=()=>head.classList.remove('away')
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})
function tick(){if(q('time'))q('time').textContent=clock.format(new Date())+' IST'}
tick();setInterval(tick,15000)
const observe=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('shown');observe.unobserve(target)}}),{threshold:.08})
all('.wrap .intro,.workspace,.deck,.faq details,.endMain').forEach(e=>{e.classList.add('reveal');observe.observe(e)})
if(q('#board'))start()
function start(){
 const renderHero=kineticPress(q('#board'),q('.press'))
 document.body.classList.toggle('paused',paused)
 const play=q('#pause')
 play.setAttribute('aria-label',paused?'Play motion':'Pause motion')
 play.onclick=()=>{
  paused=!paused
  document.body.classList.toggle('paused',paused)
  play.setAttribute('aria-label',paused?'Play motion':'Pause motion')
  refresh()
 }
 const statement=q('.statement')
 const words=all('h2 span',statement)
 const prints=q('.prints')
 const artwork=all('.artwork',prints)
 const switches=all('.entry button')
 function selectPrint(i){
  switches.forEach((button,index)=>{
   button.setAttribute('aria-expanded',String(i===index))
   button.nextElementSibling.hidden=i!==index
   artwork[index].classList.toggle('current',i===index)
  })
 }
 switches.forEach((button,i)=>{
  button.onclick=()=>{
   selectPrint(i)
   if(mobile.matches&&prints.getBoundingClientRect().top<0)
    prints.scrollIntoView({block:'start',behavior:paused?'instant':'smooth'})
  }
 })
 selectPrint(0)
 prints.onpointermove=e=>{
  if(paused||e.pointerType==='touch')return
  const box=prints.getBoundingClientRect()
  prints.style.setProperty('--mx',((e.clientX-box.left)/box.width-.5)*18+'%')
  prints.style.setProperty('--my',((e.clientY-box.top)/box.height-.5)*12+'%')
 }
 prints.onpointerleave=()=>{
  prints.style.removeProperty('--mx')
  prints.style.removeProperty('--my')
 }
 update=()=>{
  renderHero()
  const rect=statement.getBoundingClientRect()
  if(paused||rect.top<innerHeight&&rect.bottom>0){
   const p=paused?1:clamp((innerHeight-rect.top)/(innerHeight*.78))
   words.forEach((word,i)=>word.style.setProperty('--lit',.33+.67*clamp(p*(words.length+1)-i)))
  }
 }
 reduced.onchange=()=>{if(reduced.matches!==paused)play.click()}
 draw()
}
if(q('form')){
 const form=q('form'),out=q('output'),service=new URLSearchParams(location.search).get('service')
 if(/^[0-6]$/.test(service))q('select').selectedIndex=1+Number(service)
 const plan=new URLSearchParams(location.search).get('plan');form.elements.Plan.selectedIndex=plan==='support'?1:plan==='redesign'?2:0
 if(!navigator.share)q('#share').textContent='Copy brief'
 form.onsubmit=async e=>{
  e.preventDefault()
  const text='7aether — Project brief\n\n'+Array.from(new FormData(form)).map(([key,value])=>key+' — '+value).join('\n\n')
  if(e.submitter===q('#share')){
   try{
    if(navigator.share){await navigator.share({title:'Project brief',text});out.textContent=''}
    else{await navigator.clipboard.writeText(text);out.textContent='Brief copied.'}
   }catch(err){if(err.name!=='AbortError')out.textContent='Sharing is unavailable. Download your brief instead.'}
  }else{
   const a=document.createElement('a')
   a.download='7aether-Brief.txt'
   a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}))
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
   out.textContent='Download started. Share the file when you’re ready.'
  }
 }
}

// Orthographic projection of seven independently rotating enamel plates.
function kineticPress(canvas, hero) {
 const ctx=canvas.getContext('2d')
 if(!ctx||typeof Path2D.prototype.roundRect!=='function')return ()=>{}
 const slider=q('input',hero)
 const mark=new Path2D('M90 9Q94 10 91 15L40 98Q37 103 32 102Q30 102 31 97L38 32Q38 26 44 24Z M4 1.4L89 2.3Q94 2.4 93.7 7Q94 10.7 90 12L22 32Q18 33 16 29L1.8 5Q0 1.4 4 1.4Z')
 let phase=0, drag=null, frame=0, last=0, progress=0, visible=true
 const plate=new Path2D()
 plate.roundRect(-215,-215,430,430,48)
 function paint(){
  const t=Number(slider.value)/100
  ctx.setTransform(canvas.width/1000,0,0,canvas.height/1000,0,0)
  ctx.clearRect(0,0,1000,1000)
  const shadow=ctx.createRadialGradient(0,0,0,0,0,325)
  shadow.addColorStop(0,'#12160340');shadow.addColorStop(1,'#12160300')
  ctx.save()
  ctx.translate(495,860);ctx.scale(1,.19);ctx.fillStyle=shadow;ctx.fillRect(-330,-330,660,660)
  ctx.restore()
  ctx.translate(500,490+9*Math.sin(phase*1.4))
  const fit=.96-progress*.25
  ctx.scale(fit,fit)
  ctx.rotate(-.21+.09*Math.sin(phase*.75)+progress*.65)
  const pitch=.56+.07*Math.sin(phase)+.15*progress
  for(let i=0;i<7;i++){
   const a=-.48+(6-i)*(.26+.14*Math.sin(phase)+t*.49+progress*.64)+t*.54+progress*1.2
   ctx.save()
   ctx.translate((i-3)*progress*29,(3-i)*(67+progress*52+4*Math.sin(phase*1.3)))
   ctx.scale(1,pitch)
   ctx.rotate(a)
   const edge=ctx.createLinearGradient(-220,0,220,0)
   edge.addColorStop(0,'#161814');edge.addColorStop(.4,'#55574a');edge.addColorStop(.55,'#10110c');edge.addColorStop(1,'#22251b')
   ctx.lineWidth=3
   ctx.strokeStyle='#10110c'
   for(let j=18;j>=0;j-=3){
    ctx.save()
    ctx.translate(Math.sin(a)*j/pitch,Math.cos(a)*j/pitch)
    ctx.fillStyle=edge
    ctx.stroke(plate);ctx.fill(plate)
    ctx.restore()
   }
   const g=ctx.createLinearGradient(-210,-210,210,210)
   g.addColorStop(0,'#eeffae');g.addColorStop(.23,'#d4ff56')
   g.addColorStop(.63,i===6?'#c4f13f':'#a5d12b')
   g.addColorStop(1,i===6?'#b1de2a':'#698914')
   ctx.fillStyle=g;ctx.fill(plate);ctx.stroke(plate)
   if(i===6){
    ctx.save();ctx.scale(2.26,2.26);ctx.translate(-47,-52)
    ctx.fillStyle='#10110d';ctx.fill(mark);ctx.restore()
    ctx.fillStyle='#12140c';ctx.font='15px monospace'
    ctx.fillText('7AETHER',-177,-162)
    ctx.fillText('07 / 07',113,174)
    for(let n=0;n<23;n++)ctx.fillRect(-173+n*5,162,n%4===0?2:1,n%4===0?14:8)
   }
   ctx.restore()
  }
  if(!canvas.hasAttribute('data-ready'))canvas.dataset.ready=''
 }
 function animate(now){
  frame=0
  if(!visible||paused||document.hidden||drag)return
  if(now-last>=30){phase+=Math.min(60,now-last)*.00082;last=now;paint()}
  wake()
 }
 function wake(){if(!frame&&visible&&!paused&&!document.hidden&&!drag)frame=requestAnimationFrame(animate)}
 new ResizeObserver(()=>{
  canvas.width=canvas.height=Math.max(1,Math.min(1800,Math.round(canvas.clientWidth*devicePixelRatio)))
  paint()
 }).observe(canvas)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas)
 document.addEventListener('visibilitychange',wake)
 slider.oninput=paint
 canvas.onpointerdown=e=>{
  if(!e.isPrimary)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,value:Number(slider.value)}
 }
 canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  slider.value=drag.value+(e.clientX-drag.x)*300/canvas.clientWidth
  paint()
 }
 canvas.onlostpointercapture=()=>{drag=null;wake()}
 return ()=>{
  const next=paused?0:smooth(-hero.getBoundingClientRect().top/hero.offsetHeight)
  if(next!==progress){
   progress=next;hero.style.setProperty('--exit',progress)
   if(visible)paint()
  }
  wake()
 }
}
