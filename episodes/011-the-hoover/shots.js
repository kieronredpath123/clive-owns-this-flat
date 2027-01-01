// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode.
export const wide={hook:9,cam:9,patrol:10,tip:8,ate:9,sat:9,fool:5,tour:10,camq:7,home:6,letter:9,opened:4,friday:4,thought:13,price:5,want:5,crumbq:5,ours:5,fault:5,signal:5,says:5,sodid:5,eye:5,geton:6,sitting:5,begood:5};
export default (k)=>{const {C,D,R2:B,hoover,crumbs,letter,phone,tuna,bowl,living,hall,ez,lerp,put,dolly,talk}=k;
const say=who=>.95*talk(who);
// the hall as episode 4 left it: the tuna boxes are still stacked against the wall
const hl=()=>{hall.visible=true;put(tuna,-1.5,0,-1.7)};
// the hoover at x,z heading r; red eye while it is on duty, green once it has been fed
const hv=(g,x,z,r=0,fed=0,s=1)=>{put(hoover,x,0,z,r,s);hoover.eye.color.set(fed?0x3bff7a:0xff3b3b);hoover.br.forEach((q,i)=>q.rotation.y=g*9*(i?1:-1))};
// cats riding it: Reggie at the front, Clive behind him, sitting on the camera
const ride=(g,x,z,r,c={},b={},both=1)=>{hv(g,x,z,r,1);const fx=Math.sin(r),fz=Math.cos(r);B.at(x+.42*fx,.265,z+.42*fz,r,.7);B.set(g,{lid:.3,brow:.5,...b});if(both){C.at(x-.3*fx,.265,z-.3*fz,r,.7);C.set(g,{lid:.35,...c})}};
const face=(u,a=2.7,b=2.45)=>dolly([0,1.15,a],[0,1.13,b],[0,1.02,.3],[0,1.02,.3],u,34);
const cf=(g,o)=>{C.at(0,0,.3,.1,.95);C.set(g,o)},bf=(g,o)=>{B.at(0,0,.3,-.1,.95);B.set(g,o)};
// the opened notice lying on the floor between the two cats
const notice=(g,c={},b={})=>{letter.show('open');put(letter,0,.012,1.85,0,1.15);letter.k.rotation.x=-1.57;C.at(-1.22,0,1.4,.75,.95);B.at(1.22,0,1.4,-.75,.95);C.set(g,{lid:.3,nod:.3,look:[.3,-.5],...c});B.set(g,{lid:.35,nod:.3,look:[-.3,-.5],...b})};
const insert=u=>dolly([0,5.2,3.3],[0,4.9,3.2],[0,0,1.55],[0,0,1.55],u);
const spill=(m=34)=>{put(crumbs,0,0,1.5,0,.75);crumbs.bits.forEach((o,i)=>o.visible=i<m)};
const tipped=()=>{put(bowl,-.05,.5,.25);bowl.rotation.x=1.45};
return {
hook(t,u,g){hl();hv(g,1.1,1.3,g*.8);C.at(-.75,0,.5,.6,.95);C.set(g,{lid:.55,brow:.5,look:[.5,-.3],mouth:say('clive'),turn:.3});dolly([0,2.6,7.6],[.1,2.4,6.8],[.1,1,.6],[.1,1,.8],u)},
eye(t,u,g){hl();hv(g,0,1.2,3.14+.25*Math.sin(g*1.5));dolly([0,1.5,4.4],[0,1.2,3.5],[0,.3,1.2],[0,.3,1.2],u,34)},
cam(t,u,g){hl();D.at(1.3,0,-.5,-.5);D.set(g,{brow:.5,smile:.6,mouth:say('dave'),look:[-.3,-.7],nod:.2,l:[-.5,.25,.3],r:[0,.12,.2]});hv(g,.8,1.6,.6);C.at(-.4,0,.6,.5,.95);C.set(g,{lid:.5,brow:.4,look:[.6,.5]});B.at(-1.05,0,2.5,.9,.95);B.set(g,{lid:.4,look:[.6,.5]});dolly([.2,2.7,8.2],[.3,2.6,7.6],[.2,1.8,0],[.2,1.8,0],u)},
begood(t,u,g){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:.4,smile:.8,mouth:say('dave'),look:[0,-.6],nod:.15,l:[0,.2,.2],r:[-2.6,.5,.6+.4*Math.sin(t*9)]});dolly([0,3.0,3.8],[0,3.0,3.5],[0,2.85,-.3],[0,2.85,-.3],u,34)},
patrol(t,u,g){hl();const x=lerp(-1.7,1.7,u);hv(g,x,1.8,1.57);C.at(.5,0,.3,0,.95);C.set(g,{lid:.55,brow:.6,mouth:say('clive'),look:[x*.25,-.3],turn:x*.1});dolly([0,2.6,7.6],[0,2.5,7.2],[0,1,.6],[0,1,.6],u)},
price(t,u,g){hall.visible=true;bf(g,{lid:.5,brow:.6,mouth:say('reggie'),look:[-.4,0],tilt:.05});face(u)},
want(t,u,g){hall.visible=true;cf(g,{lid:.4,brow:.2,up:.4,mouth:say('clive'),look:[.5,0]});face(u)},
crumbq(t,u,g){hall.visible=true;bf(g,{lid:.55,brow:.7,mouth:say('reggie'),look:[-.4,0],noblink:1,nod:-.08});face(u,2.6,2.2)},
tip(t,u,g){hl();tipped();spill();hv(g,2.1,1.6,-1.57+.2*Math.sin(g*3));C.at(-.85,0,.2,.3,.95);C.set(g,{lid:.5,brow:.5,mouth:say('clive'),look:[.3,-.5]});B.at(.9,0,.1,-.2,.95);B.set(g,{lid:.4,brow:.6,look:[.4,-.5]});dolly([-.2,2.8,7.6],[0,2.7,7.0],[0,.7,1],[0,.7,1],u)},
ate(t,u,g){hl();tipped();const x=lerp(2.1,-1.6,ez(u*1.15));spill(Math.max(0,Math.min(34,Math.round(((x-.3)/.75+1.6)/3.2*33)+1)));hv(g,x,1.6,-1.57,u>.8);C.at(-.85,0,.2,.3,.95);C.set(g,{lid:.5,look:[.5,-.5],mouth:say('clive'),nod:.1});B.at(.9,0,.1,-.2,.95);B.set(g,{lid:.4,brow:.6,look:[x*.2,-.5]});dolly([0,2.9,7.2],[0,2.6,6.6],[0,.6,1],[0,.6,1],u)},
ours(t,u,g){hall.visible=true;bf(g,{lid:.45,brow:.8,mouth:say('reggie'),look:[-.4,0],tilt:.06});face(u)},
sat(t,u,g){hl();tipped();const x=lerp(-.6,.7,u);ride(g,x,1.7,1.57,{},{lid:.5,brow:.8,look:[0,0]},0);C.at(-.85,0,.2,.3,.95);C.set(g,{lid:-.05,up:1.2,noblink:1,pup:.7,look:[x*.3,-.2],mouth:say('clive')*.8,turn:x*.12});dolly([0,2.5,7.2],[0,2.4,6.8],[0,1,.7],[0,1,.7],u)},
geton(t,u,g){hl();ride(g,0,1.6,.5,{},{lid:.45,brow:.6,mouth:say('reggie'),look:[-.5,0],turn:-.5},0);dolly([.6,1.7,5.2],[.5,1.6,4.7],[.2,.9,1.7],[.2,.9,1.7],u,34)},
fool(t,u,g){hl();ride(g,lerp(.9,-.6,u),1.6,-.9,{lid:.55,brow:.3,mouth:say('clive'),look:[.3,.2],nod:-.1},{lid:.4,brow:.7,look:[.2,0]});const x=lerp(.9,-.6,u);dolly([x-1.2,1.5,5.0],[x-1.2,1.45,4.8],[x+.15,.95,1.7],[x+.15,.95,1.7],0,34)},
tour(t,u,g){living.visible=true;const a=.4+u*4.4,x=1.15*Math.cos(a),z=1.9+.9*Math.sin(a),r=Math.atan2(-1.15*Math.sin(a),.9*Math.cos(a));ride(g,x,z,r,{lid:.5,brow:.3,mouth:say('clive'),look:[.4,.2],nod:-.1},{lid:.3,brow:.8,up:.6});if(t>3.2)C.arm[1].rotation.x=-2.3+.35*Math.sin(t*11);dolly([0,3.4,8.6],[0,3.2,8.2],[0,1,.6],[0,1,.6],u)},
camq(t,u,g){hl();ride(g,0,1.6,1.1,{lid:.4,look:[.3,.2]},{lid:.3,up:.7,brow:-.3,mouth:say('reggie'),look:[-.5,0],turn:-1.3});dolly([0,1.9,6.0],[0,1.8,5.6],[.05,.95,1.6],[.05,.95,1.6],u,34)},
sitting(t,u,g){hl();ride(g,0,1.6,1.1,{lid:.62,brow:.2,mouth:say('clive'),look:[-.5,.1],turn:-.9,noblink:1,nod:-.05},{lid:.3,look:[-.5,0],turn:-1.3});dolly([-.3,1.5,4.8],[-.3,1.45,4.2],[-.25,1.0,1.46],[-.25,1.0,1.46],u,34)},
home(t,u,g){if(t<1.5){hall.visible=true;D.at(0,0,-.3,0);D.set(g,{brow:-.8,up:.8,mouth:say('dave'),look:[0,-.6],nod:.15,l:[0,.2,.2],r:[0,.2,.2]});dolly([0,3.0,3.8],[0,3.0,3.5],[0,2.85,-.3],[0,2.85,-.3],t/1.5,34)}
 else{phone.show('live');put(phone,0,2.0,0,0,3.2);dolly([0,2.0,6.6],[0,2.0,6.2],[0,2.0,0],[0,2.0,0],(t-1.5)/3)}},
