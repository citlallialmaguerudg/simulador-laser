/* Escena 3D. Recibe el estado y el resultado físico; no calcula física. */
window.Escena=function(cv,caja,ev){
const X=THREE,R=new X.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:false});
R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=X.sRGBEncoding;R.toneMapping=X.ACESFilmicToneMapping;R.toneMappingExposure=.62;R.shadowMap.enabled=true;R.shadowMap.type=X.PCFSoftShadowMap;
const S=new X.Scene();S.background=new X.Color(0x23282b);S.fog=new X.Fog(0x23282b,16,38);
const cam=new X.PerspectiveCamera(36,1,.1,100),O=new X.OrbitControls(cam,cv);O.enableDamping=true;O.maxPolarAngle=1.5;O.minDistance=3;O.maxDistance=26;O.target.set(0,.95,0);cam.position.set(-1.3,3.9,9);
{const e=new X.Scene();e.background=new X.Color(0x2a2f33);for(const[x,y,z,w,h,i]of[[0,8,0,7,5,2.6],[-8,3,4,2,5,2.2],[8,3,-4,2,5,1.4]]){const b=new X.Mesh(new X.BoxGeometry(w,.1,h),new X.MeshBasicMaterial({color:new X.Color(i,i,i)}));b.position.set(x,y,z);b.lookAt(0,0,0);b.rotateX(Math.PI/2);e.add(b)}const p=new X.PMREMGenerator(R);S.environment=p.fromScene(e,.04).texture;}
const key=new X.DirectionalLight(0xffffff,1.5);key.position.set(-4,9,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:7,bottom:-7});key.shadow.bias=-.0005;S.add(key);
// mesa óptica
{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#31373a';g.fillRect(0,0,64,64);g.fillStyle='#121516';g.beginPath();g.arc(32,32,7,0,7);g.fill();const t=new X.CanvasTexture(c);t.wrapS=t.wrapT=X.RepeatWrapping;t.repeat.set(44,18);t.anisotropy=8;t.encoding=X.sRGBEncoding;
const m=new X.Mesh(new X.BoxGeometry(22,.3,9),new X.MeshStandardMaterial({map:t,roughness:.55,metalness:.35}));m.position.y=-.15;m.receiveShadow=true;S.add(m);}
const M=(c,r,me,o)=>new X.MeshStandardMaterial({color:c,roughness:r,metalness:me,...o});
const mat={neg:M(0x1b1d1f,.5,.5),ace:M(0xb9bec2,.28,1),cob:M(0xc9794a,.35,1),oro:M(0xe0b860,.3,1),vid:M(0xbfe3ee,.05,.1,{transparent:true,opacity:.38}),gris:M(0x6d757a,.45,.6),rojo:M(0xb5322c,.5,.2)};
let G=new X.Group(),pulsables=[],etiquetas=[],st,res,ex=0,exT=0,culpa=null,sel=null,hayFot=null;S.add(G);
const Y=1.25;
const cil=(r,l,m,seg=40,eje='x',open)=>{const a=new X.Mesh(new X.CylinderGeometry(r,r,l,seg,1,!!open),m);if(eje==='x')a.rotation.z=Math.PI/2;if(eje==='z')a.rotation.x=Math.PI/2;return a};
const caj=(x,y,z,m)=>new X.Mesh(new X.BoxGeometry(x,y,z),m);
// pieza: objeto + id + desplazamiento al desarmar
function pz(obj,id,x,y,z,dx=0,dy=0,dz=0,lab){const g=new X.Group();g.add(obj);g.userData={id,p:[x,y,z],d:[dx,dy,dz]};g.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true;o.userData.id=id;o.userData.g=g;pulsables.push(o)}});G.add(g);if(lab)etiquetas.push({g,id,dy:lab});return g;}
const espejo=(id,x,s,tint)=>{const p=s;const anillo=new X.Group(),to=new X.Mesh(new X.TorusGeometry(.42,.1,16,48),mat.neg);to.rotation.y=Math.PI/2;const pl=new X.Shape();pl.absarc(0,0,.62,0,7);const h=new X.Path();h.absarc(0,0,.4,0,7,true);pl.holes.push(h);const placa=new X.Mesh(new X.ExtrudeGeometry(pl,{depth:.12,bevelEnabled:false,curveSegments:40}),mat.neg);placa.rotation.y=Math.PI/2;placa.position.x=-.06+s*.12;anillo.add(to,placa);
 const tlt=id==='oc'?Math.min(.22,st.tilt*.07):0;anillo.rotation.z=tlt;pz(anillo,id,x,Y,0,p*1.1);
 const v=cil(.39,.1,M(tint,.04,.25,{transparent:true,opacity:.62}),48),v2=cil(.4,.03,M(tint,.08,.9,{transparent:true,opacity:.7}));v2.position.x=-s*.06;const gl=new X.Group();gl.add(v,v2);gl.rotation.z=tlt;pz(gl,id,x,Y,0,p*.55,0,0,.95);
 const kn=new X.Group();for(const[a,b]of[[.42,.42],[-.42,-.42]]){const k=cil(.09,.34,mat.oro,20);k.position.set(s*.32,a,b);kn.add(k)}pz(kn,'perilla',x,Y,0,p*1.75,0,0);
 const po=new X.Group(),c1=cil(.11,.66,mat.ace,24,'y'),b1=cil(.34,.1,mat.neg,32,'y');c1.position.y=.34;b1.position.y=.05;po.add(c1,b1);pz(po,id,x,0,0,p*1.1,0,.0);};
