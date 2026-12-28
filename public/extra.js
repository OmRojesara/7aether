if (!document.querySelector('.studio')) {
// Closing sequence. The toolbar stays in the document throughout the transition.
const finale=q('.finale'),foot=q('#footer'),inside=q('.inside'),base=q('.base'),rise=all('.rise span')
const toolbar=all('.head > :is(.logo,nav,.cta,button)')
const mix=(a,b,t)=>a+(b-a)*t
let fade=0,needFrame=true,lastOpen=false
function closing(){
 const W=document.documentElement.clientWidth,H=finale.clientHeight
 const pos=foot.getBoundingClientRect()
 const progress=clamp(-pos.top/Math.max(1,pos.height-H))
 const narrow=W<721&&H>W
 const entering=pos.top<H
 const show=paused?(progress>.32?1:0):smooth((progress-.14)/.68)
 if(pos.top<H*1.3){
  head.classList.toggle('away',scrollY>100)
  rise.forEach((el,i)=>{
   const x=paused?0:Math.max(0,(pos.top/H+.11)-[0,.18,.32,.18,0][i])
   el.style.transform='translateY('+(-show*H*.6+x*H*.48)+'px)'
  })
  q('.rise').style.opacity=1-smooth(show*2.8)
 }
 fade=paused?show:smooth((progress-.21)/.74)
 head.classList.toggle('ending',show>0)
 if(show>0){
  if(!lastOpen)menu(false)
  const w=narrow?W*.925:Math.min(W*.92,Math.max(Math.min(W*.8,480),W*.475))
  const h=narrow?Math.max(185,Math.min(W*.81,H*.45)):Math.min(W*.437,H*.77,H-base.offsetHeight-30)
  const y=narrow?Math.max(13,H*.052):(H-h-base.offsetHeight)*.5
  const fromW=mobile.matches?W*.936:Math.max(W*.475,635)
  const fromY=mobile.matches?12:W*.0104
  const fromH=mobile.matches?49:Math.max(36,W*.0265)+12
  const o=smooth((show-.4)/.55)
  head.style.cssText='top:'+mix(fromY,y,show)+'px;width:'+mix(fromW,w,show)+'px;height:'+mix(fromH,h,show)+'px;--round:'+mix(fromH/2,Math.min(W*.017+3,17),show)+'px;--tools:'+(1-smooth(show*3))+';--open:'+o+';--dot:'+smooth((o-.64)/.35)
  if(!lastOpen)lastOpen=true
 }else if(lastOpen){head.style.cssText='';lastOpen=false}
 if(inside.inert!==(show<.72))inside.inert=base.inert=show<.72
 toolbar.forEach(el=>{if(el.inert!==(show>.3))el.inert=show>.3})
 if(entering||needFrame)paintEnd()
}
// Articulated silhouettes sampled into a halftone cell grid.
const people=q('#people'),pc=people.getContext('2d'),mask=document.createElement('canvas'),mc=mask.getContext('2d',{willReadFrequently:true})
let trail=[],lastDraw=-1,endFrame=0
function sitter(ctx,x,y,sz,side,t){
 ctx.save();ctx.translate(x,y);ctx.scale(side*sz/300,sz/300)
 const dark='#112100',skin='#fd5011',shirt=side===1?dark:skin
 const arc=(x,y,a,b,c)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
 const line=(points,width,color=dark)=>{ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
 const path=(d,col)=>{ctx.fillStyle=col;ctx.fill(new Path2D(d))}
 const tilt=Math.sin(t*.9+side),wave=Math.cos(t*1.7+side),talk=Math.max(0,Math.sin(t*1.45)*side)
 line([[0,185],[0,264]],9)
 line([[0,185],[0,212]],22)
 for(const dx of [-55,-36,9,48,60]){
  let dy=272+Math.cos(dx/42)*12
  line([[0,261],[dx,dy-8],[dx,dy]],5);arc(dx,dy,6,6,dark)
 }
 arc(1,180,55,9,dark)
 line([[-29,177],[-46+tilt*3,155],[-51+tilt*3,91]],10)
 line([[6,171],[46+6*tilt,179],[31+8*tilt,245]],22)
 line([[31+8*tilt,248],[46+8*tilt,254]],12,skin)
 line([[4,163],[65,174],[61+tilt*3,257]],27)
 arc(4,155,35,23,dark)
 line([[60+tilt*3,257],[60+tilt*3,266],[80+tilt*3,268]],12,skin)
 ctx.translate(0,158);ctx.rotate((tilt*.036+.035)*side);ctx.translate(0,-158)
 line([[-5,78],[1,49]],19,skin)
 ctx.save();ctx.translate(1,34);ctx.rotate(.11+wave*.09)
 arc(3,4,17,23,skin)
 path('M11 -5 L24 9 L16 11 L16 20 Q10 29 0 22 L-6 -2Z',skin)
 arc(-3,-6,21,16,dark);arc(-12,3,10,14,dark)
 if(side<0){arc(-15,-17,12,13,dark);arc(-14,14,11,12,dark)}
 else{arc(11,-12,12,8,dark);arc(-1,5,7,9,skin);line([[6,-1],[19,0]],3)}
 ctx.restore()
 path('M-14 58 Q-38 60 -36 103 L-32 160 Q-20 174 30 160 L21 115 Q35 77 8 63Z',shirt)
 line([[-11,78],[-5,125],[37,144]],17,shirt)
 line([[37,144],[52,146]],9,skin)
 const ex=-23+6*tilt,ey=118-9*talk,hx=ex+41+wave*3,hy=ey+17-47*talk
 line([[-16,79],[ex,ey]],21,shirt)
 line([[ex,ey],[hx,hy]],13,side===1?skin:shirt)
 line([[hx,hy],[hx+13,hy-7*talk]],9,skin)
 line([[hx+7,hy],[hx+21,hy-14*talk]],4,skin)
 if(side===1){line([[16,146],[55,145],[66,111]],5);line([[55,145],[67,112]],3,skin)}
 ctx.restore()
}
people.onpointermove=e=>{
 if(paused)return
 let r=people.getBoundingClientRect()
 trail.unshift([e.clientX-r.left,e.clientY-r.top,performance.now()])
 trail=trail.slice(0,17);paintEnd()
}
function paintEnd(){if(!endFrame)endFrame=requestAnimationFrame(endCanvas)}
function endCanvas(now){
 endFrame=0
 if(!fade){pc.clearRect(0,0,people.width,people.height);return}
 if(!paused&&now-lastDraw<40){paintEnd();return}
 lastDraw=now
 const w=people.clientWidth,h=people.clientHeight,d=Math.min(2,devicePixelRatio||1)
 const small=w<721&&h>w,cell=small?3.45:Math.max(4,w/201),nx=Math.ceil(w/cell),ny=Math.ceil(h/cell)
 if(people.width!==Math.round(w*d)||people.height!==Math.round(h*d)){people.width=Math.round(w*d);people.height=Math.round(h*d)}
 pc.setTransform(d,0,0,d,0,0)
 if(mask.width!==nx||mask.height!==ny){mask.width=nx;mask.height=ny}
 mc.clearRect(0,0,nx,ny)
 const size=small?Math.min(nx*.78,ny*.334):Math.min(ny*.78,nx*.422)
 const y=small?ny-size-4:(ny-size)/2
 for(let side of [1,-1]) sitter(mc,nx*(.5-(small?.258:.368)*side),y,size,side,paused?1.3:now*.001)
 const pixels=mc.getImageData(0,0,nx,ny).data
 pc.clearRect(0,0,w,h)
 trail=trail.filter(p=>now-p[2]<540)
 const colors=['#bcd9f8','#afcef1','#a6bfa6','#ffb99c','#caf545']
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const x=i*cell,y=j*cell,offset=(j*nx+i)*4
  const rand=(((i*1537+j*17121)^((i*j*337)%7651))%997)/997
  if(fade<.63*(1-j/ny)+rand*.36)continue
  let c=pixels[offset+3]>92?(pixels[offset]>115?3:2):((i+j)&1)
  for(const [tx,ty,time] of trail){
   if(Math.abs(tx-x)>58||Math.abs(ty-y)>58)continue
   if((x-tx)**2+(y-ty)**2<3200*(1-(now-time)/540)*(.2+rand)){c=c===2?3:c===3?4:rand>.5?2:3;break}
  }
  pc.fillStyle=colors[c];pc.fillRect(x,y,cell+.4,cell+.4)
  if(c===2||(c===3&&rand>.85)){
   pc.fillStyle='#ffffffc4';pc.fillRect(x+cell*.22,y+cell*.4,cell*.57,cell*.2);pc.fillRect(x+cell*.4,y+cell*.22,cell*.2,cell*.57)
  }else if(!c){pc.fillStyle='#fff7';pc.fillRect(x+cell*.35,y+cell*.35,cell*.3,cell*.3)}
 }
 if(!paused&&!document.hidden)paintEnd()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)paintEnd()})
