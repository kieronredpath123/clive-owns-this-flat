// Reusable cast, props, rooms and camera helpers. Episodes get all of this as `kit`.
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
// The glossy toy look (Kieron chose it 30 Dec; LOOK=1 gives the old flat look): shiny vinyl surfaces, big wet eyes with coloured irises, a pink rim light and richer colour
const NEW=new URLSearchParams(location.search).get('look')!='1';
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new T.Scene(),cam=new T.PerspectiveCamera(35,1080/1920,.1,60);
const hemi=new T.HemisphereLight(0xfff4e4,0x9a8d86,1.9);S.add(hemi);
const sun=new T.DirectionalLight(0xfff0d8,2.6);sun.position.set(-4,7,6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-3,far:25});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
if(NEW){S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;R.toneMappingExposure=.98;const rim=new T.DirectionalLight(0xffb8dc,1.5);rim.position.set(5,4.5,-5);S.add(rim);const fill=new T.DirectionalLight(0x9fd0ff,.5);fill.position.set(-6,2,-3);S.add(fill)}
const mats={};const M=(c,r=.75)=>mats[c+'_'+r]??=NEW?new T.MeshPhysicalMaterial({color:c,roughness:Math.min(r,.5),clearcoat:.3,clearcoatRoughness:.35}):new T.MeshStandardMaterial({color:c,roughness:r});
const add=(p,g,m,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const o=new T.Mesh(g,typeof m=='object'?m:M(m));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=new T.SphereGeometry(1,32,24),cyl=new T.CylinderGeometry(1,1,1,28);
const cap=(r,l)=>new T.CapsuleGeometry(r,l,6,16);
function rbox(w,h,d,r=.06){const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b-r);s.lineTo(a,-b-r);s.quadraticCurveTo(a+r,-b-r,a+r,-b);s.lineTo(a+r,b);s.quadraticCurveTo(a+r,b+r,a,b+r);s.lineTo(-a,b+r);s.quadraticCurveTo(-a-r,b+r,-a-r,b);s.lineTo(-a-r,-b);s.quadraticCurveTo(-a-r,-b-r,-a,-b-r);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,d-r),bevelEnabled:true,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:3});g.translate(0,0,-(d-r)/2);return g}
const G=(p=S,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function text(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.9})}
const F="'Inter'",cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},pop=x=>{x=cl(x);return x==0?.001:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},lerp=(a,b,t)=>a+(b-a)*t;

// ---------- cat
const WH=0xf6efe4;
function cat({fur:FUR=0x8b95a8,dark:DK=0x5a6377,eye=0xf4e9a8,iris=0xf0a92a,brows=0x3a4152,scarf}={}){const g=G(),b=G(g),c={g,b};
 const bodyG=new T.LatheGeometry(new T.SplineCurve([[0,0],[.3,.01],[.44,.1],[.48,.26],[.43,.5],[.33,.74],[.22,.92],[0,.98]].map(p=>new T.Vector2(...p))).getPoints(40),40);
 add(b,bodyG,FUR);add(b,sph,WH,0,.42,.19,.28,.38,.26);
 for(const s of[-1,1]){add(b,sph,FUR,s*.36,.2,.12,.2,.24,.3);add(b,sph,WH,s*.38,.07,.38,.13,.08,.17);}
 c.arm=[-1,1].map(s=>{const a=G(b,s*.17,.56,.24);add(a,cap(.095,.34),FUR,0,-.24,.06);add(a,sph,WH,0,-.48,.1,.12,.09,.15);return a});
 c.tail=[];let p=G(b,.3,.12,-.3);p.rotation.z=-1.1;for(let i=0;i<9;i++){add(p,sph,i%2?DK:FUR,0,.07,0,.1-.004*i,.12,.1-.004*i);c.tail.push(p);p=G(p,0,.14,0)}
 for(let i=0;i<3;i++)for(const s of[-1,1]){const o=add(b,sph,DK,s*(.42-.05*i),.34+.15*i,-.06,.09,.035,.2);o.rotation.z=-s*.25}
 const h=c.head=G(b,0,1.12,.06);
 add(h,sph,FUR,0,0,0,.47,.38,.39);for(const s of[-1,1])add(h,sph,FUR,s*.25,-.11,.1,.22,.2,.24);
 for(const s of[-1,1]){const e=G(h,s*.29,.27,0);e.rotation.z=-s*.33;const cone=new T.ConeGeometry(.16,.3,24);add(e,cone,FUR,0,.08,0,1,1,.6);add(e,cone,0xe9a7a0,0,.06,.035,.68,.76,.55);
  add(h,sph,WH,s*.085,-.15,.36,.12,.095,.1);
  for(let j=0;j<2;j++){const w=add(h,cap(.006,.3),0xffffff,s*.34,-.13-.06*j,.36);w.rotation.z=s*(1.45+.16*j);w.castShadow=false}}
 add(h,sph,WH,0,-.24,.3,.09,.06,.08);
 add(h,sph,0xd9786f,0,-.085,.455,.05,.035,.03);
 c.mouth=add(h,sph,0x6b2430,0,-.235,.37,.08,.01,.06);
 for(const x of[-.12,0,.12]){const o=add(h,cap(.022,.11),DK,x,.3-Math.abs(x)*.25,.26-Math.abs(x)*.15);o.rotation.x=-.85}
 c.eyes=[-1,1].map(s=>{const e=G(h,s*.175,.05,.285);const w=add(e,sph,eye,0,0,0,.125);w.castShadow=false;
  const pu=G(e);if(NEW){e.scale.setScalar(1.16);const wh=new T.MeshBasicMaterial({color:0xffffff});pu.children[0]?.scale;add(pu,sph,wh,-.036,.05,.112,.032).castShadow=false;add(pu,sph,wh,.034,-.04,.118,.014).castShadow=false}add(pu,sph,M(0x15161c,.25),0,0,NEW?.058:.062,NEW?.09:.074,NEW?.104:.088,.07).castShadow=false;add(pu,sph,new T.MeshBasicMaterial({color:0xffffff}),-.025,.04,.125,.02).castShadow=false;
  const lid=add(e,new T.SphereGeometry(.142,28,14,0,7,0,Math.PI/2),new T.MeshStandardMaterial({color:DK,roughness:.8,side:T.DoubleSide}));
  const br=add(h,cap(.024,.13),brows,s*.18,.225,.36);br.rotation.z=1.57;return{s,pu,lid,br}});
 if(scarf){add(b,new T.TorusGeometry(.25,.06,12,40),scarf,0,.84,.06).rotation.x=1.35;const q=new T.Shape();q.moveTo(-.26,0);q.lineTo(.26,0);q.lineTo(0,-.36);const k=add(b,new T.ExtrudeGeometry(q,{depth:.02,bevelSize:.012,bevelThickness:.012}),scarf,0,.8,.36);k.rotation.x=-.2;for(const[x,y]of[[-.1,-.07],[.1,-.07],[0,-.18]])add(k,sph,0xffffff,x,y,.035,.022,.022,.008);c.key=G(b)}
 else{
 // tie + key
 add(b,new T.TorusGeometry(.235,.035,10,40),WH,0,.84,.07).rotation.x=1.35;
 c.tie=G(b,0,.78,.34);add(c.tie,sph,0xb3263a,0,0,.02,.06,.05,.045);const tg=new T.Shape();tg.moveTo(-.035,0);tg.lineTo(.035,0);tg.lineTo(.085,-.3);tg.lineTo(0,-.4);tg.lineTo(-.085,-.3);const tm=add(c.tie,new T.ExtrudeGeometry(tg,{depth:.02,bevelSize:.01,bevelThickness:.01}),0xc92f45,0,-.03,.05);tm.rotation.x=-.12;
 c.key=G(b,.24,.76,.3);const gold=M(0xe8b23a,.3);add(c.key,new T.TorusGeometry(.06,.013,8,24),gold,0,-.04,.03);for(const r of[-.25,.2]){const k=G(c.key,0,-.1,.04);k.rotation.z=r;add(k,new T.TorusGeometry(.032,.013,8,20),gold,0,-.03,0);add(k,cap(.012,.12),gold,0,-.13,0);add(k,rbox(.05,.03,.02,.005),gold,.025,-.18,0)}
 }
 c.set=(t,o={})=>{const{lid=.38,brow=0,look=[0,0],mouth=0,tilt=0,turn=0,nod=0,wide=1,tail=1}=o;
  const bl=o.noblink?0:Math.max(0,1-Math.abs(((t+1.1)%3.1)-.1)/.08);const L=lerp(lid*.74,1,bl);
  for(const e of c.eyes){e.pu.rotation.set(-look[1],look[0],0);e.pu.scale.set(o.pup??1,o.pup??1,1);e.lid.rotation.x=lerp(-.95,1.25,L);e.lid.rotation.z=e.s*brow*.25*(1-bl);e.br.rotation.z=1.57+e.s*brow*.5;e.br.position.y=.235-.05*lid+(o.up??0)*.06-.02*brow}
  c.mouth.scale.set(.08+mouth*.02,.012+mouth*.085,.06);c.mouth.position.y=-.235-mouth*.03;
  h.rotation.set(nod,turn,tilt);h.position.y=1.12+Math.sin(t*2.2)*.008;b.scale.set(1+Math.sin(t*2.2)*.006,1-Math.sin(t*2.2)*.006,1);
  c.tail.forEach((s,i)=>{if(i)s.rotation.z=.2+Math.sin(t*2.6-i*.45)*.13*tail});c.key.rotation.z=Math.sin(t*3)*.08;
  c.arm.forEach(a=>a.rotation.set(0,0,0))};
 c.at=(x,y,z,r=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,r,0);g.scale.setScalar(s)};
 return c}
