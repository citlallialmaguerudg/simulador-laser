/* English texts. To translate: copy this file as textos/xx.js, change 'en' to the language code,
   translate only the texts (not the keys) and add the file to the list in index.html. */
(window.TEXTOS=window.TEXTOS||{}).en={
lang:'en',nombre:'English',num:'en-US',
ui:{verFicha:'View full sheet',mArmar:'Build from scratch',mArmados:'Ready-made lasers',bandeja:'Parts',elige:'Which laser do you want to build?',faltan:'Missing parts',faltanP:x=>`Place on the bench: ${x}.`,pasoInicio:'The bench is empty. Tap a part in the tray to place it. Some parts have variants: choose carefully, because not all of them work together.',encendido:'You turned it on!',encendidoP:'You built a working laser. Tap any part in 3D to see its sheet, or switch a variant to see what happens.',alTaller:'Take this laser to the full workshop',puesta:'Placed',quitar:'Remove',requerida:'required',opcional:'optional',divulgacion:'Overview',estudiante:'Student',referencias:'References',sinFicha:'Sheet in preparation.',completa:'Full screen',salirCompleta:'Exit full screen',titulo:'Laser Workshop',elegir:'Choose a laser',idioma:'Language',escena:'3D laser',cerrar:'Close',desarmar:'Disassemble',armar:'Assemble',cuanto:'How far to disassemble',
 deshacer:'Undo',restablecer:'Reset',gMedio:'Gain medium',gBomba:'Pumping',gCav:'Resonator',gEsp:'Mirrors and losses',gPiezas:'Installed parts',
 vuelta:'Each round trip inside the resonator',predice:'Predict what will happen',fCurva:'Output vs. pumping',fEst:'Stability: the point must fall in the green region',fNiv:'What the atoms do',
 nota:'Steady-state model with parameters cited in "Sources for this laser". Some values are model assumptions and are marked as such. Distances and beam width are not to scale.',
 lasea:'Is lasing',noLasea:'Not lasing',pico:'peak',en:'at',ir:'infrared (drawn in red)',
 quePasara:'What will happen?',si:'Yes, it keeps lasing',no:'No, it shuts off',salir:'Exit',acerto:'Correct.',fallo:'Not quite.',siguio:'It kept lasing.',apago:'It shut off.',
 volvio:'It is lasing again!',supera:'The laser is emitting: the gain settles equal to the losses',satura:'With the laser on, the light saturates the gain until it equals the losses (white line).',qNo:t=>`This medium does not store energy: its upper level lives only ${t}. The Q-switch does not produce a giant pulse, it just adds loss.`,
 qsw:(r,p)=>`Initial inversion is ${r} times above threshold; peak of ${p}.`,amplifica:x=>`Without emitting, the medium would amplify ${x} times what is lost on each round trip. Once lasing starts, the light saturates that gain and leaves it equal to the losses; the surplus pump power leaves as the beam.`,
 inicio:'Move a control or remove a part. Here you will see what changed and, if the laser shuts off, why and how to turn it on again.',cambio:'Change',
 todo:'All of this needs to be fixed:',cualquiera:'Any one of these changes turns it on:',esto:'This turns it on:',corregirTodo:'Fix everything',
 antes:'Before',ahora:'Now',inalcanzable:'Unreachable',dSalida:'Output',dLam:'Wavelength',dUmbral:'Threshold',dGan:'Small-signal gain',dPerd:'Round-trip loss',dRadio:'Beam radius in the medium',dEst:'Stability g₁g₂',dModos:'Mode spacing',dTerm:'Thermal lens',sinLente:'None',
 gana:'Gain',pierde:'Loss',pUtil:'Exits through the output coupler',pHr:'High reflector',pInt:'Dirt',pDif:'Leaks out of the resonator',pQsw:'Q-switch',
 maximo:'Maximum',nunca:'Does not turn on at any pump level',umbral:'threshold',excitado:'Excited',bajo:'Lower laser level',fundamental:'Ground',pulsos:'pulses of',dPulso:'Pulse duration',dShg:'Second harmonic',mlNo:x=>`With mode locking, only ${x} modes fit in the gain bandwidth of the medium. That is not enough to form pulses. You need a broadband medium, such as Ti:sapphire.`,mlSi:(x,t,f)=>`About ${x} modes add up in phase and form pulses of ${t} that repeat ${f} million times per second. The duration is the theoretical limit set by the gain bandwidth of the medium.`,shgTxt:(e,l)=>`The crystal converts ${e} % of the light to ${l} nm. Conversion grows with peak power, so it works much better with pulses.`,bc:'Conduction band',bv:'Valence band',bandas:'Semiconductor: bands, not levels',tres:'Three-level',casiTres:'Quasi-three-level',cuatro:'Four-level',
 guia:'Teacher guide',fuentes:'Sources for this laser',catalogo:'Full catalog',buscar:'Search lasers',soloExplorar:'For exploring only: this laser can be disassembled, but its physics is not simulated.',simular:'Simulate a similar one',simularEste:'Simulate this laser',fEmision:'Emission',fBombeo:'Pumping',fDistingue:'What makes it distinctive',volver:'Back to the workshop',fams:{solido:'Solid-state',fibra:'Fiber',diodo:'Semiconductors',tubo:'Gas',vapor:'Metal vapor',liquido:'Liquid, organic and biological',quimico:'Chemical',fel:'Free-electron and X-ray',emergente:'Emerging',pariente:'Laser relatives'},verif:{si:'Verified',parcial:'Partially verified',no:'Unverified'},supuesto:'model assumption'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:glass',rubi:'Ruby',ybyag:'Yb:YAG',tizaf:'Ti:sapphire',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'Alexandrite',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'He-Ne',argon:'Argon ion',kripton:'Krypton ion',hecd:'He-Cd',co2:'CO₂',ybfibra:'Ytterbium fiber',erfibra:'Erbium fiber',rodamina:'Rhodamine 6G',dgan:'InGaN diode (445 nm)',dalgainp:'AlGaInP diode (650 nm)',dalgaas:'AlGaAs diode (808 nm)',dingaas:'InGaAs diode (976 nm)',dingaasp:'InGaAsP diode (1550 nm)'},
familias:{solido:'Solid-state',tubo:'Gas',fibra:'Fiber',colorante:'Dye',diodo:'Diode'},
bombeos:{d808:'808 nm diode',d940:'940 nm diode',d976:'976 nm diode',d980:'980 nm diode',d444:'444 nm blue diode',d670:'670 nm red diode',d785:'785 nm diode',t1908:'1908 nm thulium laser',v532:'532 nm green laser',lamp:'Flashlamp',desc:'Electrical discharge',corr:'Direct electrical current'},
espejos:{e441:'For 420–460 nm (blue)',e515:'For 500–530 nm (green)',e590:'For 550–650 nm',e633:'For 633 nm (red)',e647:'For 630–660 nm',e694:'For 694 nm (ruby)',e790:'For 700–900 nm',e1064:'For 1000–1100 nm',e1550:'For 1500–1600 nm',e2000:'For 1.9–2.15 µm',e2400:'For 2.1–2.8 µm',e2900:'For 2.8–3.1 µm',e10600:'For 9–11 µm (ZnSe)'},
ctl:{hayLente:'Focusing lens',modo:'Operating mode',shg:'Frequency doubling (nonlinear crystal)',ml:'Mode locking',T:'Chip temperature',Rb:'Rear facet',flujo:'Circulate the dye',Pdiodo:'Current',ldiodo:'Chip length',spotdiodo:'Stripe width',Rocdiodo:'Front facet reflectivity',perddiodo:'Internal losses',lfibra:'Fiber length',Rocfibra:'Output grating reflectivity',lchorro:'Jet thickness',ltubo:'Tube length',medio:'Gain medium',bomba:'Pump type',P:'Pump power',Pgas:'Discharge current',Plamp:'Lamp peak power',L:'Distance between mirrors',l:'Medium length',R1:'High reflector curvature',R2:'Output coupler curvature',esp:'Mirror coating',Roc:'Output coupler reflectivity',tilt:'Output coupler tilt',perd:'Dirt and internal losses',spot:'Pump spot radius',qsw:'Add Q-switch',termica:'Include thermal lens',hayMedio:'Gain medium',hayBomba:'Pumping',hayHR:'High reflector',hayOC:'Output coupler'},
plano:'Flat',
piezas:{
 hr:['High reflector','Reflects almost all the light back into the gain medium. With end pumping, it lets the pump light through.'],
 oc:['Output coupler','Partial mirror: it returns most of the light and lets part of it out, which is the useful beam. You can drag it to change the resonator.'],
 medio:['Gain medium','Stimulated emission happens here. Its atoms determine the wavelength.'],
 soporte:['Heat-sink mount','Copper that holds the crystal and carries heat away from it.'],
 tubo:['Gas tube','Holds the active gas at low pressure.'],
 elec:['Electrodes','Apply the high voltage that sustains the discharge.'],
 bomba:['Pump source','Supplies the energy that lifts the atoms to the excited level.'],
 lente:['Focusing lens','Concentrates the pump light into a small spot inside the crystal.'],
 lamp:['Flashlamps','Illuminate the rod from the sides with intense white light.'],
 refl:['Reflector','Directs the lamp light toward the rod.'],
 qsw:['Q-switch','Blocks the resonator while energy builds up, then opens it suddenly: a short pulse comes out.'],
 med:['Power meter','Measures the output beam.'],
 perilla:['Alignment screws','Tilt the mirror by milliradians.'],
 fibra:['Doped fiber','The core, a few micrometers wide, holds the active ions. The light is guided, so there are no mirrors to align.'],
 fbg1:['Rear fiber Bragg grating','Stripes written into the core that reflect almost 100 % in a narrow band. It acts as the high reflector.'],
 fbg2:['Output fiber Bragg grating','Reflects only part of the light; the rest leaves as the useful beam.'],
 carrete:['Spool','Coils several meters of fiber into a small space.'],
 empalme:['Splice and combiner','Joins the pump diode to the fiber cladding.'],
 chip:['Semiconductor chip','The p-n junction where electrons and holes recombine and emit light. It is about one millimeter long.'],
 caras:['Chip facets','The cleaved ends of the crystal act as mirrors; they can carry coatings.'],
 disip:['Heat sink','Copper that removes heat from the chip; temperature changes the threshold and the color.'],
 colim:['Collimating lens','The beam leaves the small facet of the chip very divergent; the lens makes it parallel.'],
 chorro:['Dye jet','A thin sheet of dissolved rhodamine that flows continuously between the mirrors.'],
 bombacol:['Circulation pump','Moves the dye to renew the molecules.'],
 brewster:['Brewster windows','Tilted windows that pass one polarization without loss.'],
 chaqueta:['Water cooling','Removes the heat of the discharge.'],
 caja:['Discharge chamber','A box with pressurized gas; the discharge is transverse to the beam and lasts nanoseconds.'],
 camara:['Reaction chamber','The gases mix and react here; the chemical reaction leaves excited molecules.'],
 toberas:['Nozzles','Inject the gases at high speed across the beam region.'],
 escape:['Exhaust','Removes the used gases; the gain medium is renewed all the time.'],
 canon:['Electron accelerator','Produces an electron beam at nearly the speed of light.'],
 ondulador:['Undulator','Magnets with alternating poles make the electrons zigzag; as they bend, they emit light that gets amplified.'],
 dump:['Beam dump','Stops the electrons after the undulator.'],
 ktp:['Frequency-doubling crystal','Nonlinear crystal (KTP for 1 µm; BBO or LBO for other wavelengths) that converts two photons into one with twice the energy.'],
 sesam:['Saturable absorber mirror','Absorbs weak light and reflects intense light: it favors pulses and puts the modes in phase.'],
 chipmicro:['Microcavity','A micrometer-scale structure that confines light: disk, ring, photonic crystal or the sample itself.'],
 objetivo:['Microscope objective','Focuses the pump and collects the emission from a tiny structure.']},
modos:{cw:'Continuous wave',qsw:'Q-switched (ns pulses)',ml:'Mode-locked (ultrashort pulses)'},
kits:{
 ndyag:{n:'Diode-pumped Nd:YAG',nota:'Hint: the pump must match an absorption band of the crystal, and the mirrors must match its emission wavelength.',slots:[
  ['bomba',1,[['808 nm diode',{hayBomba:true,bomba:'d808'}],['940 nm diode',{hayBomba:true,bomba:'d940'}]]],
  ['lente',0,[['Focusing lens',{hayLente:true}]]],
  ['hr',1,[['High reflector for 1064 nm',{hayHR:true,esp:'e1064'}],['High reflector for 633 nm',{hayHR:true,esp:'e633'}]]],
  ['medio',1,[['Nd:YAG crystal',{hayMedio:true,medio:'ndyag'}],['Yb:YAG crystal',{hayMedio:true,medio:'ybyag'}]]],
  ['oc',1,[['95% coupler',{hayOC:true,Roc:95}],['40% coupler',{hayOC:true,Roc:40}]]]]},
 hene:{n:'Helium-neon',nota:'Hint: He-Ne amplifies only a few percent on each round trip, so its mirrors must reflect almost everything.',slots:[
  ['medio',1,[['Helium-neon tube',{hayMedio:true,medio:'hene'}]]],
  ['bomba',1,[['High-voltage supply (6.5 mA)',{hayBomba:true,bomba:'desc',P:6.5}],['High-voltage supply (14 mA)',{hayBomba:true,bomba:'desc',P:14}]]],
  ['hr',1,[['High reflector for 633 nm',{hayHR:true,esp:'e633'}],['High reflector for 1064 nm',{hayHR:true,esp:'e1064'}]]],
  ['oc',1,[['99% coupler',{hayOC:true,Roc:99}],['90% coupler',{hayOC:true,Roc:90}]]]]},
 dalgaas:{n:'808 nm laser diode',nota:'Hint: the facets of a semiconductor chip, cleaved along its crystal lattice, reflect about 32% on their own. Try switching it on before adding coatings.',slots:[
  ['disip',0,[['Copper heat sink',{}]]],
  ['medio',1,[['AlGaAs chip',{hayMedio:true,medio:'dalgaas'}]]],
  ['bomba',1,[['Current source (1.2 A)',{hayBomba:true,bomba:'corr',P:1.2}],['Current source (0.2 A)',{hayBomba:true,bomba:'corr',P:.2}]]],
  ['hr',0,[['95% rear coating',{hayHR:true,Rb:95}],['Uncoated rear facet (32%)',{hayHR:true,Rb:32}]]],
  ['oc',0,[['10% front coating',{hayOC:true,Roc:10}]]]]}},
fix:{hayLente:'Place the focusing lens',ml:'Return to continuous operation',shg:'Remove the frequency doubler',T:'Cool the chip',Rb:'Coat the rear facet',flujo:'Circulate the dye',hayMedio:'Install the gain medium',hayBomba:'Connect the pump',hayHR:'Install the high reflector',hayOC:'Install the output coupler',bomba:'Use a pump the medium absorbs',esp:'Change the mirror coating',tilt:'Align the output coupler',R2:'Change the output coupler curvature',R1:'Change the high reflector curvature',L:'Correct the distance between mirrors',P:'Adjust the pumping',Roc:'Correct the output coupler reflectivity',perd:'Clean the surfaces',qsw:'Remove the Q-switch',termica:'Restore the thermal lens',l:'Correct the medium length',spot:'Correct the pump spot'},
/* Why it does not lase. Returns {t:title, p:explanation, piece} */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'There is no gain medium',p:'With no atoms to excite there is no stimulated emission. Mirrors alone do not produce light.',z:'medio'};
 if(!s.hayBomba)return{t:'There is no pumping',p:'The atoms are in their lower level. With no energy to lift them there is no population inversion.',z:'bomba'};
 if(c.diodo&&s.bomba!=='corr')return{t:'A diode is pumped with current',p:'In a diode laser, electrons and holes are injected by electric current across the p-n junction. Choose direct electrical current.',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'The chip is too hot for this current':'The current does not reach threshold',p:`At ${n(s.T)} °C the threshold current is ${n(c.Ith*1000)} mA and you are applying ${n(s.P*1000)} mA.${s.T>45?' When the chip heats up, carriers escape from the quantum wells and the gain drops.':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'Even the maximum current does not reach threshold',p:`The threshold would be ${n(c.Ith*1000)} mA. ${s.T>45?'The chip is very hot: cool it down.':'There are too many losses: coat the facets or reduce the internal losses.'}`,z:'chip'};
 if(!c.diodo&&(!s.hayHR||!s.hayOC))return{t:'The resonator is open',p:'A mirror is missing. The light passes through the medium and leaves, instead of coming back to be amplified.',z:!s.hayHR?'hr':'oc'};
 if(c.triplete)return{t:'The dye got trapped in the triplet state',p:'Without circulation, molecules that move to the triplet state stay there for microseconds and absorb exactly the laser light. That is why continuous dye lasers use a jet that renews the liquid.',z:'chorro'};
 if(!c.absorbe)return{t:'The medium does not absorb that pump',p:s.bomba==='desc'||s.bomba==='corr'?`The ${M} does not conduct electricity in that way: it needs optical pumping.`:P.gas?`The ${M} is a gas: it is pumped with an electrical discharge that excites its atoms by collisions, not with light.`:`The energy of those photons does not match a useful absorption band of the ${M} for this laser. The light passes through without exciting it.`,z:'bomba'};
 if(!c.ok)return{t:'The mirrors are for a different color',p:`The ${M} emits at ${c.lam} nm and these mirrors do not reflect that wavelength. They behave like ordinary glass and the light escapes.`,z:'oc'};
 if(s.hayLente===false&&!c.diodo&&!P.gas&&s.bomba!=='lamp'&&c.umbral===null)return{t:'The pump arrives spread out',p:'Without the focusing lens, the diode light fans out and covers a large area of the crystal. The inversion per watt is so low that not even the maximum pump reaches threshold.',z:'bomba'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'Heat turned the crystal into a lens',p:`Pumping heats the center of the crystal more than the edge, and the refractive index changes with temperature. The crystal acts as a lens with a focal length of ${n(c.fT)} mm, and with it the resonator is no longer stable (g₁g₂ = ${n(c.G)}). Lower the pumping, shorten the resonator or use a mirror with a different curvature.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'The resonator is unstable',p:`The product g₁g₂ is ${n(c.G)} and must lie between 0 and 1. On each round trip the ray spreads out more, until it leaves the resonator. With enough gain a laser can overcome that loss; this one does not have it.`,z:'oc'};
 if(c.tras<.6)return{t:'The mirror is misaligned',p:`The beam axis has shifted by ${n(c.dx)} µm and barely passes through the pumped region anymore: it uses only ${n(c.tras*100)} % of the gain.`,z:'oc'};
 if(c.gan<0)return{t:'The medium absorbs its own light',p:`Only ${n(c.f2*100)} % of the atoms are excited. In this medium the lower laser level is populated, so the laser light is absorbed more than it is amplified.${s.medio==='rubi'?' Because it is a three-level system, ruby requires exciting more than half of the atoms.':''}`,z:'medio'};
 const d=[['util','The output coupler lets too much light escape',`With ${n(s.Roc)} % reflectivity, more light leaves on each round trip than the medium replaces.`,'oc'],['int','There are too many internal losses','Dust, scratches or poor polishing scatter the light on each round trip.','medio'],['dif','The beam no longer fits in the resonator','The beam is so wide that the edges clip it.','oc'],['qsw','The Q-switch adds too much loss','The cell removes a bit of light on each round trip, and this laser has very little gain.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&!P.ion&&c.umbral!==null&&s.P>c.umbral)return{t:'The current is too high',p:this.gasAlta[s.medio]||this.gasAlta.hene,z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'The pumping does not reach threshold',p:`The medium amplifies, but less than is lost per round trip. To match the losses you need ${this.pot(c.umbral,s,n)}.`,z:'bomba'};
 if(c.umbral!==null&&s.P>c.umbral)return{t:'The pumping is too high for this resonator',p:c.termico?`With less pumping it does lase. Heat turns the crystal into a ${n(c.fT)} mm lens that distorts the resonator mode until the losses win.`:'With less pumping it does lase: past a certain point, more pumping worsens the balance.',z:'bomba'};
 return{t:d[1],p:d[2]+' Not even the maximum pumping can make up for it.',z:d[3]};},
gasAlta:{hene:'Past the optimum, the electrons in the discharge also empty the excited level of neon. More current gives less gain.',hecd:'Past the optimum, the discharge de-excites the cadmium ions and the gain drops.',co2:'Too much current heats the gas: the lower laser level fills up and part of the CO₂ dissociates.'},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* What each change did physically */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Different atoms, different levels: it now emits at ${cb.lam} nm. The gain, the time an atom stays excited and the pump it absorbs also change.`;
 case'bomba':return cb.absorbe?`This source does match the absorption of the medium.`:'The new source does not match what the medium can absorb.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'More pumping heats the crystal more: its thermal lens became so strong that the resonator became unstable.';return cb.gan>=ca.gan?'More atoms reach the excited level and the gain rises.'+(cb.lasea?' Above threshold, the extra energy leaves as beam.':''):sube?(Fisica.MEDIOS[b.medio].gas?this.gasAlta[b.medio]||'More current lowered the gain.':'More pumping lowered the gain.'):'Fewer excited atoms: the gain drops.';
 case'L':return`The geometry changed: g₁g₂ went from ${n(ca.G)} to ${n(cb.G)}, and the longitudinal modes are now ${n(cb.dnu/1e6)} MHz apart. ${cb.estable?'The resonator is stable.':'The resonator is outside the stable region.'}`;
 case'l':if(Fisica.MEDIOS[b.medio].gas)return sube?'A longer tube amplifies more on each round trip.':'A shorter tube amplifies less on each round trip.';if(cb.diodo)return sube?`A longer chip amplifies more per round trip, but needs more current to reach transparency: threshold of ${n(cb.Ith*1000)} mA.`:`A shorter chip loses proportionally more light through the facets: threshold of ${n(cb.Ith*1000)} mA.`;return sube?'There is more medium: it absorbs more pump light and amplifies over a longer path. If the medium reabsorbs its own light, that loss grows too.':'There is less medium: it absorbs less pump light and amplifies over a shorter path.';
 case'R1':case'R2':return`The curvature focuses differently: g₁g₂ went from ${n(ca.G)} to ${n(cb.G)} and the beam radius in the medium is now ${n(cb.w)} µm.`;
 case'hayLente':return b.hayLente?'The lens concentrates the pump into a small spot: more gain for every watt.':'Without the lens, the pump arrives spread out and the gain per watt drops a lot.';case'esp':return cb.ok?'These mirrors do reflect the light of the medium.':'These mirrors do not reflect the wavelength of the medium.';
 case'Roc':return sube?'More light returns to the medium: the threshold drops, but a smaller fraction leaves on each round trip.':'More light leaves on each round trip: '+(cb.lasea?'the beam can grow, but the threshold rises.':'the threshold rises and is no longer reached.');
 case'tilt':return sube?'When tilted, the mirror shifts the beam axis and moves it out of the pumped region.':'The beam axis moves back toward the pumped region.';
 case'perd':return sube?'More light is lost on each round trip: the threshold rises and the power drops.':'Less light is lost on each round trip.';
 case'spot':if(cb.termico&&ca.estable&&!cb.estable)return'When the pump is concentrated, the heat is concentrated too: the thermal lens became so strong that the resonator became unstable.';return sube?'The pump is spread over a larger area: there is less gain per watt.':'The pump is concentrated: there is more gain per watt.';
 case'termica':return b.termica?`The heat from pumping acts again as a lens with a focal length of ${n(cb.fT)} mm.`:'Heating of the crystal is ignored: the resonator behaves as if it were cold.';
 case'T':return b.T>a.T?`When it heats up, more carriers escape and recombine without giving light: the threshold current rose to ${n(cb.Ith*1000)} mA. The wavelength shifted to ${cb.lam} nm.`:`When it cools down, the threshold current drops (${n(cb.Ith*1000)} mA) and the wavelength shifts to ${cb.lam} nm.`;
 case'Rb':return b.Rb>a.Rb?'The rear facet now reflects almost everything: nearly all the light leaves through the front and the threshold drops.':'The rear facet is now a bare cleaved crystal face (32 %): light is lost out the back and the threshold rises.';
 case'flujo':return b.flujo?'The jet renews the molecules before they accumulate in their triplet state.':'Without flow, molecules accumulate in the triplet state, which absorbs the laser light and lasts microseconds.';
 case'ml':return b.ml?'A saturable absorber passes only the most intense peaks, and the resonator modes lock in phase.':'The laser returns to continuous operation.';
 case'shg':return b.shg?(cb.shg?`The nonlinear crystal generates light at twice the frequency, at ${cb.shg.lam} nm.`:'The crystal is in place, but with no emission there is nothing to double.'):'Without the crystal, only the fundamental wavelength comes out.';
 case'qsw':return b.qsw?(cb.q?'The laser stores energy and releases it in pulses. The average power is similar or lower, but the peak power is huge.':'The cell adds a loss. Here it does not produce a giant pulse.'):'The laser emits again without holding back energy.';
 default:return b[k]?'The part is back in place.':'You removed an essential part.';}},
retos:[
 {t:'More curved output coupler',q:'The Nd:YAG resonator is 120 mm long. If you replace the output coupler with one of 100 mm curvature, will it keep lasing?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Pumping at maximum',q:'You raise the Nd:YAG pump from 8 to 20 W. Will it keep lasing?',m:'ndyag',c:{P:20},k:'P'},
 {t:'He-Ne mirrors',q:'You put He-Ne mirrors on the Nd:YAG. Will it lase?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'More current for the He-Ne',q:'You raise the He-Ne current from 6.5 to 13 mA. Will it keep lasing?',m:'hene',c:{P:13},k:'P'},
 {t:'90 % output coupler',q:'A 90 % output coupler works well in Nd:YVO₄. Will it work in the He-Ne?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Half power for the ruby',q:'You lower the ruby lamp to half, 10 kW. Will it keep lasing?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Hot diode',q:'The 1550 nm diode runs at 40 mA and 25 °C. If the chip heats up to 140 °C, will it keep lasing?',m:'dingaasp',c:{T:140},k:'T'},
 {t:'Still dye',q:'You turn off the pump that circulates the rhodamine. Will it keep lasing?',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'Cleaved fiber',q:'In the ytterbium fiber you replace the 25 % output grating with a flat cleave that reflects 4 %. Will it keep lasing?',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'70 % output coupler',q:'In the Nd:YAG you lower the output coupler reflectivity from 95 to 70 %. Will it keep lasing?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
