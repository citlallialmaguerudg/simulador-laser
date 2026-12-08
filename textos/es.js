/* Textos en español. Para traducir: copia este archivo como textos/xx.js, cambia 'es' por el código del idioma,
   traduce solo los textos (no las claves) y agrega el archivo a la lista de index.html. */
(window.TEXTOS=window.TEXTOS||{}).es={
lang:'es',nombre:'Español',num:'es-MX',
ui:{titulo:'Taller de láseres',elegir:'Elegir láser',idioma:'Idioma',escena:'Láser en 3D',cerrar:'Cerrar',desarmar:'Desarmar',armar:'Armar',cuanto:'Cuánto desarmar',
 deshacer:'Deshacer',restablecer:'Restablecer',gMedio:'Medio activo',gBomba:'Bombeo',gCav:'Cavidad',gEsp:'Espejos y pérdidas',gPiezas:'Piezas puestas',
 vuelta:'Cada vuelta dentro de la cavidad',predice:'Predice qué pasará',fCurva:'Salida según el bombeo',fEst:'Estabilidad: el punto debe caer en lo verde',fNiv:'Qué hacen los átomos',
 nota:'Modelo de estado estacionario con parámetros citados en «Fuentes de este láser». Algunos valores son supuestos del modelo y están marcados. Las distancias y el grosor del haz no están a escala.',
 lasea:'Está laseando',noLasea:'No lasea',pico:'pico',en:'en',ir:'infrarrojo (se dibuja en rojo)',
 quePasara:'¿Qué pasará?',si:'Sí, seguirá',no:'No, se apagará',salir:'Salir',acerto:'Acertaste.',fallo:'No fue así.',siguio:'Siguió laseando.',apago:'Se apagó.',
 volvio:'¡Volvió a lasear!',supera:'La ganancia supera las pérdidas',
 qsw:(r,p)=>`Inversión inicial ${r} veces sobre el umbral; pico de ${p}.`,amplifica:x=>`En cada vuelta el medio puede amplificar ${x} veces lo necesario para compensar lo que se pierde.`,
 inicio:'Mueve un control o quita una pieza. Aquí verás qué cambió y, si se apaga, por qué y cómo encenderlo.',cambio:'Cambio',
 todo:'Hace falta corregir todo esto:',cualquiera:'Cualquiera de estos cambios lo enciende:',esto:'Esto lo enciende:',corregirTodo:'Corregir todo',
 antes:'Antes',ahora:'Ahora',inalcanzable:'Inalcanzable',dSalida:'Salida',dLam:'Longitud de onda',dUmbral:'Umbral',dGan:'Ganancia por vuelta',dPerd:'Pérdida por vuelta',dRadio:'Radio del haz en el medio',dEst:'Estabilidad g₁g₂',dModos:'Separación de modos',dTerm:'Lente térmica',sinLente:'Ninguna',
 gana:'Gana',pierde:'Pierde',pUtil:'Sale por el acoplador',pHr:'Espejo total',pInt:'Suciedad',pDif:'Se sale de la cavidad',pQsw:'Q-switch',
 maximo:'Máximo',nunca:'No enciende con ningún bombeo',umbral:'umbral',excitado:'Excitado',bajo:'Bajo del láser',fundamental:'Fundamental',tres:'Tres niveles',casiTres:'Casi tres niveles',cuatro:'Cuatro niveles',
 fuentes:'Fuentes de este láser',verif:{si:'Verificado',parcial:'Parcialmente verificado',no:'Sin verificar'},supuesto:'supuesto del modelo'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:vidrio',rubi:'Rubí',ybyag:'Yb:YAG',tizaf:'Ti:zafiro',hene:'He-Ne'},
bombeos:{d808:'Diodo de 808 nm',d940:'Diodo de 940 nm',v532:'Láser verde de 532 nm',lamp:'Lámpara de destello',desc:'Descarga eléctrica'},
espejos:{e633:'Para 633 nm (rojo)',e694:'Para 694 nm (rubí)',e790:'Para 700–900 nm',e1064:'Para 1000–1100 nm'},
ctl:{medio:'Medio activo',bomba:'Tipo de bombeo',P:'Potencia de bombeo',Pgas:'Corriente de descarga',Plamp:'Potencia pico de la lámpara',L:'Distancia entre espejos',l:'Longitud del medio',R1:'Curvatura del espejo total',R2:'Curvatura del acoplador',esp:'Recubrimiento de los espejos',Roc:'Reflectividad del acoplador',tilt:'Inclinación del acoplador',perd:'Suciedad y pérdidas internas',spot:'Radio del punto de bombeo',qsw:'Poner Q-switch',termica:'Incluir lente térmica',hayMedio:'Medio activo',hayBomba:'Bombeo',hayHR:'Espejo total',hayOC:'Acoplador'},
plano:'Plano',
piezas:{
 hr:['Espejo total','Refleja casi toda la luz y la devuelve al medio. En el bombeo por el extremo deja pasar la luz de la bomba.'],
 oc:['Acoplador de salida','Espejo parcial: devuelve casi toda la luz y deja salir una parte, que es el haz útil. Puedes arrastrarlo para cambiar la cavidad.'],
 medio:['Medio activo','Aquí ocurre la emisión estimulada. Sus átomos determinan la longitud de onda.'],
 soporte:['Soporte disipador','Cobre que sujeta el cristal y le saca calor.'],
 tubo:['Tubo de gas','Contiene helio y neón a baja presión.'],
 elec:['Electrodos','Aplican el alto voltaje que mantiene la descarga.'],
 bomba:['Fuente de bombeo','Entrega la energía que sube los átomos al nivel excitado.'],
 lente:['Lente de enfoque','Concentra la bomba en un punto pequeño dentro del cristal.'],
 lamp:['Lámparas de destello','Iluminan la barra por los lados con luz blanca intensa.'],
 refl:['Reflector','Dirige la luz de las lámparas hacia la barra.'],
 qsw:['Q-switch','Bloquea la cavidad mientras se acumula energía y la abre de golpe: sale un pulso corto.'],
 med:['Medidor de potencia','Mide el haz que sale.'],
 perilla:['Tornillos de alineación','Inclinan el espejo en milirradianes.']},
fix:{hayMedio:'Coloca el medio activo',hayBomba:'Conecta el bombeo',hayHR:'Coloca el espejo total',hayOC:'Coloca el acoplador',bomba:'Usa un bombeo que el medio absorba',esp:'Cambia el recubrimiento de los espejos',tilt:'Alinea el acoplador',R2:'Cambia la curvatura del acoplador',R1:'Cambia la curvatura del espejo total',L:'Corrige la distancia entre espejos',P:'Ajusta el bombeo',Roc:'Corrige la reflectividad del acoplador',perd:'Limpia las superficies',qsw:'Quita el Q-switch',termica:'Restablece la lente térmica',l:'Corrige la longitud del medio',spot:'Corrige el punto de bombeo'},
/* Por qué no lasea. Devuelve {t:título, p:explicación, pieza} */
causa(s,c,n){const M=this.medios[s.medio];
 if(!s.hayMedio)return{t:'No hay medio activo',p:'Sin átomos que excitar no hay emisión estimulada. Los espejos solos no producen luz.',z:'medio'};
 if(!s.hayBomba)return{t:'No hay bombeo',p:'Los átomos están en su nivel bajo. Sin energía que los suba no hay inversión de población.',z:'bomba'};
 if(!s.hayHR||!s.hayOC)return{t:'La cavidad está abierta',p:'Falta un espejo. La luz atraviesa el medio y se va, en vez de regresar a amplificarse.',z:!s.hayHR?'hr':'oc'};
 if(!c.absorbe)return{t:'El medio no absorbe ese bombeo',p:s.bomba==='desc'?`El ${M} es un sólido aislante: la descarga eléctrica no pasa por él. Necesita bombeo con luz.`:s.medio==='hene'?'El He-Ne no se bombea con luz. La descarga excita al helio, y el helio le pasa la energía al neón por choques.':`La energía de esos fotones no coincide con una banda de absorción del ${M} útil para este láser. La luz lo atraviesa sin excitarlo.`,z:'bomba'};
 if(!c.ok)return{t:'Los espejos son de otro color',p:`El ${M} emite en ${c.lam} nm y estos espejos no reflejan esa longitud de onda. Se comportan como vidrio común y la luz se escapa.`,z:'oc'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'El calor convirtió el cristal en una lente',p:`El bombeo calienta el centro del cristal más que la orilla, y el índice de refracción cambia con la temperatura. El cristal se comporta como una lente de ${n(c.fT)} mm de distancia focal, y con ella la cavidad deja de ser estable (g₁g₂ = ${n(c.G)}). Baja el bombeo, acorta la cavidad o usa un espejo con otra curvatura.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'La cavidad es inestable',p:`El producto g₁g₂ vale ${n(c.G)} y debe quedar entre 0 y 1. En cada vuelta el rayo se abre más, hasta salirse de la cavidad. Con mucha ganancia un láser puede vencer esa pérdida; este no la tiene.`,z:'oc'};
 if(c.tras<.6)return{t:'El espejo está desalineado',p:`El eje del haz se corrió ${n(c.dx)} µm y ya casi no pasa por la zona bombeada: solo aprovecha ${n(c.tras*100)} % de la ganancia.`,z:'oc'};
 if(c.gan<0)return{t:'El medio absorbe su propia luz',p:`Solo ${n(c.f2*100)} % de los átomos está excitado. En este medio el nivel bajo del láser está poblado, así que la luz láser se absorbe más de lo que se amplifica.${s.medio==='rubi'?' Por ser de tres niveles, el rubí exige excitar más de la mitad.':''}`,z:'medio'};
 const d=[['util','El acoplador deja escapar demasiada luz',`Con ${n(s.Roc)} % de reflectividad sale más luz en cada vuelta de la que el medio repone.`,'oc'],['int','Hay demasiadas pérdidas internas','El polvo, los rayones o un mal pulido dispersan la luz en cada vuelta.','medio'],['dif','El haz ya no cabe en la cavidad','El haz es tan ancho que los bordes lo recortan.','oc'],['qsw','El Q-switch agrega demasiada pérdida','La celda quita un poco de luz en cada vuelta, y este láser tiene muy poca ganancia.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(s.medio==='hene'&&c.umbral!==null&&s.P>c.umbral)return{t:'La corriente es demasiado alta',p:'Pasado el óptimo, los electrones de la descarga también vacían el nivel excitado del neón. Más corriente da menos ganancia.',z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'El bombeo no llega al umbral',p:`El medio amplifica, pero menos de lo que se pierde por vuelta. Para igualarlo hacen falta ${this.pot(c.umbral,s,n)}.`,z:'bomba'};
 return{t:d[1],p:d[2]+' Ni el bombeo máximo alcanza a compensarlo.',z:d[3]};},
pot(P,s,n){return s.bomba==='desc'?n(P)+' mA':s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* Qué hizo físicamente cada cambio */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Otros átomos, otros niveles: ahora se emite en ${cb.lam} nm. También cambian la ganancia, el tiempo que el átomo permanece excitado y qué bombeo absorbe.`;
 case'bomba':return cb.absorbe?`Esta fuente sí coincide con la absorción del medio.`:'La nueva fuente no coincide con lo que el medio puede absorber.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'Más bombeo calienta más el cristal: su lente térmica se hizo tan fuerte que la cavidad se volvió inestable.';return cb.gan>=ca.gan?'Más átomos llegan al nivel excitado y la ganancia sube.'+(cb.lasea?' Arriba del umbral, la energía extra sale como haz.':''):sube?'Pasado el óptimo, más corriente vacía el nivel excitado y la ganancia baja.':'Menos átomos excitados: baja la ganancia.';
 case'L':return`Cambió la geometría: g₁g₂ pasó de ${n(ca.G)} a ${n(cb.G)}, y los modos longitudinales quedaron a ${n(cb.dnu/1e6)} MHz entre sí. ${cb.estable?'La cavidad es estable.':'La cavidad quedó fuera de la zona estable.'}`;
 case'l':return sube?'Hay más medio: absorbe más bombeo y amplifica en un tramo mayor. Si el medio reabsorbe su luz, también crece esa pérdida.':'Hay menos medio: absorbe menos bombeo y amplifica en un tramo más corto.';
 case'R1':case'R2':return`La curvatura enfoca distinto: g₁g₂ pasó de ${n(ca.G)} a ${n(cb.G)} y el radio del haz en el medio es ahora de ${n(cb.w)} µm.`;
 case'esp':return cb.ok?'Estos espejos sí reflejan la luz del medio.':'Estos espejos no reflejan la longitud de onda del medio.';
 case'Roc':return sube?'Regresa más luz al medio: baja el umbral, pero sale menos fracción en cada vuelta.':'Sale más luz en cada vuelta: '+(cb.lasea?'el haz puede crecer, pero el umbral sube.':'el umbral sube y ya no se alcanza.');
 case'tilt':return sube?'Al inclinarse, el espejo corre el eje del haz y lo saca de la zona bombeada.':'El eje del haz regresa hacia la zona bombeada.';
 case'perd':return sube?'Se pierde más luz en cada vuelta: sube el umbral y baja la potencia.':'Se pierde menos luz en cada vuelta.';
 case'spot':return sube?'El bombeo se reparte en más área: hay menos ganancia por cada watt.':'El bombeo se concentra: hay más ganancia por cada watt.';
 case'termica':return b.termica?`El calor del bombeo vuelve a actuar como una lente de ${n(cb.fT)} mm.`:'Se ignora el calentamiento del cristal: la cavidad se comporta como si estuviera fría.';
 case'qsw':return b.qsw?(cb.q?'El láser guarda energía y la suelta en pulsos. La energía media es similar o menor, pero la potencia pico es enorme.':'La celda agrega una pérdida. Aquí no produce pulso gigante.'):'El láser vuelve a emitir sin retener energía.';
 default:return b[k]?'La pieza volvió a su lugar.':'Quitaste una pieza esencial.';}},
retos:[
 {t:'Acoplador más curvo',q:'La cavidad del Nd:YAG mide 120 mm. Si cambias el acoplador por uno de 100 mm de curvatura, ¿seguirá laseando?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Bombeo al máximo',q:'Subes el bombeo del Nd:YAG de 8 a 20 W. ¿Saldrá más luz?',m:'ndyag',c:{P:20},k:'P'},
 {t:'Espejos de He-Ne',q:'Al Nd:YAG le pones espejos de un He-Ne. ¿Laseará?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'Más corriente al He-Ne',q:'Subes la corriente del He-Ne de 6.5 a 13 mA. ¿Seguirá laseando?',m:'hene',c:{P:13},k:'P'},
 {t:'Acoplador de 90 %',q:'Un acoplador de 90 % va bien en Nd:YVO₄. ¿Funcionará en el He-Ne?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Media potencia al rubí',q:'Bajas la lámpara del rubí a la mitad, 10 kW. ¿Seguirá laseando?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Acoplador de 70 %',q:'En el Nd:YAG bajas la reflectividad del acoplador de 95 a 70 %. ¿Seguirá laseando?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
