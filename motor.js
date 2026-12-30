import * as T from 'three'
const $=s=>document.querySelector(s)
const worlds=[
 ['Luna','moon','Satélite natural','Nuestro satélite natural y el único mundo fuera de la Tierra que hemos pisado.','3 475','1,62','Huella de impactos','Sin viento ni lluvia que los erosionen, los cráteres conservan miles de millones de años de historia. Las zonas oscuras son llanuras de lava solidificada.'],
 ['Marte','mars','Planeta rocoso','Un mundo de polvo rojizo, volcanes gigantes y antiguos cauces de agua.','6 779','3,71','El planeta rojo','El óxido de hierro da su color al polvo de Marte. Las tormentas pueden levantarlo hasta cubrir casi todo el planeta durante semanas.'],
 ['Júpiter','jupiter','Gigante gaseoso','El planeta más grande del sistema solar, envuelto en bandas de nubes turbulentas.','139 820','24,79','Vientos opuestos','Las franjas claras y oscuras siguen corrientes de aire que viajan en direcciones opuestas. En sus bordes se forman enormes remolinos.'],
 ['Saturno','saturn','Gigante gaseoso','Un gigante de hidrógeno y helio rodeado por un extenso sistema de anillos de hielo.','116 460','10,44','Un disco de hielo','Los anillos reúnen incontables fragmentos de hielo y roca. Las partículas más cercanas a Saturno completan su órbita más deprisa que las exteriores.']
]
const maps=window.worldMaps||worlds.map(w=>'assets/2k_'+w[1]+'.jpg')
const renderer=new T.WebGLRenderer({canvas:$('#space'),alpha:true,antialias:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,10000)
camera.position.z=4000
const sun=new T.DirectionalLight(0xfff5e8,3.8)
sun.position.set(-5,3.4,1.65)
scene.add(sun,new T.AmbientLight(0xc9d8fa,.048))
let dirty=true
const loader=new T.TextureLoader()
function texture(url,color=true){
 const tex=loader.load(url,()=>{dirty=true})
 if(color)tex.colorSpace=T.SRGBColorSpace
 tex.wrapS=T.RepeatWrapping
 return tex
}
const group=new T.Group()
scene.add(group)
const sphere=new T.SphereGeometry(1,160,100)
const bodies=worlds.map((w,i)=>{
 const mat=new T.MeshStandardMaterial({map:texture(maps[i]),roughness:1})
 if(i===0){
  mat.bumpMap=texture('assets/elevacion.jpg',false)
  mat.color.setRGB(1.42,1.42,1.42)
 }
 const planet=new T.Mesh(sphere,mat),axis=new T.Group()
 axis.rotation.z=[.16,-.37,.13,.39][i]
 planet.rotation.y=-Math.PI/2+[0,1.6,.4,0][i]
 axis.add(planet)
 if(i===3){
  const ring=new T.RingGeometry(1.16,2.29,256)
  const {position,uv}=ring.attributes
  for(let n=0;n<position.count;n++)uv.setXY(n,(Math.hypot(position.getX(n),position.getY(n))-1.16)/1.13,.5)
  const disk=new T.Mesh(ring,new T.MeshBasicMaterial({map:texture('assets/2k_saturn_ring_alpha.png'),transparent:true,side:T.DoubleSide}))
  disk.rotation.x=Math.PI/2
  axis.add(disk);axis.rotation.x=.33
 }
 group.add(axis)
 const b=document.createElement('button')
 b.innerHTML='<span></span>'+w[0]
 b.firstChild.style.backgroundImage='url('+maps[i]+')'
 b.onclick=()=>select(i)
 $('nav').append(b)
 return {axis,planet}
})
const orbit=new T.Group()
orbit.rotation.z=.34
orbit.rotation.x=.21
group.add(orbit)
const points=Array.from({length:512},(_,n)=>{
 const t=n*Math.PI/256
 return new T.Vector3(1.69*Math.cos(t),0,1.69*Math.sin(t))
})
orbit.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.32})))
const probe=new T.Mesh(new T.SphereGeometry(.012),new T.MeshBasicMaterial({color:0xff9a52}))
orbit.add(probe)
const halo=new T.Mesh(new T.RingGeometry(.031,.033,48),new T.MeshBasicMaterial({color:0xffa565,transparent:true,opacity:.8}))
probe.add(halo)
let current=0,zoom=1,scale=1,detail=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let radius,cx,cy,phase=.66,transition=1,mobile
function resize(){
 dirty=true
 const w=innerWidth,h=innerHeight
 mobile=w<=h
 radius=mobile?Math.min(w*.372,h*.192):Math.min(w*.232,h*.354)
 cx=w*(mobile?.5:.668);cy=h*(mobile?.303:.477)
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})
 camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.setSize(w,h,false)
 group.position.set(cx-w/2,h/2-cy,0)
 const c=$('#sky'),ctx=c.getContext('2d')
 c.width=w;c.height=h
 const grad=ctx.createRadialGradient(cx-radius*.56,cy-radius*.6,0,cx,cy,radius*2)
 grad.addColorStop(0,'#44444a');grad.addColorStop(.51,'#141820');grad.addColorStop(1,'#040508')
 ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
 let seed=762
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<w*h/515;i++){
  const x=rand()*w,y=rand()*h,r=rand()**6
  ctx.fillStyle='rgba(236,241,255,'+((.14+rand()*.63)*(x<w*.4&&!mobile?.45:1))+')'
  ctx.beginPath();ctx.arc(x,y,.32+r*.83,0,Math.PI*2);ctx.fill()
 }
}
const light=$('input')
light.oninput=()=>{
 dirty=true
 const angle=light.valueAsNumber*Math.PI/180
 sun.position.set(5.25*Math.sin(angle),3.4,5.25*Math.cos(angle))
}
function inspect(on){
 light.value=-72
 light.oninput()
 detail=on;zoom=on?1.52:1
 $('main').hidden=on;$('#detail').hidden=!on
}
function select(i){
 current=(i+4)%4
 inspect(false)
 const [name,,type,desc,d,g,title,text]=worlds[current]
 bodies.forEach(({axis},j)=>{
  axis.visible=j===current
  $('nav').children[j].setAttribute('aria-current',axis.visible)
 })
 orbit.visible=current!==3
 $('h1').textContent=name
 $('h1').style.fontSize=name.length>5&&!mobile?'min(8.5vw,15vh)':''
 $('#type').textContent=type
 $('#description').textContent=desc
 $('#stats').innerHTML='<div><small>DIÁMETRO</small><strong>'+d+' km</strong></div><div><small>GRAVEDAD</small><strong>'+g+' m/s²</strong></div>'
 $('#number').textContent='0'+(current+1)
 $('#detail .tag').textContent=name
 $('#detail h2').textContent=title
 $('#detail p').textContent=text
 transition=paused?1:.8
}
$('#explore').onclick=()=>inspect(true)
$('#back').onclick=()=>inspect(false)
$('#prev').onclick=()=>select(current-1)
$('#next').onclick=()=>select(current+1)
const modal=$('dialog')
$('#info').onclick=()=>modal.showModal()
$('#close').onclick=()=>modal.close()
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#full').ariaLabel=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'
function pauseUI(){
 const b=$('#pause')
 b.title=b.ariaLabel=paused?'Reanudar animación':'Pausar animación'
 b.innerHTML=paused?'<svg><path d="M7 5v14l12-7z" fill="currentColor"/></svg>':'<svg><path d="M9 6v12m6-12v12" stroke-width="3"/></svg>'
}
$('#pause').onclick=()=>{paused=!paused;pauseUI()}
document.onkeydown=e=>{
 if(modal.open)return
 if(e.key==='ArrowRight')select(current+1)
 if(e.key==='ArrowLeft')select(current-1)
 if(e.key==='Escape')inspect(false)
}
const canvas=$('#space'),pointers=new Map()
function distance(){const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function magnify(f){zoom=T.MathUtils.clamp(zoom*f,.68,mobile?1.55:2)}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>pointers.delete(e.pointerId)
canvas.onpointermove=e=>{
 const prev=pointers.get(e.pointerId)
 if(!prev)return
 dirty=true
 const d=pointers.size===2?distance():0
 pointers.set(e.pointerId,e)
 if(d){magnify(distance()/d);return}
 const {planet}=bodies[current]
 planet.rotateOnWorldAxis(new T.Vector3(0,1,0),(e.x-prev.x)/radius)
 planet.rotateOnWorldAxis(new T.Vector3(1,0,0),(e.y-prev.y)/radius)
}
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.001))}
let last=performance.now()
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 const {planet}=bodies[current]
 if(paused&&!dirty&&Math.abs(zoom-scale)<.0001&&transition===1)return
 dirty=false
 if(!paused&&!pointers.size&&!modal.open){
  planet.rotateY(dt*.034)
  phase+=dt*.048
 }
 probe.position.set(1.69*Math.cos(phase),0,1.69*Math.sin(phase))
 halo.quaternion.copy(orbit.quaternion).invert()
 scale+=(zoom-scale)*(1-Math.exp(-dt*9))
 transition=Math.min(1,transition+dt*.48)
 const size=radius*scale*(current===3?.59:1)*(1-.2*((1-transition)*5)**3)
 group.scale.setScalar(size)
 bodies[0].planet.material.bumpScale=size*.052
 renderer.render(scene,camera)
}
resize();select(0);pauseUI()
window.onresize=()=>{
 resize()
 $('h1').style.fontSize=worlds[current][0].length>5&&!mobile?'min(8.5vw,15vh)':''
}
renderer.setAnimationLoop(frame)
