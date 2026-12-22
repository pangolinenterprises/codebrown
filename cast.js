function person(hero,i=0,role=0){
let root=new T.Group(),body=new T.Group(),skin=[0xffbe91,0xa35937,0xf89d66,0x814229][i%4],shirt=[gold,ink,white,red,0x299e95][role===1?0:role===2?1:role===3?2:i%5],hair=0x321f2a
root.add(body);scene.add(root)
cyl(0x556c4b,0,.095,0,.55,.022,.37);pack(root)
ball(0x275894,0,.67,0,.39,.29,.29)
dot(shirt,0,1.04,0,.445,.51,.337)
cyl(ink,0,.85,0,.44,.085,.32)
if(hero){
dot(red,0,1.12,-.32,.42,.49,.23)
for(let s of [-1,1])box(0xb73228,s*.275,1.18,.247,.082,.44,.07,s*-.2)
dot(ink,0,1.1,.335,.15,.15,.028)
box(gold,0,1.1,.37,.13,.045,.01);box(gold,0,1.1,.37,.044,.13,.01)
}else{box(gold,0,1.12,.34,.22,.2,.03);box(ink,0,1.12,.36,.11,.11,.02)}
dot(skin,0,1.91,0,.643,.634,.582)
dot(hair,0,2.15,-.105,.69,.59,.619)
for(let s of [-1,1]){
dot(skin,s*.612,1.8,.045,.123,.163,.12)
dot(hair,s*.565,2.09,.16,.102,.22,.16)
dot(ink,s*.234,1.905,.538,.055,.096,.045)
dot(white,s*.225,1.94,.576,.018,.022,.013)
dot(hair,s*.235,2.078,.53,.102,.027,.022,-s*.16)
dot(0xff896d,s*.357,1.76,.467,.091,.042,.025)
}
for(let j=-2;j<=2;j++)ball(hair,j*.204,2.35+Math.abs(j)*.016,.395-Math.abs(j)*.044,.23,.235,.18,-.45)
dot(skin,0,1.78,.576,.064,.055,.054)
for(let j=-4;j<=4;j++)dot(ink,j*.034,1.568+.003*j*j,.493+.002*j*j,.026,.018,.018)
if(!hero){dot(i%2?gold:ink,0,2.42,0,.73,.4,.69);dot(ink,0,2.37,.57,.57,.06,.41)}
if(!hero){
if(role===1){box(red,0,.97,.57,1.04,.26,.53);for(let j=-1;j<=1;j++)cyl(white,j*.32,1.2,.58,.115,.31,.115)}
if(role===2){box(white,0,1.14,.345,.3,.36,.03);box(0x2675bd,0,1.22,.37,.28,.09,.02);box(gold,0,2.47,.66,.27,.07,.05)}
if(role===3){box(ink,0,.94,.306,.68,.17,.12);box(gold,0,1.1,.34,.6,.1,.08);box(ink,.62,1,.27,.062,1.77,.07,-.2);box(ink,.62,.15,.27,.42,.11,.075)}
}
pack(body)
let limbs=[]
for(let s of [-1,1]){
ball(shirt,0,-.12,0,.161,.218,.17);dot(skin,0,-.37,0,.123,.196,.13);if(!hero){
if(role===1){box(red,0,.97,.57,1.04,.26,.53);for(let j=-1;j<=1;j++)cyl(white,j*.32,1.2,.58,.115,.31,.115)}
if(role===2){box(white,0,1.14,.345,.3,.36,.03);box(0x2675bd,0,1.22,.37,.28,.09,.02);box(gold,0,2.47,.66,.27,.07,.05)}
if(role===3){box(ink,0,.94,.306,.68,.17,.12);box(gold,0,1.1,.34,.6,.1,.08);box(ink,.62,1,.27,.062,1.77,.07,-.2);box(ink,.62,.15,.27,.42,.11,.075)}
}
pack(body)
ball(0x28578f,0,-.15,0,.171,.273,.17);dot(red,0,-.36,.056,.2,.142,.252);dot(white,0,-.439,.066,.206,.073,.26);if(!hero){
if(role===1){box(red,0,.97,.57,1.04,.26,.53);for(let j=-1;j<=1;j++)cyl(white,j*.32,1.2,.58,.115,.31,.115)}
if(role===2){box(white,0,1.14,.345,.3,.36,.03);box(0x2675bd,0,1.22,.37,.28,.09,.02);box(gold,0,2.47,.66,.27,.07,.05)}
if(role===3){box(ink,0,.94,.306,.68,.17,.12);box(gold,0,1.1,.34,.6,.1,.08);box(ink,.62,1,.27,.062,1.77,.07,-.2);box(ink,.62,.15,.27,.42,.11,.075)}
}
pack(body)
let [arm,leg]=body.children.slice(-2)
arm.position.set(s*.44,1.26,0);arm.rotation.z=s*.23;leg.position.set(s*.19,.592,0);limbs.push({arm,leg,s})}
return {root,body,move(t,r){body.position.y=.025*Math.sin(t*3)+Math.abs(r)*.089
for(let {arm,leg,s} of limbs){arm.rotation.x=s*r*.85-.1;leg.rotation.x=-s*r*.92}}}}
const boy=person(true),teams=Array.from({length:4},(_,l)=>Array.from({length:5},(_,i)=>person(false,i+1,l)))