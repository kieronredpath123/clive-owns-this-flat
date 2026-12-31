// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const night=['hook','pass','face','borrow','lift','open','search','many','mind','two','dream','hundred','buy','back'];
export const wide={hook:9,lift:8,back:9,bell:10,dave:8,stay:8,won:8,how:6,nothumbs:11,hoover:9,search:4,two:4,hundred:4,buy:4,face:5,borrow:5,many:5,mind:5,dream:5,alibi:5,witness:5,never:5,thumbs:5,open:4};
export default (k)=>{const {C,D,R2:B,phone,tuna,living,hall,cl,ez,pop,lerp,put,dolly,talk}=k;
const say=who=>.95*talk(who);
// Dave asleep on his back on the sofa: feet left, head right, snoring. His chest is at x=.15, its top at y=1.69.
const nap=g=>{living.visible=true;D.lie(-1.75,1.07,-.75);D.set(g,{mouth:.25+.2*Math.sin(g*2.2),brow:.2});D.shut()};
const onChest=()=>{put(phone,.15,1.71,-.75,1.57,.6);phone.k.rotation.x=-1.57};
// the phone lying on the floor between the two cats, screen up
const floorPhone=(s,sc=.9)=>{phone.show(s);put(phone,0,.03*sc,1.25,0,sc);phone.k.rotation.x=-1.57};
const cats=(g,c={},b={})=>{C.at(-.95,0,.95,.75,.95);B.at(.95,0,.95,-.75,.95);C.set(g,{lid:.3,nod:.3,look:[.3,-.5],...c});B.set(g,{lid:.35,nod:.3,look:[-.3,-.5],...b})};
const insert=u=>dolly([0,3.9,2.9],[0,3.6,2.7],[0,0,1.62],[0,0,1.62],u);
const face=(u,a=2.7,b=2.45)=>dolly([0,1.15,.3+a-.3],[0,1.13,.3+b-.3],[0,1.02,.3],[0,1.02,.3],u,34);
const stack=()=>{hall.visible=true;put(tuna,-1.5,0,-1.7)};
return {
hook(t,u,g){nap(g);phone.show('lock');onChest();C.at(-1.3,0,.9,.5,.95);C.set(g,{lid:.25,up:.6,look:[.5,.4],mouth:say('clive'),turn:.2});dolly([-.4,2.4,6.4],[-.1,2.2,5.0],[0,1.5,-.6],[.1,1.6,-.7],u)},
pass(t,u,g){nap(g);phone.show('lock');onChest();C.at(-1.3,0,.9,.5,.95);C.set(g,{lid:.3,look:[.6,0],turn:.3});B.at(-.1,0,1.0,-.2,.95);B.set(g,{lid:.3,brow:-.2,mouth:say('reggie'),look:[-.5,0],turn:-.3});dolly([-.7,1.5,4.9],[-.7,1.45,4.4],[-.7,1.15,.9],[-.7,1.15,.9],u)},
face(t,u,g){nap(g);phone.show('lock');onChest();C.at(0,0,.3,.1,.95);C.set(g,{lid:.4,brow:.3,mouth:say('clive'),look:[.4,t>1.4?.5:0]});face(u)},
borrow(t,u,g){nap(g);phone.show('lock');onChest();B.at(0,0,.3,-.1,.95);B.set(g,{lid:.5,brow:.8,mouth:say('reggie'),look:[-.3,.3],tilt:.06});face(u,2.7,2.2)},
lift(t,u,g){nap(g);const up=ez(t/1.2);phone.show(t>2.6?'open':'lock');B.at(.15,1.69,-.75,1.57,.8);B.set(g,{lid:.2,up:.8,brow:-.3,noblink:1,look:[0,-.3]});B.arm.forEach(a=>a.rotation.x=-1.45*up);
 put(phone,lerp(.5,.72,up),lerp(1.95,2.3,up),-.75,1.57,.5);C.at(-1.3,0,.9,.5,.95);C.set(g,{lid:-.05,up:1.3,noblink:1,pup:.6,look:[.5,.5]});dolly([-1.2,2.3,5.6],[-.8,2.3,5.0],[.3,1.9,-.7],[.4,1.9,-.7],u)},
open(t,u,g){if(t<1.25){nap(g);phone.show('open');B.at(.15,1.69,-.75,1.57,.8);B.set(g,{lid:.1,up:1,noblink:1});B.arm.forEach(a=>a.rotation.x=-1.45);put(phone,.72,2.3,-.75,1.57,.5);dolly([3.1,2.5,-.75],[2.7,2.45,-.75],[.72,2.25,-.75],[.72,2.25,-.75],t/1.25,30)}
 else{nap(g);C.at(0,0,.3,.1,.95);C.set(g,{lid:.5,brow:.5,nod:-.1,mouth:say('clive'),look:[0,.2]});face((t-1.25)/3.4)}},
search(t,u,g){nap(g);floorPhone(t>1.4?'search':'open');if(t<1.4){cats(g,{},{mouth:say('reggie')});dolly([0,2.0,5.2],[0,1.9,4.8],[0,.8,1],[0,.8,1],t/1.4)}else{cats(g);insert((t-1.4)/1.5)}},
many(t,u,g){nap(g);C.at(0,0,.3,.1,.95);C.set(g,{lid:.3,up:.5,mouth:say('clive'),look:[.5,0]});face(u)},
mind(t,u,g){nap(g);B.at(0,0,.3,-.1,.95);B.set(g,{lid:.45,brow:.3,mouth:say('reggie'),look:[-.5,0],tilt:.05});face(u)},
two(t,u,g){nap(g);floorPhone('two');cats(g);insert(u)},
dream(t,u,g){nap(g);B.at(0,0,.3,-.1,.95);B.set(g,{lid:.6,brow:.2,mouth:say('reggie'),look:[-.5,0],noblink:1,nod:-.1});face(u,2.6,2.1)},
hundred(t,u,g){nap(g);floorPhone('lots',.9*(1+.12*(1-ez(t/.25))));cats(g,{lid:-.05,up:1.2});insert(u)},
buy(t,u,g){nap(g);if(t<1.3){C.at(0,0,.3,.1,.95);C.set(g,{lid:.5,brow:.6,nod:-.12,mouth:say('clive')});C.arm[1].rotation.x=-2.2*ez(t/.5);face(t/1.3)}
 else{floorPhone('bought',.9*(1+.12*(1-ez((t-1.3)/.25))));cats(g,{mouth:say('clive')*.6},{lid:.5,brow:.8});insert((t-1.3)/2.2)}},
back(t,u,g){nap(g);phone.show('lock');onChest();C.at(-1.5,0,.9,-.5,.95);B.at(-.3,0,.95,.5,.95);C.set(g,{lid:.6,look:[-.6,.6],mouth:say('clive')*.7,nod:-.2});B.set(g,{lid:.6,look:[.6,.6],nod:-.2});dolly([-.3,2.2,5.6],[-.5,2.3,6.4],[0,1.5,-.6],[0,1.5,-.6],u)},
bell(t,u,g){stack();D.at(lerp(4.2,1.2,ez((t-1.2)/1.2)),0,-.4,-1.1);D.set(g,{brow:-.6,up:1,look:[-.5,-.2]});dolly([-.2,2.3,7.6],[-.2,2.2,7.0],[-.4,1.9,-1],[-.4,1.9,-1],u)},
dave(t,u,g){stack();D.at(1.2,0,-.4,-.9);D.set(g,{brow:-.8,up:1.2,mouth:say('dave'),look:[-.6,-.3],l:[-.6,.5,.4],r:[-.6,.5,.4]});dolly([.1,2.6,6.6],[.2,2.6,6.0],[-.2,2.1,-1],[-.2,2.1,-1],u)},
clivename(t,u,g){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:1,up:.5,mouth:Math.max(.5,say('dave')),nod:-.2,l:[0,.3,.2],r:[0,.3,.2]});const s=.03*Math.sin(t*50);dolly([s,3.0,3.6],[s,3.0,3.0],[0,2.9,-.3],[0,2.9,-.3],u,34)},
alibi(t,u,g){hall.visible=true;C.at(0,0,.3,.1,.95);C.set(g,{lid:.65,brow:-.2,mouth:say('clive'),look:[0,.6],nod:-.15});face(u)},
witness(t,u,g){hall.visible=true;B.at(0,0,.3,-.1,.95);B.set(g,{lid:.3,up:.6,brow:-.3,mouth:say('reggie'),look:[0,.6],nod:-.15});face(u)},
stay(t,u,g){stack();D.at(1.2,0,-.4,-.4);D.set(g,{brow:.3,mouth:say('dave'),look:[-.2,-.5],nod:.15,l:[0,.6,.5],r:[0,.6,.5]});dolly([.3,2.6,6.0],[.4,2.6,5.6],[0,2.2,-1],[0,2.2,-1],u)},
won(t,u,g){stack();C.at(-2.1,0,.9,.25,.95);B.at(-.8,0,.95,-.25,.95);C.set(g,{lid:.2,up:1,brow:-.4,mouth:say('clive'),nod:-.25});B.set(g,{lid:.3,brow:.6,nod:-.2});C.arm.forEach(a=>a.rotation.x=-2.4*ez((t-.3)/.4));dolly([-1.4,.8,5.2],[-1.4,.7,4.6],[-1.4,1.5,-1],[-1.4,1.7,-1],u)},
how(t,u,g){stack();C.at(-2.45,0,.3,.9,.95);B.at(-.2,0,.35,-.9,.95);C.set(g,{lid:.3,look:[.5,-.5],nod:.25});B.set(g,{lid:.35,look:[-.5,-.5],nod:.25,mouth:say('reggie')});dolly([-1.3,2.3,4.6],[-1.3,2.1,4.0],[-1.3,.6,-.2],[-1.3,.6,-.2],u)},
never(t,u,g){hall.visible=true;C.at(0,0,.3,0,.95);C.set(g,{lid:-.05,up:1.3,noblink:1,pup:.6,mouth:say('clive')*.8});face(u,2.7,2.3)},
thumbs(t,u,g){hall.visible=true;B.at(0,0,.3,0,.95);B.set(g,{lid:.3,brow:-.3,mouth:say('reggie'),look:[.5,-.5],nod:.15});B.arm[1].rotation.x=-1.9*ez(t/.5);face(u)},
nothumbs(t,u,g){stack();C.at(-2.3,0,1.3,2.9,.95);B.at(-.6,0,1.3,3.4,.95);C.set(g,{lid:.3,nod:-.3});B.set(g,{lid:.3,nod:-.3});dolly([-1.4,2.8,6.6],[-1.4,3.4,7.6],[-1.4,1.4,-1],[-1.4,1.4,-1],u)},
order(t,u,g){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:.7,smile:1,mouth:say('dave'),nod:.15,look:[0,-.6],l:[0,.2,.2],r:[-1.1,.25,.5]});dolly([0,3.0,3.8],[0,3.0,3.4],[0,2.85,-.3],[0,2.85,-.3],u,34)},
hoover(t,u,g){stack();const a=t>.9;C.at(-2.1,0,.9,.4,.95);B.at(-.8,0,.95,a?-.6:-.2,.95);B.set(g,{lid:.35,brow:-.3,mouth:say('reggie'),look:a?[-.6,0]:[0,.5],turn:a?-.3:0});C.set(g,{lid:t>1.6?-.05:.4,up:t>1.6?1.3:0,noblink:t>1.6,pup:t>1.6?.6:1,look:[0,.3]});dolly([-1.4,1.6,5.0],[-1.4,1.35,3.8],[-1.45,1.2,.5],[-1.45,1.1,.6],u)}
}};