function arma(){
 G.traverse(o=>{if(o.geometry)o.geometry.dispose()});S.remove(G);G=new X.Group();S.add(G);pulsables=[];etiquetas.forEach(e=>e.el&&e.el.remove());etiquetas=[];
 const m=Fisica.MEDIOS[st.medio],D=1.9+st.L*.008,a=-D/2,b=D/2,lm=.7+st.l*.006,lamp=st.bomba==='lamp',cx=st.qsw?-.35:0;
 const tint={e633:0xffa070,e694:0xff6b81,e790:0xc98ae0,e1064:0x7fd0c0}[st.esp];
 if(st.hayHR)espejo('hr',a,-1,tint);if(st.hayOC)espejo('oc',b,1,tint);
 if(st.hayMedio){
  if(m.gas){const t=cil(.27,lm,mat.vid,40,'x',true);pz(t,'tubo',cx,Y,0,0,1.15,0,.5);
   const cap=cil(.075,lm+.1,M(0xffc4a8,.2,0,{transparent:true,opacity:.45,emissive:0xff5a2a,emissiveIntensity:st.hayBomba&&st.bomba==='desc'&&st.P>.3?.6+.06*st.P:0}),24);pz(cap,'medio',cx,Y,0,0,0,0,.5);
   const e=new X.Group();for(const q of[-1,1]){const r=cil(.31,.16,mat.ace,32);r.position.x=q*lm/2;const ca=cil(.05,.4,mat.rojo,16,'y');ca.position.set(q*lm/2,.4,0);e.add(r,ca)}pz(e,'elec',cx,Y,0,0,.55,.9,.75);
   for(const q of[-1,1]){const f=new X.Group(),p=cil(.08,.75,mat.ace,20,'y'),n=caj(.4,.12,.55,mat.neg);p.position.y=.38;n.position.y=.82;f.add(p,n);pz(f,'soporte',cx+q*lm*.28,0,0,0,0,0)}
  }else{const rb=cil(.17,lm,M(m.color,.08,.1,{transparent:true,opacity:.82,emissive:m.color,emissiveIntensity:res.f2>0?.25+.5*Math.min(1,Math.max(0,res.gan)):0}),40);pz(rb,'medio',cx,Y,0,0,0,0,.45);
   if(!lamp){const u=caj(lm*.86,.24,.62,mat.cob),d=caj(lm*.86,.24,.62,mat.cob);pz(u,'soporte',cx,Y+.3,0,0,.95,0,.4);pz(d,'soporte',cx,Y-.3,0,0,-.35,0);const f=new X.Group(),p=cil(.1,.72,mat.ace,24,'y'),ba=cil(.36,.1,mat.neg,32,'y');p.position.y=.36;ba.position.y=.05;f.add(p,ba);pz(f,'soporte',cx,0,0,0,0,0)}
   else{const f=new X.Group();for(const q of[-1,1]){const p=cil(.09,.6,mat.ace,20,'y');p.position.set(q*lm*.4,.3,0);f.add(p)}pz(f,'soporte',cx,0,0)}
  }}
 if(st.hayBomba){
  if(lamp){for(const q of[-1,1]){const g=new X.Group(),t=cil(.1,lm*1.05,M(0xf4f8ff,.1,0,{transparent:true,opacity:.75,emissive:0xdfeaff,emissiveIntensity:st.P>0?.3+st.P/18000:0}),24);g.add(t);for(const z of[-1,1]){const e=cil(.12,.14,mat.ace,20);e.position.x=z*lm*.55;g.add(e)}pz(g,'lamp',cx,Y,q*.38,0,0,q*.85,q>0?.4:0);
    const ref=new X.Mesh(new X.CylinderGeometry(.62,.62,lm*.95,40,1,true,q>0?0:Math.PI,Math.PI),new X.MeshStandardMaterial({color:0xe9d9a8,metalness:1,roughness:.22,side:2,transparent:true,opacity:.5}));ref.rotation.z=Math.PI/2;ref.rotation.x=0;ref.rotation.order='ZYX';const gr=new X.Group();gr.add(ref);gr.rotation.x=q>0?Math.PI/2*0:0;pz(gr,'refl',cx,Y,0,0,q*1.15,0,q>0?.75:0)}}
  else if(st.bomba==='desc'){const g=new X.Group(),f=caj(1.1,.6,.7,mat.gris),l=caj(.5,.2,.02,M(0x9ad7c5,.4,0,{emissive:0x4fae98,emissiveIntensity:.6}));f.position.y=.3;l.position.set(0,.36,.36);g.add(f,l);pz(g,'bomba',cx,0,-2,0,0,-.6,.9)}
  else{const g=new X.Group(),c={d808:0x8f2f3a,d940:0x6a3344,v532:0x2f8f4f}[st.bomba],q=caj(1,.62,.62,mat.gris),aa=caj(.12,.5,.5,M(c,.4,.2,{emissive:c,emissiveIntensity:st.P>0?.9:0}));aa.position.x=.53;g.add(q,aa);const p=cil(.1,.95,mat.ace,20,'y');p.position.y=-.78;g.add(p);for(let i=-2;i<3;i++){const al=caj(.07,.2,.6,mat.neg);al.position.set(i*.18,.4,0);g.add(al)}pz(g,'bomba',a-2.1,Y,0,-2.4,0,0,.8);
   const lg=new X.Group(),ln=new X.Mesh(new X.SphereGeometry(.3,32,20),mat.vid);ln.scale.x=.35;const an=new X.Mesh(new X.TorusGeometry(.31,.05,12,40),mat.neg);an.rotation.y=Math.PI/2;const lp=cil(.07,.95,mat.ace,20,'y');lp.position.y=-.78;lg.add(ln,an,lp);pz(lg,'lente',a-.95,Y,0,-1.9,0,0,.6);
   if(st.P>0){const co=new X.Mesh(new X.CylinderGeometry(.06,.2,.9,24,1,true),new X.MeshBasicMaterial({color:{d808:0xff3040,d940:0xb03050,v532:0x40ff70}[st.bomba],transparent:true,opacity:.22,blending:X.AdditiveBlending,depthWrite:false}));co.rotation.z=-Math.PI/2;co.position.set(a-.5,Y,0);co.userData.haz=1;G.add(co)}}}
 if(st.qsw){const g=new X.Group(),q=caj(.5,.55,.55,M(0x3f5d8a,.4,.4)),v=cil(.16,.54,mat.vid),c=cil(.04,.4,mat.oro,12,'y'),p=cil(.1,.95,mat.ace,20,'y');c.position.y=.45;p.position.y=-.75;g.add(q,v,c,p);pz(g,'qsw',(cx+lm/2+b)/2,Y,0,0,0,1.5,.7)}
 {const g=new X.Group(),d=cil(.5,.22,mat.neg,48),n=cil(.28,.03,mat.gris,40),p=cil(.1,.85,mat.ace,20,'y'),ba=cil(.36,.1,mat.neg,32,'y');n.position.x=-.12;p.position.y=-.75;ba.position.y=-1.2;g.add(d,n,p,ba);pz(g,'med',b+2.3,Y,0,2.2,0,0,.8)}
 haz(a,b);pon();
}
function color(l){return l>=750?0xff2a4a:l>680?0xff1a30:0xff3b20}
function haz(a,b){
 if(!res.lasea){hayFot=st.hayMedio&&st.hayBomba&&res.absorbe&&st.P>0?{esp:1,a,b}:null}else{
 const g=new X.Group();g.userData.haz=1;const col=color(res.lam),f=Math.max(.6,Math.min(1.5,res.w/280));
 for(const[r,o]of[[.022,.95],[.055,.35],[.11,.1]]){const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push(new X.Vector2(r*f*(.8+.6*u*u),a+(b+2.2-a)*u))}
  const m=new X.Mesh(new X.LatheGeometry(pts,20),new X.MeshBasicMaterial({color:r<.03?new X.Color(col).lerp(new X.Color(1,1,1),.45):col,transparent:true,opacity:o,blending:X.AdditiveBlending,depthWrite:false}));m.rotation.z=-Math.PI/2;m.position.set(0,Y,0);m.rotation.y=0;g.add(m)}
 const pt=new X.PointLight(col,1.4,3);pt.position.set(b+2,Y,0);g.add(pt);G.add(g);hayFot={esp:.35,a,b};}
}
// fotones
const NF=110,fp=new Float32Array(NF*3),fv=[];const fg=new X.BufferGeometry();fg.setAttribute('position',new X.BufferAttribute(fp,3));
const ftx=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.4,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return new X.CanvasTexture(c)})();
const fm=new X.PointsMaterial({size:.13,map:ftx,transparent:true,blending:X.AdditiveBlending,depthWrite:false,color:0xff6a5a}),fot=new X.Points(fg,fm);fot.frustumCulled=false;S.add(fot);
for(let i=0;i<NF;i++)fv.push({t:Math.random()*2,v:new X.Vector3(),eje:false,d:1});
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fotones(dt){fot.visible=!!hayFot&&ex<.15;if(!fot.visible)return;fm.color.set(color(res.lam));const lm=.35+st.l*.003,cx=st.qsw?-.35:0;
 for(let i=0;i<NF;i++){const f=fv[i];f.t-=dt;if(f.t<=0){f.eje=res.lasea&&Math.random()<.7;f.t=f.eje?2+Math.random():.5+Math.random()*.9;fp[i*3]=cx+(Math.random()-.5)*lm*2;fp[i*3+1]=Y;fp[i*3+2]=0;f.d=Math.random()<.5?-1:1;if(f.eje)f.v.set(f.d*4,0,0);else f.v.randomDirection().multiplyScalar(1.5)}
  fp[i*3]+=f.v.x*dt;fp[i*3+1]+=f.v.y*dt;fp[i*3+2]+=f.v.z*dt;
  if(f.eje){if(fp[i*3]<hayFot.a){fp[i*3]=hayFot.a;f.v.x=4}if(fp[i*3]>hayFot.b&&f.v.x>0&&fp[i*3]<hayFot.b+.2&&Math.random()<.8){fp[i*3]=hayFot.b;f.v.x=-4}if(fp[i*3]>hayFot.b+2.2)f.t=0}}
 fg.attributes.position.needsUpdate=true}
