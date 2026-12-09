(function(){
const U=T.ui,F=Fisica,$=i=>document.getElementById(i),n=x=>{if(!isFinite(x))return'∞';const a=Math.abs(x);return x.toLocaleString(T.num,a===0?{}:a>=100?{maximumFractionDigits:0}:a>=10?{maximumFractionDigits:1}:a>=.01?{maximumFractionDigits:2}:{maximumSignificantDigits:2})};
const uW=p=>p>=1e6?n(p/1e6)+' MW':p>=1e3?n(p/1e3)+' kW':p>=1?n(p)+' W':p>=1e-3?n(p*1e3)+' mW':p>0?n(p*1e6)+' µW':'0 W';
const uT=t=>t<1e-12?n(t*1e15)+' fs':t<1e-9?n(t*1e12)+' ps':n(t*1e9)+' ns';
const uJ=e=>e>=1?n(e)+' J':e>=1e-3?n(e*1e3)+' mJ':n(e*1e6)+' µJ';
let s={...F.REF.ndyag},r=F.calc(s),ant=null,hist=[],reto=null,gesto=null;
const E=Escena($('cv'),$('escena'),{pieza:mostrarPieza,L:v=>{if(!gesto)gesto={...s};cambia('L',Math.round(v/5)*5,true)},finL:()=>{gesto=null}});
// ---------- controles
const sel=(k,o)=>`<label class="c"><span>${T.ctl[k]}</span><select id="k_${k}">${Object.entries(o).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const rng=(k,a,b,p)=>`<label class="c" id="w_${k}"><span><span id="t_${k}">${T.ctl[k]}</span><output id="o_${k}"></output></span><input type="range" id="k_${k}" min="${a}" max="${b}" step="${p}"></label>`;
const curv={0:T.plano,100:'100 mm',200:'200 mm',500:'500 mm',1000:'1000 mm'};
$('g_medio').innerHTML=sel('medio',T.medios)+rng('l',1,100,1)+`<label class="chk" id="w_flujo"><input type="checkbox" id="k_flujo"> ${T.ctl.flujo}</label>`+rng('T',0,150,1)+sel('Rb',{32:'32 % (cortada)',95:'95 % (recubierta)'});
$('g_bomba').innerHTML=sel('bomba',T.bombeos)+rng('P',0,20,.1)+rng('spot',30,500,10);
$('g_cav').innerHTML=rng('L',50,1000,5)+sel('R1',curv)+sel('R2',curv)+rng('tilt',0,3,.05)+`<label class="chk"><input type="checkbox" id="k_termica"> ${T.ctl.termica}</label>`;
$('g_esp').innerHTML=sel('esp',T.espejos)+rng('Roc',4,99.8,.2)+rng('perd',0,25,.5)+sel('modo',T.modos)+`<label class="chk"><input type="checkbox" id="k_shg"> ${T.ctl.shg}</label>`;
$('g_piezas').innerHTML=['hayMedio','hayBomba','hayHR','hayOC'].map(k=>`<label class="chk"><input type="checkbox" id="k_${k}"> ${T.ctl[k]}</label>`).join('');
const txt=['medio','bomba','esp','modo'],num=['l','P','spot','L','R1','R2','tilt','Roc','perd','T','Rb'],bool=['shg','termica','flujo','hayMedio','hayBomba','hayHR','hayOC'];
for(const k of[...txt,...num,...bool]){const el=$('k_'+k),es=el.type==='range';el.addEventListener(es?'input':'change',()=>{if(es&&!gesto)gesto={...s};cambia(k,bool.includes(k)?el.checked:num.includes(k)?+el.value:el.value,es)});if(es)el.addEventListener('change',()=>{gesto=null})}
function cambia(k,v,arr){const a=arr&&gesto?gesto:{...s};if(!arr||gesto&&hist[hist.length-1]!==gesto)hist.push(a);
 const x={...s,[k]:v};if(k==='modo'){x.qsw=v==='qsw';x.ml=v==='ml';delete x.modo}
 if(k==='medio'&&F.MEDIOS[s.medio].plataforma!==F.MEDIOS[v].plataforma){Object.assign(x,F.REF[v])}
 else if(k==='medio'&&(x.bomba==='desc'||x.bomba==='corr')){x.P=F.REF[v].P;if(F.MEDIOS[v].diodo)Object.assign(x,{l:F.REF[v].l,spot:F.REF[v].spot,perd:F.REF[v].perd})}
 if(k==='bomba'){const M=F.MEDIOS[x.medio];x.P=x.bomba===F.REF[x.medio].bomba?F.REF[x.medio].P:((v==='desc'||v==='corr')&&M.Imax?M.Imax:F.BOMBEOS[v].max)/2}
 lim(x);fija(x,a,k)}
const RANGO={solido:[1,100,1],tubo:[100,1000,10],fibra:[500,30000,100],colorante:[.1,2,.05],diodo:[.2,3,.05]};
function lim(x){const m=F.MEDIOS[x.medio],[mi,ma]=RANGO[m.plataforma];x.l=Math.min(ma,Math.max(mi,x.l));if(m.fibra)x.L=x.l;else if(!m.diodo)x.L=Math.min(m.gas?2000:1000,Math.max(x.L,x.l+(m.liquido?20:40),50))}
function fija(x,a,k){const ca=F.calc(a);s=x;r=F.calc(s);ant={a,ca,k};pinta()}
// ---------- pintado
let pend=false;function pinta(){if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;pinta2()})}
function pinta2(){if(ficha)return;
 const M=F.MEDIOS[s.medio],pl=M.plataforma,gas=!!M.gas,dio=!!M.diodo,fib=!!M.fibra,liq=!!M.liquido,mx=r.max;
 const kP=$('k_P');kP.max=mx;kP.step=mx/200;$('t_P').textContent=dio?T.ctl.Pdiodo:s.bomba==='desc'?T.ctl.Pgas:s.bomba==='lamp'?T.ctl.Plamp:T.ctl.P;
 const[mi,ma,st]=RANGO[pl];$('k_l').min=mi;$('k_l').max=ma;$('k_l').step=st;$('k_L').max=gas?2000:1000;$('k_L').min=Math.max(50,Math.ceil((s.l+40)/5)*5);
 $('t_l').textContent=dio?T.ctl.ldiodo:fib?T.ctl.lfibra:liq?T.ctl.lchorro:gas?T.ctl.ltubo:T.ctl.l;$('t_spot').textContent=dio?T.ctl.spotdiodo:T.ctl.spot;$('t_Roc').textContent=dio?T.ctl.Rocdiodo:fib?T.ctl.Rocfibra:T.ctl.Roc;$('t_perd').textContent=dio?T.ctl.perddiodo:T.ctl.perd;
 $('k_spot').min=dio?2:liq?5:30;$('k_spot').max=dio?200:liq?100:500;$('k_spot').step=dio?1:5;
 const oc=(id,v)=>{const e=$(id);(e.closest('label')||e).hidden=v};
 oc('w_spot',!(dio||liq||(!gas&&!fib&&s.bomba!=='lamp'&&s.bomba!=='desc')));oc('k_esp',dio||fib);oc('k_R1',dio||fib);oc('k_R2',dio||fib);oc('w_tilt',dio||fib);oc('w_L',dio||fib);
 oc('k_modo',dio||gas&&s.medio!=='co2');oc('k_shg',dio||M.lam>3000);oc('k_termica',dio||fib||liq||gas);oc('w_flujo',!liq);oc('w_T',!dio);oc('k_Rb',!dio);
 for(const f of document.querySelectorAll('aside fieldset'))f.hidden=![...f.querySelectorAll('label')].some(e=>!e.hidden);
 $('k_medio').innerHTML=Object.keys(F.MEDIOS).filter(k=>F.MEDIOS[k].plataforma===pl).map(k=>`<option value="${k}">${T.medios[k]}</option>`).join('');
 for(const k of[...txt,...num])if(k!=='modo')$('k_'+k).value=s[k];$('k_modo').value=s.qsw?'qsw':s.ml?'ml':'cw';for(const k of bool)$('k_'+k).checked=s[k];
 const o={T:n(s.T)+' °C',l:fib?n(s.l/1000)+' m':n(s.l)+' mm',P:T.pot(s.P,s,n),spot:n(s.spot)+' µm',L:n(s.L)+' mm',tilt:n(s.tilt)+' mrad',Roc:n(s.Roc)+' %',perd:dio?n(s.perd)+' /cm':n(s.perd)+' %'};for(const k in o)$('o_'+k).textContent=o[k];
 document.querySelectorAll('[data-p]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.p===pl));$('f_est').closest('section').hidden=dio||fib;
 const c=r.lasea?null:T.causa(s,r,n);E.pinta(s,r,c&&c.z);
 const pulso=s.bomba==='lamp';
 $('estado').className=r.lasea?'si':'no';$('estado').textContent=r.lasea?U.lasea:U.noLasea;if(modo==='armar'&&faltan().length){$('estado').className='';$('estado').textContent=U.faltan}
 $('salida').textContent=!r.lasea?'':(r.q?`${uJ(r.q.E)} ${U.en} ${n(r.q.tp*1e9)} ns`:r.ml&&r.ml.ok?`${uW(r.Pout)} · ${U.pulsos} ${uT(r.ml.tp)}`:uW(r.Pout)+(pulso?' '+U.pico:''))+(r.shg?` → ${uW(r.shg.P)} ${U.en} ${r.shg.lam} nm`:'');
 $('lamda').textContent=r.lasea?`${r.lam} nm${r.lam>700?', '+U.ir:''}`:'';
 $('undo').disabled=!hist.length;
 explica(c);usos();datos();figuras();fuentes();
}
// Tarjeta «¿Dónde se usa?»: solo con el láser encendido (en el modo armar, cuando ya están todas las piezas)
function usos(){const e=$('usos'),u=((T.usos||{})[s.medio])||(TEXTOS.es.usos||{})[s.medio],ve=r.lasea&&!!u&&!(modo==='armar'&&faltan().length);e.hidden=!ve;if(ve)e.innerHTML=`<h3>${U.usos} <span>${T.medios[s.medio]}</span></h3><ul>${u.map(x=>`<li>${x}</li>`).join('')}</ul>`}
function explica(c){let h='';
 if(reto&&!reto.resp){h=`<h2>${U.quePasara}</h2><p>${reto.q}</p><div class="fila"><button class="b" data-r="1">${U.si}</button><button class="b" data-r="0">${U.no}</button><button class="b sec" data-r="x">${U.salir}</button></div>`;$('exp').innerHTML=h;$('exp').querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>responde(x.dataset.r));return}
 if(reto&&reto.resp!=null){const ac=reto.resp===r.lasea;h+=`<p class="veredicto">${ac?U.acerto:U.fallo} ${r.lasea?U.siguio:U.apago}</p>`}
 if(c)h+=`<h2>${c.t}</h2><p>${c.p}</p>`;else h+=`<h2>${ant&&!ant.ca.lasea?U.volvio:U.supera}</h2><p>${r.q?U.qsw(n(r.q.r),uW(r.q.pico)):U.amplifica(n(r.gan/r.delta))}</p>`;
 if(r.qNo)h+=`<p class="veredicto" style="color:#e9c46a">${U.qNo(uT(r.tau))}</p>`;
 if(r.ml&&!r.ml.ok)h+=`<p class="veredicto" style="color:#e9c46a">${U.mlNo(n(r.ml.modos))}</p>`;else if(r.ml)h+=`<p>${U.mlSi(n(r.ml.modos),uT(r.ml.tp),n(r.ml.frep/1e6))}</p>`;if(r.shg)h+=`<p>${U.shgTxt(n(r.shg.eta*100),r.shg.lam)}</p>`;
 if(modo==='armar'){const f=faltan();if(f.length){$('exp').innerHTML=(ant?'':`<p>${U.pasoInicio}</p>`)+`<h2>${U.faltan}</h2><p>${U.faltanP(f.join(', '))}</p>`;return}if(r.lasea&&!yaEncendido){yaEncendido=true;const d=$('destello');d.classList.remove('on');void d.offsetWidth;d.classList.add('on');h=`<h2>${U.encendido}</h2><p>${U.encendidoP}</p><p>${U.amplifica(n(r.gan/r.delta))}</p>`}if(r.lasea)h+=`<div class="fila"><button class="b" id="altaller">${U.alTaller}</button></div>`}
 if(!ant&&!c&&modo!=='armar')h+=`<p>${U.inicio}</p>`;
 if(ant&&!(modo==='armar'&&/^hay/.test(ant.k)))h+=`<p class="cambio"><b>${T.ctl[ant.k]||U.cambio}:</b> ${T.efecto(ant.k,ant.a,s,ant.ca,r,n)}</p>`;
 if(c){const fx=F.arreglos(s);if(fx.length){h+=`<p class="sub">${fx[0].length>1?U.todo:fx.length>1?U.cualquiera:U.esto}</p><div class="fila">`;
  if(fx[0].length>1)h+=`<ul>${fx[0].map(k=>`<li>${T.fix[k]}</li>`).join('')}</ul><button class="b" data-f="${fx[0].join()}">${U.corregirTodo}</button>`;else h+=fx.slice(0,4).map(k=>`<button class="b" data-f="${k[0]}">${T.fix[k[0]]}</button>`).join('');h+='</div>'}}
 $('exp').innerHTML=h;const at=$('altaller');if(at)at.onclick=()=>ponModo('armados');$('exp').querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{const a={...s},ks=x.dataset.f.split(',');hist.push(a);reto=null;const y=F.aplica(s,ks);lim(y);fija(y,a,ks[0])});
}
function datos(){const p=ant?ant.ca:null,q=ant?ant.a:s,f=(t,a,b)=>`<tr><th scope="row">${t}</th><td>${p?a:''}</td><td class="${p&&a!==b?'dif':''}">${b}</td></tr>`;
 const Um=(c,e)=>c.umbral===null?U.inalcanzable:T.pot(c.umbral,e,n),S=c=>c.q?uW(c.q.pico)+' '+U.pico:uW(c.Pout),FT=c=>c.termico&&isFinite(c.fT)?n(c.fT)+' mm':U.sinLente;
 $('datos').innerHTML=`<thead><tr><th></th><th>${p?U.antes:''}</th><th>${U.ahora}</th></tr></thead><tbody>`+f(U.dSalida,p&&S(p),S(r))+f(U.dLam,p&&p.lam+' nm',r.lam+' nm')+f(U.dUmbral,p&&Um(p,q),Um(r,s))+f(U.dGan,p&&pc(p.gan),pc(r.gan))+f(U.dPerd,p&&pc(1-Math.exp(-p.delta),1),pc(1-Math.exp(-r.delta),1))+f(U.dRadio,p&&(p.estable?n(p.w)+' µm':'—'),r.estable?n(r.w)+' µm':'—')+f(U.dEst,p&&n(p.G),n(r.G))+f(U.dModos,p&&n(p.dnu/1e6)+' MHz',n(r.dnu/1e6)+' MHz')+f(U.dTerm,p&&FT(p),FT(r))+(r.ml||p&&p.ml?f(U.dPulso,p&&(p.ml&&p.ml.ok?uT(p.ml.tp):'—'),r.ml&&r.ml.ok?uT(r.ml.tp):'—'):'')+(r.shg||p&&p.shg?f(U.dShg,p&&(p.shg?uW(p.shg.P):'—'),r.shg?uW(r.shg.P):'—'):'')+'</tbody>';}
function pc(x,l){return l?n(x*100)+' %':x>13.8?'> 60 dB':x>2.3?'+'+n(4.343*x)+' dB':(x<0?'−':'+')+n(Math.abs(Math.exp(x)-1)*100)+' %'}
// ---------- figuras
function figuras(){
 const mx=Math.max(r.gan,r.delta,.02)*1.05,w=x=>Math.max(0,x/mx*100);const N={util:[U.pUtil,'#e9c46a'],hr:[U.pHr,'#8fa3ad'],int:[U.pInt,'#b08968'],dif:[U.pDif,'#e76f51'],qsw:[U.pQsw,'#6d8fc7']};
 const vis=Object.keys(N).filter(k=>r.pd[k]>r.delta*.015);
 $('bal').innerHTML=`<div class="bl"><span>${U.gana}</span><div class="bar" style="position:relative"><i style="width:${w(r.gan)}%;background:#8fd6c0;opacity:${r.lasea?.45:1}"></i>${r.lasea?`<b style="position:absolute;left:${w(r.delta)}%;top:-3px;bottom:-3px;width:3px;background:#fff"></b>`:''}</div></div><div class="bl"><span>${U.pierde}</span><div class="bar">${vis.map(k=>`<i style="width:${w(r.pd[k])}%;background:${N[k][1]}"></i>`).join('')}</div></div>${r.lasea?`<p class="ley">${U.satura}</p>`:''}<p class="ley">${vis.map(k=>`<span><i style="background:${N[k][1]}"></i>${N[k][0]}</span>`).join('')}</p>`;
 curva();estab();niveles()}
const svg=(id,f)=>{const e=$(id),W=e.clientWidth||300,h=e.clientHeight||190;e.setAttribute('viewBox',`0 0 ${W} ${h}`);e.innerHTML=f(W,h)};
function curva(){svg('f_curva',(W,h)=>{const b={max:r.max},mx=Math.max(...r.curva.map(c=>c[1]),1e-12),x=p=>14+(W-28)*p/b.max,y=v=>h-30-(h-62)*v/mx;
 const hay=mx>1e-9;return`<line x1="14" x2="${W-14}" y1="${h-30}" y2="${h-30}" class="eje"/><text x="14" y="${h-10}">0</text><text x="${W-14}" y="${h-10}" text-anchor="end">${T.pot(b.max,s,n)}</text>`+(hay?`<polyline points="${r.curva.map(c=>x(c[0])+','+y(c[1])).join(' ')}" class="lin"/><text x="14" y="18">${U.maximo} ${uW(mx)}</text>`:`<text x="${W/2}" y="${h/2}" text-anchor="middle">${U.nunca}</text>`)+(r.umbral!=null&&hay?`<line x1="${x(r.umbral)}" x2="${x(r.umbral)}" y1="${h-36}" y2="${h-24}" class="um"/><text x="${Math.min(W-60,Math.max(60,x(r.umbral)))}" y="${h-10}" text-anchor="middle">${U.umbral}</text>`:'')+`<circle cx="${x(s.P)}" cy="${y(Math.min(mx,hay?r.Pout:0))}" r="6" class="pt"/>`})}
function estab(){svg('f_est',(W,h)=>{const R=2.2,k=Math.min(W-30,h-20)/2/R,X=g=>W/2+Math.max(-R,Math.min(R,g))*k,Y=g=>h/2-Math.max(-R,Math.min(R,g))*k;let p='';for(const q of[1,-1]){const a=[];for(let i=0;i<=60;i++){const g=R*i/60;a.push(X(q*g)+','+Y(q*Math.min(R,g?1/g:R)))}p+=`<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(q*R)} ${a.join(' ')} ${X(q*R)},${Y(0)}" class="zona"/>`}
 return p+`<line x1="${X(-R)}" x2="${X(R)}" y1="${Y(0)}" y2="${Y(0)}" class="eje"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(-R)}" y2="${Y(R)}" class="eje"/><text x="${X(R)}" y="${Y(0)+18}" text-anchor="end">g₁</text><text x="${X(0)-8}" y="${Y(R)+12}" text-anchor="end">g₂</text><text x="${X(R)+6}" y="${Y(R)+12}" text-anchor="start"></text><circle cx="${X(r.g1)}" cy="${Y(r.g2)}" r="7" class="${r.estable?'pt':'pt mal'}"/>`})}
