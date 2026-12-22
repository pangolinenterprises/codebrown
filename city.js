const $=id=>document.getElementById(id),T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.08,240),
renderer=new T.WebGLRenderer({canvas:$('world'),antialias:true}),pi=Math.PI
scene.background=new T.Color(0x80d7ff)
scene.fog=new T.FogExp2(0xafe5ff,.009)
scene.add(new T.HemisphereLight(0xfff9ee,0xc6c7ea,1.85))
const sun=new T.DirectionalLight(0xffefc8,2.05)
sun.position.set(-30,60,35);scene.add(sun)
let seed=47
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cube=new T.BoxGeometry(),orb=new T.DodecahedronGeometry(1,0),round=new T.SphereGeometry(1,14,10),tube=new T.CylinderGeometry(1,1,1,12),cone=new T.CylinderGeometry(.1,1,1,8),mat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
let batch=[]
function shape(g,c,x,y,z,w,h,d,rz=0,ry=0,rx=0){
let m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(w,h,d))
batch.push([g,new T.Color(c),m])
}
function pack(parent=scene){
let p=[],n=[],colors=[],ids=[],v=new T.Vector3()
for(let [g,c,m] of batch){
let off=p.length/3,a=g.attributes,normal=new T.Matrix3().getNormalMatrix(m)
for(let i=0;i<a.position.count;i++){
v.fromBufferAttribute(a.position,i).applyMatrix4(m);p.push(v.x,v.y,v.z)
v.fromBufferAttribute(a.normal,i).applyMatrix3(normal).normalize();n.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b)}
for(let i=0;i<(g.index?.count||a.position.count);i++)ids.push(off+(g.index?g.index.getX(i):i))}
let g=new T.BufferGeometry()
for(let [key,data] of [['position',p],['normal',n],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(data,3))
g.setIndex(ids);let mesh=new T.Mesh(g,mat);parent.add(mesh);batch=[];return mesh}
const box=(...a)=>shape(cube,...a),ball=(...a)=>shape(orb,...a),dot=(...a)=>shape(round,...a),cyl=(...a)=>shape(tube,...a)
const ink=0x18213a,gold=0xffbb0d,white=0xfff8dc,red=0xe34232,grass=0x80c948,wood=0x945335
function sign(label,x,y,z,w,h,color='#192943',fg='#fff6cf'){
let canvas=document.createElement('canvas');canvas.width=512;canvas.height=112
let ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,512,112);ctx.fillStyle=fg;ctx.textAlign='center';ctx.font='900 66px Arial';ctx.fillText(label,256,79,480)
let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
let s=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));scene.add(s);s.position.set(x,y,z);return s}
function line(x,z,u,v,w,c,y=.036,h=.04){box(c,(x+u)/2,y,(z+v)/2,w,h,Math.hypot(u-x,v-z),0,Math.atan2(u-x,v-z))}
const north=-34,shore=x=>-15-.16*x,bridges=[-12,38]
function land(pts){
let sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)))
shape(new T.ShapeGeometry(sh),grass,0,0,0,1,1,1,0,0,-pi/2)
pts.forEach(([x,z],i)=>{let [u,v]=pts[(i+1)%pts.length];line(x,z,u,v,1,0xc9b598,-.56,1.2)})}
land([[-50,-7], [70,shore(70)],[70,28],[-50,7],[-57,0]])
land([[-90,-34],[94,-34],[94,-80],[-90,-80]])
box(0x179bbe,0,-1.23,0,400,.2,400)
for(let i=0;i<550;i++)box(0x75dedf,rand()*200-100,-1.11,rand()*140-70,rand()*3+.5,.03,.15)
for(let i=0;i<62;i++){let t=i*2.4;ball(i%2?0x548e81:0x669e8b,115*Math.cos(t),-5,112*Math.sin(t),30,14+rand()*18,27)
if(i%3===0)for(let j=-1;j<=1;j++)ball(0xfffefa,87*Math.cos(t)+j*6,22+i%17,87*Math.sin(t),8,4-Math.abs(j),5)}
const path=0xefd494
line(-50,0,69,0,5,path)
line(-70,-40,72,-40,5,path)
for(let x of bridges){
let end=shore(x)+1,L=end+35
line(x,-55,x,12,5,path,.065)
box(0xc09e79,x,-.21,-35+L/2,6,.53,L)
for(let s of [-1,1]){
let a=x+3*s
box(gold,a,.49,-35+L/2,.22,.24,L)
for(let j=0;j<=12;j++){
let z=-35+L*j/12,y=1+5*Math.sin(pi*j/12)
box(gold,a,y/2,z,.16,y,.18)
if(j<12){let dy=1+5*Math.sin(pi*(j+1)/12)-y
box(gold,a,y+dy/2,z+L/24,.48,.46,Math.hypot(dy,L/12)+.12,0,0,-Math.atan2(dy,L/12))}

}}}
function building(x,z,w,h,c){
box(c,x,h/2,z,w,h,w)
box(ink,x,h,z,w+.25,.5,w+.25)
for(let i=1;i<h-1;i+=2)box(0x5082a4,x,i,z,w+.08,1,w+.08)
for(let j=-.4;j<=.4;j+=.2)box(c,x+j*w,h/2,z,w*.06,h,w+.14)}
for(let i=0;i<35;i++)building(75+rand()*20,rand()*85-50,6+rand()*5,10+rand()*32,[0xd68b69,0xf4cb9a,0x44658a,0x879bab][i%4])
for(let x=5;x<64;x+=11)building(x,23+x*.09,9,10+rand()*13,0xcb7760)
for(let x of [-20,39]){
let w=x<0?36:30
box(0xb56b44,x,4,-65,w,8,15)
for(let j=-w/2;j<=w/2;j+=3)box(0xf2d1a6,x+j,4,-57.5,.6,8,.8)
for(let j=0;j<5;j++)box(j%2?ink:gold,x,8+j*.65,-58-j*1.45,w+2,1,1.7)
for(let j of [-1,1]){
box(ink,x+j*12,10,-60,.3,13,.3)
box(white,x+j*12,16,-60,5,2,.5)}
sign(x<0?'ACRISURE STADIUM':'PNC PARK',x,7,-56.7,16,3)}
pack()
const scenery=[]
function tree(x,z){
cyl(0x589939,x,.05,z,1.65,.04,1.35);cyl(wood,x,1.6,z,.28,3,.28)
ball(0x228552,x,3.2,z,1.95,1.7,1.85);ball(0x59b638,x-.4,4.2,z,1.7,1.7,1.6);ball(0x9cd637,x+.3,5.1,z,1.1,1,1);scenery.push({mesh:pack(),x,z})}
for(let x=-47;x<66;x+=7){
tree(x,-55);if(x>-41&&Math.abs(x+12)>13&&Math.abs(x+12)>4&&Math.abs(x-38)>4){tree(x,Math.max(4.8,6+x*.15));tree(x,shore(x)+1.7)}}
for(let i=0;i<400;i++){let x=rand()*105-43,z=(rand()-.5)*(11+x*.16)
if(Math.abs(z)>3)ball(i%4?0x62b543:white,x,.09,z,.18,.21,.17)}
for(let x of [-27,6,30,54]){
box(wood,x,.59,4,3,.2,.8);box(wood,x,1,4.35,3,.55,.16)
for(let j of [-1,1])box(ink,x+j,.3,4,.18,.6,.65)
cyl(ink,x+2,1.8,4,.09,3.6,.09);ball(white,x+2,3.8,4,.39,.54,.39)}
pack();cyl(0xe3d6b4,-49,.24,0,3.6,.5,3.6);cyl(0x2dbde9,-49,.51,0,3.2,.08,3.2)
for(let j=0;j<9;j++)ball(j%2?0xb3faff:0x68dafa,-49+Math.sin(j*2)*.7,1,Math.cos(j*2)*.7,.42,j===0?6:2.6,.42)
pack()
﻿const venues=[],city=new T.Group()
city.add(...scene.children.slice(2));scene.add(city)
const names=['The Point','PNC Park','Pittsburgh Int’l','PPG Paints Arena']
const eats=['Primanti Bros.','Pamela’s','Mineo’s Pizza','Peppi’s','Sheetz','Eat’n Park','Beto’s Pizza','Sarris Candies']
function field(){
const dirt=0xcb804d
box(0x488c47,0,-.18,-29,140,.33,120)
for(let i=0;i<20;i++)box(i%2?0x65ac4a:0x549f43,0,.001,6-i*4,98,.02,4.01)
// Grass infield inside the dirt diamond. Home is at the near corner.
box(dirt,0,.026,-17,25,.02,25,0,pi/4)
box(0x67af47,0,.05,-17,19.4,.02,19.4,0,pi/4)
cyl(dirt,0,.065,-17,3.25,.08,3.25)
box(white,0,.115,-17,1.1,.06,.37)
cyl(dirt,0,.05,-2,4.2,.04,4.2)
for(let s of [-1,1]){
 line(0,-2,s*39,-41,.16,white,.09)
 box(white,15*s,.15,-17,1.5,.15,1.5,0,pi/4)
 for(let j of [-1,1]){
 box(white,s*1.75+j*.84,.094,-2,.1,.025,3.1)
 box(white,s*1.75,.094,-2+j*1.55,1.75,.025,.1)}
 cyl(gold,39*s,8,-41,.19,16,.19)
 for(let i=0;i<5;i++){
 let x=s*(11+i*7),z=-72+i*i*1.22
 building(x,-92-i*3,6,13+rand()*15,0x6c8192)
 box(0x125044,x,2,z,8,4,7)
 box(gold,x,4,z,8,.22,7)}
 for(let i=0;i<3;i++){
 let x=s*(28+i*6)
 box(ink,x,5,-64,1,10,1)
 box(gold,x,10,-64,7,.7,1)}
 for(let i=0;i<12;i++){
 let z=3-i*5,x=s*Math.min(44,15+i*3.9)
 for(let k=0;k<6;k++){
 let u=x+s*1.5*k
 box(0x163950,u,.8*k,z,2,.98,5)
 for(let j=0;j<4;j++)ball([ink,white,gold][(j+i+k)%3],u,.8*k+.8,z+j*1.2-2,.44,.65,.44)}}
 for(let z of [-14,-44]){
 box(ink,37*s,10,z,.38,20,.38)
 box(white,37*s,19,z,7,2,.42)}
}
box(white,0,.14,-32,1.5,.14,1.5,0,pi/4)
box(white,0,.11,-2.3,1.32,.04,.7)
box(white,0,.115,-2,.92,.04,.92,0,pi/4)
box(0x143746,0,6,-73,24,12,1)
sign('PNC PARK',0,10,-72,22,3.7,'#113b47','#ffcf2d')
sign('PIT   3    •    9TH    •    2 OUT',0,6,-72,22,3)
for(let s of [-1,1])sign(s<0?'Mineo’s Pizza':'Peppi’s',s*14,2,-66,10,2,'#9c3023')
}

