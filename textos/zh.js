/* 中文（简体）文本。翻译方法：将本文件复制为 textos/xx.js，把 'zh' 改为语言代码，只翻译文字内容（不要改键名），并把文件加入 index.html 的列表。 */
(window.TEXTOS=window.TEXTOS||{}).zh={
lang:'zh',nombre:'中文',num:'zh-CN',
ui:{verFicha:'查看完整资料卡',mArmar:'从零开始组装',mArmados:'现成的激光器',bandeja:'零件',elige:'你想组装哪种激光器？',faltan:'缺少零件',faltanP:x=>`请把这些放到台面上：${x}。`,pasoInicio:'台面是空的。点按零件托盘里的零件即可放上去。有些零件有不同的型号：要选对，因为并不是所有型号都能一起工作。',encendido:'你把它点亮了！',encendidoP:'你组装出了一台能工作的激光器。点按 3D 中的任意零件可查看它的资料卡，也可以更换某个型号，看看会发生什么。',alTaller:'把这台激光器带到完整工坊',puesta:'已放置',quitar:'移除',requerida:'必需',opcional:'可选',divulgacion:'科普',estudiante:'学生',referencias:'参考文献',sinFicha:'资料卡准备中。',completa:'全屏',salirCompleta:'退出全屏',titulo:'激光器工坊',elegir:'选择激光器',idioma:'语言',escena:'三维激光器',cerrar:'关闭',desarmar:'拆开',armar:'装配',cuanto:'拆开程度',
 deshacer:'撤销',restablecer:'重置',gMedio:'增益介质',gBomba:'泵浦',gCav:'谐振腔',gEsp:'反射镜与损耗',gPiezas:'已安装的部件',
 vuelta:'光在谐振腔内的每一次往返',predice:'先预测会发生什么',fCurva:'输出随泵浦的变化',fEst:'稳定性：该点必须落在绿色区域',fNiv:'原子在做什么',
 nota:'稳态模型，参数引自「本激光器的资料来源」。部分数值是模型的假设，已作标注。距离和光束粗细并非按比例绘制。',
 lasea:'正在出光',noLasea:'不出光',pico:'峰值',en:'于',ir:'红外光（绘制为红色）',
 quePasara:'会发生什么？',si:'会，继续出光',no:'不会，将熄灭',salir:'退出',acerto:'答对了。',fallo:'并非如此。',siguio:'继续出光。',apago:'熄灭了。',
 volvio:'又出光了！',supera:'激光器在出光：增益等于损耗',satura:'激光器开启后，光会使增益饱和，直到与损耗相等（白线）。',qNo:t=>`这种介质不储存能量：它的上能级只能存活 ${t}。Q 开关不会产生巨脉冲，只会增加损耗。`,
 qsw:(r,p)=>`初始粒子数反转为阈值的 ${r} 倍；峰值为 ${p}。`,amplifica:x=>`如果不出光，介质每往返一次会把光放大到损耗的 ${x} 倍。一旦起振，光会使这一增益饱和，使其等于损耗；多出来的泵浦则以光束的形式输出。`,
 inicio:'移动一个控件或取下一个部件。这里会显示发生了什么变化；如果激光熄灭，还会说明原因以及如何重新点亮。',cambio:'变化',
 todo:'需要把以下问题全部纠正：',cualquiera:'下列任何一项改动都能让它出光：',esto:'这样可以让它出光：',corregirTodo:'全部纠正',
 antes:'之前',ahora:'现在',inalcanzable:'无法达到',dSalida:'输出',dLam:'波长',dUmbral:'阈值',dGan:'小信号增益',dPerd:'每次往返的损耗',dRadio:'增益介质中的光束半径',dEst:'稳定性 g₁g₂',dModos:'模式间隔',dTerm:'热透镜',sinLente:'无',
 gana:'增益',pierde:'损耗',pUtil:'经输出耦合镜输出',pHr:'全反射镜',pInt:'污染',pDif:'漏出谐振腔',pQsw:'调Q开关',
 maximo:'最大',nunca:'任何泵浦都无法出光',umbral:'阈值',excitado:'激发态',bajo:'激光下能级',fundamental:'基频光',pulsos:'脉冲，每个',dPulso:'脉冲宽度',dShg:'二次谐波',mlNo:x=>`锁模时，增益介质带宽内只容纳 ${x} 个模式：不足以形成脉冲。需要宽带增益介质，例如 Ti:蓝宝石。`,mlSi:(x,t,f)=>`约 ${x} 个模式同相叠加，形成宽度为 ${t}、每秒重复 ${f} 百万次的脉冲。脉宽是增益介质带宽所允许的理论极限。`,shgTxt:(e,l)=>`晶体把 ${e} % 的光转换为 ${l} nm。转换效率随峰值功率增大，因此用脉冲时效果好得多。`,bc:'导带',bv:'价带',bandas:'半导体：是能带，不是能级',tres:'三能级',casiTres:'准三能级',cuatro:'四能级',
 guia:'教师指南',fuentes:'本激光器的资料来源',catalogo:'完整目录',buscar:'搜索激光器',soloExplorar:'仅供浏览：这种激光器可以拆开，但其物理过程不做模拟。',simular:'模拟一个相近的激光器',simularEste:'模拟这种激光器',fEmision:'发射',fBombeo:'泵浦',fDistingue:'特点',volver:'返回工坊',fams:{solido:'固体',fibra:'光纤',diodo:'半导体',tubo:'气体',vapor:'金属蒸气',liquido:'液体、有机与生物',quimico:'化学',fel:'自由电子与X射线',emergente:'新兴',pariente:'激光的近亲'},verif:{si:'已核实',parcial:'部分核实',no:'未核实'},supuesto:'模型假设'},
medios:{ndyag:'Nd:YAG',ndyvo:'Nd:YVO₄',ndvid:'Nd:玻璃',rubi:'红宝石',ybyag:'Yb:YAG',tizaf:'Ti:蓝宝石',ndylf:'Nd:YLF',prylf:'Pr:YLF',alexandrita:'紫翠玉',crlisaf:'Cr:LiSAF',eryag:'Er:YAG',tmyag:'Tm:YAG',hoyag:'Ho:YAG',crznse:'Cr:ZnSe',hene:'氦氖',argon:'氩离子',kripton:'氪离子',hecd:'氦镉',co2:'CO₂',ybfibra:'掺镱光纤',erfibra:'掺铒光纤',rodamina:'罗丹明6G',dgan:'InGaN 二极管（445 nm）',dalgainp:'AlGaInP 二极管（650 nm）',dalgaas:'AlGaAs 二极管（808 nm）',dingaas:'InGaAs 二极管（976 nm）',dingaasp:'InGaAsP 二极管（1550 nm）'},
familias:{solido:'固体',tubo:'气体',fibra:'光纤',colorante:'染料',diodo:'二极管'},
bombeos:{d808:'808 nm 二极管',d940:'940 nm 二极管',d976:'976 nm 二极管',d980:'980 nm 二极管',d444:'444 nm 蓝光二极管',d670:'670 nm 红光二极管',d785:'785 nm 二极管',t1908:'1908 nm 铥激光器',v532:'532 nm 绿光激光器',lamp:'闪光灯',desc:'放电',corr:'直接电流'},
espejos:{e441:'适用于 420–460 nm（蓝光）',e515:'适用于 500–530 nm（绿光）',e590:'适用于 550–650 nm',e633:'适用于 633 nm（红光）',e647:'适用于 630–660 nm',e694:'适用于 694 nm（红宝石）',e790:'适用于 700–900 nm',e1064:'适用于 1000–1100 nm',e1550:'适用于 1500–1600 nm',e2000:'适用于 1.9–2.15 µm',e2400:'适用于 2.1–2.8 µm',e2900:'适用于 2.8–3.1 µm',e10600:'适用于 9–11 µm（ZnSe）'},
ctl:{hayLente:'聚焦透镜',modo:'工作模式',shg:'倍频（非线性晶体）',ml:'锁模',T:'芯片温度',Rb:'后腔面',flujo:'使染料循环流动',Pdiodo:'电流',ldiodo:'芯片长度',spotdiodo:'条宽',Rocdiodo:'前腔面反射率',perddiodo:'内部损耗',lfibra:'光纤长度',Rocfibra:'输出光栅反射率',lchorro:'染料射流厚度',ltubo:'放电管长度',medio:'增益介质',bomba:'泵浦方式',P:'泵浦功率',Pgas:'放电电流',Plamp:'闪光灯峰值功率',L:'反射镜间距',l:'增益介质长度',R1:'全反射镜曲率',R2:'输出耦合镜曲率',esp:'反射镜镀膜',Roc:'输出耦合镜反射率',tilt:'输出耦合镜倾角',perd:'污染与内部损耗',spot:'泵浦光斑半径',qsw:'加入调Q开关',termica:'考虑热透镜',hayMedio:'增益介质',hayBomba:'泵浦',hayHR:'全反射镜',hayOC:'输出耦合镜'},
plano:'平面',
piezas:{
 hr:['全反射镜','把几乎全部的光反射回增益介质。在端面泵浦时，它允许泵浦光通过。'],
 oc:['输出耦合镜','部分反射镜：把大部分光反射回去，让一部分光射出，这就是有用的光束。可以拖动它来改变谐振腔。'],
 medio:['增益介质','受激辐射发生在这里。其原子决定了激光的波长。'],
 soporte:['散热支架','夹持晶体并为其导出热量的铜块。'],
 tubo:['气体放电管','内含低压的工作气体。'],
 elec:['电极','施加维持放电的高电压。'],
 bomba:['泵浦源','提供把原子激发到激发能级所需的能量。'],
 lente:['聚焦透镜','把泵浦光会聚到晶体内的一个小点上。'],
 lamp:['闪光灯','用强烈的白光从侧面照射晶体棒。'],
 refl:['反射器','把闪光灯的光导向晶体棒。'],
 qsw:['调Q开关','在能量积累期间封闭谐振腔，然后突然打开：输出一个短脉冲。'],
 med:['功率计','测量输出的光束。'],
 perilla:['调节螺钉','以毫弧度为单位倾斜反射镜。'],
 fibra:['掺杂光纤','几微米粗的纤芯含有激活离子。光被导引在光纤中传输，因此无需对准反射镜。'],
 fbg1:['后端布拉格光栅','刻写在纤芯中的条纹，在窄带内反射近 100 % 的光，起全反射镜的作用。'],
 fbg2:['输出布拉格光栅','只反射一部分光；其余的光作为有用光束射出。'],
 carrete:['光纤盘','把几米长的光纤盘绕在很小的空间里。'],
 empalme:['熔接点与合束器','把泵浦二极管与光纤的包层连接起来。'],
 chip:['半导体芯片','p-n 结所在之处，电子与空穴在此复合并发光。尺寸约一毫米。'],
 caras:['芯片腔面','晶体被解理出的两端起反射镜的作用；也可以镀膜。'],
 disip:['散热器','把芯片的热量导出的铜块；温度会改变阈值和颜色。'],
 colim:['准直透镜','光束从芯片的小腔面射出时发散得很厉害；透镜把它变成平行光。'],
 chorro:['染料射流','由溶解的罗丹明构成的薄液层，在反射镜之间不停地流动。'],
 bombacol:['循环泵','推动染料流动，使分子得到更新。'],
 brewster:['布儒斯特窗','倾斜放置的窗片，使一种偏振的光无损耗地通过。'],
 chaqueta:['水冷套','把放电产生的热量带走。'],
 caja:['放电腔','装有加压气体的腔体；放电方向与光束垂直，持续纳秒量级。'],
 camara:['反应室','气体在这里混合并发生反应；化学反应产生处于激发态的分子。'],
 toberas:['喷嘴','把气体高速喷射穿过光束区域。'],
 escape:['排气口','排出用过的气体；增益介质始终在更新。'],
 canon:['电子加速器','产生速度接近光速的电子束。'],
 ondulador:['波荡器','磁极交替排列的磁铁，使电子沿锯齿形轨迹运动；电子弯曲时发出的光得到放大。'],
 dump:['束流收集器','在波荡器之后使电子停下来。'],
 ktp:['倍频晶体','非线性晶体（1 µm 用 KTP，其他波长用 BBO 或 LBO），把两个光子转换成一个能量加倍的光子。'],
 sesam:['可饱和吸收镜','吸收弱光、反射强光：有利于形成脉冲并使各模式同相。'],
 chipmicro:['微腔','只有几微米大小、能约束光的结构：微盘、微环、光子晶体，或样品本身。'],
 objetivo:['显微物镜','聚焦泵浦光，并收集微小结构的发射光。']},
modos:{cw:'连续',qsw:'调Q（纳秒脉冲）',ml:'锁模（超短脉冲）'},
kits:{
 ndyag:{n:'Nd:YAG（二极管泵浦）',nota:'提示：泵浦光必须与晶体的某个吸收带吻合，反射镜必须与晶体的发射波长吻合。',slots:[
  ['bomba',1,[['808 nm 二极管',{hayBomba:true,bomba:'d808'}],['940 nm 二极管',{hayBomba:true,bomba:'d940'}]]],
  ['lente',0,[['聚焦透镜',{hayLente:true}]]],
  ['hr',1,[['1064 nm 全反射镜',{hayHR:true,esp:'e1064'}],['633 nm 全反射镜',{hayHR:true,esp:'e633'}]]],
  ['medio',1,[['Nd:YAG 晶体',{hayMedio:true,medio:'ndyag'}],['Yb:YAG 晶体',{hayMedio:true,medio:'ybyag'}]]],
  ['oc',1,[['95% 耦合镜',{hayOC:true,Roc:95}],['40% 耦合镜',{hayOC:true,Roc:40}]]]]},
 hene:{n:'氦氖激光器',nota:'提示：He-Ne 每往返一次只放大百分之几，所以它的反射镜必须几乎全部反射。',slots:[
  ['medio',1,[['氦氖管',{hayMedio:true,medio:'hene'}]]],
  ['bomba',1,[['高压电源（6.5 mA）',{hayBomba:true,bomba:'desc',P:6.5}],['高压电源（14 mA）',{hayBomba:true,bomba:'desc',P:14}]]],
  ['hr',1,[['633 nm 全反射镜',{hayHR:true,esp:'e633'}],['1064 nm 全反射镜',{hayHR:true,esp:'e1064'}]]],
  ['oc',1,[['99% 耦合镜',{hayOC:true,Roc:99}],['90% 耦合镜',{hayOC:true,Roc:90}]]]]},
 dalgaas:{n:'808 nm 二极管激光器',nota:'提示：半导体芯片沿晶格解理出的端面，本身就能反射约 32%。先试着点亮它，再考虑镀膜。',slots:[
  ['disip',0,[['铜散热器',{}]]],
  ['medio',1,[['AlGaAs 芯片',{hayMedio:true,medio:'dalgaas'}]]],
  ['bomba',1,[['电流源（1.2 A）',{hayBomba:true,bomba:'corr',P:1.2}],['电流源（0.2 A）',{hayBomba:true,bomba:'corr',P:.2}]]],
  ['hr',0,[['95% 后端镀膜',{hayHR:true,Rb:95}],['未镀膜的后端面（32%）',{hayHR:true,Rb:32}]]],
  ['oc',0,[['10% 前端镀膜',{hayOC:true,Roc:10}]]]]}},
fix:{hayLente:'放上聚焦透镜',ml:'恢复连续运转',shg:'取下倍频晶体',T:'冷却芯片',Rb:'给后腔面镀膜',flujo:'让染料循环流动',hayMedio:'放入增益介质',hayBomba:'接通泵浦',hayHR:'放入全反射镜',hayOC:'放入输出耦合镜',bomba:'改用增益介质能吸收的泵浦',esp:'更换反射镜的镀膜',tilt:'对准输出耦合镜',R2:'更换输出耦合镜的曲率',R1:'更换全反射镜的曲率',L:'修正反射镜间距',P:'调整泵浦',Roc:'修正输出耦合镜的反射率',perd:'清洁表面',qsw:'取下调Q开关',termica:'恢复热透镜',l:'修正增益介质长度',spot:'修正泵浦光斑'},
/* 不出光的原因。返回 {t:标题, p:说明, 部件} */
causa(s,c,n){const M=this.medios[s.medio],P=Fisica.MEDIOS[s.medio];
 if(!s.hayMedio)return{t:'没有增益介质',p:'没有可激发的原子就没有受激辐射。只有反射镜是不会产生光的。',z:'medio'};
 if(!s.hayBomba)return{t:'没有泵浦',p:'原子都处在低能级。没有能量把它们激发上去，就不会有粒子数反转。',z:'bomba'};
 if(c.diodo&&s.bomba!=='corr')return{t:'二极管要用电流泵浦',p:'在二极管激光器中，电子和空穴通过电流经 p-n 结注入。请选择直接电流。',z:'bomba'};
 if(c.diodo&&c.umbral!==null&&s.P<c.umbral)return{t:s.T>45?'芯片温度太高，当前电流不够':'电流未达到阈值',p:`在 ${n(s.T)} °C 时阈值电流为 ${n(c.Ith*1000)} mA，而你施加的是 ${n(s.P*1000)} mA。${s.T>45?'升温后，载流子会逃出量子阱，增益下降。':''}`,z:s.T>45?'disip':'bomba'};
 if(c.diodo&&c.umbral===null)return{t:'即使最大电流也达不到阈值',p:`阈值电流将达到 ${n(c.Ith*1000)} mA。${s.T>45?'芯片温度很高：请给它降温。':'损耗太大：请给腔面镀膜或减小内部损耗。'}`,z:'chip'};
 if(!c.diodo&&(!s.hayHR||!s.hayOC))return{t:'谐振腔是敞开的',p:'缺少一面反射镜。光穿过增益介质后就跑掉了，而不会返回来继续放大。',z:!s.hayHR?'hr':'oc'};
 if(c.triplete)return{t:'染料被困在三重态',p:'没有循环时，跃迁到三重态的分子会在那里停留微秒量级的时间，并且恰好吸收激光。因此连续染料激光器使用射流来不断更新液体。',z:'chorro'};
 if(!c.absorbe)return{t:'增益介质不吸收这种泵浦',p:s.bomba==='desc'||s.bomba==='corr'?`${M} 不能以这种方式导电：它需要光泵浦。`:P.gas?`${M} 是气体：它靠放电通过碰撞激发原子，而不是靠光泵浦。`:`这些光子的能量与 ${M} 中对该激光有用的吸收带不匹配。光直接穿过去，没有激发它。`,z:'bomba'};
 if(!c.ok)return{t:'反射镜的波段不对',p:`${M} 的发射波长是 ${c.lam} nm，而这些反射镜不反射该波长。它们的表现就像普通玻璃，光会漏出去。`,z:'oc'};
 if(s.hayLente===false&&!c.diodo&&!P.gas&&s.bomba!=='lamp'&&c.umbral===null)return{t:'泵浦光太分散',p:'没有聚焦透镜，二极管的光会散开，覆盖晶体上很大的一片区域。每瓦功率产生的粒子数反转非常低，即使把泵浦调到最大也达不到阈值。',z:'bomba'};
 if(!c.estable&&c.pd.dif>.3*c.delta&&c.termico&&isFinite(c.fT)&&s.termica!==false&&Fisica.calc({...s,termica:false}).estable)return{t:'热量把晶体变成了一个透镜',p:`泵浦使晶体中心比边缘更热，而折射率随温度变化。于是晶体表现为焦距 ${n(c.fT)} mm 的透镜，加上它之后谐振腔不再稳定（g₁g₂ = ${n(c.G)}）。请降低泵浦、缩短谐振腔，或换用曲率不同的反射镜。`,z:'medio'};
 if(!c.estable&&c.pd.dif>.3*c.delta)return{t:'谐振腔不稳定',p:`乘积 g₁g₂ 为 ${n(c.G)}，必须介于 0 和 1 之间。光线每往返一次就扩散得更宽，最后跑出谐振腔。增益很大的激光器也许能克服这种损耗，而这台不行。`,z:'oc'};
 if(c.tras<.6)return{t:'反射镜失调了',p:`光束轴线偏移了 ${n(c.dx)} µm，几乎不再穿过被泵浦的区域：只利用了 ${n(c.tras*100)} % 的增益。`,z:'oc'};
 if(c.gan<0)return{t:'增益介质吸收了自己的光',p:`只有 ${n(c.f2*100)} % 的原子处于激发态。在这种介质中，激光下能级上有粒子占据，所以激光被吸收的比被放大的还多。${s.medio==='rubi'?'由于红宝石是三能级系统，必须激发一半以上的原子。':''}`,z:'medio'};
 const d=[['util','输出耦合镜漏出的光太多',`在 ${n(s.Roc)} % 反射率下，每次往返输出的光比增益介质补充的还多。`,'oc'],['int','内部损耗太大','灰尘、划痕或抛光不良使光在每次往返中都被散射掉。','medio'],['dif','光束已经装不进谐振腔','光束太宽，边缘被截掉了。','oc'],['qsw','调Q开关增加的损耗太大','调Q元件在每次往返中都会带走一部分光，而这台激光器的增益很小。','qsw']].sort((a,b)=>c.pd[b[0]]-c.pd[a[0]])[0];
 if(P.gas&&!P.ion&&c.umbral!==null&&s.P>c.umbral)return{t:'电流太大',p:this.gasAlta[s.medio]||this.gasAlta.hene,z:'elec'};
 if(c.umbral!==null&&s.P<c.umbral)return{t:'泵浦未达到阈值',p:`增益介质有放大作用，但放大的量小于每次往返的损耗。要使两者相等，需要 ${this.pot(c.umbral,s,n)}。`,z:'bomba'};
 if(c.umbral!==null&&s.P>c.umbral)return{t:'泵浦对这个谐振腔来说太多了',p:c.termico?`泵浦少一些就能出光。热量把晶体变成焦距 ${n(c.fT)} mm 的透镜，使谐振腔的模式变形，直到损耗占上风。`:'泵浦少一些就能出光：超过某个点后，泵浦越多，增益与损耗的平衡反而越差。',z:'bomba'};
 return{t:d[1],p:d[2]+' 即使最大泵浦也补偿不了。',z:d[3]};},
gasAlta:{hene:'超过最佳值后，放电中的电子也会把氖的激发能级抽空。电流越大，增益反而越小。',hecd:'超过最佳值后，放电会使镉离子退激发，增益下降。',co2:'电流过大会使气体升温：激光下能级被布居，部分 CO₂ 也会分解。'},
pot(P,s,n){const m=Fisica.MEDIOS[s.medio];return s.bomba==='corr'?(P<1?n(P*1000)+' mA':n(P)+' A'):s.bomba==='desc'?n(P)+' '+(m.unidadI||'mA'):s.bomba==='lamp'?n(P/1000)+' kW':n(P)+' W';},
/* 每项改动在物理上起了什么作用 */
efecto(k,a,b,ca,cb,n){const sube=b[k]>a[k];switch(k){
 case'medio':return`换了原子，也就换了能级：现在发射的波长是 ${cb.lam} nm。增益、原子处于激发态的时间以及能吸收的泵浦也随之改变。`;
 case'bomba':return cb.absorbe?`这种泵浦源与增益介质的吸收相匹配。`:'新的泵浦源与增益介质能吸收的光不匹配。';
 case'P':if(cb.termico&&isFinite(cb.fT)&&ca.estable&&!cb.estable)return'泵浦增大，晶体被加热得更厉害：它的热透镜变得太强，谐振腔变得不稳定了。';return cb.gan>=ca.gan?'更多原子到达激发能级，增益上升。'+(cb.lasea?' 超过阈值后，多出的能量以光束的形式输出。':''):sube?(Fisica.MEDIOS[b.medio].gas?this.gasAlta[b.medio]||'电流增大使增益下降了。':'泵浦增大使增益下降了。'):'处于激发态的原子变少：增益下降。';
 case'L':return`几何结构变了：g₁g₂ 由 ${n(ca.G)} 变为 ${n(cb.G)}，纵模间隔变为 ${n(cb.dnu/1e6)} MHz。${cb.estable?'谐振腔是稳定的。':'谐振腔落到了稳定区之外。'}`;
 case'l':if(Fisica.MEDIOS[b.medio].gas)return sube?'管子更长，每次往返放大得更多。':'管子更短，每次往返放大得更少。';if(cb.diodo)return sube?`芯片更长，每次往返放大得更多，但需要更大的电流才能达到透明：阈值为 ${n(cb.Ith*1000)} mA。`:`芯片更短，端面损失的光按比例更多：阈值为 ${n(cb.Ith*1000)} mA。`;return sube?'增益介质变多了：吸收更多的泵浦，并在更长的一段上放大。如果介质会重新吸收自己的光，这部分损耗也会增大。':'增益介质变少了：吸收的泵浦更少，放大的路程也更短。';
 case'R1':case'R2':return`曲率不同，聚焦也不同：g₁g₂ 由 ${n(ca.G)} 变为 ${n(cb.G)}，增益介质中的光束半径现在是 ${n(cb.w)} µm。`;
 case'hayLente':return b.hayLente?'透镜把泵浦光会聚到一个小点上：每瓦功率的增益更高。':'没有透镜，泵浦光会散开，每瓦功率的增益大幅下降。';case'esp':return cb.ok?'这些反射镜能反射增益介质发出的光。':'这些反射镜不反射增益介质的发射波长。';
 case'Roc':return sube?'更多的光返回增益介质：阈值降低，但每次往返输出的比例减少。':'每次往返输出的光更多：'+(cb.lasea?'光束可以变强，但阈值升高。':'阈值升高，已经无法达到。');
 case'tilt':return sube?'反射镜一倾斜，光束轴线就偏移，离开了被泵浦的区域。':'光束轴线回到了被泵浦的区域。';
 case'perd':return sube?'每次往返损失的光更多：阈值升高，功率下降。':'每次往返损失的光更少。';
 case'spot':if(cb.termico&&ca.estable&&!cb.estable)return'泵浦集中后，热量也随之集中：热透镜变得太强，谐振腔变得不稳定了。';return sube?'泵浦分散到更大的面积上：每瓦功率产生的增益更小。':'泵浦更集中：每瓦功率产生的增益更大。';
 case'termica':return b.termica?`泵浦产生的热量重新起到焦距 ${n(cb.fT)} mm 的透镜的作用。`:'忽略晶体的发热：谐振腔的表现就像是冷的一样。';
 case'T':return b.T>a.T?`升温后，更多载流子逃逸并无辐射复合：阈值电流升高到 ${n(cb.Ith*1000)} mA。波长移到了 ${cb.lam} nm。`:`降温后阈值电流下降（${n(cb.Ith*1000)} mA），波长移到 ${cb.lam} nm。`;
 case'Rb':return b.Rb>a.Rb?'后腔面现在几乎全反射：几乎所有的光都从前面输出，阈值降低。':'后腔面变成了晶体的天然解理面（32 %）：光从后面漏出，阈值升高。';
 case'flujo':return b.flujo?'射流在分子积累到三重态之前就把它们更新掉了。':'没有流动，分子就会积累在三重态上；三重态会吸收激光，并持续微秒量级的时间。';
 case'ml':return b.ml?'可饱和吸收体只让最强的峰值通过，谐振腔的各个模式变成同相。':'激光器恢复连续运转。';
 case'shg':return b.shg?(cb.shg?`非线性晶体产生频率加倍的光，波长为 ${cb.shg.lam} nm。`:'晶体放上了，但没有发射，就没有可倍频的光。'):'没有晶体，只输出基频波长。';
 case'qsw':return b.qsw?(cb.q?'激光器先储存能量，再以脉冲形式释放。平均功率相近或更低，但峰值功率极大。':'该元件增加了一项损耗。这里不会产生巨脉冲。'):'激光器恢复发射，不再储存能量。';
 default:return b[k]?'部件回到了原位。':'你取下了一个必不可少的部件。';}},
retos:[
 {t:'曲率更大的输出耦合镜',q:'Nd:YAG 谐振腔长 120 mm。如果把输出耦合镜换成曲率半径 100 mm 的，还会出光吗？',m:'ndyag',c:{R2:100},k:'R2'},
 {t:'泵浦拉到最大',q:'把 Nd:YAG 的泵浦从 8 W 提高到 20 W。还会出光吗？',m:'ndyag',c:{P:20},k:'P'},
 {t:'氦氖激光器的反射镜',q:'给 Nd:YAG 装上氦氖激光器的反射镜。会出光吗？',m:'ndyag',c:{esp:'e633'},k:'esp'},
 {t:'给氦氖加大电流',q:'把氦氖激光器的电流从 6.5 mA 提高到 13 mA。还会继续出光吗？',m:'hene',c:{P:13},k:'P'},
 {t:'90 % 的输出耦合镜',q:'90 % 的输出耦合镜用在 Nd:YVO₄ 上效果很好。用在氦氖激光器上能行吗？',m:'hene',c:{Roc:90},k:'Roc'},
 {t:'红宝石半功率',q:'把红宝石的闪光灯降到一半，即 10 kW。还会继续出光吗？',m:'rubi',c:{P:10000},k:'P'},
 {t:'发烫的二极管',q:'1550 nm 二极管在 25 °C、40 mA 下工作。如果芯片升温到 140 °C，还会继续出光吗？',m:'dingaasp',c:{T:140},k:'T'},
 {t:'静止的染料',q:'关掉使罗丹明循环的泵。还会继续出光吗？',m:'rodamina',c:{flujo:false},k:'flujo'},
 {t:'切断的光纤',q:'在掺镱光纤中，把 25 % 的输出光栅换成反射率 4 % 的平切端面。还会继续出光吗？',m:'ybfibra',c:{Roc:4},k:'Roc'},
 {t:'70 % 的输出耦合镜',q:'在 Nd:YAG 中，把输出耦合镜的反射率从 95 % 降到 70 %。还会继续出光吗？',m:'ndyag',c:{Roc:70},k:'Roc'}]
};
