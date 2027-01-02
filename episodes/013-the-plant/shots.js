// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode.
export const wide={rolling:10,biz:10,pay:10,mine:10,door:10,stare:4,hook:5,plant:5,whatis:5,nip:5,property:5,math:5,count:5,heads:5,vision:5,cutting:5,where:5,warm:5,airing:5,last:5};
export default (k)=>{const {C,D,R2:B,St,fish,sprig,tuna,hall,yard,ez,lerp,put,dolly,talk}=k;
const say=who=>.95*talk(who);
const hl=()=>{hall.visible=true;put(tuna,-1.5,0,-1.7)};
const face=(u,a=2.7,b=2.45)=>dolly([0,1.15,a],[0,1.13,b],[0,1.02,.3],[0,1.02,.3],u,34);
const cf=(g,o)=>{C.at(0,0,.3,.1,.95);C.set(g,o)},bf=(g,o)=>{B.at(0,0,.3,-.1,.95);B.set(g,o)};
// Clive carrying the catnip cutting in his mouth (face shots)
const twig=()=>{put(sprig,.12,.86,.74,.1,1);sprig.rotation.z=.5};
// a street cat on its back, wriggling (head towards the camera)
const roll=(c,g,x,z,ph)=>{c.at(x,.37,z,0,.8);c.g.rotation.order='YXZ';c.g.rotation.set(-1.45,2.7+ph*.3,.45*Math.sin(g*3.2+ph));c.set(g,{lid:.75,brow:-.5,mouth:.5+.3*Math.sin(g*5+ph)});c.arm.forEach((a,i)=>a.rotation.x=-1+.6*Math.sin(g*6+ph+i*2))};
// the yard by day: two street cats rolling in front of the bins, under the catnip
const yd=g=>{yard.visible=true;roll(St[0],g,-1.75,-.5,0);roll(St[1],g,-.6,-.75,2)};
// Clive and Reggie watching from the right
const watch=(g,c={},b={})=>{C.at(.1,0,.8,-.5,.95);B.at(.75,0,1.3,-.6,.95);C.set(g,{lid:.4,look:[-.5,-.1],...c});B.set(g,{lid:.35,brow:.6,look:[-.5,-.1],...b})};
const wcam=u=>dolly([-.45,2.0,9.8],[-.45,1.9,9.3],[-.45,1.2,-.5],[-.45,1.2,-.5],u);
return {
hook(t,u,g){yard.visible=true;cf(g,{lid:.65,brow:-.2,mouth:say('clive'),look:[.3,0],nod:.1});face(u)},
plant(t,u,g){yard.visible=true;bf(g,{lid:.25,up:.7,brow:.3,mouth:say('reggie'),look:[-.6,.1],turn:-.5});face(u)},
rolling(t,u,g){yd(g);watch(g,{lid:.2,up:.8,brow:-.4,mouth:say('clive')*.8});wcam(u)},
whatis(t,u,g){yard.visible=true;cf(g,{lid:.3,up:.7,brow:-.5,mouth:say('clive'),look:[.5,0]});face(u)},
nip(t,u,g){yard.visible=true;bf(g,{lid:.45,brow:.7,mouth:say('reggie'),look:[-.4,0],tilt:.05});face(u)},
biz(t,u,g){yd(g);watch(g,{},{lid:.4,brow:.8,mouth:say('reggie'),look:[t>2.6?-.1:-.5,0],turn:t>2.6?-.5:0});B.arm[0].rotation.x=-1.6*ez((t-.3)/.4);wcam(u)},
property(t,u,g){yard.visible=true;cf(g,{lid:.6,brow:.5,mouth:say('clive'),look:[.4,0],nod:-.1});face(u)},
pay(t,u,g){yd(g);watch(g,{lid:.3,up:.6,mouth:say('clive')*.7});const c=St[2];let x,z,r,has=0;
 if(t<1.8){x=lerp(3.2,0,ez(t/1.8));z=-.2;r=-1.57;has=1}else if(t<3.2){x=lerp(0,-1.15,ez((t-1.8)/1.2));z=lerp(-.2,-1.25,ez((t-1.8)/1.2));r=-2.3}else if(t<3.9){x=-1.15;z=-1.25;r=-2.6}else{const q=ez((t-3.9)/1.8);x=lerp(-1.15,3.4,q);z=lerp(-1.25,-.3,q);r=1.45;has=2}
 c.at(x,0,z,r,.85);c.set(g,{lid:.4,look:[0,0]});if(has==1)put(fish,x-.42,.72,z,3.14,.9);else put(fish,-.45,.09,.3,.4,.9);if(has==2)put(sprig,x+.42,.72,z,0,.9);wcam(u)},
stare(t,u,g){yard.visible=true;watch(g);put(fish,-.45,.09,.3,.4,.9);dolly([-.45,2.2,1.7],[-.45,1.7,1.5],[-.45,.1,.3],[-.45,.1,.3],u)},
math(t,u,g){yard.visible=true;bf(g,{lid:.5,brow:.7,mouth:say('reggie'),look:[-.4,0]});face(u)},
count(t,u,g){yard.visible=true;cf(g,{lid:.1,up:.9,mouth:say('clive'),look:[-.5,.2],turn:-.3,noblink:1});face(u)},
heads(t,u,g){yard.visible=true;bf(g,{lid:.55,brow:.9,mouth:say('reggie'),look:[-.4,0],noblink:1,nod:-.08});face(u,2.6,2.2)},
vision(t,u,g){yard.visible=true;cf(g,{lid:-.05,up:1.3,noblink:1,pup:1.25,mouth:say('clive')*.8,look:[0,.3]});face(u,2.8,2.0)},
mine(t,u,g){yd(g);put(fish,-.45,.09,.3,.4,.9);C.at(-1.15,0,-1.15,.15,.95);C.set(g,{lid:.5,brow:.6,mouth:say('clive'),nod:-.2,look:[0,.2]});C.arm[1].rotation.x=-2.5*ez((t-.2)/.4);B.at(.6,0,1.1,-.9,.95);B.set(g,{lid:.4,brow:.7,look:[-.5,0]});wcam(u)},
door(t,u,g){yd(g);D.at(1.1,0,-1.3,0);D.set(g,{brow:.4,smile:.5,mouth:say('dave'),look:[-.2,-.6],nod:.2,l:[0,.3,.3],r:[-.6,.4,.5]});C.at(.1,0,.9,2.8,.95);B.at(1.75,0,1.1,-2.9,.95);C.set(g,{lid:.3,look:[0,.5],nod:-.2});B.set(g,{lid:.3,look:[0,.5],nod:-.2});dolly([.7,2.9,8.6],[.7,2.8,8.0],[.6,1.6,-.6],[.6,1.6,-.6],u)},
cutting(t,u,g){hl();twig();cf(g,{lid:.5,brow:.6,mouth:0,look:[.3,0],nod:-.1});face(u)},
weed(t,u,g){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:t>2.6?.3:-.5,up:.5,mouth:say('dave'),look:[0,-.8],nod:.3,l:[0,.3,.3],r:[0,.3,.3]});dolly([0,3.0,3.8],[0,3.0,3.5],[0,2.85,-.3],[0,2.85,-.3],u,34)},
where(t,u,g){hall.visible=true;bf(g,{lid:.35,brow:.3,mouth:say('reggie'),look:[-.4,0],tilt:.05});face(u)},
warm(t,u,g){hl();twig();cf(g,{lid:.6,brow:.7,mouth:0,look:[t>1.5?-.4:.4,t>3?.4:0],nod:-.05});face(u)},
airing(t,u,g){hall.visible=true;bf(g,{lid:.45,brow:.9,mouth:say('reggie'),look:[-.4,0],noblink:1});face(u,2.6,2.3)},
last(t,u,g){hl();twig();cf(g,{lid:.7,brow:.8,mouth:0,look:[0,.1],noblink:1,nod:-.1});face(u,2.7,2.1)}
}};
