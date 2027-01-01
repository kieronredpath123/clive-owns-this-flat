// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode.
export const night=['cupboard','quiet','dont','bit','evicted','look','cold','smell','what','catnip'];
export const wide={hook:8,arrive:10,hisflat:10,isthat:9,afternoon:10,bit:10,evicted:9,smell:8,catnip:6,cupboard:5,quiet:5,dont:5,claims:5,paper:5,tie:5,sodoes:5,walked:5,chose:5,look:5,cold:5,what:5};
export default (k)=>{const {C,D,P,R2:B,hoover,letter,tuna,living,hall,yard,ez,lerp,put,dolly,talk}=k;
const say=who=>.95*talk(who);
const hl=()=>{hall.visible=true;put(tuna,-1.5,0,-1.7)};
const face=(u,a=2.7,b=2.45)=>dolly([0,1.15,a],[0,1.13,b],[0,1.02,.3],[0,1.02,.3],u,34);
const cf=(g,o)=>{C.at(0,0,.3,.1,.95);C.set(g,o)},bf=(g,o)=>{B.at(0,0,.3,-.1,.95);B.set(g,o)};
// a person's face, close (he stands at 0,0,-.3)
const head=(u,y=2.95)=>dolly([0,y+.05,3.8],[0,y+.05,3.5],[0,y-.1,-.3],[0,y-.1,-.3],u,34);
// the two cats shut in the dark cupboard
const cup=(g,c={},b={})=>{C.at(-.47,0,.3,.25,.95);B.at(.47,0,.3,-.25,.95);C.set(g,{lid:.4,look:[.4,0],...c});B.set(g,{lid:.4,look:[-.4,0],...b})};
const cupcam=u=>dolly([0,1.3,4.6],[0,1.25,4.3],[0,.95,.3],[0,.95,.3],u,34);
// the two men in the living room: Mr Pemberton on the right, Dave on the left
const men=(g,p={},d={})=>{living.visible=true;P.at(.75,0,.2,-.25);P.set(g,{brow:-.3,look:[-.3,-.2],...p});D.at(-1.0,0,.1,.45);D.set(g,{brow:.6,up:.6,look:[.4,0],...d})};
const out=()=>{yard.visible=true};
const pair=(g,c={},b={})=>{C.at(-.6,0,1.1,.15,.95);B.at(.6,0,1.1,-.15,.95);C.set(g,{lid:.45,...c});B.set(g,{lid:.35,...b})};
return {
hook(t,u,g){living.visible=true;letter.show('open');put(letter,.75,.012,1.9,-.3,1);letter.k.rotation.x=-1.57;C.at(-.35,0,1.2,.25,.95);C.set(g,{lid:.5,brow:.5,mouth:say('clive'),look:[.4,-.5],nod:.1});dolly([0,2.4,6.6],[0,2.1,5.6],[.1,.8,1.2],[.1,.8,1.2],u)},
claims(t,u,g){living.visible=true;cf(g,{lid:.55,brow:.7,mouth:say('clive'),look:[.4,0],nod:t>1.9?-.12:0});face(u)},
paper(t,u,g){living.visible=true;bf(g,{lid:.4,brow:.3,mouth:say('reggie'),look:[-.4,0],tilt:.05});face(u)},
tie(t,u,g){living.visible=true;cf(g,{lid:.5,brow:.2,up:.4,mouth:say('clive'),look:[.4,0],noblink:1});C.arm[0].rotation.x=-1.5*ez(t/.4);face(u,2.7,2.3)},
sodoes(t,u,g){if(t<1.55){living.visible=true;bf(g,{lid:.5,brow:.5,mouth:say('reggie'),look:[-.4,0],noblink:1});face(t/1.55)}
 else{hl();P.at(1.1,0,-1.5,0);P.set(g,{brow:-.3,look:[0,-.2]});dolly([1.1,2.3,4.6],[1.1,2.4,3.4],[1.1,2.2,-1.5],[1.1,2.3,-1.5],(t-1.55)/1.2,34)}},
arrive(t,u,g){hl();P.at(1.2,0,-1.3,-.5);P.set(g,{brow:-.3,look:[-.4,-.1]});D.at(-.3,0,-.2,.8);D.set(g,{brow:.6,up:.8,smile:1,mouth:say('dave'),look:[.4,0],l:[0,.5,.4],r:[0,.9,.3]});dolly([.5,2.8,8.2],[.5,2.7,7.6],[.4,1.9,-.6],[.4,1.9,-.6],u)},
nopets(t,u,g){hall.visible=true;P.at(0,0,-.3,0);P.set(g,{brow:-.6,mouth:say('landlord'),look:[-.3,0],nod:.05});head(u)},
lie(t,u,g){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:.8,up:1,smile:.8,mouth:say('dave'),look:[t>1?-.7:.3,0],turn:t>1?-.15:0,l:[0,.3,.3],r:[0,.3,.3]});head(u)},
cupboard(t,u,g){cup(g,{lid:.6,brow:.7,mouth:say('clive'),look:[0,.1]});cupcam(u)},
quiet(t,u,g){cup(g,{lid:.6,brow:.7,look:[0,.1]},{lid:.3,brow:-.2,mouth:say('reggie'),look:[-.5,0],turn:-.35});cupcam(u)},
hisflat(t,u,g){men(g,{brow:.3,smile:.7,mouth:.3+.3*Math.sin(g*9),look:[0,.2],l:[0,.7,.1],r:[0,.9,.1]},{smile:.6,nod:.1+.08*Math.sin(g*6)});dolly([0,2.9,8.6],[0,2.8,8.0],[0,1.8,0],[0,1.8,0],u)},
dont(t,u,g){cup(g,{lid:.75,brow:1,look:[0,.1],noblink:1,nod:-.1},{lid:.2,up:.8,brow:-.4,mouth:say('reggie'),look:[-.5,0],turn:-.35});cupcam(u)},
walked(t,u,g){living.visible=true;C.at(0,0,lerp(-.2,.3,ez(t/1.2)),.0,.95);C.set(g,{lid:.7,brow:1,mouth:say('clive'),look:[.1,.5],nod:-.2,noblink:1});if(t>4.2)C.set(g,{lid:.2,brow:.3,mouth:.9,look:[.1,.5],nod:-.25});dolly([0,1.15,3.0],[0,1.13,2.4],[0,1.02,.3],[0,1.05,.3],u,34)},
meow(t,u,g){living.visible=true;P.at(0,0,-.3,0);P.set(g,{brow:-.2,up:.5,look:[0,-.8],nod:.3});head(u)},
isthat(t,u,g){men(g,{brow:-.5,mouth:say('landlord'),look:[-.4,-.7],nod:.25,turn:-.2,r:[-.5,.3,.3]},{brow:.8,up:1,look:[0,-.6],nod:.2});C.at(-.1,0,1.9,.35,.95);C.set(g,{lid:.6,brow:.8,look:[.3,.7],nod:-.25});dolly([0,2.7,8.4],[0,2.6,7.8],[0,1.5,.4],[0,1.5,.4],u)},
flatmate(t,u,g){living.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:.8,up:1,smile:1,mouth:say('dave'),look:[.5,0],nod:.1,l:[0,.3,.3],r:[0,.3,.3]});head(u)},
afternoon(t,u,g){men(g,{brow:-.5,look:[-.3,-.7],nod:.25},{brow:.8,up:1,look:[0,-.6],nod:.2});C.at(-.1,0,1.2,.35,.95);C.set(g,{lid:.6,brow:.8,look:[.3,.7],nod:-.25});const x=lerp(-2.2,.9,u);put(hoover,x,0,2.6,1.57);hoover.eye.color.set(0x3bff7a);hoover.br.forEach((q,i)=>q.rotation.y=g*9*(i?1:-1));B.at(x+.1,.265,2.6,1.57,.7);B.set(g,{lid:.45,brow:.7,mouth:say('reggie'),look:[-.5,.4],turn:-1.1});dolly([0,2.8,8.8],[0,2.7,8.4],[0,1.4,.6],[0,1.4,.6],u)},
count(t,u,g){living.visible=true;P.at(0,0,-.3,0);P.set(g,{brow:-.7,mouth:say('landlord'),look:[t<1?-.4:t<1.8?.4:0,-.3],nod:.1});head(u)},
choice(t,u,g){living.visible=true;P.at(0,0,-.3,0);P.set(g,{brow:-.9,mouth:say('landlord'),look:[-.4,0],turn:-.2,r:[-1.3,.2,.3]});head(u)},
chose(t,u,g){living.visible=true;cf(g,{lid:t>1.2?.1:.45,up:t>1.2?1:0,brow:t>1.2?-.3:.2,mouth:say('clive'),look:[.2,.5],nod:-.15});face(u)},
bit(t,u,g){out();D.at(1.1,0,-1.2,0);D.set(g,{brow:.8,up:.8,mouth:say('dave'),look:[-.2,-.7],nod:.25,l:[0,.3,.3],r:[0,.3,.3]});if(t>3.2)D.g.visible=false;C.at(-.1,0,1.2,2.75,.95);B.at(1.5,0,1.5,-2.9,.95);C.set(g,{lid:.3,up:.5,look:[0,.5],nod:-.2});B.set(g,{lid:.3,look:[0,.5],nod:-.2});dolly([.7,2.9,8.6],[.7,2.8,8.0],[.7,1.6,-.6],[.7,1.6,-.6],u)},
evicted(t,u,g){out();pair(g,{lid:-.05,up:1.2,noblink:1,pup:.7,mouth:say('clive')*.8},{lid:.4,look:[-.4,0]});dolly([0,2.2,7.6],[0,2.0,6.8],[0,1.1,.4],[0,1.1,.6],u)},
look(t,u,g){out();bf(g,{lid:.35,brow:.8,mouth:say('reggie'),look:[t>1.2?.5*Math.sin(t*2):-.4,.1],tilt:.05});face(u)},
cold(t,u,g){out();cf(g,{lid:.6,brow:-.3,mouth:say('clive'),look:[.3,0],nod:.1});face(u)},
smell(t,u,g){out();pair(g,{lid:.5,look:[.5,0]},{lid:.2,up:.8,brow:-.2,mouth:say('reggie'),look:[-.5,.2],turn:-.9,nod:-.1});dolly([0,2.1,7.2],[-.2,2.0,6.6],[-.2,1.1,.3],[-.4,1.1,.2],u)},
what(t,u,g){out();cf(g,{lid:.3,up:.6,mouth:say('clive'),look:[-.5,.1],turn:-.3});face(u)},
catnip(t,u,g){out();yard.nip.rotation.z=.03*Math.sin(g*2);C.at(-.9,0,.9,2.6,.8);B.at(.5,0,1.1,-2.7,.8);C.set(g,{lid:.2,up:.8,look:[0,.4]});B.set(g,{lid:.4,brow:.8,look:[0,.4]});dolly([-.6,2.4,6.4],[-1.3,2.0,2.6],[-1.5,1.3,-2.2],[-1.65,1.7,-2.3],u)}
}};
