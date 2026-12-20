const portraits = [11,3,29,14,8,31]
const count = projects.length
const slides = projects.map((project,i)=>{
  const slide=document.createElement('button')
  slide.className='slide'
  slide.innerHTML='<img draggable="false" alt="'+descriptions[portraits[i]]+'" src="'+asset(portraits[i])+'">'
  cover.append(slide)
  return slide
})
let position=2, target=2, frame, lastTime, drag
const wrap=x=>x-count*Math.round(x/count)
function paint(){
  slides.forEach((slide,i)=>{
    const d=wrap(i-position), distance=Math.abs(d)
    const x=d*(100-6*distance)
    const y=distance*9-1
    const scale=1-.12*distance
    slide.style.transform='translate('+x+'%, '+y+'%) rotate('+d*8+'deg) scale('+scale+')'
    slide.style.zIndex=Math.round(100-distance*30)
    slide.style.opacity=Math.min(1,Math.max(0,(2.65-distance)/.55))
    slide.style.visibility=distance>2.65?'hidden':'visible'
  })
}
function settle(time){
  const dt=lastTime?Math.min(time-lastTime,50):16
  lastTime=time
  position+=(target-position)*(1-Math.exp(-dt/105))
  if(reduced.matches || Math.abs(target-position)<.001){
    position=target
    lastTime=frame=null
  }else frame=requestAnimationFrame(settle)
  paint()
}
cover.addEventListener('selection',()=>{
  target+=wrap(current-target)
  slides.forEach((slide,i)=>{
    slide.tabIndex=current===i?0:-1
    slide.setAttribute('aria-label',(current===i?'Abrir ':'Seleccionar ')+projects[i].name)
  })
  if(cover.contains(document.activeElement))slides[current].focus({preventScroll:true})
  if(!frame)frame=requestAnimationFrame(settle)
})
cover.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0)return
  drag={x:e.clientX,from:position,width:slides[0].offsetWidth,id:e.pointerId}
}
cover.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=drag.x-e.clientX
  if(!drag.moved && Math.abs(dx)<6)return
  cover.setPointerCapture(e.pointerId)
  drag.moved=true
  cancelAnimationFrame(frame)
  frame=lastTime=null
  position=drag.from+dx/drag.width
  paint()
}
function release(e){
  if(!drag || drag.id!==e.pointerId)return
  if(drag.moved){
    const dx=(drag.x-e.clientX)/drag.width
    const step=Math.round(dx)|| (Math.abs(dx)>.15?Math.sign(dx):0)
    select((current+step%count+count)%count)
  }
  drag=null
}
cover.onpointerup=cover.onpointercancel=release
cover.onclick=e=>{
  const i=slides.indexOf(e.target.closest('.slide'))
  if(i===current)detail(i)
  else if(i>=0)select(i)
}
select(2)
paint()
