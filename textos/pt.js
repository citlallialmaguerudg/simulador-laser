/* Textos em português do Brasil. Para traduzir: copie este arquivo como textos/xx.js, troque 'pt' pelo código do idioma,
   traduza apenas os textos (não as chaves) e adicione o arquivo à lista de index.html. */
(window.TEXTOS=window.TEXTOS||{}).pt={
lang:'pt',nombre:'Português',num:'pt-BR',
ui:{verFicha:'Ver ficha completa',mArmar:'Montar do zero',mArmados:'Lasers prontos',bandeja:'Peças',elige:'Qual laser você quer montar?',faltan:'Faltam peças',faltanP:x=>`Coloque na bancada: ${x}.`,pasoInicio:'A bancada está vazia. Toque em uma peça da bandeja para colocá-la. Algumas peças têm variantes: escolha bem, porque nem todas funcionam juntas.',encendido:'Você o ligou!',encendidoP:'Você montou um laser que funciona. Toque em qualquer peça em 3D para ver a ficha dela, ou troque uma variante para ver o que acontece.',alTaller:'Levar este laser para a oficina completa',puesta:'Colocada',quitar:'Remover',requerida:'necessária',opcional:'opcional',divulgacion:'Divulgação',estudiante:'Estudante',referencias:'Referências',sinFicha:'Ficha em preparação.',completa:'Tela cheia',salirCompleta:'Sair da tela cheia',titulo:'Oficina de lasers',elegir:'Escolher laser',idioma:'Idioma',escena:'Laser em 3D',cerrar:'Fechar',desarmar:'Desmontar',armar:'Montar',cuanto:'Quanto desmontar',
 deshacer:'Desfazer',restablecer:'Restaurar',gMedio:'Meio ativo',gBomba:'Bombeio',gCav:'Cavidade',gEsp:'Espelhos e perdas',gPiezas:'Peças instaladas',
 vuelta:'Cada volta dentro da cavidade',predice:'Preveja o que vai acontecer',fCurva:'Saída em função do bombeio',fEst:'Estabilidade: o ponto deve cair na região verde',fNiv:'O que os átomos fazem',
 nota:'Modelo de estado estacionário com parâmetros citados em «Fontes deste laser». Alguns valores são suposições do modelo e estão marcados. As distâncias e a espessura do feixe não estão em escala.',
 lasea:'Está lasando',noLasea:'Não lasa',pico:'pico',en:'em',ir:'infravermelho (desenhado em vermelho)',
 quePasara:'O que vai acontecer?',si:'Sim, continuará',no:'Não, vai se apagar',salir:'Sair',acerto:'Você acertou.',fallo:'Não foi assim.',siguio:'Continuou lasando.',apago:'Apagou.',
 volvio:'Voltou a lasar!',supera:'O laser emite: o ganho fica igual às perdas',satura:'Com o laser ligado, a luz satura o ganho até igualá-lo às perdas (linha branca).',qNo:t=>`Este meio não armazena energia: seu nível superior vive apenas ${t}. O Q-switch não produz um pulso gigante, só adiciona perda.`,
 qsw:(r,p)=>`Inversão inicial ${r} vezes acima do limiar; pico de ${p}.`,amplifica:x=>`Sem emitir, o meio amplificaria ${x} vezes o que se perde a cada volta. Ao ligar, a luz satura esse ganho e o deixa igual às perdas; o bombeio que sobra sai como feixe.`,
 inicio:'Mova um controle ou retire uma peça. Aqui você verá o que mudou e, se o laser se apagar, por quê e como acendê-lo.',cambio:'Mudança',
 todo:'É preciso corrigir tudo isto:',cualquiera:'Qualquer uma destas mudanças o acende:',esto:'Isto o acende:',corregirTodo:'Corrigir tudo',
 antes:'Antes',ahora:'Agora',inalcanzable:'Inalcançável',dSalida:'Saída',dLam:'Comprimento de onda',dUmbral:'Limiar',dGan:'Ganho de pequeno sinal',dPerd:'Perda por volta',dRadio:'Raio do feixe no meio',dEst:'Estabilidade g₁g₂',dModos:'Separação de modos',dTerm:'Lente térmica',sinLente:'Nenhuma',
 gana:'Ganha',pierde:'Perde',pUtil:'Sai pelo acoplador',pHr:'Espelho de alta refletividade',pInt:'Sujeira',pDif:'Sai da cavidade',pQsw:'Q-switch',
 maximo:'Máximo',nunca:'Não acende com nenhum bombeio',umbral:'limiar',excitado:'Excitado',bajo:'Nível inferior do laser',fundamental:'Fundamental',pulsos:'pulsos de',dPulso:'Duração do pulso',dShg:'Segundo harmônico',mlNo:x=>`Com travamento de modos, cabem apenas ${x} modos na largura de banda do meio: não é suficiente para formar pulsos. É preciso um meio de banda larga, como o Ti:safira.`,mlSi:(x,t,f)=>`Cerca de ${x} modos se somam em fase e formam pulsos de ${t} que se repetem ${f} milhões de vezes por segundo. A duração é o limite teórico permitido pela largura de banda do meio.`,shgTxt:(e,l)=>`O cristal converte ${e} % da luz para ${l} nm. A conversão cresce com a potência de pico, por isso funciona muito melhor com pulsos.`,bc:'Banda de condução',bv:'Banda de valência',bandas:'Semicondutor: bandas, não níveis',tres:'Três níveis',casiTres:'Quase três níveis',cuatro:'Quatro níveis',
 guia:'Guia do professor',fuentes:'Fontes deste laser',catalogo:'Catálogo completo',buscar:'Buscar laser',soloExplorar:'Apenas para explorar: este laser pode ser desmontado, mas sua física não é simulada.',simular:'Simular um parecido',simularEste:'Simular este laser',fEmision:'Emissão',fBombeo:'Bombeio',fDistingue:'O que o distingue',volver:'Voltar à oficina',fams:{solido:'Estado sólido',fibra:'Fibra',diodo:'Semicondutores',tubo:'Gás',vapor:'Vapor metálico',liquido:'Líquidos, orgânicos e biológicos',quimico:'Químicos',fel:'Elétrons livres e raios X',emergente:'Emergentes',pariente:'Parentes do laser'},verif:{si:'Verificado',parcial:'Parcialmente verificado',no:'Não verificado'},supuesto:'suposição do modelo'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:vidro',rubi:'Rubi',ybyag:'Yb:YAG',tizaf:'Ti:safira',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'Alexandrita',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'He-Ne',argon:'Íon argônio',kripton:'Íon criptônio',hecd:'He-Cd',co2:'CO₂',ybfibra:'Fibra de itérbio',erfibra:'Fibra de érbio',rodamina:'Rodamina 6G',dgan:'Diodo InGaN (445 nm)',dalgainp:'Diodo AlGaInP (650 nm)',dalgaas:'Diodo AlGaAs (808 nm)',dingaas:'Diodo InGaAs (976 nm)',dingaasp:'Diodo InGaAsP (1550 nm)'},
familias:{solido:'Estado sólido',tubo:'Gás',fibra:'Fibra',colorante:'Corante',diodo:'Diodo'},
bombeos:{d808:'Diodo de 808 nm',d940:'Diodo de 940 nm',d976:'Diodo de 976 nm',d980:'Diodo de 980 nm',d444:'Diodo azul de 444 nm',d670:'Diodo vermelho de 670 nm',d785:'Diodo de 785 nm',t1908:'Laser de túlio de 1908 nm',v532:'Laser verde de 532 nm',lamp:'Lâmpada de flash',desc:'Descarga elétrica',corr:'Corrente elétrica direta'},
espejos:{e441:'Para 420–460 nm (azul)',e515:'Para 500–530 nm (verde)',e590:'Para 550–650 nm',e633:'Para 633 nm (vermelho)',e647:'Para 630–660 nm',e694:'Para 694 nm (rubi)',e790:'Para 700–900 nm',e1064:'Para 1000–1100 nm',e1550:'Para 1500–1600 nm',e2000:'Para 1,9–2,15 µm',e2400:'Para 2,1–2,8 µm',e2900:'Para 2,8–3,1 µm',e10600:'Para 9–11 µm (ZnSe)'},
ctl:{hayLente:'Lente de focalização',modo:'Modo de operação',shg:'Duplicar a frequência (cristal não linear)',ml:'Travamento de modos',T:'Temperatura do chip',Rb:'Face traseira',flujo:'Fazer o corante circular',Pdiodo:'Corrente',ldiodo:'Comprimento do chip',spotdiodo:'Largura da faixa (stripe)',Rocdiodo:'Refletividade da face frontal',perddiodo:'Perdas internas',lfibra:'Comprimento da fibra',Rocfibra:'Refletividade da rede de saída',lchorro:'Espessura do jato',ltubo:'Comprimento do tubo',medio:'Meio ativo',bomba:'Tipo de bombeio',P:'Potência de bombeio',Pgas:'Corrente de descarga',Plamp:'Potência de pico da lâmpada',L:'Distância entre espelhos',l:'Comprimento do meio',R1:'Curvatura do espelho de alta refletividade',R2:'Curvatura do acoplador',esp:'Revestimento dos espelhos',Roc:'Refletividade do acoplador',tilt:'Inclinação do acoplador',perd:'Sujeira e perdas internas',spot:'Raio do ponto de bombeio',qsw:'Colocar Q-switch',termica:'Incluir lente térmica',hayMedio:'Meio ativo',hayBomba:'Bombeio',hayHR:'Espelho de alta refletividade',hayOC:'Acoplador'},
plano:'Plano',
piezas:{
 hr:['Espelho de alta refletividade','Reflete quase toda a luz e a devolve ao meio. No bombeio pela extremidade, deixa passar a luz da bomba.'],
 oc:['Acoplador de saída','Espelho parcial: devolve quase toda a luz e deixa sair uma parte, que é o feixe útil. Você pode arrastá-lo para alterar a cavidade.'],
 medio:['Meio ativo','É onde ocorre a emissão estimulada. Seus átomos determinam o comprimento de onda.'],
 soporte:['Suporte dissipador','Cobre que segura o cristal e retira calor dele.'],
 tubo:['Tubo de gás','Contém o gás ativo a baixa pressão.'],
 elec:['Eletrodos','Aplicam a alta tensão que mantém a descarga.'],
 bomba:['Fonte de bombeio','Fornece a energia que leva os átomos ao nível excitado.'],
 lente:['Lente de focalização','Concentra a bomba em um ponto pequeno dentro do cristal.'],
 lamp:['Lâmpadas de flash','Iluminam a barra pelos lados com luz branca intensa.'],
 refl:['Refletor','Direciona a luz das lâmpadas para a barra.'],
 qsw:['Q-switch','Bloqueia a cavidade enquanto a energia se acumula e a abre de repente: sai um pulso curto.'],
 med:['Medidor de potência','Mede o feixe que sai.'],
 perilla:['Parafusos de alinhamento','Inclinam o espelho em miliradianos.'],
 fibra:['Fibra dopada','O núcleo, de alguns micrômetros, contém os íons ativos. A luz é guiada, então não é preciso alinhar espelhos.'],
 fbg1:['Rede de Bragg traseira','Franjas gravadas no núcleo que refletem quase 100 % em uma banda estreita. Funciona como espelho de alta refletividade.'],
 fbg2:['Rede de Bragg de saída','Reflete apenas uma parte; o restante sai como feixe útil.'],
 carrete:['Carretel','Enrola vários metros de fibra em pouco espaço.'],
 empalme:['Emenda e combinador','Une o diodo de bombeio à casca da fibra.'],
 chip:['Chip semicondutor','A junção p-n onde elétrons e lacunas se recombinam e emitem luz. Mede cerca de um milímetro.'],
 caras:['Faces do chip','As extremidades clivadas do cristal funcionam como espelhos; podem receber revestimentos.'],
 disip:['Dissipador','Cobre que retira o calor do chip; a temperatura altera o limiar e a cor.'],
 colim:['Lente colimadora','O feixe sai muito aberto da pequena face do chip; a lente o torna paralelo.'],
 chorro:['Jato de corante','Uma lâmina fina de rodamina dissolvida que flui sem parar entre os espelhos.'],
 bombacol:['Bomba de circulação','Movimenta o corante para renovar as moléculas.'],
 brewster:['Janelas de Brewster','Janelas inclinadas que deixam passar sem perdas uma polarização.'],
 chaqueta:['Resfriamento por água','Retira o calor da descarga.'],
 caja:['Câmara de descarga','Caixa com o gás sob pressão; a descarga é transversal ao feixe e dura nanossegundos.'],
 camara:['Câmara de reação','Aqui os gases se misturam e reagem; a reação química deixa moléculas excitadas.'],
 toberas:['Bocais','Injetam os gases em alta velocidade através da zona do feixe.'],
 escape:['Exaustão','Retira os gases já usados; o meio ativo é renovado o tempo todo.'],
 canon:['Acelerador de elétrons','Produz um feixe de elétrons a quase a velocidade da luz.'],
 ondulador:['Ondulador','Ímãs de polos alternados que fazem os elétrons zigue-zaguearem; ao se curvarem, emitem luz que é amplificada.'],
 dump:['Absorvedor do feixe','Detém os elétrons depois do ondulador.'],
 ktp:['Cristal duplicador','Cristal não linear (KTP para 1 µm; BBO ou LBO para outros comprimentos de onda) que converte dois fótons em um com o dobro da energia.'],
 sesam:['Espelho absorvedor saturável','Absorve a luz fraca e reflete a intensa: favorece os pulsos e coloca os modos em fase.'],
 chipmicro:['Microcavidade','Estrutura de micrômetros que confina a luz: disco, anel, cristal fotônico ou a própria amostra.'],
 objetivo:['Objetiva de microscópio','Foca o bombeio e coleta a emissão de uma estrutura minúscula.']},
modos:{cw:'Contínuo',qsw:'Q-switch (pulsos de ns)',ml:'Travamento de modos (pulsos ultracurtos)'},
kits:{
 ndyag:{n:'Nd:YAG com bombeio por diodo',nota:'Dica: o bombeio deve coincidir com uma banda de absorção do cristal e os espelhos com o comprimento de onda de emissão dele.',slots:[
  ['bomba',1,[['Diodo de 808 nm',{hayBomba:true,bomba:'d808'}],['Diodo de 940 nm',{hayBomba:true,bomba:'d940'}]]],
  ['lente',0,[['Lente de focalização',{hayLente:true}]]],
  ['hr',1,[['Espelho de alta refletividade para 1064 nm',{hayHR:true,esp:'e1064'}],['Espelho de alta refletividade para 633 nm',{hayHR:true,esp:'e633'}]]],
  ['medio',1,[['Cristal de Nd:YAG',{hayMedio:true,medio:'ndyag'}],['Cristal de Yb:YAG',{hayMedio:true,medio:'ybyag'}]]],
  ['oc',1,[['Acoplador de 95 %',{hayOC:true,Roc:95}],['Acoplador de 40 %',{hayOC:true,Roc:40}]]]]},
 hene:{n:'Hélio-neônio',nota:'Dica: o He-Ne amplifica apenas alguns por cento a cada volta, então seus espelhos devem refletir quase tudo.',slots:[
  ['medio',1,[['Tubo de hélio e neônio',{hayMedio:true,medio:'hene'}]]],
  ['bomba',1,[['Fonte de alta tensão (6.5 mA)',{hayBomba:true,bomba:'desc',P:6.5}],['Fonte de alta tensão (14 mA)',{hayBomba:true,bomba:'desc',P:14}]]],
  ['hr',1,[['Espelho de alta refletividade para 633 nm',{hayHR:true,esp:'e633'}],['Espelho de alta refletividade para 1064 nm',{hayHR:true,esp:'e1064'}]]],
  ['oc',1,[['Acoplador de 99 %',{hayOC:true,Roc:99}],['Acoplador de 90 %',{hayOC:true,Roc:90}]]]]},
 dalgaas:{n:'Diodo laser de 808 nm',nota:'Dica: as faces de um chip semicondutor, cortadas ao longo da rede cristalina, refletem cerca de 32 % por si sós. Experimente ligá-lo antes de adicionar revestimentos.',slots:[
  ['disip',0,[['Dissipador de cobre',{}]]],
  ['medio',1,[['Chip de AlGaAs',{hayMedio:true,medio:'dalgaas'}]]],
  ['bomba',1,[['Fonte de corrente (1.2 A)',{hayBomba:true,bomba:'corr',P:1.2}],['Fonte de corrente (0.2 A)',{hayBomba:true,bomba:'corr',P:.2}]]],
  ['hr',0,[['Revestimento traseiro de 95 %',{hayHR:true,Rb:95}],['Face traseira sem revestimento (32 %)',{hayHR:true,Rb:32}]]],
  ['oc',0,[['Revestimento frontal de 10 %',{hayOC:true,Roc:10}]]]]}},
fix:{hayLente:'Coloque a lente de focalização',ml:'Volta à operação contínua',shg:'Retire o duplicador',T:'Resfrie o chip',Rb:'Revista a face traseira',flujo:'Faça o corante circular',hayMedio:'Coloque o meio ativo',hayBomba:'Conecte o bombeio',hayHR:'Coloque o espelho de alta refletividade',hayOC:'Coloque o acoplador',bomba:'Use um bombeio que o meio absorva',esp:'Troque o revestimento dos espelhos',tilt:'Alinhe o acoplador',R2:'Troque a curvatura do acoplador',R1:'Troque a curvatura do espelho de alta refletividade',L:'Corrija a distância entre espelhos',P:'Ajuste o bombeio',Roc:'Corrija a refletividade do acoplador',perd:'Limpe as superfícies',qsw:'Retire o Q-switch',termica:'Restaure a lente térmica',l:'Corrija o comprimento do meio',spot:'Corrija o ponto de bombeio'},
/* Por que não lasa. Retorna {t:título, p:explicação, peça} */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'Não há meio ativo',p:'Sem átomos para excitar, não há emissão estimulada. Os espelhos sozinhos não produzem luz.',z:'medio'};
 if(!s.hayBomba)return{t:'Não há bombeio',p:'Os átomos estão em seu nível inferior. Sem energia que os eleve, não há inversão de população.',z:'bomba'};
 if(c.diodo&&s.bomba!=='corr')return{t:'Um diodo é bombeado com corrente',p:'Em um diodo laser, elétrons e lacunas são injetados por corrente elétrica através da junção p-n. Escolha corrente elétrica direta.',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'O chip está quente demais para esta corrente':'A corrente não chega ao limiar',p:`Com ${n(s.T)} °C a corrente de limiar é de ${n(c.Ith*1000)} mA e você está aplicando ${n(s.P*1000)} mA.${s.T>45?' Ao esquentar, os portadores escapam dos poços quânticos e o ganho diminui.':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'Nem a corrente máxima alcança o limiar',p:`O limiar seria de ${n(c.Ith*1000)} mA. ${s.T>45?'O chip está muito quente: resfrie-o.':'Há perdas demais: revista as faces ou reduza as perdas internas.'}`,z:'chip'};
 if(!c.diodo&&(!s.hayHR||!s.hayOC))return{t:'A cavidade está aberta',p:'Falta um espelho. A luz atravessa o meio e vai embora, em vez de voltar para ser amplificada.',z:!s.hayHR?'hr':'oc'};
 if(c.triplete)return{t:'O corante ficou preso no estado tripleto',p:'Sem circulação, as moléculas que passam ao estado tripleto permanecem ali por microssegundos e absorvem justamente a luz do laser. Por isso os lasers de corante contínuos usam um jato que renova o líquido.',z:'chorro'};
 if(!c.absorbe)return{t:'O meio não absorve esse bombeio',p:s.bomba==='desc'||s.bomba==='corr'?`O ${M} não conduz eletricidade dessa forma: precisa de bombeio com luz.`:P.gas?`O ${M} é um gás: é bombeado com uma descarga elétrica que excita seus átomos por colisões, não com luz.`:`A energia desses fótons não coincide com uma banda de absorção do ${M} útil para este laser. A luz o atravessa sem excitá-lo.`,z:'bomba'};
 if(!c.ok)return{t:'Os espelhos são de outra cor',p:`O ${M} emite em ${c.lam} nm e estes espelhos não refletem esse comprimento de onda. Comportam-se como vidro comum e a luz escapa.`,z:'oc'};
 if(s.hayLente===false&&!c.diodo&&!P.gas&&s.bomba!=='lamp'&&c.umbral===null)return{t:'O bombeio chega disperso',p:'Sem a lente de focalização, a luz do diodo se abre e cobre uma área grande do cristal. A inversão por watt é tão baixa que nem o bombeio máximo alcança o limiar.',z:'bomba'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'O calor transformou o cristal em uma lente',p:`O bombeio aquece o centro do cristal mais que a borda, e o índice de refração muda com a temperatura. O cristal se comporta como uma lente de ${n(c.fT)} mm de distância focal, e com ela a cavidade deixa de ser estável (g₁g₂ = ${n(c.G)}). Reduza o bombeio, encurte a cavidade ou use um espelho com outra curvatura.`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'A cavidade é instável',p:`O produto g₁g₂ vale ${n(c.G)} e deve ficar entre 0 e 1. A cada volta o raio se abre mais, até sair da cavidade. Com muito ganho, um laser pode vencer essa perda; este não tem esse ganho.`,z:'oc'};
 if(c.tras<.6)return{t:'O espelho está desalinhado',p:`O eixo do feixe se deslocou ${n(c.dx)} µm e já quase não passa pela zona bombeada: aproveita apenas ${n(c.tras*100)} % do ganho.`,z:'oc'};
 if(c.gan<0)return{t:'O meio absorve a própria luz',p:`Apenas ${n(c.f2*100)} % dos átomos estão excitados. Neste meio, o nível inferior do laser está povoado, então a luz laser é absorvida mais do que amplificada.${s.medio==='rubi'?' Por ser de três níveis, o rubi exige excitar mais da metade.':''}`,z:'medio'};
 const d=[['util','O acoplador deixa escapar luz demais',`Com ${n(s.Roc)} % de refletividade, sai mais luz a cada volta do que o meio repõe.`,'oc'],['int','Há perdas internas demais','A poeira, os riscos ou um polimento ruim espalham a luz a cada volta.','medio'],['dif','O feixe já não cabe na cavidade','O feixe é tão largo que as bordas o recortam.','oc'],['qsw','O Q-switch adiciona perda demais','A célula retira um pouco de luz a cada volta, e este laser tem muito pouco ganho.','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&!P.ion&&c.umbral!==null&&s.P>c.umbral)return{t:'A corrente é alta demais',p:this.gasAlta[s.medio]||this.gasAlta.hene,z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'O bombeio não chega ao limiar',p:`O meio amplifica, mas menos do que se perde por volta. Para igualar, são necessários ${this.pot(c.umbral,s,n)}.`,z:'bomba'};
 if(c.umbral!==null&&s.P>c.umbral)return{t:'Há bombeio demais para esta cavidade',p:c.termico?`Com menos bombeio ele lasa. O calor transforma o cristal em uma lente de ${n(c.fT)} mm que deforma o modo da cavidade até as perdas vencerem.`:'Com menos bombeio ele lasa: passado certo ponto, mais bombeio piora o balanço.',z:'bomba'};
 return{t:d[1],p:d[2]+' Nem o bombeio máximo consegue compensar isso.',z:d[3]};},
gasAlta:{hene:'Passado o ponto ótimo, os elétrons da descarga também esvaziam o nível excitado do neônio. Mais corrente dá menos ganho.',hecd:'Passado o ponto ótimo, a descarga desexcita os íons de cádmio e o ganho diminui.',co2:'Corrente demais aquece o gás: o nível inferior do laser se povoa e parte do CO₂ se dissocia.'},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* O que cada mudança fez fisicamente */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`Outros átomos, outros níveis: agora a emissão é em ${cb.lam} nm. Também mudam o ganho, o tempo que o átomo permanece excitado e qual bombeio é absorvido.`;
 case'bomba':return cb.absorbe?`Esta fonte coincide com a absorção do meio.`:'A nova fonte não coincide com o que o meio pode absorver.';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'Mais bombeio aquece mais o cristal: sua lente térmica ficou tão forte que a cavidade se tornou instável.';return cb.gan>=ca.gan?'Mais átomos chegam ao nível excitado e o ganho aumenta.'+(cb.lasea?' Acima do limiar, a energia extra sai como feixe.':''):sube?(Fisica.MEDIOS[b.medio].gas?this.gasAlta[b.medio]||'Mais corrente diminuiu o ganho.':'Mais bombeio diminuiu o ganho.'):'Menos átomos excitados: o ganho diminui.';
 case'L':return`A geometria mudou: g₁g₂ passou de ${n(ca.G)} para ${n(cb.G)}, e os modos longitudinais ficaram separados por ${n(cb.dnu/1e6)} MHz. ${cb.estable?'A cavidade é estável.':'A cavidade ficou fora da zona estável.'}`;
 case'l':if(Fisica.MEDIOS[b.medio].gas)return sube?'Um tubo mais longo amplifica mais a cada volta.':'Um tubo mais curto amplifica menos a cada volta.';if(cb.diodo)return sube?`Um chip mais longo amplifica mais por volta, mas precisa de mais corrente para chegar à transparência: limiar de ${n(cb.Ith*1000)} mA.`:`Um chip mais curto perde proporcionalmente mais luz pelas faces: limiar de ${n(cb.Ith*1000)} mA.`;return sube?'Há mais meio: ele absorve mais bombeio e amplifica em um trecho maior. Se o meio reabsorve sua luz, essa perda também cresce.':'Há menos meio: ele absorve menos bombeio e amplifica em um trecho mais curto.';
 case'R1':case'R2':return`A curvatura foca de outro modo: g₁g₂ passou de ${n(ca.G)} para ${n(cb.G)} e o raio do feixe no meio agora é de ${n(cb.w)} µm.`;
 case'hayLente':return b.hayLente?'A lente concentra o bombeio em um ponto pequeno: mais ganho para cada watt.':'Sem a lente, o bombeio chega disperso e o ganho por watt cai muito.';case'esp':return cb.ok?'Estes espelhos refletem a luz do meio.':'Estes espelhos não refletem o comprimento de onda do meio.';
 case'Roc':return sube?'Volta mais luz ao meio: o limiar diminui, mas sai uma fração menor a cada volta.':'Sai mais luz a cada volta: '+(cb.lasea?'o feixe pode crescer, mas o limiar aumenta.':'o limiar aumenta e deixa de ser alcançado.');
 case'tilt':return sube?'Ao se inclinar, o espelho desloca o eixo do feixe e o tira da zona bombeada.':'O eixo do feixe volta para a zona bombeada.';
 case'perd':return sube?'Perde-se mais luz a cada volta: o limiar aumenta e a potência diminui.':'Perde-se menos luz a cada volta.';
 case'spot':if(cb.termico&&ca.estable&&!cb.estable)return'Ao concentrar o bombeio, o calor também se concentra: a lente térmica ficou tão forte que a cavidade ficou instável.';return sube?'O bombeio se distribui em mais área: há menos ganho por watt.':'O bombeio se concentra: há mais ganho por watt.';
 case'termica':return b.termica?`O calor do bombeio volta a agir como uma lente de ${n(cb.fT)} mm.`:'O aquecimento do cristal é ignorado: a cavidade se comporta como se estivesse fria.';
 case'T':return b.T>a.T?`Ao esquentar, mais portadores escapam e se recombinam sem emitir luz: a corrente de limiar subiu para ${n(cb.Ith*1000)} mA. O comprimento de onda se deslocou para ${cb.lam} nm.`:`Ao esfriar, a corrente de limiar diminui (${n(cb.Ith*1000)} mA) e o comprimento de onda se desloca para ${cb.lam} nm.`;
 case'Rb':return b.Rb>a.Rb?'A face traseira agora reflete quase tudo: quase toda a luz sai pela frente e o limiar diminui.':'A face traseira ficou como um simples corte do cristal (32 %): perde-se luz por trás e o limiar aumenta.';
 case'flujo':return b.flujo?'O jato renova as moléculas antes que se acumulem em seu estado tripleto.':'Sem fluxo, as moléculas se acumulam no estado tripleto, que absorve a luz laser e dura microssegundos.';
 case'ml':return b.ml?'Um absorvedor saturável deixa passar apenas os picos mais intensos, e os modos da cavidade entram em fase.':'O laser volta a operar de forma contínua.';
 case'shg':return b.shg?(cb.shg?`O cristal não linear gera luz com o dobro da frequência, em ${cb.shg.lam} nm.`:'O cristal está instalado, mas sem emissão não há nada para duplicar.'):'Sem o cristal, sai apenas o comprimento de onda fundamental.';
 case'qsw':return b.qsw?(cb.q?'O laser armazena energia e a libera em pulsos. A potência média é semelhante ou menor, mas a potência de pico é enorme.':'A célula adiciona uma perda. Aqui ela não produz um pulso gigante.'):'O laser volta a emitir sem reter energia.';
 default:return b[k]?'A peça voltou ao seu lugar.':'Você retirou uma peça essencial.';}},
retos:[
 {t:'Acoplador mais curvo',q:'A cavidade do Nd:YAG mede 120 mm. Se você trocar o acoplador por um de 100 mm de curvatura, ele continuará lasando?',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'Bombeio no máximo',q:'Você aumenta o bombeio do Nd:YAG de 8 para 20 W. Continuará lasando?',m:'ndyag',c:{P:20},k:'P'},
 {t:'Espelhos de He-Ne',q:'No Nd:YAG você coloca espelhos de um He-Ne. Ele lasará?',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'Mais corrente no He-Ne',q:'Você aumenta a corrente do He-Ne de 6,5 para 13 mA. Ele continuará lasando?',m:'hene',c:{P:13},k:'P'},
 {t:'Acoplador de 90 %',q:'Um acoplador de 90 % funciona bem no Nd:YVO₄. Funcionará no He-Ne?',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'Meia potência no rubi',q:'Você reduz a lâmpada do rubi à metade, 10 kW. Ele continuará lasando?',m:'rubi',c:{P:10000},k:'P'},
 {t:'Diodo quente',q:'O diodo de 1550 nm trabalha a 40 mA e 25 °C. Se o chip esquentar até 140 °C, ele continuará lasando?',m:'dingaasp',c:{T:140},k:'T'},
 {t:'Corante parado',q:'Você desliga a bomba que faz a rodamina circular. Ele continuará lasando?',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'Fibra clivada',q:'Na fibra de itérbio, você troca a rede de saída de 25 % por uma clivagem reta que reflete 4 %. Ela continuará lasando?',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'Acoplador de 70 %',q:'No Nd:YAG você reduz a refletividade do acoplador de 95 para 70 %. Ele continuará lasando?',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
