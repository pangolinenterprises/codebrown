let mode='intro',count=0,time=0,age=0,yaw=0,x=0,z=0,last=performance.now(),mute=false,audio,deck,shown=0,joy=null,look=null,dx=0,dy=0,keys={},nextSound=0
const visible=(id,b)=>$(id).hidden=!b,dist=o=>Math.hypot(o.x-x,o.z-z)
function beep(f,end,d=.18,delay=0,type='sine'){
if(!audio||mute)return
let a=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain()
o.type=type;o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(end,a+d);g.gain.setValueAtTime(.105,a);g.gain.exponentialRampToValueAtTime(.001,a+d)
o.connect(g).connect(audio.destination);o.start(a);o.stop(a+d)}
function voice(){
if(!mute&&window.speechSynthesis){let v=new SpeechSynthesisUtterance('Code Brown! Code Brown!')
v.lang='en-US';v.pitch=1.5;v.rate=1.13;speechSynthesis.speak(v)}}
$('sound').onclick=()=>{mute=!mute;$('sound').textContent=mute?'Sound off':'Sound on';if(mute)window.speechSynthesis?.cancel()}
function toast(msg,d=3){$('toast').textContent=msg;shown=d;visible('toast',true)}
function reset(){dx=dy=0;joy=look=null;keys={};$('knob').style.transform='none'}
function shuffle(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
window.onkeydown=e=>keys[e.code]=1;window.onkeyup=e=>keys[e.code]=0
window.onblur=reset;document.onvisibilitychange=()=>{reset();last=performance.now()}
let prev
$('world').onpointerdown=e=>{
if(mode!=='run')return
$('world').setPointerCapture(e.pointerId)
if(e.clientX<innerWidth*.45&&joy===null){joy=e.pointerId;drag(e)}
else{look=e.pointerId;prev=e.clientX}}
function drag(e){
if(e.pointerId===look){yaw=Math.max(-.65,Math.min(.65,yaw+(e.clientX-prev)*.006));prev=e.clientX}
if(e.pointerId!==joy)return
let r=$('stick').getBoundingClientRect(),a=e.clientX-r.left-53,b=e.clientY-r.top-53,l=Math.max(38,Math.hypot(a,b))
dx=a/l;dy=b/l;$('knob').style.transform='translate('+dx*36+'px,'+dy*36+'px)'}
$('world').onpointermove=drag
$('world').onlostpointercapture=e=>{if(e.pointerId===joy){joy=null;dx=dy=0;$('knob').style.transform='none'}if(e.pointerId===look)look=null}
function resize(){
cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.setSize(innerWidth,innerHeight,false)}
window.onresize=resize;resize()
﻿const LIMIT=52,roles=['Yinzer','Ballpark vendor','Gate agent','Hockey fan']
let level=0,miss=0,clock=0,flash=0,active=false,tip='',held=false
function layout(l){
city.visible=l<=0
city.rotation.y=0;city.scale.set(l===0?1.7:1,l===0?1.25:1,l===0?1.8:1);city.position.set(l===0?20.4:0,0,l===0?5:0)
venues.forEach((g,i)=>g.visible=i===l)
teams.forEach((team,i)=>team.forEach((p,j)=>{
p.root.visible=i===l;p.root.position.set(j%2?-3:3,.12,-10-j*11);p.root.rotation.y=0
}))
alertSign.visible=false}
layout(-1)
function begin(l){
level=l;layout(l);reset();mode='run';clock=performance.now()
count=miss=age=x=z=yaw=nextSound=0;active=false;plan(l);phase=slow=0;for(let o of movers)o.hit=false
visible('modal',false);visible('hud',true);visible('intro',false)
$('hud').classList.remove('asking')
toast(['Cross the bridge ↑ • Dodge for +2s','Run to center field ↑','Dodge the luggage ↑','Watch out for pucks ↑'][l],2.3)

updateMeter()}
$('start').onclick=()=>{
if(!audio&&window.AudioContext)audio=new AudioContext()
audio?.resume();voice();mode='opening';opening=performance.now();layout(0);visible('intro',false);visible('thought',true)}
function panel(html){reset();visible('modal',true);$('card').innerHTML=html;$('card').scrollTop=0}
function finish(win){
mode='done';visible('hud',false);let end=win&&level===3
beep(win?480:135,win?990:31,.72,0,win?'sine':'sawtooth')
let facts=['Crohn’s can make a bathroom break urgent.','Crohn’s can affect more than the gut. Fatigue is common.','People with Crohn’s can have different food triggers.','Crohn’s is a chronic illness. Access to bathrooms matters.']
panel('<small>RUN '+(level+1)+' / 4 · '+names[level]+'</small><h2>'+(end?'🏆 20 / 20 · Pittsburgh legend!':win?'Sweet relief!':'💩 Code Brown!')+'</h2><p>'+(win?facts[level]:'Time’s up. Well, shit. Somebody get a fresh pair.')+'</p><button class="gold" id="again">'+(end?'Play again':win?'Next · '+names[level+1]:'Retry this run')+'</button>')
$('again').onclick=()=>begin(end?0:level+Number(win))}
const penalty=n=>Math.min(17,1+4*n)
function ask(retry=false,dodge=false){
mode='quiz';$('hud').classList.add('asking')
let [q,right,...wrong]=draw()
panel('<small>'+roles[level]+' '+(count+1)+' / 5</small><p>'+(retry?'Wrong! −'+penalty(miss)+'s. Try again.':(dodge?'Nice dodge! +2s. ':'')+['One question, then yinz can go.','Peanuts! Popcorn! Trivia!','Boarding pass? Try this instead.','Hold it. No icing allowed.'][level])+'</p><h2>'+q+'</h2><div id="choices"></div>')
for(let a of shuffle([right,...wrong])){
let b=document.createElement('button');b.textContent=a;$('choices').append(b)
b.onclick=()=>{
if(mode!=='quiz'||!b.isConnected)return
tick(performance.now());if(mode!=='quiz')return
if(a!==right){
miss++;age+=penalty(miss)
beep(180,44,.4,0,'sawtooth')
if(age>=LIMIT)return finish(false)
ask(true);updateMeter();return}
count++;mode='run';active=false;visible('modal',false);$('hud').classList.remove('asking')
toast(count===5?'Run to a blue WC!':'Right! Keep running ↑',1.2)
beep(570,830)
}}}
function updateMeter(){
let left=Math.max(0,LIMIT-age),danger=left<14
$('need').textContent='CODE BROWN  ·  '+left.toFixed(1)+'s'+(miss?' · Miss −'+penalty(miss+1)+'s':'')
$('fill').style.width=Math.max(1,100*age/LIMIT)+'%'
$('hud').classList.toggle('danger',danger)
$('score').textContent=(level+1)+'/4 · '+names[level]+'   ★ '+count+'/5'
if(danger&&age>nextSound){beep(245,118,.13);nextSound=age+.27+left*.045}}
function tick(now){
if(now<=clock)return
let elapsed=(now-clock)/1000;clock=now;age+=elapsed;shown-=elapsed
visible('toast',shown>0);updateMeter()
if(age>=LIMIT)finish(false)}
function race(dt,t){
let u=dx+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),v=dy+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0),l=Math.hypot(u,v)
animateCourse(dt)
let step=(slow>0?1.3:4.6)*dt/Math.max(1,l)
x=T.MathUtils.clamp(x+u*step,-4,4);z=T.MathUtils.clamp(z+v*step,-61,0)
boy.root.position.set(x,.15,z);boy.root.rotation.y=pi-Math.atan2(u,-v||.001)*(l>.05?1:0)
boy.move(t,l>.05?Math.sin(t*15):0)
yaw*=Math.exp(-dt*3)
let high=level===1?Math.max(0,1+z/29):0
cam.position.set(x*.8-yaw*4,(cam.aspect<1?5.8:4.2)+high*10,z+6.3+high*5);cam.lookAt(x*.7,level===0?1.96:1,z-4-high*4)
for(let o of scenery)o.mesh.visible=o.x!==-49
alertSign.visible=false
teams[level].forEach((p,i)=>{
let a=p.root.position
if(i<count){a.x+=(a.x<0?-1:1)*dt*5;p.root.visible=Math.abs(a.x)<5;p.move(t,.5*Math.sin(t*13));return}
let gap=z-a.z
if(i!==count||gap>8){p.move(t,0);return}
active=true;alertSign.visible=true
let r=Math.hypot(x-a.x,gap),f=Math.min(1,dt*(2.35+.22*level)/Math.max(.01,r))
a.x+=(x-a.x)*f;a.z+=gap*f;p.root.rotation.y=Math.atan2(x-a.x,gap)
p.move(t,.64*Math.sin(t*12))
alertSign.position.set(a.x,3.4+.15*Math.sin(t*6),a.z)
})
if(count<5){
let a=teams[level][count].root.position
if(active&&Math.hypot(x-a.x,z-a.z)<1.65)return ask()
if(-z>=10+11*count){age=Math.max(0,age-2);return ask(false,true)}
}else if(z<=-60.5)return finish(true)}
let opening=0
function shout(t){
let u=(t-opening)/1000
if(u>=2.45){visible('thought',false);boy.root.scale.setScalar(1);boy.body.rotation.z=0;begin(0);return}
let bounce=Math.max(0,Math.sin(Math.min(4*pi,u*2*pi)))
boy.root.position.set(0,.14+bounce*.26,0)
boy.root.rotation.y=.15+Math.max(0,u-1.9)*5.45
boy.body.rotation.z=Math.sin(7*u)*.065
boy.move(u,0)
boy.body.children[1].rotation.z=-.35-1.8*bounce
boy.body.children[3].rotation.z=.35+1.8*bounce
cam.clearViewOffset()
let back=cam.aspect<1?5.75:4.55
cam.position.set(0,1.6,back);cam.lookAt(0,2.15,0)
renderer.render(scene,cam)}

function frame(now){
let dt=Math.max(0,Math.min(.1,(now-last)/1000)),t=now*.001;last=now
if(mode==='opening')shout(now)
else if(mode==='intro'){
let portrait=cam.aspect<1
boy.root.position.set(-22,0,-3);boy.root.rotation.y=-.73
boy.move(t,0);boy.body.children[1].rotation.z=-2.35+Math.sin(t*5)*.25
cam.position.set(portrait?-25.8:-24.3,1.51,portrait?1.1:-.5)
cam.lookAt(-22,portrait?1.84:1.31,-3)
cam.setViewOffset(innerWidth,innerHeight,portrait?0:-innerWidth*.247,portrait?-innerHeight*.025:0,innerWidth,innerHeight)
renderer.render(scene,cam)
}else if(mode==='run'||mode==='quiz'){
tick(now)
if(mode==='run'){
cam.clearViewOffset();boy.body.children[1].rotation.z=-.23;race(dt,t);renderer.render(scene,cam)}}
requestAnimationFrame(frame)}
requestAnimationFrame(frame)