fault(t,u,g){hall.visible=true;cf(g,{lid:.65,brow:-.2,mouth:say('clive'),look:[0,.6],nod:-.15});face(u)},
signal(t,u,g){hall.visible=true;bf(g,{lid:.3,up:.6,brow:-.3,mouth:say('reggie'),look:[0,.6],nod:-.15});face(u)},
letter(t,u,g){hl();letter.show('env');const f=ez((t-.4)/.6);put(letter,1.1,0,0,0,1.5);letter.position.set(1.1,lerp(1.5,.014,f),lerp(-2.35,-1.5,f));letter.k.rotation.x=-1.57*f;hv(g,-.4,1.9,2.6,1);C.at(.1,0,.4,2.75,.95);C.set(g,{lid:.3,up:.6,look:[0,-.2],mouth:say('clive')*.7});B.at(2.0,0,.5,-2.8,.95);B.set(g,{lid:.3,up:.6,look:[0,-.2]});dolly([1.0,3.0,6.6],[1.0,2.6,5.4],[1.0,.9,-1.2],[1.0,.8,-1.4],u)},
opened(t,u,g){hall.visible=true;notice(g,{mouth:say('clive')*.7,brow:.4});insert(u)},
says(t,u,g){hall.visible=true;bf(g,{lid:.35,brow:-.2,mouth:say('reggie'),look:[-.5,-.3]});face(u)},
friday(t,u,g){hall.visible=true;notice(g,{mouth:say('clive')*.7,lid:.1,up:.8,noblink:1});dolly([0,5.0,3.2],[0,4.3,3.1],[0,0,1.55],[0,0,1.6],u)},
thought(t,u,g){hl();notice(g);C.at(-1.22,0,1.4,.5,.95);B.at(1.22,0,1.4,-.9,.95);C.set(g,{lid:-.05,up:1.2,noblink:1,pup:.7,look:[0,.1]});B.set(g,{lid:.3,brow:-.3,mouth:say('reggie'),look:[-.6,0],turn:-.3});dolly([0,2.0,6.6],[0,1.8,6.0],[0,.8,1.5],[0,.8,1.5],u)},
sodid(t,u,g){hall.visible=true;cf(g,{lid:-.05,up:1.3,noblink:1,pup:.6,mouth:say('clive')*.8,look:[0,0]});face(u,2.7,2.1)}
}};
