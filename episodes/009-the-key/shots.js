// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const wide={hook:9,trousers:6,shower:10,sing:4,watch:9,whyme:3,tie:3,clause:9,salmon:3,wentin:10,jungle:10,found:6,stopped:4,daveq:8,notmove:3,why:12,could:3,tap:8,enjoy:6,cold:8,ran:8,nosalmon:9,justnote:9,personal:11};
export default (k)=>{const {C,Dn:D,R2:B,lock,fridge,note,page,hall,kitchen,bath,trousers,fkey,duck,tap,cl,ez,pop,lerp,put,dolly,line,talk}=k;
const say=who=>.95*talk(who);
const fr=open=>{fridge.visible=true;fridge.door.rotation.y=2.0*open;fridge.glow.emissiveIntensity=.35+1.1*open};
const steamy=(g,on=1)=>{bath.visible=true;bath.curtain.position.x=0;put(trousers,.2,.03,.6);bath.steam.forEach((s,i)=>{const p=(g*.22+i/12)%1;s.visible=on>0;s.position.set(-2.4+(i*1.37)%4.6+.25*Math.sin(g+i),.7+p*3.6,-.5+.6*Math.sin(i*2.1));s.scale.setScalar(.3+.55*p)})};
const dave=(g,o={})=>{D.at(-.6,.15,-1.75);D.set(g,{l:[0,.1,.1],r:[0,.1,.1],...o})};
const hold=(c,o,sc=.27)=>{const r=c.g.rotation.y,s=c.g.scale.x,p=c.g.position;put(o,p.x+Math.sin(r)*.62*s-.2*sc*Math.cos(r),p.y+.94*s,p.z+Math.cos(r)*.62*s+.2*sc*Math.sin(r),r,sc)};
const daveNote=()=>page('N',x=>{x.fillStyle='#27324d';line(x,'Nice try,',170,104);line(x,'lads.',285,104);line(x,'I had it',450,90);line(x,'for lunch.',550,90);x.fillStyle='#c92f45';line(x,'Dave',730,110)});
const frozen=(g,o={})=>{C.at(.6,0,.9,0,.95);C.set(g,{lid:-.05,up:1.3,noblink:1,pup:.6,brow:-.4,...o});hold(C,fkey)};
const face=(u,x=0,z=.3,a=2.7,b=2.45)=>dolly([x,1.15,z+a-.3],[x,1.13,z+b-.3],[x,1.02,z],[x,1.02,z],u,34);
return {
hook(t,u,g){fr(0);put(lock,.12,1.45,-.83,0,.8*1.25*pop(t/.3+.3));C.at(-.95,0,.5,.25,.95);C.set(g,{lid:.55,brow:.8,mouth:say('clive'),look:[.3,.5],nod:-.15});dolly([-.3,1.9,5.2],[-.3,1.8,4.6],[-.4,1.75,0],[-.4,1.7,0],u)},
trousers(t,u,g){steamy(g);put(fkey,.42,.375,.76,.3,.5);fkey.k.rotation.x=-1.57;dave(g);dolly([.5,1.3,3.7],[.4,1.0,2.9],[.2,.35,.5],[.25,.35,.6],u)},
shower(t,u,g){steamy(g);put(fkey,.42,.375,.76,.3,.5);fkey.k.rotation.x=-1.57;put(duck,1.5,1.16,-1.2,-1.57);dave(g,{tilt:.1*Math.sin(g*3),smile:1,up:.8,mouth:t>1.7?.5+.4*Math.sin(t*9):0});dolly([0,2.3,6.4],[0,2.3,5.8],[-.3,2.0,-1],[-.3,2.05,-1],u)},
sing(t,u,g){steamy(g);dave(g,{mouth:say('dave'),tilt:.18*Math.sin(t*5),nod:-.25,up:1,brow:-.6,smile:1,r:[-2.3,.3,1.5]});D.g.position.y=.15+.05*Math.abs(Math.sin(t*5));dolly([-.6,3.0,2.9],[-.6,3.0,2.5],[-.6,3.0,-1.75],[-.6,3.0,-1.75],u,34)},
watch(t,u,g){hall.visible=true;C.at(-.7,0,.4,.3,.95);B.at(.5,0,.45,-.35,.95);B.set(g,{mouth:say('reggie'),look:[-.5,0],turn:-.2,lid:.3,brow:-.2});C.set(g,{lid:.3,look:[.6,0],turn:.2,up:.5});dolly([-.1,1.5,4.6],[-.1,1.45,4.1],[-.1,1.15,0],[-.1,1.15,0],u)},
whyme(t,u,g){hall.visible=true;C.at(0,0,.3,.15,.95);C.set(g,{lid:.15,up:1,brow:-.5,mouth:say('clive'),look:[.5,0]});face(u)},
tie(t,u,g){hall.visible=true;B.at(0,0,.3,-.15,.95);B.set(g,{lid:.35,brow:.3,mouth:say('reggie'),look:[-.5,t>1.6?-.5:0],tilt:.05});face(u)},
clause(t,u,g){hall.visible=true;C.at(-.62,0,-.3,.15);C.set(g,{lid:.5,nod:-.12,brow:.5,mouth:say('clive')});B.at(.9,0,-.4,-.4);B.set(g,{lid:.5,look:[-.6,0],brow:.4});page('C',x=>{x.fillStyle='#27324d';line(x,'TENANCY',120,84);line(x,'AGREEMENT',215,84);x.fillStyle='#c92f45';line(x,'Clause 9:',400,84);x.fillStyle='#27324d';line(x,'No water.',510,96);line(x,'Ever.',630,96)});if(t>3.3)put(note,.42,.95,.8,-.12,.72*pop((t-3.3)/.28));dolly([.1,1.15,4.3],[.12,1.1,3.9],[.12,.95,0],[.15,.95,0],u)},
salmon(t,u,g){hall.visible=true;B.at(0,0,.3,0,.95);B.set(g,{lid:.45,brow:.9,mouth:say('reggie'),noblink:1});face(u,0,.3,2.7,2.0)},
wentin(t,u,g){steamy(g);put(fkey,.42,.375,.76,.3,.5);fkey.k.rotation.x=-1.57;dave(g,{tilt:.1*Math.sin(g*3)});C.at(lerp(3.3,2.0,ez(u*1.2)),0,.9,-1.3,.95);C.set(g,{lid:.2,up:1,brow:-.6,noblink:1});dolly([.3,1.6,6.2],[.3,1.6,5.8],[.2,1.6,-.5],[.2,1.6,-.5],u)},
jungle(t,u,g){steamy(g);put(fkey,.42,.375,.76,.3,.5);fkey.k.rotation.x=-1.57;put(duck,1.5,1.16,-1.2,-1.57+(t>3.6?.35:0),1.1);if(t<3.6){const q=t/3.6;C.at(lerp(2.0,1.15,ez(q)),0,.9,-1.3,.95);C.g.scale.y*=.86;C.set(g,{lid:.1,up:1,look:[Math.sin(t*3)*.8,.2],noblink:1,brow:-.5});dolly([1.9,1.1,4.2],[1.2,1.1,3.8],[1.7,.95,.6],[1.0,.95,.6],q)}
 else dolly([1.5,1.6,1.4],[1.5,1.55,.5],[1.5,1.5,-1.2],[1.5,1.5,-1.2],(t-3.6)/2.3,30)},
found(t,u,g){steamy(g);const rise=ez((t-2.9)/.45);put(fkey,lerp(.42,.5,rise),lerp(.375,1.25,rise),.76,.3+rise*6.28,lerp(.5,.85,rise));fkey.k.rotation.x=-1.57*(1-rise);C.at(1.3,0,.8,-.9,.95);C.set(g,{lid:.3,look:[-.5,-.6],nod:.25,brow:.2});
 if(t<1.65)dolly([.7,1.5,3.9],[.7,1.4,3.5],[.7,.55,.6],[.7,.55,.6],t/1.65);else if(t<2.8)dolly([.5,.95,2.3],[.5,.85,1.9],[.45,.32,.7],[.45,.32,.7],(t-1.65)/1.15);else dolly([.5,1.3,2.7],[.5,1.3,2.4],[.5,1.0,.7],[.5,1.2,.7],(t-2.8)/.9)},
stopped(t,u,g){steamy(g);frozen(g,t<1.1?{lid:.2,pup:1,look:[-.3,0]}:{});dolly([.6,1.15,3.5],[.6,1.12,3.1],[.6,1.0,.9],[.6,1.0,.9],u,34)},
daveq(t,u,g){steamy(g);dave(g,{nod:.35,look:[.3,-.8],brow:.6,mouth:say('dave')});C.at(.75,0,1.3,2.9,.8);C.set(g,{lid:.2});dolly([.6,1.0,3.2],[.6,1.0,3.0],[-.3,2.5,-1.5],[-.3,2.55,-1.5],u)},
notmove(t,u,g){steamy(g);frozen(g);dolly([.6,1.1,3.1],[.6,1.08,2.7],[.6,1.0,.9],[.6,1.0,.9],u,34)},
why(t,u,g){steamy(g);dave(g,{nod:.3,look:[.3,-.8],brow:.8,mouth:say('dave'),tilt:.08});frozen(g);dolly([.3,1.9,6.0],[.3,1.9,5.6],[0,1.9,-.5],[0,1.9,-.5],u)},
could(t,u,g){steamy(g);frozen(g,{lid:.55,up:0,pup:1,brow:.3});dolly([.6,1.1,3.0],[.6,1.08,2.8],[.6,1.0,.9],[.6,1.0,.9],u,34)},
tap(t,u,g){kitchen.visible=true;put(tap,.45,1.6,-.15);tap.hot.rotation.y=0;tap.water.visible=false;B.at(-.35,1.6,-1.0,.45,.95);B.set(g,{lid:.4,brow:.6,look:[.3,-.3],turn:.2,tilt:.06});if(t>1.6)B.arm[1].rotation.x=-1.25*ez((t-1.6)/.4);dolly([.1,2.9,4.3],[.1,2.75,3.6],[.1,2.2,-.7],[.1,2.25,-.7],u)},
enjoy(t,u,g){kitchen.visible=true;put(tap,.45,1.6,-.15);tap.hot.rotation.y=1.3*ez((t-.85)/.25);tap.water.visible=t>.95;B.at(-.35,1.6,-1.0,.45,.95);B.set(g,{lid:.5,brow:.9,look:[-.2,.1],turn:-.2,mouth:say('reggie'),tilt:.06});B.arm[1].rotation.x=-1.25;dolly([.1,2.6,3.3],[.1,2.55,2.9],[.1,2.15,-.6],[.1,2.15,-.6],u)},
cold(t,u,g){steamy(g,0);put(duck,1.5,1.16,-1.2,-1.57);bath.curtain.position.x=.06*Math.sin(t*40);D.at(-.6+.12*Math.sin(t*23),.15+.3*Math.abs(Math.sin(t*9)),-1.75);D.set(g,{mouth:Math.max(.45,say('dave')),brow:-1,up:1.5,turn:.5*Math.sin(t*7),look:[Math.sin(t*9),0],l:[-2.7,.4+.3*Math.sin(t*20),.6],r:[-2.7,.4+.3*Math.cos(t*20),.6]});const s=.03*Math.sin(t*50);dolly([-.3+s,2.6,4.8],[-.3+s,2.6,4.4],[-.5,2.5,-1.5],[-.5,2.55,-1.5],u)},
ran(t,u,g){if(t<1.95){hall.visible=true;C.at(lerp(-2.6,2.6,t/1.95),.14*Math.abs(Math.sin(t*14)),.4,1.35,.95);C.set(g,{lid:.1,up:1,noblink:1,brow:-.5});hold(C,fkey);dolly([0,1.5,5.2],[0,1.5,5.2],[0,1.1,0],[0,1.1,0],u)}
 else{fr(0);put(lock,.12,1.45,-.83,0,.8*1.25);C.at(-.5,0,.5,0,.95);C.set(g,{lid:.6,nod:-.2,brow:.4});hold(C,fkey);dolly([-.5,1.15,3.0],[-.5,1.12,2.6],[-.5,1.0,.5],[-.5,1.0,.5],(t-1.95)/1.3,34)}},
nosalmon(t,u,g){fr(ez(t/.9));daveNote();put(note,.95,3.42,-1.55,0,.3);
 if(t<1.45){C.at(-.1,0,1.3,3.0,.9);B.at(1.3,0,1.3,3.3,.9);C.set(g,{lid:.2,nod:-.3});B.set(g,{lid:.2,nod:-.3});dolly([.6,2.2,5.8],[.6,2.2,5.2],[.7,1.9,-1],[.7,2.0,-1],t/1.45)}
 else dolly([.9,3.0,2.4],[.95,3.3,1.3],[.95,3.0,-1.7],[.95,3.4,-1.7],(t-1.45)/2.4)},
justnote(t,u,g,n){fr(1);daveNote();put(note,.95,3.4,-.9,0,.55*(n?1:pop(t/.25+.2)));if(n)dolly([.95,3.05,1.3],[.95,3.07,1.15],[.95,3.05,-.9],[.95,3.07,-.9],u);else dolly([.95,3.05,1.5],[.95,3.05,1.3],[.95,3.05,-.9],[.95,3.05,-.9],u)},
personal(t,u,g){fr(1);put(fkey,-.3,.018,1.0,.5,.42);fkey.k.rotation.x=-1.57;const a=t>2.1;C.at(-.75,0,.3,.5,.95);C.set(g,{lid:t>3.6?.0:.55,up:t>3.6?1.2:0,brow:t>3.6?0:-.6,look:[.7,0],turn:.2,noblink:t>3.6});B.at(.3,0,.45,a?-.35:0,.95);B.set(g,{lid:.5,brow:.9,mouth:say('reggie'),turn:a?-.35*ez((t-2.1)/.4):0,look:a?[-.6,0]:[0,.5],nod:a?.05:-.15});dolly([-.3,1.6,4.4],[-.1,1.35,3.0],[-.25,1.3,.2],[-.05,1.15,.3],u)}
}};