// ---------- people
function person(o){const g=G(),p={g};const{skin,top,leg,hair}=o;
 for(const s of[-1,1]){add(g,cap(.17,.95),leg,s*.21,.68,0);add(g,sph,o.shoe,s*.22,.1,.1,.19,.12,.31)}
 add(g,sph,leg,0,1.3,0,.42,.26,.32);add(g,cap(.4,.62),top,0,1.9,0,1,1,.8);
 const h=p.head=G(g,0,2.95,0);add(h,cyl,skin,0,-.4,0,.13,.3,.13);add(h,sph,skin,0,.02,0,.44,.48,.43);
 for(const s of[-1,1]){add(h,sph,skin,s*.44,0,0,.08,.11,.07)}
 add(h,sph,skin,0,-.03,.44,.075,.09,.09);
 p.eyes=[-1,1].map(s=>{const e=G(h,s*.16,.07,.375);add(e,sph,0xffffff,0,0,0,.085,.1,.06).castShadow=false;const u=G(e);add(u,sph,M(0x22181a,.3),0,0,.04,.045,.055,.035).castShadow=false;const b=add(h,cap(.022,.13),hair,s*.17,.23,.4);b.rotation.z=1.57;return{s,u,b}});
 p.mouth=add(h,sph,0x7c2f33,0,-.23,.385,.09,.014,.03);
 if(o.bun){const c=add(h,new T.SphereGeometry(1,32,20,0,7,0,1.75),hair,0,.05,-.05,.49,.5,.47);c.rotation.x=-.45;add(h,sph,hair,0,.56,-.2,.2)}
 else{const c=add(h,new T.SphereGeometry(1,32,20,0,7,0,1.6),hair,0,.09,-.04,.48,.47,.47);c.rotation.x=-.35;for(let i=0;i<6;i++)add(h,sph,hair,-.3+i*.12,.43+.03*Math.sin(i*2),.2,.13,.11,.15);
  add(h,sph,hair,-.07,-.155,.43,.1,.035,.04).rotation.z=.2;add(h,sph,hair,.07,-.155,.43,.1,.035,.04).rotation.z=-.2;
  for(const s of[-1,1])add(h,new T.TorusGeometry(.125,.014,8,28),0x2a2a33,s*.165,.07,.44);add(h,cap(.012,.05),0x2a2a33,0,.08,.46).rotation.z=1.57}
 p.arm=[-1,1].map(s=>{const a=G(g,s*.44,2.22,0);add(a,cap(.13,.42),o.sleeve??top,0,-.25,0);const f=G(a,0,-.55,0);add(f,cap(.1,.36),o.fore??skin,0,-.22,0);add(f,sph,o.hand??skin,0,-.52,0,.13,.15,.11);return{a,f,s}});
 p.set=(t,o={})=>{const{look=[0,0],brow=0,mouth=0,smile=0,turn=0,nod=0,tilt=0,l=[0,.12,.2],r=[0,.12,.2]}=o;h.rotation.set(nod,turn,tilt);
  const bl=((t+2)%2.7)<.1?.1:1;for(const e of p.eyes){e.u.position.set(look[0]*.05,look[1]*.05,0);e.u.parent.scale.y=bl;e.b.rotation.z=1.57+e.s*brow*.4;e.b.position.y=.23+(o.up??0)*.06}
  p.mouth.scale.set(.09+smile*.05,.014+mouth*.07,.03);
  [l,r].forEach((v,i)=>{const q=p.arm[i];q.a.rotation.set(v[0],0,q.s*v[1]);q.f.rotation.set(-v[2],0,0)})};
 p.at=(x,y,z,r=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,r,0);g.scale.setScalar(s)};
 // lie on the back, feet at x, head towards +x, face up; y is the surface he lies on
 p.lie=(x,y,z)=>{g.visible=true;g.scale.setScalar(1);g.position.set(x,y+.3,z);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0)))};p.shut=()=>{for(const e of p.eyes)e.u.parent.scale.y=.07};return p}
