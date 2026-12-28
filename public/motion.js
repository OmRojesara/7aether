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
 const board=q('#board'),orb=q('#orb'),why=q('.why'),landing=q('#landing'),hero=q('.hero'),story=q('#story'),scene=q('.scene'),win=q('.window'),answer=q('.answer'),asks=q('.asks'),stage=q('.workspace')
 const loader=q('#loader')
 if(location.hash||scrollY||reduced.matches)loader.remove()
 else{
  const start=performance.now()
  requestAnimationFrame(function count(t){
   const value=Math.round(100*smooth((t-start)/420))
   q('em',loader).textContent=String(value).padStart(3,'0')+' %'
   if(value<100)requestAnimationFrame(count)
  })
  setTimeout(()=>loader.remove(),900)
 }
 const words=['website','app','software','AI agent','online store','workflow','product']
 let word=0
 const play=q('#pause')
 play.onclick=()=>{
  paused=!paused
  document.body.classList.toggle('paused',paused)
  play.setAttribute('aria-label',paused?'Play motion':'Pause motion')
  refresh()
 }
 const ease='cubic-bezier(.25,.85,.25,1)'
 setInterval(()=>{
  if(paused||document.hidden||scrollY>hero.offsetHeight*.65||!q('#word b'))return
  const old=q('#word b'),next=document.createElement('b')
  next.textContent=words[word=(word+1)%words.length]
  old.after(next)
  const timing={duration:660,easing:ease,fill:'both'}
  old.animate([{transform:'none'},{transform:'translateY(-115%) rotateX(40deg)',opacity:0}],timing).onfinish=()=>old.remove()
  next.animate([{transform:'translateY(110%) rotateX(-35deg)',opacity:.2},{transform:'none',opacity:1}],timing)
 },3000)
 const wide='sky sage.tri orange.tri.2 _ lime sage lime.tri.2 orange.diamond sand _ _ _ lime.circle sand orange.tri sky center sky sage.arc sage.arc lime _ sage yellow _ sage.arc orange sage.arch yellow sky lime _ yellow'
 const narrow='sky sage.tri _ lime orange.diamond _ lime.circle sand orange.tri sky sage sky center sage.arc lime sage.arc orange sage.arch yellow _ sky lime _ orange.tri.2 yellow'
 const tiles=[]
 let mid,cols,first=true
 function layout(){
  board.replaceChildren()
  cols=mobile.matches?5:11
  tiles.length=0
  const data=(mobile.matches?narrow:wide).split(' ')
  data.forEach((item,i)=>{
   let t=document.createElement('div'),d=document.createElement('div')
   const [c,kind='',r=0]=item.split('.')
   t.className='tile'
   d.className=c+' '+kind
   d.style.rotate=(+r*90)+'deg'
   t.append(d);board.append(t)
   if(c==='center')mid=t
   if(c==='_'||c==='center')return
   const tile={t,d,i,rot:r*90}
   tiles.push(tile)
   if(!paused&&first&&scrollY<10&&!location.hash){
    const delay=810+Math.floor(i/cols)*-95+Math.abs(i%cols-(cols-1)/2)*62+Math.random()*215
    t.animate([{opacity:0,transform:'translateY(-220%) scale(.25) rotate(-75deg)'},{opacity:1,offset:.42},{transform:'translateY(0%) scale(1.01) rotate(0)',offset:.8},{transform:'translateY(-7%) scale(1)'},{transform:'none'}],{easing:'cubic-bezier(.28,.1,.15,1)',duration:900,delay,fill:'backwards'})
   }
   t.onpointerenter=e=>{if(e.pointerType==='mouse'&&e.buttons===0)bump(tile)}
   t.onpointerdown=e=>{
    if(paused)return
    t.setPointerCapture(e.pointerId)
    const x=e.clientX,y=e.clientY
    t.style.zIndex='4'
    const move=ev=>{const dx=ev.clientX-x,dy=ev.clientY-y;t.style.transform='translate('+dx+'px,'+dy+'px) rotate('+dx*.12+'deg)'}
    t.onpointermove=move
    t.onlostpointercapture=()=>{
      t.onpointermove=null
      const start=t.style.transform||'none'
      t.style.transform='';t.style.zIndex=''
      t.animate([{transform:start},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,1.45,.35,1)'})
      bump(tile)
    }
   }
  })
  first=false;refresh()
 }
 function bump({t,d,rot,i}){
  if(paused||t.matches(':active'))return
  if(d.classList.contains('tri')||d.classList.contains('arc')||d.classList.contains('arch')){
   const tile=tiles.find(x=>x.i===i)
   d.style.rotate=(tile.rot+=90)+'deg'
  }
  else d.animate([{transform:'scale(1)'},{transform:'translateY(-22%) rotate(-13deg) scale(.82)',borderRadius:'50%'},{transform:'none'}],{duration:780,easing:ease})
 }
 layout();mobile.addEventListener('change',layout)
 // Slide adjacent pieces into the gaps. Keep the logo cell pinned.
 let round=0,previous=[],back=[]
 function shuffle(){
  if(paused||document.hidden||scrollY>hero.offsetHeight*.72||board.matches(':active'))return
  const occupied=new Map(tiles.map(p=>[p.at??p.i,p]))
  const here=Array.from(board.children).indexOf(mid)
  const move=(tile,to)=>{
    const dx=(to%cols-tile.i%cols)*100,dy=(Math.floor(to/cols)-Math.floor(tile.i/cols))*100
    tile.t.style.left=dx+'%';tile.t.style.top=dy+'%'
    tile.at=to
  }
  if(round>=3){
   const last=back.pop()
   if(last)last.forEach(({p,from})=>move(p,from))
   if(round===5)previous=[]
   if(round===6){
    tiles.forEach(({t,i,d})=>{
     d.classList.remove('sq','soft')
     const tx=((cols-1)/2-i%cols)*6,ty=((cols===5?2:1)-Math.floor(i/cols))*7
     t.animate([{transform:'none'},{transform:'translate('+tx+'%,'+ty+'%) scale(.91)'},{transform:'none'}],{duration:880,easing:'ease-in-out'})
    })
   }
  }else{
   const picked=[],moves=[]
   for(let i=0;i<board.children.length;i++){
    if(i===here||occupied.has(i))continue
    const options=[i+cols,i-cols,i+cols,i-cols,i+1,i-1].filter(k=>Math.abs(k%cols-i%cols)<=1&&occupied.has(k)&&!picked.includes(k)&&!previous.includes(occupied.get(k)))
    if(!options.length)continue
    const from=options[Math.floor(Math.random()*options.length)]
    picked.push(from)
    const p=occupied.get(from)
    moves.push({p,from});move(p,i)
   }
   previous=moves.map(m=>m.p);back.push(moves)
   for(let i=0;i<2;i++){
    const {d}=tiles[Math.floor(Math.random()*tiles.length)]
    d.classList.add(d.classList.contains('circle')||d.classList.contains('tri')?'sq':'soft')
   }
  }
  round=(round+1)%7
 }
 mobile.addEventListener('change',()=>{round=0;back=[];previous=[]})
 setTimeout(()=>{shuffle();setInterval(shuffle,1180)},2600)
 const copy=q('.why h2')
 const parts=copy.textContent.split(' ').map(w=>{const span=document.createElement('span');span.textContent=w+' ';return span})
 copy.replaceChildren(...parts)
 const pills=all('.asks span'),blocks=all('.backdrop div'),brackets=all('i',asks)
 let origin,landingY,scale,unit
 function measure(){
  const a=mid.getBoundingClientRect(),b=why.getBoundingClientRect(),end=landing.getBoundingClientRect()
  unit=a.width
  origin=a.y-b.y
  landingY=end.y-b.y+(end.width-unit)/2
  scale=end.width/unit
 }
 measure()
 new ResizeObserver(()=>{measure();refresh()}).observe(hero)
 new ResizeObserver(()=>{measure();refresh()}).observe(why)
 document.fonts.ready.then(()=>{measure();refresh()})
 if(!paused&&!scrollY&&!location.hash)q('img',orb).animate([{scale:0,rotate:'-105deg'},{scale:1,rotate:'0deg'}],{duration:730,delay:820,easing:ease,fill:'backwards'})
 const sceneImage=q('img',scene)
 update=()=>{
  hero.style.setProperty('--hp',clamp(scrollY/Math.max(1,hero.offsetHeight-innerHeight)))
  const H=innerHeight,w=why.getBoundingClientRect(),s=story.getBoundingClientRect()
  const p=paused?0:smooth((.73*H-w.top)/(.55*H+landingY*.52))
  const travel=smooth((p-.1)/.32)*(1-smooth((p-.77)/.22))
  const x=(w.width-unit)/2 - (mobile.matches?0:w.width*.33*travel)
  orb.style.opacity=mobile.matches?1-smooth((p-.27)/.13)+smooth((p-.82)/.14):1
  orb.style.transform='translate3d('+x+'px,'+(origin+(landingY-origin)*p)+'px,0) scale('+(1+p*(scale-1))+') rotate('+(p*360)+'deg)'
  if(!paused&&w.top>-w.height&&w.top<1.1*H){
   const v=smooth((.91*H-w.top)/(.5*H))
   parts.forEach((part,i)=>part.style.opacity=.16+.84*clamp(v*(parts.length+3)-i))
   tiles.forEach(({t,i})=>{
    if(t.matches(':active'))return
    const f=clamp((p-.013*(i%7))*1.45)
    t.style.translate=f?((i%cols-(cols-1)*.5)*f*13)+'% '+(-f*(60+30*(i%4)))+'%':''
    t.style.opacity=1-f
   })
  }else if(paused||w.top>=1.1*H){
   parts.forEach(t=>t.style.opacity=1)
   tiles.forEach(({t})=>{t.style.translate='';t.style.opacity=1})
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
