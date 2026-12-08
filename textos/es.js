/* Textos en español. Para traducir: copia este archivo como textos/xx.js, cambia 'es' por el código del idioma,
   traduce solo los textos (no las claves) y agrega el archivo a la lista de index.html. */
(window.TEXTOS=window.TEXTOS||{}).es={
lang:'es',nombre:'Español',num:'es-MX',
ui:{verFicha:'Ver ficha completa',mArmar:'Armar desde cero',mArmados:'Láseres armados',bandeja:'Piezas',elige:'¿Qué láser quieres armar?',faltan:'Faltan piezas',faltanP:x=>`Coloca en la mesa: ${x}.`,pasoInicio:'La mesa está vacía. Toca una pieza de la bandeja para colocarla. Algunas piezas tienen variantes: elige bien, porque no todas funcionan juntas.',encendido:'¡Lo encendiste!',encendidoP:'Armaste un láser que funciona. Toca cualquier pieza en 3D para ver su ficha, o cambia una variante para ver qué pasa.',alTaller:'Llevar este láser al taller completo',puesta:'Colocada',quitar:'Quitar',requerida:'necesaria',opcional:'opcional',divulgacion:'Divulgación',estudiante:'Estudiante',referencias:'Referencias',sinFicha:'Ficha en preparación.',completa:'Pantalla completa',salirCompleta:'Salir de pantalla completa',titulo:'Taller de láseres',elegir:'Elegir láser',idioma:'Idioma',escena:'Láser en 3D',cerrar:'Cerrar',desarmar:'Desarmar',armar:'Armar',cuanto:'Cuánto desarmar',
 deshacer:'Deshacer',restablecer:'Restablecer',gMedio:'Medio activo',gBomba:'Bombeo',gCav:'Cavidad',gEsp:'Espejos y pérdidas',gPiezas:'Piezas puestas',
 vuelta:'Cada vuelta dentro de la cavidad',predice:'Predice qué pasará',fCurva:'Salida según el bombeo',fEst:'Estabilidad: el punto debe caer en lo verde',fNiv:'Qué hacen los átomos',
 nota:'Modelo de estado estacionario con parámetros citados en «Fuentes de este láser». Algunos valores son supuestos del modelo y están marcados. Las distancias y el grosor del haz no están a escala.',
 lasea:'Está laseando',noLasea:'No lasea',pico:'pico',en:'en',ir:'infrarrojo (se dibuja en rojo)',
 quePasara:'¿Qué pasará?',si:'Sí, seguirá',no:'No, se apagará',salir:'Salir',acerto:'Acertaste.',fallo:'No fue así.',siguio:'Siguió laseando.',apago:'Se apagó.',
 volvio:'¡Volvió a lasear!',supera:'El láser emite: la ganancia queda igual a las pérdidas',satura:'Con el láser encendido, la luz satura la ganancia hasta igualar las pérdidas (línea blanca).',qNo:t=>`Este medio no guarda energía: su nivel superior vive solo ${t}. El Q-switch no produce un pulso gigante, solo agrega pérdida.`,
 qsw:(r,p)=>`Inversión inicial ${r} veces sobre el umbral; pico de ${p}.`,amplifica:x=>`Sin emitir, el medio amplificaría ${x} veces lo que se pierde en cada vuelta. Al encenderse, la luz satura esa ganancia y la deja igual a las pérdidas; el bombeo que sobra sale como haz.`,
 inicio:'Mueve un control o quita una pieza. Aquí verás qué cambió y, si se apaga, por qué y cómo encenderlo.',cambio:'Cambio',
 todo:'Hace falta corregir todo esto:',cualquiera:'Cualquiera de estos cambios lo enciende:',esto:'Esto lo enciende:',corregirTodo:'Corregir todo',
 antes:'Antes',ahora:'Ahora',inalcanzable:'Inalcanzable',dSalida:'Salida',dLam:'Longitud de onda',dUmbral:'Umbral',dGan:'Ganancia de pequeña señal',dPerd:'Pérdida por vuelta',dRadio:'Radio del haz en el medio',dEst:'Estabilidad g₁g₂',dModos:'Separación de modos',dTerm:'Lente térmica',sinLente:'Ninguna',
 gana:'Gana',pierde:'Pierde',pUtil:'Sale por el acoplador',pHr:'Espejo total',pInt:'Suciedad',pDif:'Se sale de la cavidad',pQsw:'Q-switch',
 maximo:'Máximo',nunca:'No enciende con ningún bombeo',umbral:'umbral',excitado:'Excitado',bajo:'Bajo del láser',fundamental:'Fundamental',pulsos:'pulsos de',dPulso:'Duración del pulso',dShg:'Segundo armónico',mlNo:x=>`Con amarre de modos caben solo ${x} modos en el ancho de banda del medio: no alcanza para formar pulsos. Se necesita un medio de banda ancha, como el Ti:zafiro.`,mlSi:(x,t,f)=>`Unos ${x} modos se suman en fase y forman pulsos de ${t} que se repiten ${f} millones de veces por segundo. La duración es el límite teórico que permite el ancho de banda del medio.`,shgTxt:(e,l)=>`El cristal convierte ${e} % de la luz a ${l} nm. La conversión crece con la potencia pico, por eso funciona mucho mejor con pulsos.`,bc:'Banda de conducción',bv:'Banda de valencia',bandas:'Semiconductor: bandas, no niveles',tres:'Tres niveles',casiTres:'Casi tres niveles',cuatro:'Cuatro niveles',
 guia:'Guía docente',fuentes:'Fuentes de este láser',catalogo:'Catálogo completo',buscar:'Buscar láser',soloExplorar:'Solo para explorar: este láser se desarma, pero su física no se simula.',simular:'Simular uno parecido',simularEste:'Simular este láser',fEmision:'Emisión',fBombeo:'Bombeo',fDistingue:'Qué lo distingue',volver:'Volver al taller',fams:{solido:'Estado sólido',fibra:'Fibra',diodo:'Semiconductores',tubo:'Gas',vapor:'Vapor metálico',liquido:'Líquidos, orgánicos y biológicos',quimico:'Químicos',fel:'Electrones libres y rayos X',emergente:'Emergentes',pariente:'Parientes del láser'},verif:{si:'Verificado',parcial:'Parcialmente verificado',no:'Sin verificar'},supuesto:'supuesto del modelo'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:vidrio',rubi:'Rubí',ybyag:'Yb:YAG',tizaf:'Ti:zafiro',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'Alejandrita',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'He-Ne',argon:'Ion argón',kripton:'Ion kriptón',hecd:'He-Cd',co2:'CO₂',ybfibra:'Fibra de iterbio',erfibra:'Fibra de erbio',rodamina:'Rodamina 6G',dgan:'Diodo InGaN (445 nm)',dalgainp:'Diodo AlGaInP (650 nm)',dalgaas:'Diodo AlGaAs (808 nm)',dingaas:'Diodo InGaAs (976 nm)',dingaasp:'Diodo InGaAsP (1550 nm)'},
familias:{solido:'Estado sólido',tubo:'Gas',fibra:'Fibra',colorante:'Colorante',diodo:'Diodo'},
bombeos:{d808:'Diodo de 808 nm',d940:'Diodo de 940 nm',d976:'Diodo de 976 nm',d980:'Diodo de 980 nm',d444:'Diodo azul de 444 nm',d670:'Diodo rojo de 670 nm',d785:'Diodo de 785 nm',t1908:'Láser de tulio de 1908 nm',v532:'Láser verde de 532 nm',lamp:'Lámpara de destello',desc:'Descarga eléctrica',corr:'Corriente eléctrica directa'},
espejos:{e441:'Para 420–460 nm (azul)',e515:'Para 500–530 nm (verde)',e590:'Para 550–650 nm',e633:'Para 633 nm (rojo)',e647:'Para 630–660 nm',e694:'Para 694 nm (rubí)',e790:'Para 700–900 nm',e1064:'Para 1000–1100 nm',e1550:'Para 1500–1600 nm',e2000:'Para 1.9–2.15 µm',e2400:'Para 2.1–2.8 µm',e2900:'Para 2.8–3.1 µm',e10600:'Para 9–11 µm (ZnSe)'},
ctl:{hayLente:'Lente de enfoque',modo:'Modo de operación',shg:'Duplicar la frecuencia (cristal no lineal)',ml:'Amarre de modos',T:'Temperatura del chip',Rb:'Cara trasera',flujo:'Hacer circular el colorante',Pdiodo:'Corriente',ldiodo:'Longitud del chip',spotdiodo:'Ancho de la franja',Rocdiodo:'Reflectividad de la cara frontal',perddiodo:'Pérdidas internas',lfibra:'Longitud de la fibra',Rocfibra:'Reflectividad de la red de salida',lchorro:'Grosor del chorro',ltubo:'Longitud del tubo',medio:'Medio activo',bomba:'Tipo de bombeo',P:'Potencia de bombeo',Pgas:'Corriente de descarga',Plamp:'Potencia pico de la lámpara',L:'Distancia entre espejos',l:'Longitud del medio',R1:'Curvatura del espejo total',R2:'Curvatura del acoplador',esp:'Recubrimiento de los espejos',Roc:'Reflectividad del acoplador',tilt:'Inclinación del acoplador',perd:'Suciedad y pérdidas internas',spot:'Radio del punto de bombeo',qsw:'Poner Q-switch',termica:'Incluir lente térmica',hayMedio:'Medio activo',hayBomba:'Bombeo',hayHR:'Espejo total',hayOC:'Acoplador'},
plano:'Plano',
piezas:{
 hr:['Espejo total','Refleja casi toda la luz y la devuelve al medio. En el bombeo por el extremo deja pasar la luz de la bomba.'],
 oc:['Acoplador de salida','Espejo parcial: devuelve casi toda la luz y deja salir una parte, que es el haz útil. Puedes arrastrarlo para cambiar la cavidad.'],
 medio:['Medio activo','Aquí ocurre la emisión estimulada. Sus átomos determinan la longitud de onda.'],
 soporte:['Soporte disipador','Cobre que sujeta el cristal y le saca calor.'],
 tubo:['Tubo de gas','Contiene el gas activo a baja presión.'],
 elec:['Electrodos','Aplican el alto voltaje que mantiene la descarga.'],
 bomba:['Fuente de bombeo','Entrega la energía que sube los átomos al nivel excitado.'],
 lente:['Lente de enfoque','Concentra la bomba en un punto pequeño dentro del cristal.'],
 lamp:['Lámparas de destello','Iluminan la barra por los lados con luz blanca intensa.'],
 refl:['Reflector','Dirige la luz de las lámparas hacia la barra.'],
 qsw:['Q-switch','Bloquea la cavidad mientras se acumula energía y la abre de golpe: sale un pulso corto.'],
 med:['Medidor de potencia','Mide el haz que sale.'],
 perilla:['Tornillos de alineación','Inclinan el espejo en milirradianes.'],
 fibra:['Fibra dopada','El núcleo, de unos micrómetros, lleva los iones activos. La luz va guiada, así que no hace falta alinear espejos.'],
 fbg1:['Red de Bragg trasera','Franjas grabadas en el núcleo que reflejan casi el 100 % en una banda estrecha. Hace de espejo total.'],
 fbg2:['Red de Bragg de salida','Refleja solo una parte; lo demás sale como haz útil.'],
 carrete:['Carrete','Enrolla varios metros de fibra en poco espacio.'],
 empalme:['Empalme y combinador','Une el diodo de bombeo con la cubierta de la fibra.'],
 chip:['Chip semiconductor','La unión p-n donde electrones y huecos se recombinan y emiten luz. Mide alrededor de un milímetro.'],
 caras:['Caras del chip','Los extremos cortados del cristal hacen de espejos; pueden llevar recubrimientos.'],
 disip:['Disipador','Cobre que saca el calor del chip; la temperatura cambia el umbral y el color.'],
 colim:['Lente colimadora','El haz sale muy abierto de la cara pequeña del chip; la lente lo vuelve paralelo.'],
 chorro:['Chorro de colorante','Una lámina delgada de rodamina disuelta que fluye sin parar entre los espejos.'],
 bombacol:['Bomba de circulación','Mueve el colorante para renovar las moléculas.'],
 brewster:['Ventanas de Brewster','Ventanas inclinadas que dejan pasar sin pérdida una polarización.'],
 chaqueta:['Enfriamiento por agua','Saca el calor de la descarga.'],
 caja:['Cámara de descarga','Caja con el gas a presión; la descarga es transversal al haz y dura nanosegundos.'],
 camara:['Cámara de reacción','Aquí se mezclan y reaccionan los gases; la reacción química deja moléculas excitadas.'],
 toberas:['Toberas','Inyectan los gases a gran velocidad a través de la zona del haz.'],
 escape:['Escape','Saca los gases ya usados; el medio activo se renueva todo el tiempo.'],
 canon:['Acelerador de electrones','Produce un haz de electrones a casi la velocidad de la luz.'],
 ondulador:['Ondulador','Imanes de polos alternados que hacen zigzaguear a los electrones; al curvarse emiten luz que se amplifica.'],
 dump:['Absorbedor del haz','Detiene los electrones después del ondulador.'],
 ktp:['Cristal duplicador','Cristal no lineal (KTP para 1 µm; BBO o LBO para otras longitudes de onda) que convierte dos fotones en uno con el doble de energía.'],
 sesam:['Espejo absorbedor saturable','Absorbe la luz débil y refleja la intensa: favorece los pulsos y pone los modos en fase.'],
 chipmicro:['Microcavidad','Estructura de micrómetros que confina la luz: disco, anillo, cristal fotónico o la propia muestra.'],
 objetivo:['Objetivo de microscopio','Enfoca el bombeo y recoge la emisión de una estructura diminuta.']},
modos:{cw:'Continuo',qsw:'Q-switch (pulsos de ns)',ml:'Amarre de modos (pulsos ultracortos)'},
kits:{
 ndyag:{n:'Nd:YAG con bombeo por diodo',nota:'Pista: el bombeo debe coincidir con una banda de absorción del cristal y los espejos con su longitud de onda de emisión.',slots:[
  ['bomba',1,[['Diodo de 808 nm',{hayBomba:true,bomba:'d808'}],['Diodo de 940 nm',{hayBomba:true,bomba:'d940'}]]],
  ['lente',0,[['Lente de enfoque',{hayLente:true}]]],
  ['hr',1,[['Espejo total para 1064 nm',{hayHR:true,esp:'e1064'}],['Espejo total para 633 nm',{hayHR:true,esp:'e633'}]]],
  ['medio',1,[['Cristal de Nd:YAG',{hayMedio:true,medio:'ndyag'}],['Cristal de Yb:YAG',{hayMedio:true,medio:'ybyag'}]]],
  ['oc',1,[['Acoplador de 95 %',{hayOC:true,Roc:95}],['Acoplador de 40 %',{hayOC:true,Roc:40}]]]]},
 hene:{n:'Helio-neón',nota:'Pista: el He-Ne amplifica apenas unos pocos por ciento en cada vuelta, así que sus espejos deben reflejar casi todo.',slots:[
  ['medio',1,[['Tubo de helio y neón',{hayMedio:true,medio:'hene'}]]],
  ['bomba',1,[['Fuente de alto voltaje (6.5 mA)',{hayBomba:true,bomba:'desc',P:6.5}],['Fuente de alto voltaje (14 mA)',{hayBomba:true,bomba:'desc',P:14}]]],
  ['hr',1,[['Espejo total para 633 nm',{hayHR:true,esp:'e633'}],['Espejo total para 1064 nm',{hayHR:true,esp:'e1064'}]]],
  ['oc',1,[['Acoplador de 99 %',{hayOC:true,Roc:99}],['Acoplador de 90 %',{hayOC:true,Roc:90}]]]]},
 dalgaas:{n:'Diodo láser de 808 nm',nota:'Pista: las caras de un chip semiconductor, cortadas a lo largo de su red cristalina, reflejan cerca del 32 % por sí solas. Prueba encenderlo antes de agregar recubrimientos.',slots:[
  ['disip',0,[['Disipador de cobre',{}]]],
  ['medio',1,[['Chip de AlGaAs',{hayMedio:true,medio:'dalgaas'}]]],
  ['bomba',1,[['Fuente de corriente (1.2 A)',{hayBomba:true,bomba:'corr',P:1.2}],['Fuente de corriente (0.2 A)',{hayBomba:true,bomba:'corr',P:.2}]]],
  ['hr',0,[['Recubrimiento trasero de 95 %',{hayHR:true,Rb:95}],['Cara trasera sin recubrir (32 %)',{hayHR:true,Rb:32}]]],
  ['oc',0,[['Recubrimiento frontal de 10 %',{hayOC:true,Roc:10}]]]]}},
fix:{hayLente:'Coloca la lente de enfoque',ml:'Vuelve a operación continua',shg:'Quita el duplicador',T:'Enfría el chip',Rb:'Recubre la cara trasera',flujo:'Haz circular el colorante',hayMedio:'Coloca el medio activo',hayBomba:'Conecta el bombeo',hayHR:'Coloca el espejo total',hayOC:'Coloca el acoplador',bomba:'Usa un bombeo que el medio absorba',esp:'Cambia el recubrimiento de los espejos',tilt:'Alinea el acoplador',R2:'Cambia la curvatura del acoplador',R1:'Cambia la curvatura del espejo total',L:'Corrige la distancia entre espejos',P:'Ajusta el bombeo',Roc:'Corrige la reflectividad del acoplador',perd:'Limpia las superficies',qsw:'Quita el Q-switch',termica:'Restablece la lente térmica',l:'Corrige la longitud del medio',spot:'Corrige el punto de bombeo'},
/* Por qué no lasea. Devuelve {t:título, p:explicación, pieza} */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'No hay medio activo',p:'Sin átomos que excitar no hay emisión estimulada. Los espejos solos no producen luz.',z:'medio'};
 if(!s.hayBomba)return{t:'No hay bombeo',p:'Los átomos están en su nivel bajo. Sin energía que los suba no hay inversión de población.',z:'bomba'};
 if(c.diodo&&s.bomba!=='corr')return{t:'Un diodo se bombea con corriente',p:'En un diodo láser los electrones y huecos se inyectan con corriente eléctrica a través de la unión p-n. Elige corriente eléctrica directa.',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'El chip está demasiado caliente para esta corriente':'La corriente no llega al umbral',p:`Con ${n(s.T)} °C la corriente de umbral es de ${n(c.Ith*1000)} mA y estás aplicando ${n(s.P*1000)} mA.${s.T>45?' Al calentarse, los portadores escapan de los pozos cuánticos y la ganancia baja.':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'Ni la corriente máxima alcanza el umbral',p:`El umbral sería de ${n(c.Ith*1000)} mA. ${s.T>45?'El chip está muy caliente: enfríalo.':'Hay demasiadas pérdidas: recubre las caras o reduce las pérdidas internas.'}`,z:'chip'};
 if(!c.diodo&&(!s.hayHR||!s.hayOC))return{t:'La cavidad está abierta',p:'Falta un espejo. La luz atraviesa el medio y se va, en vez de regresar a amplificarse.',z:!s.hayHR?'hr':'oc'};
 if(c.triplete)return{t:'El colorante quedó atrapado en el estado triplete',p:'Sin circulación, las moléculas que pasan al estado triplete se quedan ahí microsegundos y absorben justo la luz del láser. Por eso los láseres de colorante continuos usan un chorro que renueva el líquido.',z:'chorro'};
 if(!c.absorbe)return{t:'El medio no absorbe ese bombeo',p:s.bomba==='desc'||s.bomba==='corr'?`El ${M} no conduce la electricidad de esa forma: necesita bombeo con luz.`:P.gas?`El ${M} es un gas: se bombea con una descarga eléctrica que excita sus átomos por choques, no con luz.`:`La energía de esos fotones no coincide con una banda de absorción del ${M} útil para este láser. La luz lo atraviesa sin excitarlo.`,z:'bomba'};
 if(!c.ok)return{t:'Los espejos son de otro color',p:`El ${M} emite en ${c.lam} nm y estos espejos no reflejan esa longitud de onda. Se comportan como vidrio común y la luz se escapa.`,z:'oc'};
 if(s.hayLente===false&&!c.diodo&&!P.gas&&s.bomba!=='lamp'&&c.umbral===null)return{t:'El bombeo llega disperso',p:'Sin la lente de enfoque, la luz del diodo se abre y cubre un área grande del cristal. La inversión por cada watt es tan baja que ni el bombeo máximo alcanza el umbral.',z:'bomba'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'El calor convirtió el cristal en una lente',p:`El bombeo calienta el centro del cristal más que la orilla, y el índice de refracción cambia con la temperatura. El cristal se comporta como una lente de ${n(c.fT)} mm de distancia focal, y con ella la cavidad deja de ser estable (g₁g₂ = ${n(c.G)}). Baja el bombeo, acorta la cavidad o usa un espejo con otra curvatura.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'La cavidad es inestable',p:`El producto g₁g₂ vale ${n(c.G)} y debe quedar entre 0 y 1. En cada vuelta el rayo se abre más, hasta salirse de la cavidad. Con mucha ganancia un láser puede vencer esa pérdida; este no la tiene.`,z:'oc'};
 if(c.tras<.6)return{t:'El espejo está desalineado',p:`El eje del haz se corrió ${n(c.dx)} µm y ya casi no pasa por la zona bombeada: solo aprovecha ${n(c.tras*100)} % de la ganancia.`,z:'oc'};
 if(c.gan<0)return{t:'El medio absorbe su propia luz',p:`Solo ${n(c.f2*100)} % de los átomos está excitado. En este medio el nivel bajo del láser está poblado, así que la luz láser se absorbe más de lo que se amplifica.${s.medio==='rubi'?' Por ser de tres niveles, el rubí exige excitar más de la mitad.':''}`,z:'medio'};
 const d=[['util','El acoplador deja escapar demasiada luz',`Con ${n(s.Roc)} % de reflectividad sale más luz en cada vuelta de la que el medio repone.`,'oc'],['int','Hay demasiadas pérdidas internas','El polvo, los rayones o un mal pulido dispersan la luz en cada vuelta.','medio'],['dif','El haz ya no cabe en la cavidad','El haz es tan ancho que los bordes lo recortan.','oc'],['qsw','El Q-switch agrega demasiada pérdida','La celda quita un poco de luz en cada vuelta, y este láser tiene muy poca ganancia.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&!P.ion&&c.umbral!==null&&s.P>c.umbral)return{t:'La corriente es demasiado alta',p:this.gasAlta[s.medio]||this.gasAlta.hene,z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'El bombeo no llega al umbral',p:`El medio amplifica, pero menos de lo que se pierde por vuelta. Para igualarlo hacen falta ${this.pot(c.umbral,s,n)}.`,z:'bomba'};
 if(c.umbral!==null&&s.P>c.umbral)return{t:'Hay demasiado bombeo para esta cavidad',p:c.termico?`Con menos bombeo sí enciende. El calor convierte el cristal en una lente de ${n(c.fT)} mm que deforma el modo de la cavidad hasta que las pérdidas ganan.`:'Con menos bombeo sí enciende: pasado cierto punto, más bombeo empeora el balance.',z:'bomba'};
 return{t:d[1],p:d[2]+' Ni el bombeo máximo alcanza a compensarlo.',z:d[3]};},
gasAlta:{hene:'Pasado el óptimo, los electrones de la descarga también vacían el nivel excitado del neón. Más corriente da menos ganancia.',hecd:'Pasado el óptimo, la descarga desexcita los iones de cadmio y la ganancia baja.',co2:'Demasiada corriente calienta el gas: se puebla el nivel inferior del láser y parte del CO₂ se disocia.'},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* Qué hizo físicamente cada cambio */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Otros átomos, otros niveles: ahora se emite en ${cb.lam} nm. También cambian la ganancia, el tiempo que el átomo permanece excitado y qué bombeo absorbe.`;
 case'bomba':return cb.absorbe?`Esta fuente sí coincide con la absorción del medio.`:'La nueva fuente no coincide con lo que el medio puede absorber.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'Más bombeo calienta más el cristal: su lente térmica se hizo tan fuerte que la cavidad se volvió inestable.';return cb.gan>=ca.gan?'Más átomos llegan al nivel excitado y la ganancia sube.'+(cb.lasea?' Arriba del umbral, la energía extra sale como haz.':''):sube?(Fisica.MEDIOS[b.medio].gas?this.gasAlta[b.medio]||'Más corriente bajó la ganancia.':'Más bombeo bajó la ganancia.'):'Menos átomos excitados: baja la ganancia.';
 case'L':return`Cambió la geometría: g₁g₂ pasó de ${n(ca.G)} a ${n(cb.G)}, y los modos longitudinales quedaron a ${n(cb.dnu/1e6)} MHz entre sí. ${cb.estable?'La cavidad es estable.':'La cavidad quedó fuera de la zona estable.'}`;
 case'l':if(Fisica.MEDIOS[b.medio].gas)return sube?'Un tubo más largo amplifica más en cada vuelta.':'Un tubo más corto amplifica menos en cada vuelta.';if(cb.diodo)return sube?`Un chip más largo amplifica más por vuelta, pero necesita más corriente para llegar a la transparencia: umbral de ${n(cb.Ith*1000)} mA.`:`Un chip más corto pierde más luz por las caras en proporción: umbral de ${n(cb.Ith*1000)} mA.`;return sube?'Hay más medio: absorbe más bombeo y amplifica en un tramo mayor. Si el medio reabsorbe su luz, también crece esa pérdida.':'Hay menos medio: absorbe menos bombeo y amplifica en un tramo más corto.';
 case'R1':case'R2':return`La curvatura enfoca distinto: g₁g₂ pasó de ${n(ca.G)} a ${n(cb.G)} y el radio del haz en el medio es ahora de ${n(cb.w)} µm.`;
 case'esp':return cb.ok?'Estos espejos sí reflejan la luz del medio.':'Estos espejos no reflejan la longitud de onda del medio.';
 case'Roc':return sube?'Regresa más luz al medio: baja el umbral, pero sale menos fracción en cada vuelta.':'Sale más luz en cada vuelta: '+(cb.lasea?'el haz puede crecer, pero el umbral sube.':'el umbral sube y ya no se alcanza.');
 case'tilt':return sube?'Al inclinarse, el espejo corre el eje del haz y lo saca de la zona bombeada.':'El eje del haz regresa hacia la zona bombeada.';
 case'perd':return sube?'Se pierde más luz en cada vuelta: sube el umbral y baja la potencia.':'Se pierde menos luz en cada vuelta.';
 case'spot':if(cb.termico&&ca.estable&&!cb.estable)return'Al concentrar el bombeo, el calor también se concentra: la lente térmica se hizo tan fuerte que la cavidad quedó inestable.';return sube?'El bombeo se reparte en más área: hay menos ganancia por cada watt.':'El bombeo se concentra: hay más ganancia por cada watt.';
 case'termica':return b.termica?`El calor del bombeo vuelve a actuar como una lente de ${n(cb.fT)} mm.`:'Se ignora el calentamiento del cristal: la cavidad se comporta como si estuviera fría.';
 case'T':return b.T>a.T?`Al calentarse, más portadores escapan y se recombinan sin dar luz: la corriente de umbral subió a ${n(cb.Ith*1000)} mA. La longitud de onda se corrió a ${cb.lam} nm.`:`Al enfriarse baja la corriente de umbral (${n(cb.Ith*1000)} mA) y la longitud de onda se corre a ${cb.lam} nm.`;
 case'Rb':return b.Rb>a.Rb?'La cara trasera ahora refleja casi todo: casi toda la luz sale por el frente y baja el umbral.':'La cara trasera quedó como un corte del cristal (32 %): se pierde luz por atrás y sube el umbral.';
 case'flujo':return b.flujo?'El chorro renueva las moléculas antes de que se acumulen en su estado triplete.':'Sin flujo, las moléculas se acumulan en el estado triplete, que absorbe la luz láser y dura microsegundos.';
 case'ml':return b.ml?'Un absorbedor saturable deja pasar solo los picos más intensos, y los modos de la cavidad se ponen en fase.':'El láser vuelve a operar de forma continua.';
 case'shg':return b.shg?(cb.shg?`El cristal no lineal genera luz al doble de frecuencia, a ${cb.shg.lam} nm.`:'El cristal está puesto, pero sin emisión no hay nada que duplicar.'):'Sin cristal, sale solo la longitud de onda fundamental.';
 case'hayLente':return b.hayLente?'La lente concentra el bombeo en un punto pequeño: más ganancia por cada watt.':'Sin lente, el bombeo llega disperso y la ganancia por watt cae mucho.';
 case'qsw':return b.qsw?(cb.q?'El láser guarda energía y la suelta en pulsos. La potencia media es similar o menor, pero la potencia pico es enorme.':'La celda agrega una pérdida. Aquí no produce pulso gigante.'):'El láser vuelve a emitir sin retener energía.';
 default:return b[k]?'La pieza volvió a su lugar.':'Quitaste una pieza esencial.';}},
retos:[
 {t:'Acoplador más curvo',q:'La cavidad del Nd:YAG mide 120 mm. Si cambias el acoplador por uno de 100 mm de curvatura, ¿seguirá laseando?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Bombeo al máximo',q:'Subes el bombeo del Nd:YAG de 8 a 20 W. ¿Seguirá laseando?',m:'ndyag',c:{P:20},k:'P'},
 {t:'Espejos de He-Ne',q:'Al Nd:YAG le pones espejos de un He-Ne. ¿Laseará?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'Más corriente al He-Ne',q:'Subes la corriente del He-Ne de 6.5 a 13 mA. ¿Seguirá laseando?',m:'hene',c:{P:13},k:'P'},
 {t:'Acoplador de 90 %',q:'Un acoplador de 90 % va bien en Nd:YVO₄. ¿Funcionará en el He-Ne?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Media potencia al rubí',q:'Bajas la lámpara del rubí a la mitad, 10 kW. ¿Seguirá laseando?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Diodo caliente',q:'El diodo de 1550 nm trabaja a 40 mA y 25 °C. Si el chip se calienta a 140 °C, ¿seguirá laseando?',m:'dingaasp',c:{T:140},k:'T'},
 {t:'Colorante quieto',q:'Apagas la bomba que hace circular la rodamina. ¿Seguirá laseando?',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'Fibra cortada',q:'En la fibra de iterbio cambias la red de salida de 25 % por un corte recto que refleja 4 %. ¿Seguirá laseando?',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'Acoplador de 70 %',q:'En el Nd:YAG bajas la reflectividad del acoplador de 95 a 70 %. ¿Seguirá laseando?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