function niveles(){svg('f_niv',(W,h)=>{if(F.MEDIOS[s.medio].diodo)return bandas(W,h);const m=F.MEDIOS[s.medio],tres=m.niveles===3,q3=m.niveles==='q3',A=h-26,y={b:A,l:tres?A:q3?A-9:A-42,s:56,p:24},x1=20,x2=W*.62,on=s.hayBomba&&s.hayMedio&&r.absorbe&&s.P>0;
 const l=(yy,a,b,c='niv')=>`<line x1="${a}" x2="${b}" y1="${yy}" y2="${yy}" class="${c}"/>`,fl=(x,a,b,c)=>`<path d="M${x} ${a}V${b+(a<b?-8:8)}" class="fl ${c}"/><path d="M${x-5} ${b+(a<b?-9:9)}L${x} ${b}L${x+5} ${b+(a<b?-9:9)}z" class="fp ${c}"/>`;
 const cx=x2-20;let k='';const nd=on?m.gas?6:Math.max(1,Math.round(10*Math.sqrt(Math.min(1,Math.max(0,r.lasea&&r.f2th!=null?Math.min(r.f2,r.f2th):r.f2))))):0;for(let i=0;i<nd;i++)k+=`<circle cx="${W*.36+i*13}" cy="${y.s-7}" r="4.5" class="at"/>`;
 return l(y.p,x1,W*.3)+l(y.s,W*.3,x2)+(tres?'':l(y.l,W*.3,x2))+l(y.b,x1,x2)+(on?fl(x1+24,y.b,y.p,'bo')+fl(W*.27,y.p,y.s,'de'):'')+(r.lasea?fl(cx,y.s,y.l,'la'):'')+(tres||q3||!r.lasea?'':fl(W*.34,y.l,y.b,'de'))+k+`<text x="${x2+8}" y="${y.s+5}">${U.excitado}</text>${tres?'':`<text x="${x2+8}" y="${y.l+(q3?-3:5)}">${U.bajo}</text>`}<text x="${x2+8}" y="${y.b+(q3?14:5)}">${U.fundamental}</text><text x="${x1}" y="${h-4}">${tres?U.tres:q3?U.casiTres:U.cuatro}</text>`})}