const movers=[],motion=[]
function extras(l){
if(l===2){
dot(white,0,0,0,6,1.16,1.15)
box(0x2765a2,-4.6,1,0,1.5,3,.3,-.32)
box(0xbfd5e9,0,0,0,2,.22,12)
for(let i=-4;i<5;i++)dot(ink,i,.31,1,.19,.22,.14)
let jet=pack();jet.rotation.y=-pi/2
motion.push(t=>jet.position.set(-19,2,15-(t*5)%106))
}else{
let light=new T.Mesh(new T.CircleGeometry(3.25,36),new T.MeshBasicMaterial({color:0xffffdf,transparent:true,opacity:.56,depthWrite:false}))
light.rotation.x=-pi/2;scene.add(light)
motion.push(t=>light.position.set(3*Math.sin(t*1.5),.23,-31+25*Math.sin(t*.74)))
for(let i=0;i<3;i++){
let z=-15-i*16
box(ink,0,10,z,11,2.5,3)
sign('LET’S GO PENS!',0,10,z+1.54,10,2,'#141d34','#ffcc24')}
}
for(let i=0;i<3;i++){
if(l===2){
let c=[0xe33927,0x704cab,0x078385][i]
box(c,0,.84,0,1.33,1.29,.82);box(ink,0,1.77,0,.65,.14,.15)
for(let s of [-1,1]){box(ink,s*.29,1.59,0,.078,.38,.1);ball(ink,s*.46,.22,0,.15,.16,.15);box(white,s*.4,.84,0,.08,1.3,.86)}
box(gold,0,.94,.43,.42,.24,.07)
}else{
cyl(ink,0,.43,0,.68,.45,.68);cyl(gold,0,.67,0,.49,.03,.49);cyl(ink,0,.69,0,.31,.04,.31)}
let mesh=pack()
movers.push({mesh,l,i,hit:false})
}}
let slow=0,phase=0
function animateCourse(dt){
if(level<2)return
phase+=dt
motion[level-2](phase)
slow=Math.max(0,slow-dt)
for(let o of movers){
if(o.l!==level)continue
let p=o.mesh.position
p.set(4.8*Math.sin(phase*(level===2?1.05:1.58)+o.i*2.2),0,-15-16*o.i)
if(!o.hit&&Math.hypot(x-p.x,z-p.z)<1.19){
o.hit=true;slow=.85;toast(level===2?'Bag jam!':'Puck to the shin!',.85);beep(130,50,.25)
}}
}

