// Animaciones SVG ligeras para las fichas de piezas (sin texto: sirven en cualquier idioma)
window.ANIM=(function(){
const caja=c=>`<svg viewBox="0 0 600 200" role="img" style="width:100%;height:auto;background:#141a1d;border-radius:10px;margin:6px 0 10px">${c}</svg>`;
// medio activo: átomos excitados que liberan fotones gemelos en cascada
let m='';for(let i=0;i<6;i++){const x=70+i*90;m+=`<circle cx="${x}" cy="100" r="16" fill="#3a4a52"><animate attributeName="fill" values="#e76f51;#e76f51;#3a4a52;#3a4a52" keyTimes="0;${(.1+i*.12).toFixed(2)};${(.14+i*.12).toFixed(2)};1" dur="4s" repeatCount="indefinite"/></circle>`;}
for(let k=0;k<6;k++){const y=100+(k%2?-1:1)*Math.ceil(k/2)*12;m+=`<circle cx="-20" cy="${y}" r="5" fill="#ff5a5a"><animate attributeName="cx" values="${70+k*90};600" dur="${(4*(1-.12*k)).toFixed(2)}s" begin="${(.12*k*4).toFixed(2)}s" repeatCount="indefinite"/></circle>`}
const medio=caja(`<rect x="30" y="40" width="540" height="120" rx="12" fill="none" stroke="#5c6b73"/>`+m);
// cavidad: la luz rebota entre espejo total y acoplador; parte sale
const cav=caja(`<rect x="40" y="40" width="14" height="120" fill="#9fb3bd"/><rect x="520" y="40" width="10" height="120" fill="#9fb3bd" opacity=".6"/><rect x="200" y="75" width="180" height="50" rx="6" fill="#e9c46a" opacity=".35"/>
<circle cy="100" r="7" fill="#ff5a5a"><animate attributeName="cx" values="60;512;60" dur="2.4s" repeatCount="indefinite"/><animate attributeName="r" values="5;8;8" dur="2.4s" repeatCount="indefinite"/></circle>
<circle cx="-20" cy="100" r="4" fill="#ff5a5a"><animate attributeName="cx" values="512;600" dur="1.2s" begin="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" begin="1.2s" repeatCount="indefinite"/></circle>`);
// bombeo: electrones suben al nivel alto, bajan al nivel láser y emiten
const niv=caja(`<g stroke="#9fb3bd" stroke-width="3"><line x1="180" y1="40" x2="420" y2="40"/><line x1="180" y1="75" x2="420" y2="75"/><line x1="180" y1="140" x2="420" y2="140"/><line x1="180" y1="170" x2="420" y2="170"/></g>
<line x1="230" y1="166" x2="230" y2="46" stroke="#6ab7ff" stroke-width="4" marker-end="url(#fl)"/><defs><marker id="fl" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6ab7ff"/></marker></defs>
<line x1="350" y1="80" x2="350" y2="136" stroke="#ff5a5a" stroke-width="4" stroke-dasharray="6 4"/>
<circle r="9" fill="#ffd166"><animate attributeName="cx" values="300;300;300;300;300" dur="3s" repeatCount="indefinite"/><animate attributeName="cy" values="170;40;75;140;170" keyTimes="0;.25;.4;.75;1" dur="3s" repeatCount="indefinite"/></circle>
<circle cy="108" r="5" fill="#ff5a5a"><animate attributeName="cx" values="350;600" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;0" keyTimes="0;.45;.6;1" dur="3s" repeatCount="indefinite"/></circle>`);
return{medio:medio,chip:medio,tubo:medio,chorro:medio,fibra:medio,hr:cav,oc:cav,caras:cav,fbg1:cav,fbg2:cav,bomba:niv,lamp:niv,elec:niv}})();