function fuentes(){const m=F.MEDIOS[s.medio],e=$('fuentes');e.innerHTML=`<summary>${U.fuentes}: ${T.medios[s.medio]} · <span class="v ${m.verificado}">${U.verif[m.verificado]}</span></summary><ul>${m.fuentes.map(f=>`<li><b>${f[0]}:</b> ${f[2]?`<a href="${f[2]}" target="_blank" rel="noopener">${f[1]}</a>`:f[1]}</li>`).join('')}</ul>`}
function bandas(W,h){const on=r.absorbe&&s.hayMedio&&s.hayBomba&&s.P>0,x1=20,x2=W*.62,yc=40,yv=h-46,k=on?Math.max(1,Math.min(8,Math.round(8*s.P/Math.max(1e-9,r.Ith||r.max)))):0;let d='';
 for(let i=0;i<k;i++)d+=`<circle cx="${x1+20+i*14}" cy="${yc+10}" r="4.5" class="at"/><circle cx="${x1+20+i*14}" cy="${yv-10}" r="4.5" class="hu"/>`;
 return`<rect x="${x1}" y="18" width="${x2-x1}" height="${yc-18}" class="banda"/><rect x="${x1}" y="${yv}" width="${x2-x1}" height="20" class="banda"/>`+d+(r.lasea?`<path d="M${x2-30} ${yc+4}V${yv-12}" class="fl la"/><path d="M${x2-35} ${yv-13}L${x2-30} ${yv-4}L${x2-25} ${yv-13}z" class="fp la"/>`:'')+`<text x="${x2+8}" y="${yc-4}">${U.bc}</text><text x="${x2+8}" y="${yv+14}">${U.bv}</text><text x="${x1}" y="${h-4}">${U.bandas}</text>`}