function venue(l){
let group=new T.Group();venues.push(group);scene.add(group)
let base=l===1?0x26784a:l===2?0x879eb6:0xb5e9fa
if(l===1)field()
if(l>=2){
extras(l)
box(base,0,-.17,-31,120,.34,120)
for(let j=0;j<14;j++){
let z=-5*j
if(l===2){
box(0xc1d1dc,0,.02,z,16,.02,4.91)
box(0xfaf5db,0,13,z,32,.35,5)
for(let s of [-1,1]){
box(white,3*s,12.7,z,.58,.2,4)
box(ink,12*s,6,z,.42,13,.45)
box(ink,12*s,5,z,.25,.3,5)
box(0x354864,s*8,1,z,1.2,1.9,3.6)
box(0x406f98,s*8.6,1.75,z,.2,1.7,3.6)}
if(j%4===1)sign('GATE   A'+j+'   →',0,6,z,7,1.5,'#143368','#ffe341')
}else{
box(0xe8f9ff,0,.02,z,19,.04,5)
if(j===3||j===6||j===9)box(j===6?red:0x4082c2,0,.06,z,19,.04,.34)
if(j===6){cyl(0x4082c2,0,.09,z,4,.06,4);cyl(white,0,.13,z,3.83,.04,3.83);cyl(gold,0,.16,z,1,.04,1)}
}
if(l!==2)for(let s of [-1,1]){
box(l===1?0x123d39:white,10*s,1,z,1,2,5)
box(gold,10*s,1.96,z,1.05,.22,5)
for(let k=0;k<7;k++){
let u=s*(11+k*1.6)
box(l===1?0x254454:ink,u,k*.85,z,1.7,1.7,5)
for(let n=0;n<4;n++)ball([gold,white,ink,0x385078][Math.floor(rand()*4)],u,k*.85+1.05,z+1.8-n*1.25,.42,.62,.41)
}}}
if(l===2){
for(let side of [-1,1])for(let j=0;j<3;j++){
let x=side*23,z=-j*28
dot(white,x,3,z,3,2.8,12);box(0xdce4ef,x,3,z,20,.39,4)
box(0x12569e,x,5,z-9,.6,7,3);for(let i=-4;i<=4;i++)box(ink,x,3.54,z+i,6,.5,.37)}
box(0x284677,0,6,-74,35,12,1)
}else{
box(ink,0,5,-73,62,10,3)
if(l===1)for(let j=-4;j<=4;j++)building(j*7,-89,6,10+rand()*16,0x61768b)
else{box(ink,0,16,-30,90,1,115);for(let j=0;j<9;j++)box(white,0,15,-j*8,33,.25,.6)}
}
sign(names[l].toUpperCase(),0,8,-70,19,3.8)
}
if(l!==1)for(let s of [-1,1]){
if(l!==0)box(l===2?0x254980:white,4.6*s,.17,-32,.14,.09,66)
for(let j=0;j<5;j++){
let z=-10-j*11
if(l)box(gold,4*s,.43,z,.17,.84,.17);if(l)box(ink,4*s,.9,z,.25,.24,.25)
box(white,s*.29,.19,z+3,.15,.06,.95,0,s*.69)}
let z=l===0?(s<0?-8:-56):s<0?-21:-44
box(red,6.6*s,1.55,z,4,3.1,2)
sign(eats[2*l+(s>0?1:0)],s*6.6,2.1,z+1.05,4,1,'#aa2526')
for(let j=-4;j<=4;j++)box(j%2?white:red,s*6.6+j*.49,3.22,z+.32,.5,.32,3)
}
// Molded portable toilet, raised door, vents, latch and white roof.
for(let x of [-3,0,3]){
box(ink,x,.21,-64,2.8,.35,2.9)
box(0x075c9b,x,2.32,-64,2.55,4,2.55)
box(0x159ae1,x,2.19,-62.66,2.12,3.56,.2)
for(let s of [-1,1]){
box(0x4ecafa,x+s*1.13,2.3,-62.57,.13,3.81,.18)
for(let j=0;j<3;j++)box(0x1877b6,x+s*(.32+.21*j),1.22,-62.52,.12,1.21,.14)}
box(white,x,4.39,-64,2.92,.3,2.95);ball(white,x,4.51,-64,1.45,.3,1.49)
for(let j=0;j<3;j++)box(ink,x,3.62+j*.16,-62.51,1.45,.08,.09)
box(ink,x+.79,2.19,-62.43,.35,.49,.17);box(0x37ed67,x+.79,2.31,-62.33,.26,.12,.04)
sign('WC',x,2.93,-62.51,1.55,.73,'#0f4278')}
pack()
group.add(...scene.children.slice(scene.children.indexOf(group)+1))
}
for(let l=0;l<4;l++)venue(l)
const alertSign=sign('!',0,4,0,.84,.84,'#c93324')