const prior=update
update=()=>{if(q('#board'))prior();closing();if(q('#roadmap'))sequence()}

function clockwork(canvas){
 const pen=canvas.getContext('2d'),tau=2*Math.PI
 const colors=['#c5f43f','#ff966e','#f3b978','#b7e7f9','#aac2af','#e4f467']
 const shapes=Array.from({length:84},(_,n)=>({
  x:Math.cos(n*2.39)*Math.sqrt(n)*31,y:Math.sin(n*2.39)*Math.sqrt(n)*31,vx:0,vy:0,r:17+n%6,a:n,da:.01,fill:colors[(n*7+Math.floor(n/6))%6],type:n%5
 }))
 let visible=false,id=0,last=0,stamp=Date.now()
 const wake=()=>{if(visible&&!id)id=requestAnimationFrame(frame)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(canvas)
 canvas.onpointermove=ev=>{
  if(paused)return
  let b=canvas.getBoundingClientRect()
  for(const p of shapes){
   const x=p.x-(ev.clientX-b.x)*760/b.width+380,y=p.y-(ev.clientY-b.y)*760/b.height+380
   if(x*x+y*y<8200){p.vx+=x*.1;p.vy+=y*.1-2}
  }
 }
 function frame(time){
  id=0;if(!visible)return
  if(time-last<16&&!paused){wake();return}
  const dt=Math.min(.035,(time-last)*.001)
  last=time
  if(!paused)stamp+=dt*11000
  const now=new Date(stamp),s=now.getSeconds()+now.getMilliseconds()/1000,m=now.getMinutes()+s/60,h=now.getHours()+m/60
  const hands=[[tau*h/12,194,14],[tau*m/60,253,11],[tau*s/60,354,4]]
  for(let step=0;step<2;step++){
   const delta=paused?0:dt*29
   for(const p of shapes){
    p.vy+=delta*.62;p.x+=delta*p.vx;p.y+=delta*p.vy;p.a+=p.da*delta;p.da*=.986
    for(let [angle,len,width] of hands){
     const ux=Math.sin(angle),uy=-Math.cos(angle)
     const proj=Math.max(0,Math.min(len,p.x*ux+p.y*uy))
     const dx=p.x-proj*ux,dy=p.y-proj*uy,dist=Math.hypot(dx,dy)||1
     if(dist>p.r+width/2)continue
     const nx=dx/dist,ny=dy/dist
     p.x+=nx*(p.r+width/2-dist);p.y+=ny*(p.r+width/2-dist)
     const push=Math.max(0,(-uy*nx+ux*ny)*proj*(width===4?.020:.0003)-nx*p.vx-ny*p.vy)
     p.vx+=nx*push;p.vy+=ny*push;p.da+=push*.003
    }
   }
   for(let i=0;i<shapes.length;i++){
    const p=shapes[i]
    for(let j=0;j<i;j++){
     const o=shapes[j],dx=o.x-p.x,dy=o.y-p.y,range=p.r+o.r
     if(dx*dx+dy*dy>=range*range)continue
     let d=Math.sqrt(dx*dx+dy*dy)||1,nx=dx/d,ny=dy/d,overlap=(range-d)*.5
     p.x-=nx*overlap;p.y-=ny*overlap;o.x+=nx*overlap;o.y+=ny*overlap
     const impulse=Math.max(0,(p.vx-o.vx)*nx+(p.vy-o.vy)*ny)*.53
     p.vx-=impulse*nx;p.vy-=impulse*ny;o.vx+=impulse*nx;o.vy+=impulse*ny
     p.da+=(p.vx-o.vx)*.0011
    }
    let d=Math.hypot(p.x,p.y)
    if(d>368-p.r){
     let nx=p.x/d,ny=p.y/d
     p.x=nx*(368-p.r);p.y=ny*(368-p.r)
     let v=Math.max(0,nx*p.vx+ny*p.vy)*1.24
     p.vx=(p.vx-nx*v)*.97;p.vy=(p.vy-ny*v)*.97
     p.da=p.vx*.018
    }
   }
  }
  pen.setTransform(1,0,0,1,380,380)
  pen.clearRect(-380,-380,760,760)
  pen.beginPath();pen.arc(0,0,375,0,tau);pen.fillStyle='white';pen.fill();pen.lineWidth=3;pen.stroke()
  pen.fillStyle='#050505'
  for(let i=0;i<60;i++){let k=i%5===0;pen.fillRect(k?-3:-1,-360,k?6:2,k?34:18);pen.rotate(tau/60)}
  for(const p of shapes){
   pen.save();pen.translate(p.x,p.y);pen.rotate(p.a);pen.fillStyle=p.fill
   const r=p.r
   pen.beginPath()
   if(p.type===1)pen.arc(0,0,r,0,tau)
   else if(p.type===2){pen.moveTo(-r,-r);pen.lineTo(r,r);pen.lineTo(-r,r)}
   else if(p.type===3){pen.moveTo(-r,-r);pen.arc(-r,-r,2*r,0,Math.PI*.5)}
   else pen.rect(-r,-r,r*2,r*2)
   pen.fill();pen.restore()
  }
  for(const [a,l,w] of hands){
   pen.save();pen.rotate(a);pen.fillStyle=w===4?'#f6906e':'#050505';pen.fillRect(-w/2,-l,w,l);pen.restore()
  }
  pen.beginPath();pen.arc(0,0,9,0,tau);pen.fillStyle='#111';pen.fill()
  if(!paused)wake()
 }
 q('#pause').addEventListener('click',wake)
 reduced.addEventListener('change',wake)
}
let sequence=()=>{}
if(q('#roadmap')){
 clockwork(q('#clock'))
 const blocks=all('.task'),wheel=q('.wheel'),folders=q('.folders'),road=q('.road'),panels=all('.curve article')
 const compare=q('#compare'),signs=all('.stat b')
 sequence=()=>{
  const H=innerHeight
  const r=road.getBoundingClientRect(),f=folders.getBoundingClientRect(),c=compare.getBoundingClientRect()
  const on=paused?1:smooth((H-f.top)/(.5*H))
  folders.style.setProperty('--gap',mix(-10,-2,on)+'vw');folders.style.setProperty('--spread',on*8+'deg')
  wheel.style.setProperty('--spin',(paused?0:360*smooth((H-wheel.getBoundingClientRect().top)/H))+'deg')
  blocks.forEach((b,n)=>{
   const pct=paused?1:smooth((H*.88-c.top-n*16)/(.4*H))
   b.style.setProperty('--shown',pct);b.style.setProperty('--off',(1-pct)*42+'%')
  })
  const count=paused?1:smooth((H*.86-c.top)/(.48*H))
  signs[0].textContent=Math.round(count*6)
  const t=clamp(-r.top/(r.height-H||1))*3
  panels.forEach((el,i)=>{
   const phase=Math.floor(t)+smooth(t%1)
   el.style.transform='rotate('+((i-phase)*(mobile.matches?34:32))+'deg)'
  })
 }
 const quotes=all('.quotes article'),jumps=all('.jump button')
 let num=0
 function selectQuote(k){
  num=(k+quotes.length)%quotes.length
  quotes.forEach((el,i)=>{el.hidden=num!==i;jumps[i].setAttribute('aria-pressed',i===num)})
  q('.jump output').textContent='0'+(num+1)+' / 05'
 }
 jumps.forEach((el,i)=>el.onclick=()=>selectQuote(i))
 let startPoint
 const track=q('.quotes')
 track.ontouchstart=e=>startPoint=e.touches[0].clientX
 track.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startPoint;if(Math.abs(dx)>50)selectQuote(num+(dx<0?1:-1))}
 setInterval(()=>{const b=track.getBoundingClientRect();if(!paused&&!document.hidden&&b.top<innerHeight*.64&&b.bottom>innerHeight*.45&&!q('.insights').matches(':hover,:focus-within'))selectQuote(num+1)},6800)
 const sw=all('.planSwitch button'),pairs=all('.pair')
 let plan=0
 sw.forEach((button,n)=>button.onclick=()=>{
  plan=n===1?1-plan:n/2
  sw[1].setAttribute('aria-checked',!!plan)
  sw[0].setAttribute('aria-pressed',!plan);sw[2].setAttribute('aria-pressed',!!plan)
  pairs.forEach((p,i)=>p.hidden=i!==plan)
  q('.sheets>a').href='/contact/?plan='+(plan?'support':'build')
 })
 const tour=q('.tour'),tabs=all('.tabs button')
 let timer
 function stop(){clearInterval(timer);timer=0;tour.textContent='Start tour'}
 tour.onclick=()=>{
  if(timer)return stop()
  let i=0;tabs[i].click();tour.textContent='Stop tour'
  timer=setInterval(()=>{if(document.hidden||paused)return;if(++i>=tabs.length)return stop();tabs[i].click()},4000)
 }
 q('.app').addEventListener('click',e=>{if(e.isTrusted&&e.target!==tour)stop()})
 all('.compact,.handoff,.quotes,.sheets,.timepanel>div').forEach(el=>{el.classList.add('reveal');observe.observe(el)})
}
refresh()


}