const C=cat(),R2=cat({fur:0xd98a45,dark:0x9c5423,eye:0xbfe3a0,iris:0x58c26a,brows:0x6b3518,scarf:0x1f8f8a}),D=person({skin:0xeab794,top:0x3f7f6b,leg:0x3d4a6b,hair:0x6b3f26,shoe:0xe9e3d6}),Dn=person({skin:0xeab794,top:0xeab794,leg:0xeab794,hair:0x6b3f26,shoe:0xeab794}),V=person({skin:0x9a6242,top:0x5aa9c4,leg:0x5aa9c4,hair:0x231a1c,shoe:0xffffff,bun:1,fore:0x9a6242,hand:0x8f7fd6});
// ---------- props
const mk=f=>{const g=G();f(g);return g};
const caseP=mk(g=>{add(g,rbox(.8,.58,.26,.08),0x9b5a34,0,.31,0);for(const x of[-.24,.24])add(g,rbox(.07,.6,.28,.02),0x5f341d,x,.31,0);add(g,new T.TorusGeometry(.1,.025,8,20,3.14),0x5f341d,0,.6,0);
 const m=text(256,150,(x,w,h)=>{x.fillStyle='#f6ecd2';x.fillRect(0,0,w,h);x.fillStyle='#27324d';x.font=`900 58px ${F}`;x.textAlign='center';x.fillText('CLIVE',w/2,66);x.font=`700 34px ${F}`;x.fillText('LANDLORD',w/2,115)});add(g,new T.PlaneGeometry(.36,.21),m,0,.3,.15)});