// ---------- piezas, retos, botones
function mostrarPieza(id){E.sel(id);const p=T.piezas[id];$('pieza').hidden=false;$('pieza').dataset.id=id;$('pz_t').textContent=p[0];$('pz_p').textContent=p[1]}
$('pz_x').onclick=()=>{$('pieza').hidden=true;E.sel(null)};
let piezaAct=null,nivel='div';try{nivel=localStorage.getItem('nivel')||'div'}catch(e){}
function info(id){return (T.piezasInfo||{})[id]||((TEXTOS.es||{}).piezasInfo||{})[id]}
function fichaP(id){piezaAct=id;const p=T.piezas[id],f=info(id);$('mi_t').textContent=p?p[0]:id;document.querySelectorAll('#mini .tabs button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.n===nivel);b.hidden=!f});
 $('mi_c').innerHTML=((window.ANIM||{})[id]||'')+(f?f[nivel]:`<p>${p?p[1]:''}</p><p><i>${U.sinFicha}</i></p>`);try{if(window.renderMathInElement)renderMathInElement($('mi_c'),{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}$('mi_r').innerHTML=f&&f.refs&&f.refs.length?`<b>${U.referencias}</b><ul>${f.refs.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`:'';const d=$('mini');if(!d.open){d.showModal?d.showModal():d.setAttribute('open','')}$('mi_c').scrollTop=0}
document.querySelectorAll('#mini .tabs button').forEach(b=>b.onclick=()=>{nivel=b.dataset.n;try{localStorage.setItem('nivel',nivel)}catch(e){}fichaP(piezaAct)});
$('mi_x').onclick=()=>$('mini').close?$('mini').close():$('mini').removeAttribute('open');$('mini').addEventListener('click',e=>{if(e.target.id==='mini')$('mi_x').onclick()});
$('pz_mas').onclick=()=>{const id=$('pieza').dataset.id;if(id)fichaP(id)};
function carga(m){hist.push({...s});reto=null;ant=null;s={...F.REF[m]};r=F.calc(s);pinta()}
$('presets').innerHTML=Object.entries(T.familias).map(([k,t])=>`<button data-p="${k}">${t}</button>`).join('');$('presets').querySelectorAll('button').forEach(b=>b.onclick=()=>carga(Object.keys(F.MEDIOS).find(k=>F.MEDIOS[k].plataforma===b.dataset.p)));
$('retos').innerHTML=T.retos.map((x,i)=>`<button data-i="${i}">${x.t}</button>`).join('');$('retos').querySelectorAll('button').forEach(b=>b.onclick=()=>{const x=T.retos[b.dataset.i];carga(x.m);reto={...x};$('exp').scrollIntoView({block:'nearest',behavior:'smooth'})});
function responde(v){if(v==='x'){reto=null;return pinta()}reto.resp=v==='1';const a={...s},x={...s,...reto.c};lim(x);fija(x,a,reto.k)}
document.addEventListener('input',e=>{if(reto&&e.target.id&&e.target.id.startsWith('k_'))reto=null});
$('abrir').oninput=e=>{E.abre(+e.target.value)};
$('desarma').onclick=()=>{const v=E.abierto()>.5?0:1;E.abre(v);$('abrir').value=v;$('desarma').textContent=v?U.armar:U.desarmar};
$('abrir').addEventListener('change',e=>{$('desarma').textContent=+e.target.value>.5?U.armar:U.desarmar});
$('undo').onclick=()=>{const a=hist.pop();if(a){reto=null;s=a;r=F.calc(s);ant=null;pinta()}};
$('reset').onclick=()=>carga(s.medio);
// ---------- modo armar desde cero
const KITS=T.kits||TEXTOS.es.kits;let modo='armados',kit='ndyag',elig={},yaEncendido=false;
const KORD=Object.keys(KITS).sort((a,b)=>(KITS[a].d||2)-(KITS[b].d||2));
$('kit').innerHTML=KORD.map(k=>{const v=KITS[k],d=v.d||2;return`<option value="${k}" aria-label="${v.n}. ${U.dificultad} ${d}/3">${'★'.repeat(d)}${'☆'.repeat(3-d)}  ${v.n}</option>`}).join('');
function faltan(){return KITS[kit].slots.filter(([id,req])=>req&&elig[id]==null).map(([id])=>T.piezas[id][0])}
// La lente solo existe como pieza en el estado sólido; en colorante, fibra, gas y diodo el enfoque va incluido en el montaje.
function estadoKit(){const x={...F.REF[kit],hayMedio:false,hayBomba:false,hayHR:false,hayOC:false,hayLente:F.MEDIOS[kit].plataforma!=='solido'};for(const[id,,vs]of KITS[kit].slots)if(elig[id]!=null)Object.assign(x,vs[elig[id]][1]);lim(x);return x}
function bandeja(){const f=new Set(faltan());$('bandeja').innerHTML=(KITS[kit].nota?`<p class="nota" style="margin:4px 0">${KITS[kit].nota}</p>`:'')+KITS[kit].slots.map(([id,req,vs])=>`<div class="slot ${req&&elig[id]==null?'falta':''}"><b>${T.piezas[id][0]}<button class="i" data-fi="${id}" aria-label="${U.verFicha}">ⓘ</button></b><small>${req?U.requerida:U.opcional}</small><div class="vs">${vs.map((v,i)=>`<button data-s="${id}" data-i="${i}" aria-pressed="${elig[id]===i}">${v[0]}</button>`).join('')}</div>${elig[id]!=null&&vs[elig[id]][2]?`<p class="nota peor">${vs[elig[id]][2]}</p>`:''}</div>`).join('');
 $('bandeja').querySelectorAll('[data-fi]').forEach(b=>b.onclick=()=>fichaP(b.dataset.fi));$('bandeja').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const id=b.dataset.s,i=+b.dataset.i,a={...s},k=KITS[kit].slots.find(z=>z[0]===id)[2][i][1];elig[id]=elig[id]===i?null:i;const y=estadoKit(),ks=Object.keys(k);fija(y,a,ks.find(q=>!q.startsWith('hay')&&y[q]!==a[q])||ks.find(q=>q.startsWith('hay'))||ks[0]||'hayMedio');bandeja()})}
function iniciaKit(k){kit=k;elig={};yaEncendido=false;ant=null;s=estadoKit();r=F.calc(s);bandeja();pinta()}
$('kit').onchange=e=>iniciaKit(e.target.value);
function ponModo(m){modo=m;document.body.classList.toggle('armar',m==='armar');E.soltar(m==='armar');document.querySelectorAll('.modos button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));
 try{history.replaceState(null,'','#'+m)}catch(e){}if(m==='armar'){salFicha();iniciaKit($('kit').value)}else{ant=null;if(!s.hayMedio||!s.hayBomba||!s.hayHR||!s.hayOC)carga(s.medio);else pinta()}}
document.querySelectorAll('.modos button').forEach(b=>b.onclick=()=>ponModo(b.dataset.m));
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((h==='armar'||h==='armados')&&h!==modo)ponModo(h)});
// pantalla completa: API del navegador; si el visor la bloquea, el panel 3D ocupa toda la ventana
const esc=$('escena'),bc=$('completa');let lleno=false;
function marca(v){lleno=v;esc.classList.toggle('lleno',v&&!document.fullscreenElement);document.body.classList.toggle('lleno',v);bc.textContent=v?U.salirCompleta:U.completa}
bc.onclick=()=>{if(lleno){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});marca(false);return}
 let p=null;try{p=esc.requestFullscreen&&esc.requestFullscreen()}catch(e){}
 if(p&&p.then)p.then(()=>marca(true)).catch(()=>marca(true));else marca(true)};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&lleno&&!esc.classList.contains('lleno'))marca(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&lleno)marca(false)});
