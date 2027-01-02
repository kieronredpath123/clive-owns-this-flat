// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode.
export const wide={hook:9,rolled:9,flap:9,white:8,basil:5,mugs:4,grown:4,pasta:4,knock:4};
export default (k)=>{const {C,D,R2:B,St,fish,pasta,airing,kitchen,living,tuna,hall,ez,lerp,put,dolly,talk}=k;
const say=who=>.95*talk(who);
// the hall, now with the cat flap Dave fitted in this episode (hall.flap.rotation.x swings it)
const hl=()=>{hall.visible=true;hall.catflap.visible=true;hall.flap.rotation.x=0;put(tuna,-1.5,0,-1.7)};
const air=v=>{airing.visible=true;airing.grow(v)};
const face=(u,a=2.7,b=2.45)=>dolly([0,1.15,a],[0,1.13,b],[0,1.02,.3],[0,1.02,.3],u,34);
const cf=(g,o)=>{C.at(0,0,.3,.1,.95);C.set(g,o)},bf=(g,o)=>{B.at(0,0,.3,-.1,.95);B.set(g,o)};
const head=u=>dolly([0,3.0,3.8],[0,3.0,3.5],[0,2.85,-.3],[0,2.85,-.3],u,34);
const pots=u=>dolly([.25,1.7,3.4],[.25,1.5,2.9],[.25,.75,-.7],[.25,.75,-.7],u);
return {
hook(t,u,g){air(.15);C.at(-.75,0,.7,.45,.95);B.at(1.25,0,.7,-.45,.95);C.set(g,{lid:.5,brow:.6,mouth:say('clive'),look:[.4,-.3]});B.set(g,{lid:.4,brow:.6,look:[-.4,-.4]});dolly([.25,2.4,7.2],[.25,2.2,6.4],[.25,1.1,-.5],[.25,1.0,-.5],u)},
mugs(t,u,g){air(.15);pots(u)},
perfect(t,u,g){air(.15);bf(g,{lid:.4,brow:.7,mouth:say('reggie'),look:[t<1?-.5:t<2?.5:-.3,t<2?.3:0],tilt:.05});face(u)},
tenant(t,u,g){air(.3);cf(g,{lid:.3,brow:-.3,up:.5,mouth:say('clive'),look:[.3,-.3],nod:.1});face(u)},
grown(t,u,g){air(t<2.2?lerp(.3,.55,ez(t/1.2)):lerp(.55,1,ez((t-2.2)/.5)));pots(u)},
rule(t,u,g){air(1);bf(g,{lid:.5,brow:.9,mouth:say('reggie'),look:[-.4,0],noblink:1});face(u)},
rolled(t,u,g){air(1);C.at(-.45,.37,1.0,0,.8);C.g.rotation.order='YXZ';C.g.rotation.set(-1.45,2.9,.5*Math.sin(g*3.4));C.set(g,{lid:.8,brow:-.5,mouth:.4+.3*Math.sin(g*5)});C.arm.forEach((a,i)=>a.rotation.x=-1+.6*Math.sin(g*6+i*2));B.at(1.25,0,.7,-.6,.95);B.set(g,{lid:.6,brow:.2,look:[-.5,-.4],nod:.1});dolly([.25,2.4,7.2],[.25,2.3,6.8],[.25,1.0,-.3],[.25,1.0,-.3],u)},
regret(t,u,g){C.g.rotation.order='XYZ';air(1);cf(g,{lid:.8,brow:-.4,mouth:say('clive'),look:[.2*Math.sin(g*2),.2],tilt:.12,nod:.05});face(u)},
jess(t,u,g){air(1);D.at(0,0,-.3,0);D.set(g,{brow:.6,up:.6,smile:1,mouth:say('dave'),look:[.2,-.6],nod:.2,l:[0,.3,.3],r:[0,.3,.3]});head(u)},
more(t,u,g){kitchen.visible=true;D.at(0,0,1.2,0);D.set(g,{brow:.6,up:.5,smile:1,mouth:say('dave'),look:[-.3,.2],l:[0,.3,.3],r:[0,.3,.3]});dolly([0,3.0,5.3],[0,3.0,4.9],[0,2.85,1.2],[0,2.85,1.2],u,34)},
flap(t,u,g){C.g.rotation.order='XYZ';hl();D.at(-.1,0,-.9,.5);D.set(g,{brow:.4,smile:.6,mouth:say('dave'),look:[.2,-.5],nod:.15,l:[0,.25,.2],r:[0,.9,.3]});dolly([.6,2.6,7.8],[.6,2.5,7.2],[.6,1.5,-1.2],[.6,1.5,-1.2],u)},
towel(t,u,g){air(1);cf(g,{lid:.1,up:.9,brow:-.4,mouth:say('clive'),look:[.4,.5],noblink:1});face(u)},
isthat(t,u,g){air(1);D.at(0,0,-.3,0);D.set(g,{brow:t>1.6?.6:-.5,up:.6,mouth:say('dave'),look:[.2,-.8],nod:.3,l:[0,.3,.3],r:[0,.3,.3]});head(u)},
basil(t,u,g){living.visible=true;C.at(-.47,0,.3,.25,.95);B.at(.47,0,.3,-.25,.95);C.set(g,{lid:.7,brow:.3,mouth:say('clive'),look:[0,.1],noblink:1});B.set(g,{lid:.4,look:[-.4,0]});dolly([0,1.3,4.6],[0,1.25,4.3],[0,.95,.3],[0,.95,.3],u,34)},
pasta(t,u,g){kitchen.visible=true;put(pasta,0,1.59,-.25);dolly([0,3.0,2.7],[0,2.7,2.2],[0,1.75,-.25],[0,1.75,-.25],u)},
minty(t,u,g){kitchen.visible=true;D.at(0,0,1.2,0);D.set(g,{brow:.6,up:.5,smile:1,mouth:Math.max(say('dave'),.25+.25*Math.sin(g*9)),look:[.3,.3],l:[0,.3,.3],r:[0,.3,.3]});dolly([0,3.0,5.3],[0,3.0,5.0],[0,2.85,1.2],[0,2.85,1.2],u,34)},
loss(t,u,g){living.visible=true;bf(g,{lid:.5,brow:.4,mouth:say('reggie'),look:[-.4,0]});face(u)},
rent(t,u,g){living.visible=true;cf(g,{lid:.7,brow:.8,mouth:say('clive'),look:[.3,0],noblink:1,nod:-.1});face(u,2.7,2.3)},
knock(t,u,g){hl();hall.flap.rotation.x=t>2.3?.18*Math.sin((t-2.3)*38)*Math.exp(-(t-2.3)*2.5):0;dolly([1.1,1.1,2.4],[1.1,.9,1.2],[1.1,.55,-2.4],[1.1,.5,-2.4],u)},
who(t,u,g){hl();bf(g,{lid:.3,up:.6,brow:-.2,mouth:say('reggie'),look:[.5,0],turn:.2});face(u)},
white(t,u,g){hl();hall.flap.rotation.x=.5*Math.sin(t*5)*Math.exp(-t*1.2);St[2].at(1.1,0,-1.55,0,.85);St[2].set(g,{lid:.45,look:[0,-.2]});put(fish,1.1,.09,-.75,.4,.9);C.at(.15,0,.7,2.85,.95);B.at(2.05,0,.8,-2.85,.95);C.set(g,{lid:.3,look:[0,.2]});B.set(g,{lid:.3,look:[0,.2]});dolly([1.1,2.3,6.6],[1.1,2.0,5.6],[1.1,.8,-1.3],[1.1,.7,-1.3],u)},
customer(t,u,g){hl();bf(g,{lid:.3,up:.8,brow:.5,mouth:say('reggie'),look:[-.4,0],turn:-.15});face(u)},
open(t,u,g){hl();cf(g,{lid:-.05,up:1.2,noblink:1,pup:1.2,mouth:say('clive')*.9,look:[0,.2]});face(u,2.8,2.1)},
name(t,u,g){hl();bf(g,{lid:.4,brow:.3,mouth:say('reggie'),look:[-.4,0],tilt:.05});face(u)},
assoc(t,u,g){hl();cf(g,{lid:.55,brow:.7,mouth:say('clive'),look:[.1,.3],nod:-.15,noblink:1});face(u)},
me(t,u,g){hl();bf(g,{lid:.2,up:.9,brow:-.4,mouth:say('reggie'),look:[-.4,0]});face(u)},
youare(t,u,g){hl();cf(g,{lid:.7,brow:.5,mouth:say('clive'),look:[.4,0],noblink:1});face(u,2.7,2.2)}
}};
