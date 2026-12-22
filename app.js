const projects = [
  {name:'La Temeraria', cover:11, y:88, work:'Naming, dirección de arte y packaging', credit:'Temporada Studio / Brandelicious · 2024',
   text:'El primer rosado de Familia Fernández Rivera rinde homenaje a Urraca I de León, conocida como La Temeraria. Su historia inspira el nombre y la identidad de la propuesta.', rows:[[11],[12,13],[10]]},
  {name:'La Duquesita', cover:1, work:'Identidad visual, dirección de arte y packaging',credit:'Balboa Comunicación · 2026',
   text:'El azul de la casa, los marcos ondulados y los detalles dorados conectan los estuches de bombonería y la caja de panettone de la colección cápsula de Navidad.',rows:[[0],[1],[2,3]]},
  {name:'Brandelicious', cover:27, work:'Dirección de arte y escenografía',credit:'Temporada Studio / Brandelicious · 2024',
   text:'Una serie de bodegones sobre lo orgánico, lo artificial y el paso del tiempo. Cada escena reúne objetos cotidianos en un equilibrio improbable.',rows:[[25],[26],[27],[28],[29]]},
  {name:'Binza', cover:16, work:'Identidad visual, packaging y diseño web',credit:'Temporada Studio / Brandelicious · 2023',
   text:'La binza es la fina membrana que recubre el interior de la cáscara del huevo. Esa idea de protección y delicadeza da nombre y forma a una marca de cosmética natural.',rows:[[14],[16],[18],[19],[21],[22,23]]},
  {name:'Arturo Sánchez',cover:8,work:'Identidad visual, dirección de arte y packaging',credit:'Temporada Studio / Brandelicious · 2026',
   text:'Maestría Ibérica expresa el vínculo entre la dehesa, el tiempo y el oficio. La fotografía y el packaging comparten un lenguaje de materia, textura y luz.',rows:[[4],[5,6,7],[8,9]]},
  {name:'Cora Travel Studio',cover:31,work:'Naming, identidad visual y diseño web',credit:'Freelance · 2024–2025',
   text:'Una agencia de viajes a medida para quienes entienden el viaje como una forma de expresión personal. Desde el nombre hasta la web, la identidad propone una manera íntima y pausada de viajar.',rows:[[30,31],[32]]}
]
const descriptions = ['Estuches azules apilados','Selección de bombones de La Duquesita','Acabado de los estuches','Corona en relieve sobre chocolate','Imagen de la dehesa','Luz entre los árboles','Copias fotográficas','Detalle del paisaje impreso','Paisaje en el envase','Tipografía de Arturo Sánchez','Botella del rosado','La Temeraria sobre fondo granate','Detalle de la cápsula','Relieve de la etiqueta','Piel y logotipo de Binza','','Cosmético Binza con su caja','','Aplicaciones en redes','Tarro y estuche','','Dirección de arte para redes','Envases de cosmética','Papelería sobre madera','','Huevo y cristal ámbar','Caracoles y cable naranja','Huevo en equilibrio sobre vidrio','Pez y cuchillo','Crustáceo y velas','Cora sobre la costa','Sombrillas junto al agua','Diseño web de Cora']
const $ = s=>document.querySelector(s)
const dialog=$('dialog'), article=$('article'), cover=$('#cover'), photo=$('#photo')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const asset=id=>'assets/'+id+'.webp'
const number=n=>String(n).padStart(2,'0')
let current=0, angle=0
function fit(){
  const title=$('h1')
  title.style.transform='scaleX('+($('.brand').clientWidth*.888/title.offsetWidth)+')'
}
if(photo){
  fit()
  window.addEventListener('resize',fit)
}
const clock=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',timeStyle:'medium'})
function tick(){ $('time').textContent=clock.format(new Date()) }
tick()
setInterval(tick,1000)
projects.forEach((p,i)=>{
  const button=document.createElement('button')
  button.innerHTML='<img src="'+asset('t'+p.cover)+'" alt="'+p.name+'">'
  button.onclick=()=>select(i)
  $('#strip').append(button)
})
function select(i){
  const n=projects.length
  const changed=i!==current
  current=(i+n)%n
  const p=projects[current]
  if(photo){
    if(changed) angle+=i>current?75:-75
    $('#mark').style.transform='rotate('+angle+'deg)'
    photo.src=asset(p.cover)
    photo.style.objectPosition='50% '+(p.y??50)+'%'
    if(!reduced.matches && changed) photo.animate([{opacity:.55,scale:1.04},{opacity:1,scale:1}],{duration:480,easing:'ease-out'})
    cover.setAttribute('aria-label','Ver proyecto '+p.name)
  }else{
    cover.dispatchEvent(new CustomEvent('selection',{detail:i}))
  }
  $('#caption').innerHTML='<b>'+p.name+'</b><small>'+p.work+'</small>'
  $('#counter').textContent=number(current+1)+' / '+number(n)
  Array.from($('#strip').children).forEach((el,j)=>el.setAttribute('aria-current',j===current))
}
select(0)
$('#prev').onclick=()=>select(current-1)
$('#next').onclick=()=>select(current+1)
document.onkeydown=e=>{
  if(dialog.open || e.altKey || e.metaKey)return
  if(e.key==='ArrowRight')select(current+1)
  if(e.key==='ArrowLeft')select(current-1)
}
if(photo){
let start,swiped=false
cover.onpointerdown=e=>{start=e.clientX; swiped=false;cover.setPointerCapture(e.pointerId)}
cover.onpointerup=e=>{
  const delta=start-e.clientX
  if(Math.abs(delta)>45){swiped=true;select(current+Math.sign(delta))}
}
cover.onclick=e=>{if(!swiped||!e.detail)detail(current)}
}
function show(title,html){
  $('#heading').textContent=title
  article.innerHTML=html
  dialog.showModal()
  dialog.scrollTop=0
  $('#close').focus()
  if(!reduced.matches)article.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:350})
}
const forwardArrow = '<svg class="up" aria-hidden="true"><use href="#arrow"/></svg>'
function detail(i){
  select(i)
  const p=projects[current], next=(current+1)%projects.length
  const images=p.rows.map(row=>'<div class="gallery">'+row.map(id=>'<img loading="lazy" src="'+asset(id)+'" alt="'+descriptions[id]+'">').join('')+'</div>').join('')
  show('Proyecto '+number(current+1)+' / '+number(projects.length),'<h2>'+p.name+'</h2><p>'+p.text+'</p>'+p.work+'<br>'+p.credit+'<br><br>'+images+'<button class="forward">Siguiente · '+projects[next].name+forwardArrow+'</button>')
  $('.forward').onclick=()=>detail(next)
}
$('#caption').onclick=()=>detail(current)
$('#close').onclick=e=>{
  dialog.close()
  // Pointer users don't need a visible focus ring on the restored gallery slide.
  // Keep the native focus restoration for keyboard and assistive technology users.
  if(e.detail>0 && document.activeElement?.classList.contains('slide')){
    document.activeElement.blur()
  }
}
$('#about').onclick=()=>show('Sobre mí','<h2>Masha Pechenova</h2><p>Soy Masha, diseñadora gráfica sénior especializada en identidad visual, dirección artística y packaging.</p><p>En Balboa Comunicación desarrollo proyectos de branding, intervenciones gráficas para eventos, diseño web y contenidos para redes sociales. Trabajo desde el concepto hasta la producción.</p><button class="forward">Ver proyectos'+forwardArrow+'</button>')
article.addEventListener('click',e=>{if(e.target.closest('.forward') && $('#heading').textContent==='Sobre mí')$('#index').click()})
$('#index').onclick=()=>{
  show('Índice de proyectos','<div class="grid">'+projects.map(p=>'<button class="card"><img src="'+asset(p.cover)+'" alt=""><b>'+p.name+'</b><small>'+p.work+'</small></button>').join('')+'</div>')
  document.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>detail(i))
}