// ---------- catálogo
const CAT=(window.CATALOGO||[]).map(e=>{const c=(T.cat&&T.cat[e.id])||TEXTOS.es.cat[e.id];return{...e,n:c[0],em:c[1],bo:c[2],dis:c[3]}});let ficha=null;
function lista(){const q=$('buscar').value.trim().toLowerCase(),fs={};for(const e of CAT)if(!q||(e.n+' '+e.em+' '+e.bo+' '+e.dis).toLowerCase().includes(q))(fs[e.f]=fs[e.f]||[]).push(e);
 $('lista').innerHTML=Object.entries(fs).map(([f,es])=>`<h4>${U.fams[f]} · ${es.length}</h4><div class="chips">${es.map(e=>`<button data-c="${e.id}" class="${e.sim?'sim':''}">${e.n}</button>`).join('')}</div>`).join('');
 $('lista').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>abre(CAT.find(e=>e.id===b.dataset.c)))}
function abre(e){if(e.sim){salFicha();carga(e.sim);$('escena').scrollIntoView({block:'start',behavior:'smooth'});return}
 ficha=e;document.body.classList.add('ficha');E.ficha(e);$('estado').className='';$('estado').textContent=e.n;$('salida').textContent='';$('lamda').textContent='';
 const fila=(t,v)=>v?`<p><b>${t}:</b> ${v}</p>`:'';
 $('exp').innerHTML=`<h2>${e.n}</h2><p class="sub">${U.fams[e.f]}</p>`+fila(U.fEmision,e.em)+fila(U.fBombeo,e.bo)+fila(U.fDistingue,e.dis)+`<p>${U.soloExplorar}</p><div class="fila">${e.par?`<button class="b" data-par="${e.par}">${U.simular}: ${T.medios[e.par]}</button>`:''}<button class="b sec" id="volver">${U.volver}</button></div>`;
 $('exp').querySelectorAll('[data-par]').forEach(b=>b.onclick=()=>{salFicha();carga(b.dataset.par)});$('volver').onclick=()=>{salFicha();pinta()};
 $('escena').scrollIntoView({block:'start',behavior:'smooth'})}
function salFicha(){if(!ficha)return;ficha=null;document.body.classList.remove('ficha');pinta()}
$('buscar').oninput=lista;lista();
document.querySelectorAll('#presets button').forEach(b=>b.addEventListener('click',salFicha));
E.inicia();ponModo(location.hash==='#armados'?'armados':'armar');const ro=new ResizeObserver(()=>figuras());ro.observe($('figs'));
window.__sim={get s(){return s},get r(){return r},carga,abre:id=>{const e=CAT.find(c=>c.id===id);if(e)abre(e)},ponModo};
})();
