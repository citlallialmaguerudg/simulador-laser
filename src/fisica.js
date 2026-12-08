/* Motor físico. Unidades internas: cm, s, W, J. Sin dependencias ni textos.
   Modelo: estado estacionario, haz gaussiano TEM00 (bombeo longitudinal) o multimodo (lámpara).
   Las distancias de la interfaz están en mm; tilt en mrad; spot en µm. */
(function(root){
const H=6.626e-34,C=2.998e10;
const D=root.DATOS,MEDIOS=D.medios,BOMBEOS=D.bombeos,ESPEJOS=D.espejos,REF={};for(const k in MEDIOS)REF[k]=MEDIOS[k].ref;
function calc(s){
 if(MEDIOS[s.medio].diodo)return calcDiodo(s);
 const m=MEDIOS[s.medio],b=BOMBEOS[s.bomba],bmax=s.bomba==='desc'&&m.Imax?m.Imax:b.max,fib=!!m.fibra,liq=!!m.liquido,lcm=m.lam*1e-7,L=s.L/10,l=s.l/10,hnuL=H*C/lcm;
 const Le=fib?l*m.n:L-l*(1-1/m.n),Lopt=fib?l*m.n:L+l*(m.n-1), lampara=s.bomba==='lamp', ap=m.ap||(m.gas?.07:.15), wp=fib?m.w:lampara?.15:m.gas?.05:s.hayLente===false?Math.max(.12,s.spot*1e-4):s.spot*1e-4;
 const zc=m.gas||liq?Le/2:Math.min(1.5+l/2,Le/2), R1=s.R1/10,R2=s.R2/10, k1=R1?1/R1:0,k2=R2?1/R2:0;
 const bombea=s.hayBomba&&s.hayMedio;
 const absorbe=m.gas?s.bomba==='desc':s.bomba==='desc'||s.bomba==='corr'?false:lampara?m.lamp>0:!!m.abs[s.bomba];
 const etaAbs=m.gas||s.bomba==='desc'||s.bomba==='corr'?0:lampara?m.lamp:1-Math.exp(-(m.abs[s.bomba]||0)*l);
 const hnuP=b.lam?H*C/(b.lam*1e-7):1;
 // lente térmica (solo bombeo óptico continuo): f = π K wp² / (P_calor · dn/dT), calor = defecto cuántico
 const optico=!m.gas&&!fib&&!lampara&&s.bomba!=='desc'&&s.bomba!=='corr'&&bombea&&s.termica!==false&&!!m.K;
 const fT=P=>{if(!optico)return Infinity;const Ph=P*etaAbs*(1-b.lam/m.lam);if(!(Ph>0))return Infinity;const f=Math.PI*m.K*wp*wp/(Ph*m.dndT);return Math.sign(f)*Math.max(Math.abs(f),2*l)};
 const mul=(X,Y)=>[X[0]*Y[0]+X[1]*Y[2],X[0]*Y[1]+X[1]*Y[3],X[2]*Y[0]+X[3]*Y[2],X[2]*Y[1]+X[3]*Y[3]];
 const ok=m.lam>=ESPEJOS[s.esp][0]&&m.lam<=ESPEJOS[s.esp][1];
 const RH=!s.hayHR?1e-3:ok?.998:.04, RO=!s.hayOC?1e-3:ok?s.Roc/100:.04;
 const clip=(a,x)=>-Math.log(1-Math.min(.6,Math.exp(-2*a*a/(x*x))));
 const cache=new Map();
 const at=P=>{if(cache.has(P))return cache.get(P);
  const f=fT(P),fi=isFinite(f)?1/f:0,d1=zc,d2=Le-zc,Ls=d1+d2-d1*d2*fi,g1=1-d2*fi-Ls*k1,g2=1-d1*fi-Ls*k2,G=g1*g2,estable=G>0&&G<1;
  const el=[[0,[1,0,-2*k1,1]],[zc,[1,0,-fi,1]],[Le,[1,0,-2*k2,1]]];
  const W=z=>{let M=[1,0,0,1],p=z;const go=(q,E)=>{M=mul(E,mul([1,Math.abs(q-p),0,1],M));p=q};
   for(const[q,E]of el)if(q>z)go(q,E);for(const[q,E]of el.slice().reverse())if(q<Le)go(q,E);for(const[q,E]of el)if(q>0&&q<z)go(q,E);
   M=mul([1,Math.abs(z-p),0,1],M);const mm=(M[0]+M[3])/2;return Math.sqrt(lcm*Math.abs(M[1])/(Math.PI*Math.sqrt(Math.max(1e-12,1-mm*mm))))};
  let w,wEnd,w2,unst=0;
  if(fib){w=wEnd=w2=m.w}else if(estable){w=W(zc+1e-7);wEnd=Math.max(W(Math.max(1e-6,zc-l/2)),W(Math.min(Le-1e-6,zc+l/2)));w2=Math.max(W(1e-6),W(Le-1e-6));}
  else{w=wEnd=w2=ap;const t=Math.abs(2*G-1),M=t+Math.sqrt(Math.max(0,t*t-1));unst=2*Math.log(M);}
  const wReal=w; w=lampara?.15:Math.min(w,ap);const est=fib||estable;
  const pd={util:-Math.log(RO),hr:-Math.log(RH),int:-2*Math.log(1-s.perd/200),
   dif:fib?0:estable?(lampara?0:2*clip(ap,wEnd))+clip(.6,w2):unst+(Math.abs(unst)<.02?.03:0),qsw:s.qsw?.04:s.ml?.02:0,trip:liq&&!s.flujo?3:0};
  const delta=pd.util+pd.hr+pd.int+pd.dif+pd.qsw+pd.trip;
  const th=fib?0:s.tilt*1e-3,dx=th*Le/Math.max(.02,Math.abs(1-G)),tras=Math.exp(-2*dx*dx/(w*w+wp*wp)),A=fib?Math.PI*w*w:Math.PI*(w*w+wp*wp)/2;
  // ganancia de ida y vuelta, pequeña señal (nepers)
  let gan=0,f2=0;
  if(bombea){if(m.gas){if(s.bomba==='desc'){const u=P/m.Iopt;gan=2*m.gmax*l*(m.ion?u*u:u*Math.exp(1-u))*tras}}
   else if(s.bomba==='desc')gan=-2*m.sa*m.N*l;
   else{const x=P*etaAbs*m.tau/(hnuP*m.N*A*l);f2=x/(1+x);if(m.fcap&&m.fcap[s.bomba])f2=Math.min(f2,m.fcap[s.bomba]);const g=(m.se*f2-m.sa*(1-f2))*m.N;gan=2*g*l*(g>0?tras:1)}}
  let out=0,fth=null;if(gan>delta){if(m.gas)out=.5*Math.PI*w*w*m.Isat*pd.util*(gan/delta-1);
   else{const N2=(delta/(2*l*tras)+m.sa*m.N)/(m.se+m.sa),fr=N2/m.N;fth=fr;if(fr<1){const exc=P*etaAbs*(1-fr)-N2*hnuP*A*l/m.tau,ov=fib?1:lampara?.7:w*w*(w*w+2*wp*wp)/((w*w+wp*wp)**2);out=Math.max(0,exc)*(hnuL/hnuP)*(pd.util/delta)*ov*tras}}}
  const o={fth,f,g1,g2,G,estable:est,w,wReal,wEnd,pd,delta,dx,tras,A,gan,f2,out};cache.set(P,o);return o};
 const curva=[];let umbral=null;const nP=80;
 for(let i=0;i<=nP;i++){const P=bmax*i/nP;curva.push([P,at(P).out]);}
 const sube=P=>at(P).gan>at(P).delta;
 const i0=curva.findIndex(c=>sube(c[0]));
 if(i0>=0){let lo=i0>0?curva[i0-1][0]:0,hi=curva[i0][0];for(let k=0;k<40;k++){const c=(lo+hi)/2;if(sube(c))hi=c;else lo=c;}umbral=hi;}
 const c=at(s.P),lasea=c.gan>c.delta;
 let q=null;const qNo=s.qsw&&lasea&&!m.gas&&m.tau<5e-5; if(s.qsw&&lasea&&!m.gas&&!qNo){const r=c.gan/c.delta;let y=.5;
  if(r>1.0001){let lo=1e-12,hi=1/r;for(let k=0;k<200;k++){const mid=(lo+hi)/2;if((1-mid)+Math.log(mid)/r>0)hi=mid;else lo=mid;}y=hi;
   const eta=1-y,gamma=m.niveles===3?2:m.niveles==='q3'?1+m.sa/m.se:1,E=hnuL*c.A/(2*m.se*gamma)*c.pd.util*Math.log(1/y),tc=2*Lopt/(C*c.delta),tp=tc*r*eta/(r-1-Math.log(r));q={E,tp,pico:E/tp,r};}}
 // amarre de modos: pulsos limitados por el ancho de banda de ganancia (gaussiano, Δν·τ = 0.44)
 let ml=null;if(s.ml&&lasea){const dnu=C*(m.banda*1e-7)/(lcm*lcm),frep=C/(2*Lopt),tp=.44/dnu,modos=dnu/frep;ml={tp,frep,modos,pico:modos>=3?c.out/(frep*tp):0,ok:modos>=3}}
 const shg=duplica(s,m.lam,c.out,q?q.pico:ml&&ml.ok?ml.pico:c.out,lasea);
 return{ml,shg,lam:m.lam,g1:c.g1,g2:c.g2,G:c.G,estable:c.estable,w:c.wReal*1e4,ok,pd:c.pd,delta:c.delta,dx:c.dx*1e4,tras:c.tras,etaAbs,absorbe,gan:c.gan,f2:c.f2,lasea,Pout:c.out,umbral,curva,q,hnuL,
  fT:c.f*10,termico:optico,dnu:C/(2*Lopt),Le,Lopt,verificado:m.verificado,max:bmax,fibra:fib,triplete:liq&&!s.flujo,qNo,tau:m.tau,f2th:c.fth,ion:!!m.ion};
}

// Duplicación de frecuencia: eficiencia P/(P+Psat) con la potencia pico (Psat supuesto del modelo, 1 kW).
function duplica(s,lam,Pmed,Ppico,lasea){if(!s.shg||!lasea)return null;const eta=.6*Ppico/(Ppico+1e3);return{lam:Math.round(lam/2),eta,P:Pmed*eta}}
// Diodo láser: ganancia modal logarítmica Γg = Γg0·ln(J/Jtr), con Jtr(T) = Jtr·exp((T−25)/T0).
// s.l = longitud del chip (mm), s.spot = ancho de franja (µm), s.Roc = cara frontal (%), s.Rb = cara trasera (%), s.perd = pérdidas internas (1/cm), s.P = corriente (A), s.T = temperatura (°C).
function calcDiodo(s){
 const m=MEDIOS[s.medio],q=1.602e-19,Lc=s.l/10,Ar=Lc*s.spot*1e-4,lam=m.lam+(m.dl||.3)*(s.T-25),hnu=H*C/(lam*1e-7),bmax=m.Imax;
 const Jtr=m.Jtr*Math.exp((s.T-25)/m.T0),Rf=s.hayOC?s.Roc/100:.32,Rb=s.hayHR?s.Rb/100:.32;
 const pd={util:-Math.log(Rf),hr:-Math.log(Rb),int:2*s.perd*Lc,dif:0,qsw:0,trip:0},delta=pd.util+pd.hr+pd.int;
 const bombea=s.hayMedio&&s.hayBomba&&s.bomba==='corr';
 const gan=I=>{if(!bombea||I<=0)return-2*Lc*m.Gg0*3;const J=I/Ar;return 2*Lc*m.Gg0*Math.max(-3,Math.log(J/Jtr))};
 const Ith=Jtr*Math.exp(delta/(2*Lc*m.Gg0))*Ar,Rf_=Math.exp(-pd.util),Rb_=Math.exp(-pd.hr),fr_=(1-Rf_)/((1-Rf_)+Math.sqrt(Rf_/Rb_)*(1-Rb_)),eta=m.etai*((pd.util+pd.hr)/delta)*fr_;
 const out=I=>bombea&&I>Ith?eta*(hnu/q)*(I-Ith):0;
 const curva=[];for(let i=0;i<=80;i++){const I=bmax*i/80;curva.push([I,out(I)])}
 const g=gan(s.P),lasea=bombea&&s.P>Ith;
 return{lam:Math.round(lam),g1:.5,g2:.5,G:.25,estable:true,w:s.spot,ok:true,pd,delta,dx:0,tras:1,etaAbs:0,absorbe:s.bomba==='corr',gan:g,f2:0,lasea,Pout:out(s.P),
  umbral:bombea&&Ith<=bmax?Ith:null,curva,q:null,hnuL:hnu,fT:Infinity,termico:false,dnu:C/(2*(m.ng||m.n)*Lc),Le:m.n*Lc,verificado:m.verificado,max:bmax,diodo:true,Jtr,eta,Ith};
}
// Qué cambios mínimos, hacia la configuración de referencia del medio, devuelven la emisión.
const CLAVES=['hayMedio','hayBomba','hayHR','hayOC','hayLente','bomba','esp','flujo','T','Rb','tilt','R2','R1','L','P','Roc','perd','qsw','l','spot','termica','ml','shg'];
function arreglos(s){
 if(calc(s).lasea)return[];const r=REF[s.medio];
 const dif=CLAVES.filter(k=>s[k]!==r[k]);
 const uno=dif.filter(k=>calc(aplica(s,[k])).lasea); if(uno.length)return uno.map(k=>[k]);
 let set=dif.slice(); const ap=ks=>aplica(s,ks); // quita lo que no haga falta
 for(const k of CLAVES.slice().reverse()){const t=set.filter(j=>j!==k);if(t.length<set.length&&calc(ap(t)).lasea)set=t;}
 return[set];
}
function aplica(s,ks){const r=REF[s.medio],n={...s};for(const k of ks){n[k]=r[k];if(k==='bomba')n.P=r.P;}if(n.L<n.l+40)n.L=n.l+40;return n;}
const F={MEDIOS,BOMBEOS,ESPEJOS,REF,calc,arreglos,aplica};
if(typeof module!=='undefined')module.exports=F;else root.Fisica=F;
})(typeof window!=='undefined'?window:globalThis);
