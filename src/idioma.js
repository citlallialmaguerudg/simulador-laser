/* Elige el idioma (guardado, del navegador o español) y coloca los textos fijos de la página. */
(function(){
const L=window.TEXTOS,pref=(()=>{try{return localStorage.getItem('idioma')}catch(e){return null}})(),nav=(navigator.language||'es').slice(0,2);
const lang=L[pref]?pref:L[nav]?nav:'es';window.T=L[lang];if(lang!=='es'){const E=L.es;T.ui={...E.ui,...T.ui};T.ctl={...E.ctl,...T.ctl};T.fix={...E.fix,...T.fix};const K={};for(const k in E.kits)K[k]=(T.kits&&T.kits[k])||E.kits[k];T.kits=K;if(!T.usos)T.usos=E.usos;}document.documentElement.lang=lang;
for(const e of document.querySelectorAll('[data-t]'))e.textContent=T.ui[e.dataset.t];
for(const e of document.querySelectorAll('[data-ta]'))e.setAttribute('aria-label',T.ui[e.dataset.ta]);
document.title=T.ui.titulo;
const s=document.getElementById('idioma');if(s){const ks=Object.keys(L);s.innerHTML=ks.map(k=>`<option value="${k}">${L[k].nombre}</option>`).join('');s.value=lang;s.parentElement.hidden=ks.length<2;
 s.onchange=()=>{try{localStorage.setItem('idioma',s.value)}catch(e){}location.reload()}}
})();