function pon(){for(const g of G.children){const u=g.userData;if(u.p)g.position.set(u.p[0]+u.d[0]*ex,u.p[1]+u.d[1]*ex,u.p[2]+u.d[2]*ex);else if(u.haz)g.visible=ex<.06}}
// etiquetas
const v3=new X.Vector3();
function etq(){const W=caja.clientWidth,h=caja.clientHeight,ya={};const usadas=[];for(const e of etiquetas){const ver=ex>.45||e.id===culpa||e.id===sel;if(!ver||ya[e.id]){if(e.el)e.el.hidden=true;continue}ya[e.id]=1;
  if(!e.el){e.el=document.createElement('button');e.el.className='etq';e.el.textContent=T.piezas[e.id][0];e.el.onclick=()=>ev.pieza(e.id);caja.appendChild(e.el)}
  v3.copy(e.g.position);v3.y+=e.dy;v3.project(cam);let x=(v3.x+1)/2*W,y=(1-v3.y)/2*h;const w=e.el.offsetWidth||90;x=Math.max(w/2+6,Math.min(W-w/2-6,x));for(let k=0;k<6;k++){const c=usadas.find(u=>Math.abs(u[0]-x)<(u[2]+w)/2+4&&Math.abs(u[1]-y)<28);if(!c)break;y=c[1]-29}
  y=Math.max(62,y);usadas.push([x,y,w]);e.el.hidden=v3.z>1;e.el.classList.toggle('mal',e.id===culpa);e.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`}}
// selección y arrastre del acoplador
const rc=new X.Raycaster(),mp=new X.Vector2(),pl=new X.Plane(new X.Vector3(0,0,1),0),hit=new X.Vector3();let dn=null;
const apunta=e=>{const r=cv.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);rc.setFromCamera(mp,cam);return rc.intersectObjects(pulsables)[0]};
cv.addEventListener('pointerdown',e=>{const i=apunta(e);dn={x:e.clientX,y:e.clientY,id:i&&i.object.userData.id,mov:false};if(dn.id==='oc'&&ex<.1){O.enabled=false;rc.ray.intersectPlane(pl,hit);dn.x0=hit.x;dn.L=st.L;try{cv.setPointerCapture(e.pointerId)}catch(_){}}},true);
cv.addEventListener('pointermove',e=>{if(!dn){const i=e.buttons?null:apunta(e);cv.style.cursor=i?(i.object.userData.id==='oc'&&ex<.1?'ew-resize':'pointer'):'grab';return}if(Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>4)dn.mov=true;if(dn.x0!=null&&dn.mov){apunta(e);if(rc.ray.intersectPlane(pl,hit))ev.L(dn.L+(hit.x-dn.x0)*2/.008)}});
addEventListener('pointerup',()=>{if(!dn)return;const d=dn;dn=null;O.enabled=true;if(!d.mov){if(d.id)ev.pieza(d.id)}else if(d.x0!=null)ev.finL()});
cv.addEventListener('pointercancel',()=>{dn=null;O.enabled=true});
// resalte
const orig=new Map();function resalta(t){for(const o of pulsables){const id=o.userData.id,c=id===culpa,s=id===sel;if(c||s){if(!orig.has(o)){orig.set(o,o.material);o.material=o.material.clone();o.material.emissive=new X.Color(c?0xff4a3a:0x7fd8c0)}o.material.emissiveIntensity=quieto?.35:.25+.2*Math.sin(t*5)}else if(orig.has(o)){o.material=orig.get(o);orig.delete(o)}}}
const ro=new ResizeObserver(()=>{const w=caja.clientWidth,h=caja.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();encuadra()});
function encuadra(){if(!st)return;const D=1.9+st.L*.008,ancho=D+5.6+ex*4.6,d=Math.max(7,ancho/(2*Math.tan(cam.fov*Math.PI/360)*cam.aspect)*1.2);const dir=cam.position.clone().sub(O.target).normalize();cam.position.copy(O.target).addScaledVector(dir,Math.min(25,d));S.fog.near=d+6;S.fog.far=d+24}
let t0=performance.now();(function ciclo(t){requestAnimationFrame(ciclo);const dt=Math.min(.05,((t||t0)-t0)/1000);t0=t||t0;if(!st)return;if(Math.abs(exT-ex)>.002){ex+=(exT-ex)*(quieto?1:Math.min(1,dt*6));pon();encuadra()}else if(ex!==exT){ex=exT;pon()}O.update();if(!quieto)fotones(dt);resalta((t||0)/1000);R.render(S,cam);etq()})();
return{pinta(s,r,c){const dL=!st||st.L!==s.L;st={...s};res=r;culpa=c;orig.clear();arma();if(dL&&!dn)encuadra()},abre(v){exT=v},abierto:()=>exT,sel(i){sel=i},inicia(){ro.observe(caja)}};
};