const bowl=mk(g=>{add(g,new T.CylinderGeometry(.42,.52,.24,40),0xc7434f,0,.12,0);add(g,cyl,0x7d2631,0,.235,0,.37,.02,.37);const n=text(512,120,(x,w,h)=>{x.fillStyle='#c7434f';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 92px ${F}`;x.textAlign='center';x.fillText('CLIVE',w/2,92)});const l=new T.Mesh(new T.CylinderGeometry(.45,.515,.16,40,1,true,-.7,1.4),n);l.position.y=.12;g.add(l)});
const chunks=mk(g=>{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<26;i++){const a=r()*6.3,q=Math.sqrt(r())*.3;const o=add(g,rbox(.17,.1,.13,.05),i%3?0xf0b9a2:0xe39c86,Math.cos(a)*q,.27+(.3-q)*.5*r()+.02,Math.sin(a)*q);o.rotation.set(r()*3,r()*3,r()*3)}});
const tin=mk(g=>{const m=text(1024,256,(x,w,h)=>{x.fillStyle='#16305c';x.fillRect(0,0,w,h);x.fillStyle='#e8b23a';x.fillRect(0,0,w,22);x.fillRect(0,h-22,w,22);x.textAlign='center';for(const c of[w*.25,w*.75]){x.fillStyle='#fff';x.font=`900 78px ${F}`;x.fillText('POSH TUNA',c,130);x.fillStyle='#e8b23a';x.font=`800 50px ${F}`;x.fillText('£6.50',c,200)}});add(g,cyl,m,0,0,0,.3,.3,.3);add(g,cyl,M(0xd8dde4,.3),0,.15,0,.31,.03,.31);add(g,cyl,M(0xd8dde4,.3),0,-.15,0,.31,.03,.31)});
const carrier=mk(g=>{const c=0x8f98a3,d=0x5d6670;add(g,rbox(1.7,.14,1.5,.06),d,0,.07,0);add(g,rbox(1.7,.14,1.5,.06),c,0,1.72,0);for(const s of[-1,1]){add(g,rbox(.12,1.6,1.5,.05),c,s*.8,.9,0);for(let i=0;i<4;i++)add(g,rbox(.03,.08,.8,.02),d,s*.87,.7+i*.2,0)}add(g,rbox(1.6,1.6,.1,.05),0x4a525c,0,.9,-.72);add(g,new T.TorusGeometry(.26,.055,10,24,3.14),d,0,1.8,0);
 const dr=g.door=G(g,-.72,.9,.76);for(let i=0;i<7;i++)add(dr,cap(.022,1.42),M(0xe3e7ec,.3),.1+i*.21,0,0);for(const y of[-.72,0,.72])add(dr,cap(.026,1.36),M(0xe3e7ec,.3),.72,y,0).rotation.z=1.57});
const note=mk(g=>{add(g,rbox(1.5,1.9,.08,.05),0x27324d,0,0,-.05);g.page=add(g,new T.PlaneGeometry(1.36,1.74),new T.MeshBasicMaterial(),0,0,.05);for(let i=0;i<8;i++)add(g,new T.TorusGeometry(.05,.014,8,16),0xcccccc,-.6+i*.17,.95,0).rotation.y=1.57});
const pages={};function page(key,draw){if(!pages[key]){const m=text(680,870,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle='#c9d8ea';x.lineWidth=3;for(let y=190;y<h;y+=92){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}draw(x,w,h)});pages[key]=new T.MeshBasicMaterial({map:m.map,toneMapped:false})}note.page.material=pages[key]}
const thermo=mk(g=>{add(g,cap(.07,1.1),0xf7f7f7);add(g,cap(.045,.3),M(0xc4ccd4,.25),0,.78,0);add(g,rbox(.1,.32,.1,.02),0x9fd8b0,0,-.1,.04);add(g,sph,0xe0485a,0,-.62,0,.09)});
const glove=mk(g=>{add(g,sph,0x8f7fd6,0,0,0,.22,.26,.18);for(let i=0;i<4;i++)add(g,cap(.06,.16),0x8f7fd6,-.02,.14-.11*i,.16).rotation.z=1.57;add(g,cap(.15,1.2),0x9a6242,.12,-.95,-.05).rotation.z=.12;add(g,cyl,0x7a6ac4,.03,-.28,0,.17,.12,.16)});
const dog=mk(g=>{add(g,sph,0xc98d4e,0,.5,0,.42,.55,.4);add(g,sph,0xf3e2c4,0,.45,.2,.27,.4,.25);for(const s of[-1,1]){add(g,cap(.1,.4),0xc98d4e,s*.18,.3,.33);add(g,sph,0xf3e2c4,s*.18,.07,.4,.13,.08,.16)}const h=g.h=G(g,0,1.25,.1);add(h,sph,0xc98d4e,0,0,0,.36,.35,.34);add(h,sph,0xf3e2c4,0,-.1,.3,.17,.13,.2);add(h,sph,M(0x201a1a,.3),0,-.04,.49,.07,.05,.04);for(const s of[-1,1]){add(h,sph,0x7d4f28,s*.35,.02,0,.09,.25,.15);add(h,sph,0xffffff,s*.13,.09,.29,.085);add(h,sph,M(0x201a1a,.3),s*.12,.075,.355,.045)}
 const k=add(h,new T.CylinderGeometry(.85,.36,.62,40,1,true),new T.MeshStandardMaterial({color:0xe8f4ff,transparent:true,opacity:.42,side:T.DoubleSide,roughness:.2}),0,-.02,.18);k.rotation.x=1.45;k.castShadow=false;const rim=add(h,new T.TorusGeometry(.85,.022,8,48),0xffffff,0,.02,.49);rim.rotation.x=-.12});
const rabbit=mk(g=>{add(g,sph,0xf4eee6,0,.36,0,.36,.38,.4);const h=g.h=G(g,0,.82,.14);add(h,sph,0xf4eee6,0,0,0,.29,.27,.27);for(const s of[-1,1]){const e=add(h,cap(.075,.42),0xf4eee6,s*.13,.42,-.05);e.rotation.z=-s*.14;const i=add(h,cap(.04,.36),0xeeb0b0,s*.13,.42,.0);i.rotation.z=-s*.14;add(h,sph,0xffffff,s*.13,.05,.2,.1);add(h,sph,M(0x201a1a,.3),s*.13,.05,.275,.05);add(g,sph,0xffffff,s*.15,.06,.36,.12,.08,.17)}add(h,sph,0xe58f94,0,-.05,.27,.035,.025,.02);add(h,rbox(.09,.09,.03,.01),0xffffff,0,-.16,.23)});
const parrot=mk(g=>{add(g,cap(.05,1.8),0x8a6a45,0,.0,0).rotation.z=1.57;add(g,sph,0xd63f3a,0,.55,0,.32,.5,.3);for(const s of[-1,1]){const w=add(g,sph,0x2f6fc9,s*.3,.5,-.04,.09,.4,.22);w.rotation.z=s*.12;add(g,sph,0x3a3a3a,s*.12,.08,.1,.07,.06,.12)}add(g,sph,0xf0b429,0,.2,-.2,.12,.5,.08).rotation.x=.3;const h=g.h=G(g,0,1.12,.05);add(h,sph,0xd63f3a,0,0,0,.3,.29,.29);for(const s of[-1,1]){add(h,sph,0xfff6ea,s*.17,.03,.17,.13,.14,.12);add(h,sph,M(0x201a1a,.3),s*.19,.04,.275,.05)}
 const bk=add(h,new T.ConeGeometry(.11,.3,24),M(0x2b2b30,.4),0,-.07,.34);bk.rotation.x=2.35;h.jaw=add(h,new T.ConeGeometry(.075,.16,20),M(0x2b2b30,.4),0,-.15,.27);h.jaw.rotation.x=2.2;for(let i=0;i<3;i++)add(h,cap(.03,.16),0xf0b429,(i-1)*.08,.32,-.02).rotation.z=-(i-1)*.4});
const shoes=mk(g=>{for(const s of[-1,1]){const q=G(g,s*.36,0,0);add(q,sph,0xf2f2ee,0,.1,.15,.27,.1,.55);add(q,sph,0x3a7bd0,0,.2,.32,.25,.2,.38);add(q,sph,0x3a7bd0,0,.3,-.13,.24,.3,.28);add(q,sph,0x1b2438,0,.5,-.13,.17,.13,.18);for(let i=0;i<3;i++)add(q,cap(.022,.2),0xffffff,0,.36-.035*i,.2+.1*i).rotation.z=1.57}});
const wheel=mk(g=>{add(g,new T.TorusGeometry(.5,.055,12,40),0x26262c);add(g,sph,0x33333b,0,0,0,.16,.16,.07);add(g,cap(.035,.8),0x33333b).rotation.z=1.57});
const pops=['tuna','carrier','thermo'].map((_,i)=>mk(g=>{const m=add(g,new T.CircleGeometry(.52,48),new T.MeshBasicMaterial({color:0xfff7e6,toneMapped:false}),0,0,-.45);m.castShadow=false;const r=add(g,new T.RingGeometry(.52,.56,48),new T.MeshBasicMaterial({color:0xc92f45,toneMapped:false}),0,0,-.44);r.castShadow=false}));
const box=mk(g=>{const c=0xc99a63;add(g,rbox(1.3,.1,1.1,.03),c,0,.05,0);add(g,rbox(1.3,1,.07,.02),c,0,.5,-.52);for(const s of[-1,1]){add(g,rbox(.07,1,1.1,.02),c,s*.62,.5,0);const f=add(g,rbox(.07,.5,1.1,.02),0xb98850,s*.82,1.13,0);f.rotation.z=-s*.95}
 add(g,rbox(1.3,1,.07,.02),c,0,.5,.52);const m=text(520,400,(x,w,h)=>{x.fillStyle='#c99a63';x.fillRect(0,0,w,h);x.fillStyle='#3a2716';for(const q of[90,200,310,420]){x.beginPath();x.arc(q+5,95,27,0,7);x.fill()}x.font=`900 74px ${F}`;x.textAlign='center';x.fillText('CAT SHELTER',w/2,260,470);x.font=`800 44px ${F}`;x.fillText('THIS WAY UP',w/2,330)});add(g,new T.PlaneGeometry(1.16,.88),m,0,.5,.585)});
const broom=mk(g=>{add(g,cap(.045,2.5),0xc49a62,0,1.6,0);add(g,rbox(.8,.16,.2,.05),0xc92f45,0,.3,0);for(let i=0;i<9;i++)add(g,cap(.04,.24),0xe8cf8a,-.34+i*.085,.12,0)});
const salmon=mk(g=>{add(g,cyl,0xffffff,0,.03,0,.52,.05,.52);add(g,cyl,0xe6edf2,0,.065,0,.36,.02,.36);const f=add(g,rbox(.66,.16,.34,.07),0xf08a63,0,.15,0);f.rotation.y=.25;for(let i=0;i<4;i++){const l=add(g,cap(.012,.26),0xffd9c4,-.2+i*.13,.24,.03-.03*i);l.rotation.set(1.57,0,.3)}add(g,sph,0xf2d64b,.3,.12,.24,.1,.05,.1);for(let i=0;i<4;i++)add(g,sph,0x5fa36a,-.32+.05*i,.12,.22+.03*(i%2),.06)});
const biscuits=mk(g=>{let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){const a=r()*6.3,q=Math.sqrt(r())*.3;const o=add(g,cyl,i%3?0x8a6238:0x6f4c2a,Math.cos(a)*q,.25+(.3-q)*.35*r(),Math.sin(a)*q,.055,.05,.055);o.rotation.set(r()*3,r()*3,0)}});
// padlock with its clasp: a plate on the fridge door, a strap round the door's edge and a loop the shackle goes through. Put it at x=.12, z=-.83 so the strap wraps the door's left edge.
const lock=mk(g=>{add(g,rbox(.62,.5,.2,.07),M(0xe8b23a,.3),0,0,0);const t=add(g,new T.TorusGeometry(.19,.05,12,28,3.14),M(0xc4ccd4,.25),0,.25,0);for(const s of[-1,1])add(g,cap(.05,.1),M(0xc4ccd4,.25),s*.19,.22,0);add(g,sph,0x3a2716,0,.03,.12,.055,.055,.02);add(g,rbox(.04,.13,.03,.01),0x3a2716,0,-.07,.12);const st=M(0xaab4bc,.3);add(g,rbox(.5,.24,.03,.01),st,.07,.44,-.1);add(g,rbox(.03,.24,.42,.01),st,-.2,.44,-.3);const lp=add(g,new T.TorusGeometry(.09,.028,10,24),st,0,.44,-.03);lp.rotation.y=1.57;for(const x of[-.1,.25])add(g,sph,M(0x7d8790,.3),x,.44,-.08,.025)});
const trousers=mk(g=>{add(g,rbox(1.3,.16,.6,.07),0x3d4a6b,0,.09,0).rotation.y=.2;add(g,rbox(1.1,.16,.55,.07),0x44527a,.15,.2,.1).rotation.y=-.35;add(g,rbox(.36,.03,.3,.02),0x2f3a57,.3,.29,.15).rotation.y=-.35;add(g,rbox(.5,.1,.12,.03),0x5f341d,-.45,.3,.05).rotation.y=.3});
// the fridge key. It stands upright by default (held in a mouth); fkey.k.rotation.x=-1.57 lays it flat on a surface (its middle then sits .04*scale above that surface)
const fkey=mk(g=>{const k=g.k=G(g),gold=M(0xe8b23a,.3);add(k,new T.TorusGeometry(.14,.04,10,24),gold,0,0,0);add(k,cap(.035,.42),gold,.38,0,0).rotation.z=1.57;add(k,rbox(.07,.14,.05,.01),gold,.52,-.09,0);add(k,rbox(.07,.1,.05,.01),gold,.4,-.07,0)});
const duck=mk(g=>{add(g,sph,0xf7d038,0,.22,0,.3,.22,.24);add(g,sph,0xf7d038,.16,.5,0,.17);add(g,sph,0xf08a2e,.34,.47,0,.1,.04,.08);for(const s of[-1,1])add(g,sph,M(0x201a1a,.3),.24,.55,s*.1,.03);add(g,sph,0xf7d038,-.3,.3,0,.1,.1,.12)});
// kitchen tap: tap.hot.rotation.y turns the hot handle, tap.water.visible runs it
const tap=mk(g=>{const m=M(0xc4ccd4,.25);add(g,rbox(1.5,.03,.9,.03),0x9aa7b3,0,.02,0);add(g,cyl,m,0,.1,-.3,.09,.2,.09);add(g,cap(.05,.6),m,0,.5,-.3);add(g,cap(.05,.4),m,0,.82,-.08).rotation.x=1.57;add(g,cap(.045,.1),m,0,.76,.14);
 for(const[n,x,c]of[['hot',-.32,0xd63f3a],['coldh',.32,0x2f6fc9]]){const h=g[n]=G(g,x,.14,-.3);add(h,cyl,c,0,.06,0,.1,.1,.1);add(h,cap(.03,.22),c,0,.12,.12).rotation.x=1.57}
 g.water=add(g,cyl,new T.MeshStandardMaterial({color:0x8fd3ff,transparent:true,opacity:.75}),0,.38,.14,.035,.68,.035);g.water.castShadow=false});
// Dave's phone: phone.show('lock'|'open'|'search'|'two'|'lots'|'bought') picks the screen. It stands upright by default; phone.k.rotation.x=-1.57 lays it flat, screen up (its middle then sits .03*scale above the surface).
const phone=mk(g=>{const k=g.k=G(g);add(k,rbox(.56,1.08,.06,.05),M(0x20242e,.3),0,0,0);const scr=add(k,new T.PlaneGeometry(.5,1.0),new T.MeshBasicMaterial(),0,0,.034);scr.castShadow=false;
 const S2={},mkS=(n,f)=>{const m=text(500,1000,(x,w,h)=>{x.fillStyle='#f6f7fb';x.fillRect(0,0,w,h);x.textAlign='center';f(x,w,h)});S2[n]=new T.MeshBasicMaterial({map:m.map,toneMapped:false})};
 const T2=(x,t,y,sz,c='#1b2030',wt=900)=>{x.fillStyle=c;x.font=`${wt} ${sz}px ${F}`;x.fillText(t,250,y,460)},btn=(x,t,y,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(50,y,400,120,60);x.fill();T2(x,t,y+82,64,'#fff')};
 const tinPic=(x,y)=>{x.fillStyle='#16305c';x.beginPath();x.roundRect(150,y,200,150,22);x.fill();x.fillStyle='#e8b23a';x.fillRect(150,y+14,200,16);x.fillRect(150,y+120,200,16);T2(x,'TUNA',y+98,58,'#fff')};
 mkS('lock',(x,w,h)=>{x.fillStyle='#1b2340';x.fillRect(0,0,w,h);T2(x,'23:47',330,150,'#fff');T2(x,'Look at phone',520,52,'#aeb8dc',700);T2(x,'to unlock',585,52,'#aeb8dc',700);x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();x.arc(250,760,46,3.14,0);x.stroke();x.fillStyle='#fff';x.beginPath();x.roundRect(185,760,130,100,18);x.fill()});
 mkS('open',(x,w,h)=>{x.fillStyle='#1f8f5a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=40;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(150,430);x.lineTo(225,510);x.lineTo(360,350);x.stroke();T2(x,'Hello, Dave',700,74,'#fff')});
 mkS('search',(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(30,90,440,110,55);x.fill();x.strokeStyle='#c9cfdd';x.lineWidth=6;x.stroke();T2(x,'tuna',168,72);tinPic(x,300);T2(x,'Posh Tuna',560,72);T2(x,'£6.50 a tin',640,56,'#56607a',700);btn(x,'Add',760,'#2f6fc9')});
 mkS('two',(x,w,h)=>{T2(x,'Basket',150,72);tinPic(x,230);T2(x,'Posh Tuna',480,64);T2(x,'How many?',600,52,'#56607a',700);T2(x,'2',760,170,'#c92f45');btn(x,'Buy now',830,'#1f8f5a')});
 mkS('lots',(x,w,h)=>{T2(x,'Basket',150,72);tinPic(x,230);T2(x,'Posh Tuna',480,64);T2(x,'How many?',600,52,'#56607a',700);T2(x,'200',760,170,'#c92f45');btn(x,'Buy now',830,'#1f8f5a')});
 mkS('bought',(x,w,h)=>{x.fillStyle='#1f8f5a';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=40;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(150,300);x.lineTo(225,380);x.lineTo(360,220);x.stroke();T2(x,'Order placed',560,70,'#fff');T2(x,'200 tins',680,96,'#fff');T2(x,'Arrives tomorrow',790,52,'#d7f5e4',700)});
 mkS('live',(x,w,h)=>{x.fillStyle='#8b95a8';x.fillRect(0,0,w,h);x.fillStyle='#7c8699';for(const c of[130,370]){x.beginPath();x.ellipse(c,760,190,230,0,0,7);x.fill()}x.fillStyle='#f6efe4';for(const c of[110,390]){x.beginPath();x.ellipse(c,940,95,60,0,0,7);x.fill()}x.lineCap='round';x.strokeStyle='#8b95a8';x.lineWidth=120;x.beginPath();x.moveTo(250,640);x.bezierCurveTo(250,480,330,400,300,230);x.stroke();x.strokeStyle='#5a6377';x.lineWidth=120;for(const[a,b,c,d]of[[252,560,256,540],[272,440,280,420],[308,320,308,300]]){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}x.fillStyle='#1b2030';x.fillRect(0,0,w,170);T2(x,'HOOVER CAM',75,58,'#fff');x.fillStyle='#e0364a';x.beginPath();x.arc(120,125,16,0,7);x.fill();T2(x,'LIVE  3:02:11',142,46,'#fff',800)});
 g.show=n=>{scr.material=S2[n]};g.show('lock')});
// the tuna delivery: five boxes stacked against the hall wall, one open on the floor with tins in it
const tuna=mk(g=>{const lab=text(600,400,(x,w,h)=>{x.fillStyle='#c99a63';x.fillRect(0,0,w,h);x.fillStyle='#16305c';x.fillRect(0,40,w,150);x.fillStyle='#fff';x.textAlign='center';x.font=`900 110px ${F}`;x.fillText('POSH TUNA',w/2,155,560);x.fillStyle='#3a2716';x.font=`900 84px ${F}`;x.fillText('40 TINS',w/2,300)});
 const crate=(x,y,z,r=0)=>{const c=G(g,x,y,z);c.rotation.y=r;add(c,rbox(1.3,.9,1.0,.03),0xc99a63,0,.45,0);add(c,new T.PlaneGeometry(1.2,.8),lab,0,.45,.505).castShadow=false;add(c,rbox(1.32,.02,.16,.005),0xe8d8b8,0,.905,0);return c};
 crate(-.7,0,0);crate(.7,0,0,.04);crate(-.68,.92,0,-.05);crate(.66,.92,0,.03);crate(0,1.84,0,.06);
 const o=G(g,.2,0,1.5);o.rotation.y=-.25;const c=0xc99a63;add(o,rbox(1.3,.06,1.0,.02),c,0,.03,0);add(o,rbox(1.3,.6,.05,.02),c,0,.33,-.48);add(o,rbox(1.3,.6,.05,.02),c,0,.33,.48);for(const s of[-1,1]){add(o,rbox(.05,.6,1.0,.02),c,s*.63,.33,0);const f=add(o,rbox(.05,.45,1.0,.02),0xb98850,s*.8,.74,0);f.rotation.z=-s*1.0}
 const tm=tin.children[0].material,sl=M(0xd8dde4,.3);g.tins=[];for(let i=0;i<6;i++){const t=G(o,-.38+(i%3)*.38,.36,-.2+Math.floor(i/3)*.4);add(t,cyl,tm,0,0,0,.17,.3,.17);add(t,cyl,sl,0,.15,0,.175,.03,.175);g.tins.push(t)}});
// the robot hoover: front is +z, hoover.eye is its camera light (red on duty, green once bribed), hoover.br are the two spinning brushes. Its top is at y=.265: a cat sits there.
const hoover=mk(g=>{add(g,cyl,M(0x2b2f3a,.35),0,.14,0,.85,.2,.85);add(g,cyl,M(0x434b5e,.3),0,.25,0,.8,.03,.8);const b=add(g,new T.TorusGeometry(.85,.05,10,40,3.14),0xc92f45,0,.12,0);b.rotation.x=1.57;add(g,sph,M(0x15161c,.2),0,.27,-.25,.17,.13,.17);g.eye=new T.MeshBasicMaterial({color:0xff3b3b});add(g,sph,g.eye,0,.36,-.22,.06).castShadow=false;add(g,cyl,0x1f8f5a,0,.27,.5,.07,.03,.07);g.br=[-1,1].map(s=>{const q=G(g,s*.55,.04,.6);for(let i=0;i<3;i++)add(q,cap(.015,.28),0xe8cf8a,0,0,0).rotation.set(1.57,0,i*2.09);return q})});
// biscuits spilled across the hall floor: crumbs.bits are sorted left to right so a shot can make them vanish as the hoover passes
const crumbs=mk(g=>{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;g.bits=[];for(let i=0;i<34;i++){const o=add(g,cyl,i%3?0x8a6238:0x6f4c2a,-1.6+3.2*i/33,.03,(r()-.5)*1.2,.06,.05,.06);o.rotation.y=r()*3;g.bits.push(o)}});
// the letter: letter.show('env') is the sealed envelope, 'open' the notice inside. Upright by default; letter.k.rotation.x=-1.57 lays it flat, face up
const letter=mk(g=>{const k=g.k=G(g);const env=add(k,new T.PlaneGeometry(.9,.56),text(900,560,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle='#d9cfb8';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#c92f45';x.fillRect(w-170,40,120,140);x.fillStyle='#1b2030';x.textAlign='center';x.font=`800 64px ${F}`;x.fillText('TO',w/2-60,250);x.font=`900 104px ${F}`;x.fillText('THE LANDLORD',w/2,390,820)}),0,0,.012);
 const sheet=add(k,new T.PlaneGeometry(1.0,1.3),text(1000,1300,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.fillStyle='#1b2030';x.textAlign='center';x.font=`900 112px ${F}`;x.fillText('NOTICE OF',w/2,210);x.fillStyle='#c92f45';x.font=`900 150px ${F}`;x.fillText('INSPECTION',w/2,380,900);x.fillStyle='#1b2030';x.font=`900 190px ${F}`;x.fillText('FRIDAY',w/2,640);x.font=`700 70px ${F}`;x.fillText('The flat will be inspected',w/2,800,900);x.fillText('by the landlord.',w/2,890);x.font=`italic 800 84px ${F}`;x.fillText('Mr. Pemberton',w/2,1120);x.font=`700 56px ${F}`;x.fillText('Landlord',w/2,1200)}),0,0,.012);
 const back=add(k,rbox(1,1,.016,.004),0xfffaf0,0,0,0);g.show=n=>{env.visible=n=='env';sheet.visible=n!='env';back.scale.set(n=='env'?.9:1.0,n=='env'?.56:1.3,1)};g.show('env')});
// ---------- sets
const wall=(g,c,fl,sk)=>{add(g,rbox(14,9,.1,.01),c,0,4.4,-2.6).castShadow=false;add(g,rbox(14,.1,10,.01),fl,0,-.05,1).castShadow=false;add(g,rbox(14,.35,.1,.02),sk,0,.17,-2.5)};
const sofa=g=>{add(g,rbox(4.4,.75,1.7,.2),0xe0a63a,0,.5,-.9);add(g,rbox(4.4,1.5,.5,.22),0xd4972b,0,1.25,-1.7);for(const s of[-1,1]){add(g,rbox(.5,1.15,1.8,.2),0xd4972b,s*2.25,.65,-.85);add(g,rbox(1.9,.28,1.5,.12),0xecb54c,s*.98,.93,-.8)}};
const living=mk(g=>{wall(g,0x7fa593,0xb98a5e,0xf2ead9);sofa(g);const f=G(g,-1.15,3.6,-2.5);add(f,rbox(1.25,1.5,.08,.03),0x6b4426);add(f,new T.PlaneGeometry(1.05,1.3),text(420,520,(x,w,h)=>{x.fillStyle='#e7d9ba';x.fillRect(0,0,w,h);x.fillStyle='#8b95a8';x.beginPath();x.ellipse(w/2,300,120,100,0,0,7);x.fill();x.beginPath();x.moveTo(w/2-115,270);x.lineTo(w/2-95,150);x.lineTo(w/2-30,215);x.moveTo(w/2+115,270);x.lineTo(w/2+95,150);x.lineTo(w/2+30,215);x.fill();x.fillStyle='#222';for(const s of[-45,45]){x.beginPath();x.arc(w/2+s,295,15,0,7);x.fill()}x.fillStyle='#5a6377';for(const s of[-45,45])x.fillRect(w/2+s-26,268,52,20);x.fillStyle='#c92f45';x.fillRect(w/2-14,392,28,70);x.fillStyle='#27324d';x.font=`800 38px ${F}`;x.textAlign='center';x.fillText('THE OWNER',w/2,503)}),0,0,.07);
 const p=G(g,2.9,0,-1.9);add(p,new T.CylinderGeometry(.35,.26,.6,28),0xc96f4a,0,.3,0);for(let i=0;i<9;i++){const l=add(p,sph,i%2?0x3f7f4c:0x57995f,Math.cos(i*2.4)*.35,1.1+.17*i,Math.sin(i*2.4)*.25,.13,.45,.05);l.rotation.set(0,i,Math.cos(i*2.4)*-.7)}
 const l=G(g,-3,0,-1.9);add(l,cap(.04,3),0x3a3a3a,0,1.6,0);add(l,new T.CylinderGeometry(.35,.55,.6,28,1,true),new T.MeshStandardMaterial({color:0xfff0c4,emissive:0xffd98a,emissiveIntensity:.7,side:2}),0,3.3,0)});
const kitchen=mk(g=>{wall(g,0xf0c9b4,0x8d9fb5,0xf2ead9);add(g,rbox(9,.18,2.6,.05),0xf5efe4,0,1.5,-1);add(g,rbox(9,1.4,2.4,.03),0x5b7a99,0,.72,-1.05);for(let i=-7;i<8;i++)for(let j=0;j<4;j++)add(g,rbox(.62,.4,.06,.03),(i+j)%5?0xfaf3e8:0xe7b8a0,i*.66+(j%2)*.33,1.95+j*.44,-2.5).castShadow=false;add(g,rbox(1.2,1.7,.1,.02),0xbfe3f5,-1.1,4.6,-2.5)});
const car=mk(g=>{add(g,rbox(8,6,.05,.01),new T.MeshBasicMaterial({color:0xa9d8ee}),0,3,-3).castShadow=false;g.tr=[];for(let i=0;i<7;i++){const t=G(g,0,1.4,-2.7);add(t,sph,i%2?0x5fa36a:0x78b87b,0,.9,0,.7,.8,.1);add(t,cap(.08,.8),0x7d5a3a,0,0,0);g.tr.push(t)}
 add(g,rbox(9,1.9,.2,.05),0x3b4256,0,.75,-2);for(const x of[-3,.1,3])add(g,rbox(.24,4.6,.2,.05),0x3b4256,x,3,-2);add(g,rbox(9,.4,3,.1),0x2f3547,0,4.75,-1);for(const x of[-1.05,1.15]){add(g,rbox(1.5,2.1,.4,.18),0x6a7391,x,1.5,-1.25);add(g,rbox(.8,.5,.3,.12),0x6a7391,x,2.8,-1.25);add(g,rbox(1.5,.4,1.6,.15),0x7b85a6,x,.45,-.3)}});
const vetr=mk(g=>{wall(g,0xa7d3cc,0xdfe3e6,0xffffff);for(let i=0;i<4;i++){add(g,rbox(1.15,.14,1,.06),0xf08a5d,-2.1+i*1.4,.85,-1.5);add(g,rbox(1.15,1,.14,.06),0xf08a5d,-2.1+i*1.4,1.5,-2.05)}add(g,rbox(6,.1,.2,.03),0x888f99,0,.7,-1.6);for(const x of[-2.5,2.5])add(g,cap(.05,.6),0x888f99,x,.35,-1.5);
 add(g,new T.PlaneGeometry(3.6,.95),text(1080,285,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#c92f45';x.fillRect(40,110,120,42);x.fillRect(79,71,42,120);x.fillStyle='#1f5b57';x.font=`900 118px ${F}`;x.fillText('THE VET',200,182)}),0,4.15,-2.5)});
const exam=mk(g=>{wall(g,0xa7d3cc,0xdfe3e6,0xffffff);add(g,rbox(5,.16,2,.05),M(0xcfd6dc,.35),0,.0,0);add(g,rbox(1.3,1.6,.06,.02),0xffffff,-1.1,3.3,-2.5);for(let i=0;i<4;i++)add(g,rbox(.9-.16*i,.1,.03,.02),0x6fa8a0,-1.1,3.8-i*.3,-2.44)});
const hall=mk(g=>{wall(g,0x5d6a96,0x7b5d57,0xb9bdd6);add(g,rbox(2.2,5.2,.12,.04),0x39426b,1.1,2.6,-2.5);add(g,sph,M(0xe8b23a,.3),.3,2.4,-2.35,.1);add(g,rbox(.8,.16,.04,.02),M(0xe8b23a,.3),1.1,1.5,-2.42);add(g,rbox(.66,.05,.05,.01),0x1b2030,1.1,1.5,-2.4);add(g,rbox(2.6,.06,1.7,.05),0x9a5148,0,.02,.1)});
// kitchen floor with a fridge: fridge.door.rotation.y opens it, 0 shut to +2 open (hinge on the right, swings out into the room; a minus number pushes the door back through the shelves), fridge.glow is the light inside
const fridge=mk(g=>{wall(g,0xf0c9b4,0x8d9fb5,0xf2ead9);for(let i=-9;i<10;i++)for(let j=0;j<7;j++)add(g,rbox(.62,.4,.04,.02),(i*3+j)%7?0xfaf3e8:0xe7b8a0,i*.66+(j%2)*.33,2.3+j*.44,-2.53).castShadow=false;
 add(g,rbox(3.6,2,1.4,.05),0x5b7a99,-2.7,1,-1.8);add(g,rbox(3.7,.14,1.5,.04),0xf5efe4,-2.7,2.05,-1.8);for(const x of[-3.5,-2.3]){add(g,rbox(1.05,1.6,.05,.03),0x6b8aa8,x,1,-1.08);add(g,cap(.025,.2),0xe8b23a,x+.35,1.3,-1.02)}
 if(NEW){g.sky=new T.MeshBasicMaterial({color:0x9fd8f5});add(g,rbox(2.0,1.7,.1,.04),0xffffff,-2.9,3.75,-2.5);add(g,new T.PlaneGeometry(1.75,1.45),g.sky,-2.9,3.75,-2.43).castShadow=false;add(g,rbox(.07,1.45,.04,.01),0xffffff,-2.9,3.75,-2.41);add(g,rbox(1.75,.07,.04,.01),0xffffff,-2.9,3.75,-2.41);
  add(g,cyl,0x2f3547,-.75,4.7,-2.45,.42,.08,.42).rotation.x=1.57;add(g,cyl,0xfffaf0,-.75,4.7,-2.41,.36,.06,.36).rotation.x=1.57;add(g,cap(.02,.2),0x2f3547,-.75,4.8,-2.36);add(g,cap(.02,.13),0xc92f45,-.68,4.7,-2.36).rotation.z=1.57;
  const pl=G(g,-3.9,2.12,-1.7);add(pl,new T.CylinderGeometry(.22,.16,.34,24),0xc96f4a,0,.17,0);for(let i=0;i<7;i++){const l=add(pl,sph,i%2?0x3f7f4c:0x57995f,Math.cos(i*2.4)*.16,.55+.07*i,Math.sin(i*2.4)*.12,.07,.26,.03);l.rotation.set(0,i,Math.cos(i*2.4)*-.6)}}
 const f=G(g,.95,0,-1.75),c=0xe8eef0;add(f,rbox(.12,4.1,1.3,.04),c,-.92,2.1,0);add(f,rbox(.12,4.1,1.3,.04),c,.92,2.1,0);add(f,rbox(1.95,.14,1.3,.04),c,0,4.1,0);add(f,rbox(1.95,.2,1.3,.04),c,0,.12,0);
 g.glow=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff1c8,emissiveIntensity:.35});add(f,rbox(1.8,3.9,.06,.01),g.glow,0,2.1,-.58);for(const y of[1.15,2.05,2.95])add(f,rbox(1.76,.05,1.1,.01),0xcfe0e8,0,y,0);
 add(f,rbox(.4,.62,.4,.05),0xffffff,-.5,1.5,.1);add(f,rbox(.41,.2,.41,.03),0x3a7bd0,-.5,1.45,.1);add(f,sph,0x8fbf5a,.35,1.4,.1,.26,.22,.26);add(f,rbox(.7,.2,.45,.05),0xf2c84b,.25,2.18,.1);add(f,cyl,0xc7434f,-.5,2.3,.1,.15,.45,.15);for(let i=0;i<4;i++)add(f,sph,0xc96f4a,-.5+.3*i,.45,.2,.15);
 const d=g.door=G(f,.95,2.1,.68);add(d,rbox(1.98,4.1,.16,.06),c,-.95,0,.05);add(d,cap(.045,.9),M(0xaab4bc,.3),-1.72,.3,.2);for(const[x,y,k]of[[-.6,1.2,0xc92f45],[-1.1,1.35,0x3f7f6b]])add(d,sph,k,x,y,.16,.07,.07,.04);add(d,new T.PlaneGeometry(.62,.74),text(310,370,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.fillStyle='#c92f45';x.font=`900 52px ${F}`;x.textAlign='center';x.fillText('DIET',w/2,80);x.fillStyle='#27324d';x.font=`800 34px ${F}`;['Mon: dry','Tue: dry','Wed: dry','Thu: dry'].forEach((q,i)=>x.fillText(q,w/2,140+i*52))}),-.85,.85,.15)});
// bathroom: bath.curtain can shake (position.x), bath.steam is a list of puffs for the shot to move. Dn is Dave with no shirt, for behind the curtain.
const bath=mk(g=>{wall(g,0xbfe0e6,0xe8e4dc,0xffffff);for(let i=-10;i<11;i++)for(let j=0;j<5;j++)add(g,rbox(.62,.5,.04,.02),(i+j)%2?0xffffff:0xe6f3f5,i*.66,.55+j*.54,-2.53).castShadow=false;
 add(g,rbox(4.4,1.15,1.6,.12),0xffffff,-.5,.575,-1.7);add(g,rbox(4.1,.06,1.3,.02),0xdfeef2,-.5,1.14,-1.7);add(g,cap(.035,4.6),M(0xc4ccd4,.3),-.5,2.45,-.95).rotation.z=1.57;
 const c=g.curtain=G(g);for(let i=0;i<19;i++)add(c,cap(.13,1.6),i%2?0x2f9c95:0x3bb3aa,-2.55+i*.215,1.52,-.95+(i%2?.05:0));
 add(g,cap(.04,1.1),M(0xc4ccd4,.3),1.55,3.6,-2.4);add(g,cyl,M(0xc4ccd4,.3),1.3,4.1,-2.15,.22,.08,.22).rotation.x=.5;add(g,rbox(1.7,.06,1.1,.04),0xf2a7b5,.9,.03,.35);
 g.steam=[];const sm=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.3,roughness:1});for(let i=0;i<12;i++){const q=add(g,sph,sm,0,0,0,.5);q.castShadow=q.receiveShadow=false;g.steam.push(q)}});
const all=[hoover,crumbs,letter,phone,tuna,Dn.g,trousers,fkey,duck,tap,bath,R2.g,box,broom,salmon,biscuits,lock,fridge,C.g,D.g,V.g,caseP,bowl,chunks,tin,carrier,note,thermo,glove,dog,rabbit,parrot,shoes,wheel,...pops,living,kitchen,car,vetr,exam,hall];
const put=(o,x,y,z,r=0,s=1)=>{o.visible=true;if(o.k)o.k.rotation.x=0;o.rotation.order='XYZ';o.position.set(x,y,z);o.rotation.set(0,r,0);o.scale.setScalar(s)};
export const view={wide:0};const look=(p,q,f=35)=>{cam.fov=f+view.wide;cam.position.set(...p);cam.lookAt(...q);cam.updateProjectionMatrix();sun.target.position.set(q[0],q[1]*.5,0)};
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const dolly=(p,p1,q,q1,u,f)=>look(mix(p,p1,ez(u)),mix(q,q1,ez(u)),f);
const line=(x,a,b,c)=>{x.font=`800 ${c??60}px ${F}`;x.fillText(a,60,b)};
export const kit={NEW,hoover,crumbs,letter,phone,tuna,talk:()=>0,Dn,trousers,fkey,duck,tap,bath,R2,box,broom,salmon,biscuits,lock,fridge,C,D,V,caseP,bowl,chunks,tin,carrier,note,page,thermo,glove,dog,rabbit,parrot,shoes,wheel,pops,living,kitchen,car,vetr,exam,hall,T,S,M,G,add,sph,cyl,cap,rbox,text,mk,wall,all,F,cl,ez,pop,lerp,mix,put,look,dolly,line};
export {R,S,cam,hemi,sun};
