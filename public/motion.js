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
 const why=q('.why'),story=q('#story'),scene=q('.scene'),win=q('.window'),answer=q('.answer'),asks=q('.asks'),stage=q('.workspace')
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
 const copy=q('.why h2')
 const parts=copy.textContent.split(' ').map(w=>{const span=document.createElement('span');span.textContent=w+' ';return span})
 copy.replaceChildren(...parts)
 const pills=all('.asks span'),blocks=all('.backdrop div'),brackets=all('i',asks)
 const sceneImage=q('img',scene)
 update=()=>{
  const H=innerHeight,w=why.getBoundingClientRect(),s=story.getBoundingClientRect()
  renderHero()
  if(w.top<H&&w.bottom>0){
   const reveal=paused?1:smooth((.91*H-w.top)/(.5*H))
   parts.forEach((part,i)=>part.style.opacity=.16+.84*clamp(reveal*(parts.length+3)-i))
  }
  const v=paused?1:smooth((H-s.top)/H)
  const z=paused ? .72 : clamp(-s.top/(s.height-H||1))
  const spread=smooth(z/.44),done=smooth((z-.73)/.22)
  scene.style.clipPath='inset('+((1-v)*6)+'% round '+((1-v)*20)+'px)'
  sceneImage.style.transform='scale('+(1.06+z*.14)+')'
  win.style.width=(mobile.matches?89+3*spread:64+32*spread)+'%'
  win.style.height=(mobile.matches?63+21*spread:38+30*spread)+'%'
  win.style.opacity=1-done
  win.style.transform='scale('+(1+done*.15)+')'

  const k=smooth(z/.32)
  asks.style.transform='scale('+(k*.55+.45)+')'
  pills.forEach((el,i)=>{
   const u=smooth((z-.08-i*.04)/.19)
   el.style.opacity=u
   el.style.transform='translateY('+(1-u)*36+'px) scale('+(u*.45+.55)+')'
  })
  brackets.forEach((el,i)=>el.style.opacity=k)
  win.style.setProperty('--brackets',1-k)
  answer.style.opacity=done
  answer.style.transform='translateY('+(1-done)*70+'px)'
  answer.inert=done<.6
  const rect=stage.getBoundingClientRect(),progress=paused?1:smooth((H-rect.top)/Math.min(H*.75,rect.height))
  q('.app',stage).style.transform='perspective(1000px) rotateX('+(1-progress)*14+'deg) scale('+(progress*.15+.85)+')'
  blocks.forEach((e,i)=>e.style.transform='translateY('+((1-progress)*(i%2?16:-16))+'%)')
 }
 draw()
 reduced.onchange=()=>{if(reduced.matches!==paused)play.click()}
 const phases=all('.phase'),buttons=all('.tabs button')
 let active=0
 function stageAt(i){
  active=i
  phases.forEach((el,n)=>{el.hidden=n!==i;buttons[n].setAttribute('aria-pressed',i===n)})
  q('#progress').textContent='0'+(i+1)+' / 04'
  q('.nextStage').firstChild.textContent=i===3?'First step ':'Next step '
  blocks.forEach((e,n)=>e.className=['sky','lime','orange','sage','sand','yellow'][(i+n)%6])
 }
 buttons.forEach((el,i)=>el.onclick=()=>stageAt(i))
 q('.nextStage').onclick=()=>stageAt((active+1)%4)
 const cards=all('.card'),dots=all('.dots button'),deck=q('.deck')
 let index=0
 function show(i){
  index=(i+cards.length)%cards.length
  all('.layers i').forEach((layer,n)=>{
   const c=getComputedStyle(q('.art',cards[(index+3-n)%cards.length])).backgroundColor
   layer.style.background='linear-gradient(to right,#e5e5e5 50%,'+c+' 50%)'
   if(!paused)layer.animate([{opacity:.28},{opacity:1}],{duration:600})
  })
  cards.forEach((el,n)=>{el.hidden=n!==index;dots[n].setAttribute('aria-pressed',index===n)})
 }
 all('.shape').forEach(shape=>all('b',shape).forEach((el,i)=>el.style.setProperty('--i',i)))
 dots.forEach((d,i)=>d.onclick=()=>show(i))
 all('.controls>button').forEach((el,i)=>el.onclick=()=>show(index+(i?1:-1)))
 deck.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){show(index+(e.key==='ArrowRight'?1:-1));dots[index].focus({preventScroll:true})}}
 let startX,startY
 deck.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY}
 deck.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-startY))show(index+(dx<0?1:-1))}
 setInterval(()=>{
  const r=deck.getBoundingClientRect()
  if(!paused&&!document.hidden&&!deck.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&deck.matches(':hover'))&&r.top<innerHeight*.5&&r.bottom>innerHeight*.55)show(index+1)
 },6800)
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
