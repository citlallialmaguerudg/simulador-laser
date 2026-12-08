/* Datos de los láseres. Para agregar uno: copia una entrada, cambia sus valores y cita la fuente de cada número.
   Unidades: lam nm; se, sa cm²; tau s; N iones/cm³; abs 1/cm; K W/(cm·K); dndT 1/K; distancias de ref en mm.
   verificado: 'si' = todos los números con fuente; 'parcial' = alguno es supuesto del modelo; 'no' = sin fuente. */
(function(root){
const RP={yag:'https://www.rp-photonics.com/yag_lasers.html',yvo:'https://www.rp-photonics.com/vanadate_lasers.html',ti:'https://www.rp-photonics.com/titanium_sapphire_lasers.html',ruby:'https://www.rp-photonics.com/ruby_lasers.html',hene:'https://www.rp-photonics.com/helium_neon_lasers.html'};
const base={hayMedio:true,hayBomba:true,hayHR:true,hayOC:true,R1:0,R2:500,tilt:0,perd:1,spot:200,qsw:false,termica:true};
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
  ref:{bomba:'desc',P:6.5,esp:'e633',Roc:99,L:380,l:300,perd:.5}}
};
const bombeos={d808:{lam:808,max:20},d940:{lam:940,max:20},v532:{lam:532,max:20},lamp:{lam:600,max:25000},desc:{max:15}};
const espejos={e633:[600,660],e694:[670,720],e790:[700,900],e1064:[1000,1100]};
for(const k in medios)medios[k].ref={...base,medio:k,...medios[k].ref};
root.DATOS={medios,bombeos,espejos,base};
})(typeof window!=='undefined'?window:globalThis);
