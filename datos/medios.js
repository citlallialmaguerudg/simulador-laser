/* Datos de los láseres. Para agregar uno: copia una entrada, cambia sus valores y cita la fuente de cada número.
   Unidades: lam nm; se, sa cm²; tau s; N iones/cm³; abs 1/cm; K W/(cm·K); dndT 1/K; distancias de ref en mm.
   verificado: 'si' = todos los números con fuente; 'parcial' = alguno es supuesto del modelo; 'no' = sin fuente. */
(function(root){
const RP={yag:'https://www.rp-photonics.com/yag_lasers.html',yvo:'https://www.rp-photonics.com/vanadate_lasers.html',ti:'https://www.rp-photonics.com/titanium_sapphire_lasers.html',ruby:'https://www.rp-photonics.com/ruby_lasers.html',hene:'https://www.rp-photonics.com/helium_neon_lasers.html'};
const base={hayMedio:true,hayBomba:true,hayHR:true,hayOC:true,R1:0,R2:500,tilt:0,perd:1,spot:200,qsw:false,termica:true,flujo:true,Rb:95,T:25};
const medios={
 ndyag:{plataforma:'solido',lam:1064,se:2.8e-19,sa:0,tau:230e-6,N:1.38e20,n:1.82,niveles:4,abs:{d808:7},lamp:.05,K:.12,dndT:8e-6,color:0xc9a6d8,verificado:'parcial',
  fuentes:[['σ, τ, N (1 %), n, K, dn/dT','RP Photonics, «YAG lasers»',RP.yag],['Absorción efectiva a 808 nm','Supuesto: ~70 % del pico (σa = 7.7×10⁻²⁰ cm²) por el ancho del diodo',RP.yag],['Eficiencia con lámpara','Supuesto del modelo','']],
  ref:{bomba:'d808',P:8,esp:'e1064',Roc:95,L:120,l:10,R2:1000,spot:250}},
 ndyvo:{plataforma:'solido',lam:1064,se:1.14e-18,sa:0,tau:90e-6,N:1.24e20,n:2.17,niveles:4,abs:{d808:31},lamp:.02,K:.05,dndT:3e-6,color:0xb9a7e0,verificado:'parcial',
  fuentes:[['σ (polarización c), τ, N (1 %), n, K','RP Photonics, «Vanadate lasers»',RP.yvo],['Absorción efectiva a 808 nm','Supuesto: ~40 % del pico (σa = 60×10⁻²⁰ cm²)',RP.yvo],['dn/dT','Supuesto del modelo','']],
  ref:{bomba:'d808',P:6,esp:'e1064',Roc:90,L:120,l:5,R2:1000}},
 ndvid:{plataforma:'solido',lam:1053,se:3.9e-20,sa:0,tau:350e-6,N:3e20,n:1.505,niveles:4,abs:{d808:4},lamp:.06,K:.0057,dndT:-9e-6,color:0xd8a0c8,verificado:'parcial',
  fuentes:[['σ (3.6–3.9×10⁻²⁰ cm²) de vidrios de fosfato','He et al., High Power Laser Sci. Eng. (2017)','https://dx.doi.org/10.1017/hpl.2016.46'],['λ, n, dn/dT, τ (vidrio N51)','Hoja de datos N51, optics.org','https://optics.org/products/P000022388'],['Absorción y eficiencia con lámpara','Supuesto del modelo','']],
  ref:{bomba:'lamp',P:12000,esp:'e1064',Roc:80,L:300,l:80}},
 rubi:{plataforma:'solido',lam:694,se:2.5e-20,sa:2.5e-20,tau:3e-3,N:1.6e19,n:1.76,niveles:3,abs:{v532:1},lamp:.08,K:.42,dndT:1e-6,color:0xe0284a,verificado:'parcial',
  fuentes:[['λ = 694.3 nm, tres niveles, bombeo verde y azul','RP Photonics, «Ruby lasers»',RP.ruby],['N (0.05 %), n, K, dn/dT','Physics of Solid-State Lasers, cap. 1.3','https://www.globalspec.com/reference/73009/203279/1-3-ruby-lasers'],['τ ≈ 3 ms','Wikipedia, «Ruby laser»','https://en.wikipedia.org/wiki/Ruby_laser'],['σ = 2.5×10⁻²⁰ cm²','Valor de libro de texto (Koechner); sin fuente en línea verificada','']],
  ref:{bomba:'lamp',P:20000,esp:'e694',Roc:80,L:300,l:75}},
 ybyag:{plataforma:'solido',lam:1030,se:2.2e-20,sa:1.2e-21,tau:950e-6,N:6.9e20,n:1.82,niveles:'q3',abs:{d940:5.2},lamp:0,K:.07,dndT:8e-6,color:0xd9d27a,verificado:'parcial',
  fuentes:[['σe, σa a 1030 nm, τ, σa a 940 nm','RP Photonics, «YAG lasers»',RP.yag],['N = 5 % de dopaje; absorción = σa(940)·N','Cálculo propio a partir de RP Photonics',RP.yag],['K reducida por el dopaje alto','Supuesto del modelo','']],
  ref:{bomba:'d940',P:15,esp:'e1064',Roc:95,L:150,l:3,R1:100,R2:100}},
 tizaf:{plataforma:'solido',lam:790,se:4.1e-19,sa:0,tau:3.2e-6,N:4.56e19,n:1.76,niveles:4,abs:{v532:2},lamp:.01,K:.33,dndT:1.3e-5,color:0xf08a7a,verificado:'parcial',
  fuentes:[['σ a 790 nm, τ, N (0.1 %), n, sintonía 650–1100 nm','RP Photonics, «Titanium–sapphire lasers»',RP.ti],['Absorción a 532 nm, K, dn/dT','Supuesto del modelo','']],
  ref:{bomba:'v532',P:15,esp:'e790',Roc:98,L:120,l:10,R1:100,R2:100,spot:150}},
 hene:{plataforma:'tubo',gas:true,lam:633,gmax:.0015,Iopt:6.5,Isat:30,n:1,niveles:4,abs:{},lamp:0,color:0xff8a5c,verificado:'parcial',
  fuentes:[['Ganancia de pequeña señal ≈ 15.5 % por metro','Medición de laboratorio, Universidad de Stanford','https://web.stanford.edu/~edwin98/HeNe.pdf'],['Pérdidas por vuelta menores a 1 %, corriente ≈ 10 mA, tubo de 15–50 cm','RP Photonics, «Helium–neon lasers»',RP.hene],['Corriente óptima e intensidad de saturación','Supuesto del modelo','']],
  ref:{bomba:'desc',P:6.5,esp:'e633',Roc:99,L:380,l:300,perd:.5}},
 // ---- Gas: tubo de descarga. gmax ganancia máxima de pequeña señal (1/cm); Iopt corriente óptima; Isat intensidad de saturación (W/cm²); Imax tope del control.
 argon:{plataforma:'tubo',gas:true,ap:.1,lam:515,gmax:.004,Iopt:30,Imax:50,unidadI:'A',Isat:1300,n:1,niveles:4,abs:{},lamp:0,color:0x63e07a,brillo:0x7fa8ff,verificado:'parcial',
  fuentes:[['Líneas 514.5, 488.0 y 457.9 nm; tubo de ~1 m; eficiencia ~0.1 %','RP Photonics, «Ion lasers»','https://www.rp-photonics.com/ion_lasers.html'],['Ganancia y corriente óptima; saturación calibrada para dar la potencia típica','Supuesto del modelo','']],
  ref:{bomba:'desc',P:30,esp:'e515',Roc:95,L:1100,l:900,perd:.5,R2:3000}},
 kripton:{plataforma:'tubo',gas:true,ap:.1,lam:647,gmax:.002,Iopt:30,Imax:50,unidadI:'A',Isat:1200,n:1,niveles:4,abs:{},lamp:0,color:0xff6a5a,brillo:0xd6a8ff,verificado:'parcial',
  fuentes:[['Líneas 647.1, 568.2, 530.9 y 413.1 nm','RP Photonics, «Ion lasers»','https://www.rp-photonics.com/ion_lasers.html'],['Ganancia y corriente óptima; saturación calibrada para dar la potencia típica','Supuesto del modelo','']],
  ref:{bomba:'desc',P:30,esp:'e647',Roc:97,L:1100,l:900,perd:.5,R2:3000}},
 hecd:{plataforma:'tubo',gas:true,lam:442,gmax:.0012,Iopt:100,Imax:200,unidadI:'mA',Isat:500,n:1,niveles:4,abs:{},lamp:0,color:0x6a7dff,brillo:0xc8b8ff,verificado:'parcial',
  fuentes:[['Líneas 441.6, 353.6 y 325.0 nm; potencia del orden de 100 mW','RP Photonics, «Ion lasers»','https://www.rp-photonics.com/ion_lasers.html'],['Ganancia y corriente óptima; saturación calibrada para dar la potencia típica','Supuesto del modelo','']],
  ref:{bomba:'desc',P:100,esp:'e441',Roc:98,L:700,l:500,perd:.5,R2:1000}},
 co2:{plataforma:'tubo',gas:true,ap:.3,lam:10600,gmax:.006,Iopt:30,Imax:60,unidadI:'mA',Isat:1200,n:1,niveles:4,abs:{},lamp:0,color:0xff3d1f,brillo:0xff9ad6,verificado:'parcial',
  fuentes:[['λ = 10.6 µm (también 9.6 µm); mezcla CO₂, N₂ y He; eficiencia superior a 10 %','RP Photonics, «CO₂ lasers»','https://www.rp-photonics.com/co2_lasers.html'],['Ganancia y corriente óptima; saturación calibrada para dar la potencia típica','Supuesto del modelo','']],
  ref:{bomba:'desc',P:30,esp:'e10600',Roc:85,L:1000,l:800,perd:.5,R2:5000}},
 // ---- Fibra: w radio del modo en el núcleo (cm); abs absorción del bombeo por la cubierta (1/cm); longitud l en mm.
 ybfibra:{plataforma:'fibra',fibra:true,lam:1080,se:3e-21,sa:3e-23,tau:1e-3,N:5e19,n:1.45,niveles:'q3',abs:{d976:.005},lamp:0,w:6e-4,color:0xd9d27a,verificado:'parcial',
  fuentes:[['Emisión 1030–1100 nm; bombeo a 975 nm; red de Bragg de salida con 25 % de reflectancia','RP Photonics, «Fiber lasers»','https://www.rp-photonics.com/fiber_lasers.html'],['Secciones eficaces, τ, dopaje, núcleo y absorción de la cubierta','Valores típicos de fibra de sílice; supuesto del modelo','']],
  ref:{bomba:'d976',P:10,esp:'e1064',Roc:25,L:5000,l:5000,perd:1}},
 erfibra:{plataforma:'fibra',fibra:true,lam:1560,se:2.5e-21,sa:1.2e-21,tau:10e-3,N:1.5e19,n:1.45,niveles:'q3',abs:{d980:.003},lamp:0,w:4e-4,color:0xf0b8c8,verificado:'no',
  fuentes:[['Láseres de fibra de erbio a 1.5 µm','RP Photonics, «Fiber lasers»','https://www.rp-photonics.com/fiber_lasers.html'],['Secciones eficaces, τ, dopaje, núcleo y absorción','Valores típicos de libro de texto; pendientes de verificar','']],
  ref:{bomba:'d980',P:2,esp:'e1550',Roc:30,L:10000,l:10000,perd:1}},
 // ---- Colorante en chorro: secciones eficaces grandes, vida de nanosegundos.
 rodamina:{plataforma:'colorante',liquido:true,lam:590,se:2e-16,sa:0,tau:4e-9,N:3e17,n:1.36,niveles:4,abs:{v532:40},lamp:0,K:0,color:0xff8a3a,verificado:'parcial',
  fuentes:[['Bombeo a 532 nm, cintura de bombeo de ~20 µm, sintonía de decenas de nm, energía almacenada solo unos ns','RP Photonics, «Dye lasers»','https://www.rp-photonics.com/dye_lasers.html'],['σ, τ y concentración de rodamina 6G','Valores típicos de libro de texto; pendientes de verificar','']],
  ref:{bomba:'v532',P:4,esp:'e590',Roc:96,L:200,l:.3,R1:100,R2:100,spot:20,perd:.5,flujo:true}},
 // ---- Diodos: Jtr densidad de corriente de transparencia (A/cm²); Gg0 ganancia modal logarítmica (1/cm); T0 temperatura característica (K); dl corrimiento (nm/K).
 dgan:{plataforma:'diodo',diodo:true,lam:445,Jtr:400,Gg0:40,T0:150,ai:8,etai:.8,n:2.5,niveles:4,abs:{},Imax:3,color:0x4060ff,verificado:'parcial',
  fuentes:[['InGaN/GaN: 380–470 nm; corrimiento ≈ 0.3 nm/K','RP Photonics, «Laser diodes»','https://www.rp-photonics.com/laser_diodes.html'],['Corriente de transparencia, ganancia, T₀ y pérdidas','Supuesto del modelo','']],
  ref:{bomba:'corr',P:1.5,L:1000,l:1,spot:15,Roc:10,perd:8,Rb:95,T:25}},
 dalgainp:{plataforma:'diodo',diodo:true,lam:650,Jtr:250,Gg0:35,T0:70,ai:6,etai:.85,n:3.4,niveles:4,abs:{},Imax:3,color:0xff2030,verificado:'parcial',
  fuentes:[['AlGaInP/GaAs: 635–670 nm; corrimiento ≈ 0.3 nm/K','RP Photonics, «Laser diodes»','https://www.rp-photonics.com/laser_diodes.html'],['Corriente de transparencia, ganancia, T₀ y pérdidas','Supuesto del modelo','']],
  ref:{bomba:'corr',P:1,L:1000,l:1,spot:50,Roc:10,perd:6,Rb:95,T:25}},
 dalgaas:{plataforma:'diodo',diodo:true,lam:808,Jtr:150,Gg0:30,T0:120,ai:4,etai:.9,n:3.6,niveles:4,abs:{},Imax:3,color:0xc02a50,verificado:'parcial',
  fuentes:[['AlGaAs/GaAs: 720–850 nm; 808 nm a ~1.2 A y ~1.8 V para 1 W; corrimiento ≈ 0.3 nm/K','RP Photonics, «Laser diodes»','https://www.rp-photonics.com/laser_diodes.html'],['Corriente de transparencia, ganancia, T₀ y pérdidas','Supuesto del modelo','']],
  ref:{bomba:'corr',P:1.2,L:1000,l:1,spot:100,Roc:10,perd:4,Rb:95,T:25}},
 dingaas:{plataforma:'diodo',diodo:true,lam:976,Jtr:120,Gg0:30,T0:150,ai:3,etai:.92,n:3.5,niveles:4,abs:{},Imax:3,color:0x902a50,verificado:'parcial',
  fuentes:[['InGaAs/GaAs: 900–1100 nm; los diodos de 940–980 nm son los más eficientes','RP Photonics, «Laser diodes»','https://www.rp-photonics.com/laser_diodes.html'],['Corriente de transparencia, ganancia, T₀ y pérdidas','Supuesto del modelo','']],
  ref:{bomba:'corr',P:1.2,L:1500,l:1.5,spot:100,Roc:10,perd:3,Rb:95,T:25}},
 dingaasp:{plataforma:'diodo',diodo:true,lam:1550,Jtr:200,Gg0:30,T0:60,ai:10,etai:.8,n:3.4,niveles:4,abs:{},Imax:.2,color:0x804060,verificado:'parcial',
  fuentes:[['InGaAsP/InP: 1.2–2.0 µm','RP Photonics, «Laser diodes»','https://www.rp-photonics.com/laser_diodes.html'],['Corriente de transparencia, ganancia, T₀ (bajo, típico de InP) y pérdidas','Supuesto del modelo','']],
  ref:{bomba:'corr',P:.04,L:300,l:.3,spot:4,Roc:32,perd:10,Rb:95,T:25}}
};
const bombeos={d808:{lam:808,max:20},d940:{lam:940,max:20},d976:{lam:976,max:40},d980:{lam:980,max:5},v532:{lam:532,max:20},lamp:{lam:600,max:25000},desc:{max:15},corr:{max:3}};
const espejos={e441:[420,460],e515:[500,530],e590:[550,650],e633:[600,660],e647:[630,660],e694:[670,720],e790:[700,900],e1064:[1000,1100],e1550:[1500,1600],e10600:[9000,11000]};
for(const k in medios)medios[k].ref={...base,medio:k,...medios[k].ref};
root.DATOS={medios,bombeos,espejos,base};
})(typeof window!=='undefined'?window:globalThis);
