/* Piece sheets (zh): div = outreach, est = student. Equations in LaTeX, rendered offline with lib/katex. */
(window.TEXTOS=window.TEXTOS||{}).zh.piezasInfo={
 hr:{div:`<p>全反射镜封住激光器的一端。它把几乎所有的光送回增益介质，让光继续增强。</p>
<p>它就像壁球场的墙：球一次又一次弹回来，每来回一趟就多挨一下。</p>
<p>它不是浴室里的镜子，而是由几十层极薄的玻璃和氧化物叠成的。它能反射某一种颜色的光超过 99.9%。</p>`,
 est:`<p>定义谐振腔一端的高反射率（HR）介质膜反射镜。通常是由高、低折射率交替的四分之一波长膜层堆叠而成。</p>
<p class="eq">\\[ \\delta = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\]</p>
<p>\\( \\delta \\) 是每次往返的对数损耗；\\( R_{1} \\) 和 \\( R_{2} \\) 是两面镜子的反射率；\\( \\delta_{\\mathrm{int}} \\) 汇总内部损耗（散射、吸收）。</p>
<p class="eq">\\[ M = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{2}{R_{\\mathrm{c}}} & 1 \\end{pmatrix} \\qquad g = 1 - \\frac{L}{R_{\\mathrm{c}}} \\]</p>
<p>曲率半径为 \\( R_{\\mathrm{c}} \\) 的反射镜相当于焦距 \\( f = R_{\\mathrm{c}}/2 \\) 的透镜。参数 \\( g \\) 进入稳定性条件 \\( 0 \\le g_{1}g_{2} \\le 1 \\)，其中 \\( L \\) 为腔长。</p>
<ul><li>反射率：99.5% 到超过 99.9%。</li><li>典型膜堆：15 到 40 层（SiO₂/Ta₂O₅ 或 SiO₂/TiO₂）。</li><li>曲率半径：从平面到几米。</li><li>在端面泵浦中通常是二向色镜：反射激光，透射泵浦光。</li></ul>
<p><b>常见误区：</b>以为存在“100%”的反射镜，或以为金属镜就够用。银镜（约 97%）带来的损耗大约是 99.9% 介质镜的 30 倍。</p>`,
 refs:[['RP Photonics: Laser mirrors','https://www.rp-photonics.com/laser_mirrors.html'],['RP Photonics: Dielectric mirrors','https://www.rp-photonics.com/dielectric_mirrors.html'],['Siegman, Lasers (1986)，第 19 章','']]},

 oc:{div:`<p>输出耦合镜是光束射出的那面镜子。它把大部分光反射回去，只让一小部分漏出来。</p>
<p>它就像水坝的闸门：开得太小，水会越积越多；开得太大，水库永远蓄不满。</p>
<p>在激光笔或晶体激光器中，它通常让 1% 到 10% 的光通过。在准分子激光器中，它可以让多达 90% 的光射出，因为这种激光器的增益极大。</p>`,
 est:`<p>部分透射的反射镜，从谐振腔中提取有用功率。其透射率 \\( T = 1 - R \\) 决定每次往返的有用损耗。</p>
<p class="eq">\\[ P_{\\mathrm{out}} = T \\cdot P_{\\mathrm{int}} \\]</p>
<p>\\( P_{\\mathrm{int}} \\) 是在腔内循环、入射到耦合镜上的功率。</p>
<p class="eq">\\[ 2g_0\\ell = -\\ln(R_1R_2) + \\delta_{\\mathrm{int}} \\qquad \\text{(阈值)} \\]</p>
<p>\\( g_{0} \\) 是单位长度的小信号增益，\\( \\ell \\) 是介质长度。存在最佳透射率：\\( T \\) 太小，功率浪费在内部损耗上；\\( T \\) 太大，则达不到阈值。</p>
<ul><li>He-Ne：\\( T \\approx 1\\,\\% \\)。</li><li>连续 Nd:YAG：\\( T \\approx 5\\,\\% \\) 到 20%。</li><li>CO₂：\\( T \\approx 10\\,\\% \\) 到 50%。</li><li>准分子：\\( R \\approx 10\\,\\% \\) 到 30%。</li></ul>
<p><b>常见误区：</b>认为透射率越大输出功率就越高。\\( P_{\\mathrm{out}}(T) \\) 曲线存在一个最大值，它取决于增益和内部损耗。</p>`,
 refs:[['RP Photonics: Output couplers','https://www.rp-photonics.com/output_couplers.html'],['Siegman, Lasers (1986)，第 12 章','']]},

 medio:{div:`<p>增益介质是激光器的心脏。它可以是晶体、气体，或掺有染料的液体。光就是在这里成倍增加的。</p>
<p>想象一排立着的多米诺骨牌。泵浦把它们竖起来，而一个飞过的光子会把它们朝同一个方向全部推倒。</p>
<p>每个新光子都是引发它的那个光子的精确复制：颜色相同、方向相同、节奏相同。所以光束才如此整齐。</p>
<p>最著名的晶体是 Nd:YAG，它发射 1064 nm 的红外光，用于外科手术、焊接和金属打标。</p>`,
 est:`<p>具有光学跃迁的材料，泵浦在其中产生粒子数反转。受激辐射放大穿过它的光。</p>
<p class="eq">\\[ g = \\sigma(N_2 - N_1) \\approx \\sigma N_2 \\qquad \\text{(四能级系统)} \\]</p>
<p>\\( \\sigma \\) 是受激发射截面（cm²），\\( N_{2} \\) 和 \\( N_{1} \\) 是上、下能级的粒子数密度（cm⁻³）。</p>
<p class="eq">\\[ I_{\\mathrm{sat}} = \\frac{h\\nu}{\\sigma\\tau} \\qquad g = \\frac{g_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>\\( \\tau \\) 是上能级寿命。当光强接近 \\( I_{\\mathrm{sat}} \\) 时，增益趋于饱和。</p>
<ul><li>Nd:YAG：\\( \\sigma \\approx 2.8\\times10^{-19}\\,\\mathrm{cm^2} \\)，\\( \\tau \\approx 230\\,\\mathrm{\\mu s} \\)，\\( \\lambda = 1064\\,\\mathrm{nm} \\)。</li><li>钛宝石：\\( \\sigma \\approx 3\\times10^{-19}\\,\\mathrm{cm^2} \\)，\\( \\tau \\approx 3.2\\,\\mathrm{\\mu s} \\)，可在 650–1100 nm 调谐。</li><li>He-Ne：\\( \\lambda = 632.8\\,\\mathrm{nm} \\)，单程增益仅百分之几。</li><li>罗丹明 6G：\\( \\sigma \\approx 2\\times10^{-16}\\,\\mathrm{cm^2} \\)，\\( \\tau \\approx 4\\,\\mathrm{ns} \\)。</li></ul>
<p><b>常见误区：</b>以为总需要一半以上的原子处于激发态。在四能级系统中，只要 \\( N_{2} \\gt N_{1} \\) 就够了，而 \\( N_{1} \\) 几乎是空的。</p>`,
 refs:[['RP Photonics: Laser gain media','https://www.rp-photonics.com/laser_gain_media.html'],['RP Photonics: Effective transition cross sections','https://www.rp-photonics.com/effective_transition_cross_sections.html'],['Svelto, Principles of Lasers（第 5 版，2010），第 2 章','']]},

 soporte:{div:`<p>铜支架托住晶体，并把热量从晶体上带走。没有哪台激光器能把全部能量变成光，其余的都变成了热。</p>
<p>它的作用像一口把火焰均匀分散的锅，只是方向相反：把热量从晶体导向水或空气。</p>
<p>铜的导热能力大约是 YAG 晶体的 30 倍。两者之间会垫一片铟箔，让接触完美无缝。</p>`,
 est:`<p>导热安装座，用来带走增益介质中产生的热量。它限制造成热透镜和应力的温度梯度。</p>
<p class="eq">\\[ \\eta_{\\mathrm{heat}} \\approx 1 - \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\qquad \\text{(量子亏损)} \\]</p>
<p>\\( \\lambda_{\\mathrm{p}} \\) 是泵浦波长，\\( \\lambda_{\\mathrm{l}} \\) 是激光波长。这是被吸收的功率中至少会变成热的那一部分。</p>
<p class="eq">\\[ \\Delta T = \\frac{P_{\\mathrm{c}}}{4\\pi K\\ell} \\qquad f_{\\mathrm{t}} \\approx \\frac{\\pi K w^2}{P_{\\mathrm{c}} \\cdot dn/dT} \\]</p>
<p>\\( \\Delta T \\) 是均匀受热棒材中心与边缘的温差；\\( P_{\\mathrm{c}} \\) 是热功率；\\( K \\) 是热导率；\\( \\ell \\) 是长度；\\( w \\) 是泵浦半径；\\( f_{\\mathrm{t}} \\) 是近似的热焦距。</p>
<ul><li>铜：\\( K \\approx 400\\,\\mathrm{W/(m\\cdot K)} \\)。</li><li>YAG：\\( K \\approx 10\\text{–}14\\,\\mathrm{W/(m\\cdot K)} \\)；\\( dn/dT \\approx 7\\text{–}9\\times10^{-6}\\,\\mathrm{K^{-1}} \\)。</li><li>量子亏损：Nd:YAG（808→1064 nm）≈ 24%；Yb:YAG（940→1030 nm）≈ 9%。</li></ul>
<p><b>常见误区：</b>以为冷却得更多就能消除热透镜。热透镜来自内部的温度梯度，而不是平均温度。</p>`,
 refs:[['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html'],['Koechner, Solid-State Laser Engineering（第 6 版，2006），第 7 章','']]},

 tubo:{div:`<p>气体放电管是一根密封的玻璃管，里面充有低压混合气体。气体激光器的增益介质就在这里。</p>
<p>它和广告牌上的霓虹灯管是亲戚：电让气体发光。不同之处在于，这里还装有反射镜。</p>
<p>He-Ne 激光器里大约是十份氦对一份氖。它的毛细管直径只有一到两毫米。</p>`,
 est:`<p>约束活性气体和放电的腔体。在 He-Ne 中，毛细管限定了限制横模的孔径。</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{D}} = \\frac{2\\nu_0}{c}\\sqrt{\\frac{2k_{\\mathrm{B}}T\\ln 2}{m}} \\]</p>
<p>多普勒线宽（FWHM），其中 \\( \\nu_{0} \\) 为中心频率，\\( T \\) 为气体温度，\\( m \\) 为发光原子的质量。</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2L} \\qquad N_{\\mathrm{F}} = \\frac{a^2}{\\lambda L} \\]</p>
<p>\\( L \\) 是谐振腔的光学长度，\\( a \\) 是毛细管半径，\\( N_{\\mathrm{F}} \\) 是菲涅耳数，用来衡量衍射损耗。</p>
<ul><li>He-Ne：\\( \\Delta \\nu_{\\mathrm{D}} \\approx 1.5\\,\\mathrm{GHz} \\)；总气压 ≈ 1–5 mbar。</li><li>30 cm 的 He-Ne 管：\\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 500\\,\\mathrm{MHz} \\)。</li><li>封离式 CO₂：气压 ≈ 10–100 mbar，含 CO₂、N₂ 和 He。</li></ul>
<p><b>常见误区：</b>以为管子发光就说明激光器在工作。即使反射镜没有对准，放电也会向各个方向发出自发辐射光。</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['RP Photonics: Helium–neon lasers','https://www.rp-photonics.com/helium_neon_lasers.html']]},

 elec:{div:`<p>电极把电流送入气体，形成放电，就像一道小而可控的闪电。</p>
<p>放电中的电子撞击原子，使它们的能量升高。就像摇晃一盒弹珠，让它们跳起来。</p>
<p>He-Ne 激光器点燃时需要几千伏，但点燃之后只需约 5 毫安就能工作。</p>`,
 est:`<p>维持放电的阴极和阳极。电子通过碰撞激发气体：e⁻ + A → e⁻ + A*。</p>
<p class="eq">\\[ V_{\\mathrm{r}} = \\frac{B\\,p\\,d}{\\ln(A\\,p\\,d) - \\ln\\ln(1 + 1/\\gamma)} \\]</p>
<p>帕邢定律：\\( V_{\\mathrm{r}} \\) 是击穿电压，\\( p \\) 是气压，\\( d \\) 是电极间距，\\( A \\) 和 \\( B \\) 是气体常数，\\( \\gamma \\) 是阴极的二次发射系数。</p>
<p class="eq">\\[ V_{\\mathrm{supply}} = V_{\\mathrm{disch}}(I) + I R_{\\mathrm{b}} \\]</p>
<p>放电具有负微分电阻。串联一个镇流电阻 \\( R_{\\mathrm{b}} \\) 可使其稳定。</p>
<ul><li>He-Ne：起辉 7–10 kV；工作 1–2 kV，4–7 mA。</li><li>1 m 封离式 CO₂：10–30 kV，数十 mA。</li><li>He-Ne 中使用大面积铝制冷阴极。</li></ul>
<p><b>常见误区：</b>不加镇流电阻就接通放电。电流会失控增长，毁坏管子或电源。</p>`,
 refs:[['RP Photonics: Gas lasers','https://www.rp-photonics.com/gas_lasers.html'],['Svelto, Principles of Lasers（第 5 版，2010），第 6 章','']]},

 bomba:{div:`<p>泵浦源提供激光器转化为光的能量。它可以是激光二极管、灯或放电。</p>
<p>它就像把水抽到屋顶水箱的水泵。没有它，水箱是空的，水龙头里什么也流不出来。</p>
<p>如今最常见的做法是用 808 nm 或 976 nm 的激光二极管来泵浦。它们能把接收到的电能的一半以上转化为光。</p>`,
 est:`<p>激发增益介质并产生粒子数反转的光源。其光谱必须与介质的某个吸收带重合。</p>
<p class="eq">\\[ P_{\\mathrm{out}} = \\eta_{\\mathrm{s}}\\,(P_{\\mathrm{p}} - P_{\\mathrm{th}}) \\]</p>
<p>\\( \\eta_{\\mathrm{s}} \\) 是斜率效率，\\( P_{\\mathrm{p}} \\) 是泵浦功率，\\( P_{\\mathrm{th}} \\) 是阈值功率。</p>
<p class="eq">\\[ \\eta_{\\mathrm{s}} = \\eta_{\\mathrm{abs}} \\cdot \\eta_{\\mathrm{q}} \\cdot \\eta_{\\mathrm{out}} \\cdot \\eta_{\\mathrm{ov}}, \\qquad \\eta_{\\mathrm{q}} = \\frac{\\lambda_{\\mathrm{p}}}{\\lambda_{\\mathrm{l}}} \\]</p>
<p>各因子依次为：泵浦吸收、量子效率、有用损耗所占比例（\\( T/\\delta \\)），以及泵浦与激光模式的重叠。</p>
<ul><li>Nd：808 nm；Yb：915–940 或 976 nm；Er：980 或 1480 nm。</li><li>二极管的电光效率：50–70%。</li><li>二极管波长随温度漂移 ≈ 0.3 nm/K。</li></ul>
<p><b>常见误区：</b>以为任何强光都能泵浦。如果泵浦光落在吸收带之外，它会毫无作用地穿过介质。</p>`,
 refs:[['RP Photonics: Diode-pumped lasers','https://www.rp-photonics.com/diode_pumped_lasers.html'],['RP Photonics: Pump absorption','https://www.rp-photonics.com/pump_absorption.html']]},

 lente:{div:`<p>聚焦透镜把泵浦光会聚到晶体里的一个小点上。这样被激发的正好是光束经过的区域。</p>
<p>就像在太阳下用放大镜：同样的光，会聚之后效果大得多。</p>
<p>泵浦光斑通常只有零点几毫米。如果太大，就会浪费能量。</p>`,
 est:`<p>改变泵浦光束的光学元件，使其在介质内与谐振腔模式重叠（模式匹配）。</p>
<p class="eq">\\[ \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s'} \\]</p>
<p>薄透镜：\\( f \\) 是焦距，\\( s \\) 是物距，\\( s' \\) 是像距。</p>
<p class="eq">\\[ w_0 \\approx \\frac{M^2\\lambda f}{\\pi w_{\\mathrm{in}}} \\qquad z_{\\mathrm{R}} = \\frac{\\pi w_0^2}{M^2\\lambda} \\]</p>
<p>\\( w_{0} \\) 是焦点处的半径，\\( w_{\\mathrm{in}} \\) 是透镜处的光束半径，\\( M^{2} \\) 是泵浦光束质量因子，\\( z_{\\mathrm{R}} \\) 是瑞利长度。</p>
<ul><li>泵浦半径：50–300 µm。</li><li>光纤耦合二极管：纤芯 100–400 µm，\\( \\mathrm{NA} \\approx 0.15\\text{–}0.22 \\)。</li><li>在介质中宜使 \\( w_{\\mathrm{pump}} \\lesssim w_{\\mathrm{laser}} \\)。</li></ul>
<p><b>常见误区：</b>以为焦点越小越好。\\( M^{2} \\) 较大时，泵浦光发散很快，沿晶体方向的重叠会变差。</p>`,
 refs:[['RP Photonics: Mode matching','https://www.rp-photonics.com/mode_matching.html'],['RP Photonics: Focal length','https://www.rp-photonics.com/focal_length.html']]},

 lamp:{div:`<p>闪光灯是充有氙气或氪气的石英管。一次强放电会让它在一瞬间发出极强的白光。</p>
<p>它们是相机闪光灯的近亲，但功率要大得多。</p>
<p>它们曾是泵浦红宝石和 Nd:YAG 激光器的经典方式。1960 年的第一台激光器用的就是螺旋形的灯。</p>`,
 est:`<p>发射宽光谱的惰性气体电弧灯。只有一小部分光落在介质的吸收带内。</p>
<p class="eq">\\[ V = K_0\\sqrt{I} \\]</p>
<p>大电流状态下电弧的电压—电流关系。\\( K_{0} \\)（\\( \\Omega\\cdot\\mathrm{A}^{1/2} \\)）取决于长度、直径和气压。</p>
<p class="eq">\\[ E_{\\mathrm{x}} \\approx 1.2\\times10^{4} \\cdot \\ell \\cdot d \\cdot \\sqrt{t_{\\mathrm{p}}} \\qquad \\text{寿命} \\propto \\left(\\frac{E}{E_{\\mathrm{x}}}\\right)^{-8.5} \\]</p>
<p>\\( E_{\\mathrm{x}} \\) 是爆炸能量（J），其中 \\( \\ell \\) 和 \\( d \\) 以 cm 计，\\( t_{\\mathrm{p}} \\) 是以 s 计的脉冲宽度。接近 \\( E_{\\mathrm{x}} \\) 时，寿命急剧下降。</p>
<ul><li>气体：Xe（脉冲）或 Kr（连续运转时与 Nd 的匹配更好）。</li><li>脉冲：0.1–10 ms；能量从 J 到 kJ。</li><li>激光器总效率：1–3%。</li></ul>
<p><b>常见误区：</b>拿灯的效率和激光器的效率相比。灯把电能转化为光的效率不低，但这些光大部分没有被吸收。</p>`,
 refs:[['RP Photonics: Flash lamps','https://www.rp-photonics.com/flash_lamps.html'],['RP Photonics: Lamp-pumped lasers','https://www.rp-photonics.com/lamp_pumped_lasers.html'],['Koechner, Solid-State Laser Engineering（第 6 版，2006），第 6 章','']]},

 refl:{div:`<p>泵浦腔的反射器包围着灯和晶体，把灯发出的光全部汇聚到晶体上。</p>
<p>它的作用像手电筒的金属反光碗：没有它，光就会向四面八方散掉。</p>
<p>许多反射器做成镀金的椭圆柱形。灯放在椭圆的一个焦点上，晶体放在另一个焦点上。</p>`,
 est:`<p>把灯的辐射传递到激活棒的腔体。可以是镜面反射型（金、银），也可以是漫反射型（陶瓷、BaSO₄）。</p>
<p class="eq">\\[ \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\qquad c = \\sqrt{a^2 - b^2} \\]</p>
<p>在椭圆中，从一个焦点 \\( (\\pm c, 0) \\) 发出的任何光线，经一次反射后都会到达另一个焦点。\\( a \\) 和 \\( b \\) 是半轴。</p>
<p class="eq">\\[ \\eta_{\\mathrm{t}} = \\frac{P_{\\mathrm{rod}}}{P_{\\mathrm{lamp}}} \\]</p>
<p>传输效率：发出的光中到达棒材的比例。</p>
<ul><li>金：在近红外 \\( R \\gt 95\\,\\% \\)。</li><li>典型的 \\( \\eta_{\\mathrm{t}} \\)：40–80%。</li><li>漫反射腔给出的泵浦更均匀。</li></ul>
<p><b>常见误区：</b>以为椭圆能把光聚焦成一个点。灯和棒都有有限的尺寸，所以成像是模糊的，部分光线到不了棒上。</p>`,
 refs:[['RP Photonics: Pump chambers','https://www.rp-photonics.com/pump_chambers.html'],['Koechner, Solid-State Laser Engineering（第 6 版，2006），第 6 章','']]},

 qsw:{div:`<p>调Q开关是装在腔内的超快快门。它先挡住光，让介质积累能量，然后一下子打开。</p>
<p>就像一座蓄满水后被整个打开的水坝：一瞬间涌出巨大的浪。</p>
<p>由此可以得到几纳秒宽、功率达兆瓦的脉冲，用来去除纹身和给金属打标。</p>`,
 est:`<p>损耗调制器（声光、电光或可饱和吸收体），在反转粒子数积累期间使谐振腔保持在阈值以下。</p>
<p class="eq">\\[ E \\approx (N_{\\mathrm{i}} - N_{\\mathrm{f}})\\,h\\nu\\,V \\]</p>
<p>\\( N_{\\mathrm{i}} \\) 和 \\( N_{\\mathrm{f}} \\) 是初始和最终的反转粒子数，\\( h\\nu \\) 是光子能量，\\( V \\) 是模体积。</p>
<p class="eq">\\[ N_{\\mathrm{th}}\\ln\\frac{N_{\\mathrm{i}}}{N_{\\mathrm{f}}} = N_{\\mathrm{i}} - N_{\\mathrm{f}} \\]</p>
<p>\\( N_{\\mathrm{th}} \\) 是阈值反转粒子数。这一关系给出被提取的比例，它是 \\( r = N_{\\mathrm{i}}/N_{\\mathrm{th}} \\) 的函数。</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2L}{c\\delta} \\qquad P_{\\mathrm{peak}} \\approx \\frac{E}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( \\tau_{\\mathrm{c}} \\) 是光子寿命；脉冲宽度 \\( \\tau_{\\mathrm{p}} \\) 约为几个 \\( \\tau_{\\mathrm{c}} \\)。</p>
<ul><li>脉冲：1–100 ns；能量从 µJ 到 J。</li><li>KD*P 普克尔盒：四分之一波电压 ≈ 3–4 kV。</li><li>被动式：用于 1064 nm 的 Cr⁴⁺:YAG。</li></ul>
<p><b>常见误区：</b>对寿命短的介质（He-Ne、染料）使用调Q。它们的上能级在 ns 内衰减，无法储存能量。</p>`,
 refs:[['RP Photonics: Q-switching','https://www.rp-photonics.com/q_switching.html'],['RP Photonics: Q-switches','https://www.rp-photonics.com/q_switches.html'],['Siegman, Lasers (1986)，第 26 章','']]},

 med:{div:`<p>功率计告诉你光束每秒携带多少能量，单位是瓦或毫瓦。</p>
<p>许多功率计的原理像温度计：光束加热一块黑色的板，仪器测量它升温多少。</p>
<p>红色激光笔的输出不到 5 mW，工业切割激光器可达 10 kW 甚至更高。</p>`,
 est:`<p>经过校准的平均功率探测器。热学型（热电堆）吸收光束；光电二极管型把光子转换为电流。</p>
<p class="eq">\\[ \\mathcal{R} = \\frac{\\eta q\\lambda}{hc} \\qquad (\\mathrm{A/W}) \\]</p>
<p>光电二极管的响应度：\\( \\eta \\) 是量子效率，\\( q \\) 是电子电荷，\\( \\lambda \\) 是波长。</p>
<p class="eq">\\[ P_{\\mathrm{avg}} = E_{\\mathrm{p}}\\,f_{\\mathrm{rep}} \\qquad P_{\\mathrm{peak}} \\approx \\frac{E_{\\mathrm{p}}}{\\tau_{\\mathrm{p}}} \\]</p>
<p>\\( E_{\\mathrm{p}} \\) 是单脉冲能量，\\( f_{\\mathrm{rep}} \\) 是重复频率，\\( \\tau_{\\mathrm{p}} \\) 是脉冲宽度。</p>
<ul><li>硅光电二极管：800 nm 处 \\( \\mathcal{R} \\approx 0.5\\,\\mathrm{A/W} \\)；量程 nW 到 mW。</li><li>热电堆：mW 到 kW；响应时间为秒量级。</li><li>热释电探测器用于测量单脉冲能量。</li></ul>
<p><b>常见误区：</b>混淆平均功率和峰值功率。平均功率 1 W、脉冲宽度 10 ns、重复频率 10 kHz 的激光器，峰值功率为 10 kW，可能损坏传感器。</p>`,
 refs:[['RP Photonics: Optical power meters','https://www.rp-photonics.com/optical_power_meters.html'],['RP Photonics: Thermal detectors','https://www.rp-photonics.com/thermal_detectors.html']]},

 perilla:{div:`<p>镜架固定反射镜，并带有细调螺钉来倾斜它们。谐振腔就是靠它们来准直的。</p>
<p>调准激光器，就像让两面相对的镜子刚好正对着彼此。差一根头发丝那么一点，激光就灭了。</p>
<p>螺钉转四分之一圈，镜子只会倾斜千分之几度。这样的精度是必需的。</p>`,
 est:`<p>运动学镜架：三个支撑点和两颗细牙螺钉，在两个轴上控制倾斜，且无机械间隙。</p>
<p class="eq">\\[ \\Delta\\theta = \\frac{p \\cdot n}{d} \\]</p>
<p>\\( p \\) 是螺钉的螺距，\\( n \\) 是圈数，\\( d \\) 是支点到螺钉之间的力臂。</p>
<p class="eq">\\[ \\Delta\\theta_{\\mathrm{beam}} = 2\\,\\Delta\\theta_{\\mathrm{mirror}} \\]</p>
<p>反射镜倾斜某个角度，反射光束会偏转该角度的两倍。在谐振腔中，倾斜会使光轴平移并转动。</p>
<ul><li>典型螺距：0.25–0.5 mm（细牙螺钉每英寸 80–100 圈）。</li><li>\\( p = 0.25\\,\\mathrm{mm} \\)、\\( d = 25\\,\\mathrm{mm} \\) 时：每圈 10 mrad。</li><li>稳定谐振腔的容差：数十到数百 µrad。</li></ul>
<p><b>常见误区：</b>随意乱拧螺钉。应当先用引导光束准直，再用两面镜子系统地“走光”。</p>`,
 refs:[['RP Photonics: Laser resonators','https://www.rp-photonics.com/laser_resonators.html'],['Siegman, Lasers (1986)，第 19 章','']]},

 fibra:{div:`<p>掺杂光纤是一根比头发还细的玻璃丝，中心含有镱或铒原子。光就是在这里被放大的。</p>
<p>它就像一根很长的光之软管：光在里面传播几米，沿途不断增强。</p>
<p>镱光纤激光器在工厂里切割钢材。有些在单模下超过 10 kW。</p>`,
 est:`<p>纤芯掺有稀土的光纤。在双包层结构中，多模泵浦光沿内包层传播，穿过纤芯时被吸收。</p>
<p class="eq">\\[ \\mathrm{NA} = \\sqrt{n_1^2 - n_2^2} \\qquad V = \\frac{2\\pi a}{\\lambda} \\cdot \\mathrm{NA} \\]</p>
<p>\\( n_{1} \\) 和 \\( n_{2} \\) 是纤芯和包层的折射率，\\( a \\) 是纤芯半径。当 \\( V \\lt 2.405 \\) 时为单模。</p>
<p class="eq">\\[ \\alpha_{\\mathrm{clad}} \\approx \\alpha_{\\mathrm{core}} \\cdot \\frac{A_{\\mathrm{core}}}{A_{\\mathrm{clad}}} \\]</p>
<p>包层对泵浦光的吸收与面积比成正比。</p>
<ul><li>Yb：发射 1030–1100 nm；Er：1530–1610 nm；Tm：≈ 2 µm。</li><li>纤芯：5–30 µm；内包层：125–400 µm。</li><li>长度：1–30 m。</li></ul>
<p><b>常见误区：</b>把纤芯的 NA 和内包层的 NA 混为一谈。泵浦光用的是后者，它大得多（≈ 0.46）。</p>`,
 refs:[['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html'],['RP Photonics: Double-clad fibers','https://www.rp-photonics.com/double_clad_fibers.html'],['RP Photonics: Rare-earth-doped fibers','https://www.rp-photonics.com/rare_earth_doped_fibers.html']]},

 fbg1:{div:`<p>后端布拉格光栅是刻在光纤内部的一面镜子，几乎把某一种颜色的光全部反射回去。</p>
<p>想象一道有成千上万级极薄台阶的楼梯。每一级只反射一点点，合在一起却几乎全部反射。</p>
<p>刻线之间相隔半微米，是用紫外光透过掩模刻上去的。</p>`,
 est:`<p>纤芯折射率的周期性调制。它反射布拉格波长附近的窄带，起到光纤激光器 HR 反射镜的作用。</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\]</p>
<p>\\( n_{\\mathrm{eff}} \\) 是模式的有效折射率，\\( \\Lambda \\) 是光栅周期。</p>
<p class="eq">\\[ R_{\\mathrm{max}} = \\tanh^2(\\kappa L) \\qquad \\kappa = \\frac{\\pi\\,\\Delta n\\,\\eta}{\\lambda} \\]</p>
<p>\\( \\kappa \\) 是耦合系数，\\( L \\) 是光栅长度，\\( \\Delta n \\) 是调制幅度，\\( \\eta \\) 是纤芯中的功率占比。</p>
<ul><li>后端反射率：&gt; 99%；带宽：0.5–3 nm。</li><li>\\( \\lambda_{\\mathrm{B}} = 1064\\,\\mathrm{nm} \\) 时 \\( \\Lambda \\approx 0.36\\,\\mathrm{\\mu m} \\)。</li><li>灵敏度：在 1550 nm 附近 ≈ 10 pm/K 和 ≈ 1.2 pm/µε。</li></ul>
<p><b>常见误区：</b>以为光栅会反射泵浦光。泵浦光远离 \\( \\lambda_{\\mathrm{B}} \\)，直接穿过，对光栅“视而不见”。</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['Kashyap, Fiber Bragg Gratings（第 2 版，2009）','']]},

 fbg2:{div:`<p>输出布拉格光栅是光纤里的另一面镜子。这一面只反射一部分光，让其余的光射出。</p>
<p>它扮演输出耦合镜的角色，却没有零散的部件。一切都在玻璃之内，不会失调。</p>
<p>它通常反射 5% 到 20%。光纤的增益很高，这就够了。</p>`,
 est:`<p>低反射率的布拉格光栅，封闭谐振腔并提取功率。它的带宽必须落在后端光栅的带宽之内。</p>
<p class="eq">\\[ \\lambda_{\\mathrm{B}} = 2n_{\\mathrm{eff}}\\Lambda \\qquad R = \\tanh^2(\\kappa L) \\]</p>
<p>取较小的 \\( \\kappa L \\) 以得到较低的 \\( R \\)。</p>
<p class="eq">\\[ \\Delta\\lambda \\approx \\frac{\\lambda_{\\mathrm{B}}^2}{\\pi n_{\\mathrm{eff}} L} \\cdot \\sqrt{(\\kappa L)^2 + \\pi^2} \\]</p>
<p>均匀光栅零点之间的带宽。光栅越长，带宽越窄。</p>
<ul><li>\\( R \\)：5–20%（高功率）或高达 50%。</li><li>带宽：0.05–1 nm，比后端光栅更窄。</li><li>两个光栅之间的热失配会减小重叠并降低功率。</li></ul>
<p><b>常见误区：</b>以为两个光栅必须完全相同。输出光栅通常更窄，用来确定激光的光谱。</p>`,
 refs:[['RP Photonics: Fiber Bragg gratings','https://www.rp-photonics.com/fiber_bragg_gratings.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 carrete:{div:`<p>光纤盘把几米长的掺杂光纤盘绕在很小的空间里。这样光纤激光器就能装进一个盒子。</p>
<p>就像卷起花园水管：能塞进角落里，但弯得太狠，水就流不过去了。</p>
<p>高功率光纤通常盘成半径约 5 到 15 cm 的圈。小心地弯曲它们，甚至还能滤掉不需要的光。</p>`,
 est:`<p>固定光纤曲率的支架。曲率引入与模式有关的损耗，起到模式滤波器的作用。</p>
<p class="eq">\\[ \\alpha_{\\mathrm{bend}} \\propto \\exp(-C \\cdot R_{\\mathrm{c}}) \\]</p>
<p>弯曲损耗随半径 \\( R_{\\mathrm{c}} \\) 减小而指数增长；\\( C \\) 取决于模式和波导。高阶模最先受损。</p>
<p class="eq">\\[ q_{\\mathrm{heat}} = \\frac{P_{\\mathrm{abs}}\\,(1 - \\lambda_{\\mathrm{p}}/\\lambda_{\\mathrm{l}})}{\\ell} \\]</p>
<p>单位长度的热量。光纤盘同时把这些热量从光纤上导走。</p>
<ul><li>盘绕半径：5–15 cm（大模场面积光纤）。</li><li>125 µm 光纤可承受几 cm 的半径。</li><li>热量：kW 级激光器中为数十 W/m。</li></ul>
<p><b>常见误区：</b>盘得“越紧越好”。低于临界半径时，基模也会损失，光纤还可能折断。</p>`,
 refs:[['RP Photonics: Fibers','https://www.rp-photonics.com/fibers.html'],['RP Photonics: Fiber lasers','https://www.rp-photonics.com/fiber_lasers.html']]},

 empalme:{div:`<p>熔接点用电弧把两根光纤熔在一起。合束器把多个泵浦二极管的光汇聚到一根光纤里。</p>
<p>就像把两根管子焊起来，让水不漏地流过。如果没对准，就会损失光，接头还会发热。</p>
<p>一个好的熔接点损失不到 1% 的光。一个合束器可以把 7 个或 19 个二极管合并到一根光纤中。</p>`,
 est:`<p>光纤之间的熔接以及 (N+1)×1 泵浦合束器：泵浦光纤束熔合后拉锥，接到有源光纤的包层上。</p>
<p class="eq">\\[ \\eta = \\left[\\frac{2w_1w_2}{w_1^2 + w_2^2}\\right]^2 \\]</p>
<p>半径为 \\( w_{1} \\) 和 \\( w_{2} \\)、完全对中的高斯模之间的耦合。以 dB 计的损耗为 \\( -10\\log_{10}\\eta \\)。</p>
<p class="eq">\\[ D_{\\mathrm{out}} \\cdot \\mathrm{NA}_{\\mathrm{out}} \\ge \\sqrt{N} \\cdot D_{\\mathrm{in}} \\cdot \\mathrm{NA}_{\\mathrm{in}} \\]</p>
<p>亮度守恒（etendue）：不增大 NA，就无法把 \\( N \\) 根光纤汇聚到一根更细的光纤中。</p>
<ul><li>相同光纤之间的熔接：&lt; 0.05 dB。</li><li>合束器：泵浦透射率 &gt; 95%。</li><li>劣质熔接点可能发热并烧坏涂层。</li></ul>
<p><b>常见误区：</b>忽视漏入聚合物涂层的光。在高功率下，必须用包层光剥除器把它去掉。</p>`,
 refs:[['RP Photonics: Fiber splices','https://www.rp-photonics.com/fiber_splices.html'],['RP Photonics: Fiber couplers','https://www.rp-photonics.com/fiber_couplers.html']]},

 chip:{div:`<p>激光二极管芯片是一颗盐粒大小的半导体晶体。电流在这里直接变成激光。</p>
<p>它是 LED 的亲戚，只是两端多了反射镜。就是这个差别让它成了激光器。</p>
<p>每个条形码扫描器和每支激光笔里都有一颗。几乎所有现代晶体激光器和光纤激光器也都靠它们泵浦。</p>`,
 est:`<p>带有量子阱的 p-n 结，电子和空穴在其中受激复合。谐振腔由芯片自身的端面构成。</p>
<p class="eq">\\[ \\lambda \\approx \\frac{hc}{E_{\\mathrm{g}}} \\;\\to\\; \\lambda(\\mathrm{\\mu m}) \\approx \\frac{1.24}{E_{\\mathrm{g}}(\\mathrm{eV})} \\]</p>
<p>\\( E_{\\mathrm{g}} \\) 是有源材料的有效禁带宽度。</p>
<p class="eq">\\[ P = \\eta_{\\mathrm{d}}\\left(\\frac{h\\nu}{q}\\right)(I - I_{\\mathrm{th}}) \\qquad I_{\\mathrm{th}}(T) = I_0\\,e^{T/T_0} \\]</p>
<p>\\( \\eta_{\\mathrm{d}} \\) 是外微分效率，\\( I \\) 是电流，\\( T_{0} \\) 是特征温度。</p>
<ul><li>AlGaInP：635–690 nm；GaAs/AlGaAs：780–870 nm；InGaAs：900–1100 nm；InGaAsP：1300–1550 nm。</li><li>腔长：0.3–5 mm。</li><li>斜率：900 nm 附近 ≈ 1 W/A。</li><li>\\( T_{0} \\)：50–200 K。</li></ul>
<p><b>常见误区：</b>用恒定电压给它供电。必须控制电流；短暂的尖峰或静电放电都会将其损坏。</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Semiconductor lasers','https://www.rp-photonics.com/semiconductor_lasers.html'],['Coldren, Corzine 与 Mašanović, Diode Lasers and Photonic Integrated Circuits（第 2 版，2012）','']]},

 caras:{div:`<p>芯片腔面就是它的两个端面，起着激光二极管反射镜的作用。</p>
<p>它们是把晶体劈开得到的，就像先划一道痕再切玻璃。表面在原子尺度上是光滑的。</p>
<p>没有镀膜的腔面已经能反射大约三分之一的光。镀上特殊膜层后，一面几乎成为全反射镜，另一面则让光束射出。</p>`,
 est:`<p>沿晶面解理得到的端面。它们构成一个短的法布里—珀罗谐振腔，常镀有 HR 和 AR 膜。</p>
<p class="eq">\\[ R = \\left(\\frac{n - 1}{n + 1}\\right)^2 \\]</p>
<p>垂直入射时的菲涅耳反射；当 \\( n \\approx 3.5 \\) 时，\\( R \\approx 0.31 \\)。</p>
<p class="eq">\\[ \\Delta\\lambda = \\frac{\\lambda^2}{2n_{\\mathrm{g}}L} \\]</p>
<p>纵模间隔，其中 \\( n_{\\mathrm{g}} \\) 是群折射率，\\( L \\) 是芯片长度。</p>
<ul><li>后腔面：\\( R \\approx 90\\text{–}98\\,\\% \\)；前腔面：功率型二极管中 \\( R \\approx 1\\text{–}10\\,\\% \\)。</li><li>\\( n_{\\mathrm{g}} \\approx 4 \\)；\\( L = 1\\,\\mathrm{mm} \\)、\\( \\lambda = 980\\,\\mathrm{nm} \\) 时：\\( \\Delta \\lambda \\approx 0.12\\,\\mathrm{nm} \\)。</li><li>腔面的灾变性光学损伤（COD）限制了功率。</li></ul>
<p><b>常见误区：</b>以为芯片需要外部反射镜。由于半导体增益很高，腔面本身就能提供反馈。</p>`,
 refs:[['RP Photonics: Edge-emitting semiconductor lasers','https://www.rp-photonics.com/edge_emitting_semiconductor_lasers.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 disip:{div:`<p>散热器把热量从芯片上带走。激光二极管大约把一半的能量变成光，另一半是热。</p>
<p>它就像汽车的散热器：没有它，发动机几分钟就会过热。</p>
<p>芯片一发热，颜色就会变，寿命也会缩短。所以要用金锡焊料把它焊在铜或陶瓷底座上。</p>`,
 est:`<p>把热量从有源区导出的过渡热沉和散热器。要求热阻低，热膨胀系数匹配。</p>
<p class="eq">\\[ \\Delta T_{\\mathrm{j}} = R_{\\mathrm{th}} \\cdot P_{\\mathrm{diss}}, \\qquad P_{\\mathrm{diss}} = IV - P_{\\mathrm{opt}} \\]</p>
<p>\\( \\Delta T_{\\mathrm{j}} \\) 是结温升，\\( R_{\\mathrm{th}} \\) 是热阻（K/W），\\( P_{\\mathrm{diss}} \\) 是耗散功率。</p>
<p class="eq">\\[ \\frac{d\\lambda}{dT} \\approx 0.3\\,\\mathrm{nm/K} \\qquad \\text{(GaAs，法布里—珀罗二极管)} \\]</p>
<p>波长随温度的漂移跟随禁带宽度。</p>
<ul><li>\\( R_{\\mathrm{th}} \\)：单发射区 1–10 K/W；巴条 ≈ 0.3–1 K/W。</li><li>材料：Cu、CuW、AlN、CVD 金刚石；AuSn 焊料。</li><li>电光效率：50–70%。</li></ul>
<p><b>常见误区：</b>固定外壳温度，就认为芯片温度也是固定的。结区更热，而且结温随电流变化。</p>`,
 refs:[['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html'],['RP Photonics: Diode bars','https://www.rp-photonics.com/diode_bars.html']]},

 colim:{div:`<p>准直透镜把从二极管射出的光理顺。没有它，光束会像扇子一样散开。</p>
<p>芯片的出光口是一条极细的缝。所以光在一个方向上发散得很厉害，在另一个方向上发散得很少，就像被压扁的水管喷出的水。</p>
<p>它通常是一块不到一毫米的柱面透镜，几乎直接贴在芯片上。</p>`,
 est:`<p>对二极管高度像散的光束进行准直的光学元件。有源区高度 ≈ 1 µm，宽度为 1 到 100 µm。</p>
<p class="eq">\\[ \\theta \\approx \\frac{\\lambda}{\\pi w_0} \\qquad \\text{(半角，高斯光束)} \\]</p>
<p>\\( w_{0} \\) 是束腰半径。因此快轴（垂直方向）的发散比慢轴大得多。</p>
<p class="eq">\\[ D \\approx 2f\\tan\\theta_{1/2} \\]</p>
<p>\\( D \\) 是准直后光束的直径，\\( f \\) 是焦距，\\( \\theta_{1/2} \\) 是发散半角。</p>
<ul><li>快轴：30–40°（FWHM）；慢轴：6–12°。</li><li>快轴准直镜（FAC）：\\( f \\approx 0.1\\text{–}1\\,\\mathrm{mm} \\)，非球面。</li><li>此外还会用慢轴准直镜或变形棱镜对。</li></ul>
<p><b>常见误区：</b>指望一块球面透镜就得到圆形光束。光束出来是椭圆且像散的，每个轴都需要各自的校正。</p>`,
 refs:[['RP Photonics: Cylindrical lenses','https://www.rp-photonics.com/cylindrical_lenses.html'],['RP Photonics: Laser diodes','https://www.rp-photonics.com/laser_diodes.html']]},

 chorro:{div:`<p>染料射流是一层高速流动的薄液膜。溶解在其中的染料就是增益介质。</p>
<p>它就像喷泉里的扁平水柱，只不过流的是荧光染料，在泵浦光照射下发亮。</p>
<p>换用不同的染料，就能覆盖整个可见光范围。用得最多的罗丹明 6G 发出黄橙色的光。</p>`,
 est:`<p>无窗口的自由液膜，处于布儒斯特角。流动在分子积累到三重态或降解之前把它们更新。</p>
<p class="eq">\\[ t_{\\mathrm{tr}} = \\frac{2w}{v} \\]</p>
<p>\\( w \\) 是泵浦焦斑的半径，\\( v \\) 是射流速度。渡越时间必须小于三重态的形成时间。</p>
<p class="eq">\\[ g = \\sigma_{\\mathrm{e}}N_1 - \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\]</p>
<p>\\( \\sigma_{\\mathrm{e}} \\) 是发射截面，\\( N_{1} \\) 是激发单重态的布居数，\\( \\sigma_{\\mathrm{T}}N_{\\mathrm{T}} \\) 是三重态的吸收。</p>
<ul><li>厚度：0.1–0.3 mm；速度：≈ 10 m/s。</li><li>浓度：10⁻⁴–10⁻³ mol/L。</li><li>罗丹明 6G：≈ 560–640 nm。</li></ul>
<p><b>常见误区：</b>以为液流只起冷却作用。连续运转时，它的主要作用是把困在三重态里的分子带走。</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html'],['Schäfer（编），Dye Lasers（第 3 版，1990）','']]},

 bombacol:{div:`<p>循环泵把染料从储液罐送到射流喷嘴，再送回来。</p>
<p>它就像鱼缸的水泵：让液体始终流动，并让它经过滤网。</p>
<p>储液罐容量从半升到几升。这样同一个分子用一小会儿就能歇一歇。</p>`,
 est:`<p>为喷嘴提供稳定压力的泵（齿轮泵或离心泵）。压力噪声会变成激光的幅度噪声。</p>
<p class="eq">\\[ v \\approx \\sqrt{\\frac{2\\Delta p}{\\rho}} \\]</p>
<p>伯努利方程：\\( \\Delta p \\) 是喷嘴处的压降，\\( \\rho \\) 是溶剂密度。</p>
<p class="eq">\\[ Q = v \\cdot A_{\\mathrm{noz}} \\]</p>
<p>\\( Q \\) 是流量，\\( A_{\\mathrm{noz}} \\) 是喷嘴出口面积。</p>
<ul><li>压力：1–10 bar。</li><li>溶剂：乙二醇（\\( \\rho \\approx 1.1\\,\\mathrm{g/cm^3} \\)），因其黏度合适。</li><li>≈ 1 µm 的过滤器，避免射流中出现颗粒。</li></ul>
<p><b>常见误区：</b>忽视气泡和脉动。射流中的一个气泡会散射光束，使激光瞬间熄灭。</p>`,
 refs:[['RP Photonics: Dye lasers','https://www.rp-photonics.com/dye_lasers.html']]},

 brewster:{div:`<p>布儒斯特窗封住管子的两端，被倾斜成一个精确的角度。</p>
<p>在这个角度下，沿某个方向振动的光完全不会被反射地穿过去，就好像玻璃对它是透明的。</p>
<p>所以许多气体激光器射出的光是偏振的。这和偏光太阳镜消除反光用的是同一个效应。</p>`,
 est:`<p>按布儒斯特角倾斜的窗口：p 偏振不发生反射，s 偏振在每个表面都有损耗，因而被抑制。</p>
<p class="eq">\\[ \\tan\\theta_{\\mathrm{B}} = n \\]</p>
<p>\\( \\theta_{\\mathrm{B}} \\) 从法线量起，\\( n \\) 是窗口的折射率（另一侧为空气）。</p>
<p class="eq">\\[ R_{\\mathrm{s}} = \\frac{\\sin^2(\\theta_{\\mathrm{i}} - \\theta_{\\mathrm{t}})}{\\sin^2(\\theta_{\\mathrm{i}} + \\theta_{\\mathrm{t}})} \\qquad R_{\\mathrm{p}}(\\theta_{\\mathrm{B}}) = 0 \\]</p>
<p>菲涅耳公式。\\( \\theta_{\\mathrm{t}} \\) 是折射角。</p>
<ul><li>熔融石英（\\( n \\approx 1.45 \\)）：\\( \\theta_{\\mathrm{B}} \\approx 55.4^\\circ \\)；每个表面 \\( R_{\\mathrm{s}} \\approx 13\\,\\% \\)。</li><li>CO₂ 激光器中的 ZnSe（\\( n \\approx 2.4 \\)）：\\( \\theta_{\\mathrm{B}} \\approx 67^\\circ \\)。</li><li>p 偏振的损耗：受角度失配和污垢限制。</li></ul>
<p><b>常见误区：</b>以为窗口吸收 s 光。它只是把 s 光反射出光轴；正是这种损耗使 s 偏振达不到阈值。</p>`,
 refs:[['RP Photonics: Brewster windows','https://www.rp-photonics.com/brewster_windows.html'],['RP Photonics: Fresnel equations','https://www.rp-photonics.com/fresnel_equations.html']]},

 chaqueta:{div:`<p>水冷套是一根外层管子，里面循环着水，把激光器产生的热量带走。</p>
<p>它的作用像汽车的冷却系统：水流过，带走热量，流出时变得更温。</p>
<p>一台 100 W 的 CO₂ 激光器需要一直有水循环。没有水，管子几分钟内就会掉功率。</p>`,
 est:`<p>围绕管子或棒材、带有冷却液（去离子水）循环的外套。它使气体或晶体的温度保持稳定。</p>
<p class="eq">\\[ P_{\\mathrm{heat}} = \\dot{m}\\,c_{\\mathrm{p}}\\,\\Delta T \\]</p>
<p>\\( \\dot{m} \\) 是质量流量，\\( c_{\\mathrm{p}} \\) 是比热容（水 ≈ 4.18 kJ/(kg·K)），\\( \\Delta T \\) 是出口与进口的温差。</p>
<p class="eq">\\[ \\eta_{\\mathrm{laser}} = \\frac{P_{\\mathrm{out}}}{P_{\\mathrm{el}}} \\;\\to\\; P_{\\mathrm{heat}} \\approx (1 - \\eta)\\,P_{\\mathrm{el}} \\]</p>
<p>几乎所有没有以光束形式输出的电功率，最终都进入了水中。</p>
<ul><li>CO₂：效率 10–20%；冷却温度 15–25 °C。</li><li>流量：1–10 L/min。</li><li>流量 1 L/min、\\( \\Delta T = 5\\,\\mathrm{K} \\) 时，可带走 ≈ 350 W。</li></ul>
<p><b>常见误区：</b>使用自来水。其中的离子会在高压区导电，并形成沉积物堵塞水流。</p>`,
 refs:[['RP Photonics: CO2 lasers','https://www.rp-photonics.com/co2_lasers.html'],['RP Photonics: Thermal lensing','https://www.rp-photonics.com/thermal_lensing.html']]},

 caja:{div:`<p>准分子激光器的放电腔是一个充满高压气体的金属盒。里面，一次极短的电放电穿过气体。</p>
<p>气体形成的分子只在被激发时才存在。一旦发出光，它们立刻散开。</p>
<p>这类激光器发射紫外光，用于制造计算机芯片和近视手术。</p>`,
 est:`<p>采用高压横向放电和预电离的腔体。介质是惰性气体与卤素的激发态二聚体（KrF*、ArF*、XeCl*）。</p>
<p class="eq">\\[ \\mathrm{Kr}^* + \\mathrm{F_2} \\to \\mathrm{KrF}^* + \\mathrm{F} \\qquad \\mathrm{KrF}^* \\to \\mathrm{Kr} + \\mathrm{F} + h\\nu \\]</p>
<p>下能级是排斥态，在 ≈ 1 ps 内解离，所以粒子数反转是自动实现的。</p>
<p class="eq">\\[ E_{\\mathrm{ph}}(\\mathrm{eV}) \\approx \\frac{1240}{\\lambda(\\mathrm{nm})} \\]</p>
<p>248 nm 的 KrF 给出 5.0 eV 的光子；193 nm 的 ArF 给出 6.4 eV。</p>
<ul><li>ArF 193 nm，KrF 248 nm，XeCl 308 nm，XeF 351 nm。</li><li>气压：2–4 bar，主要是 Ne 或 He；卤素 ≈ 0.1%。</li><li>脉冲：10–30 ns；10 Hz 到 6 kHz；能量从 mJ 到 J。</li></ul>
<p><b>常见误区：</b>以为“准分子”总是由相同原子构成的二聚体。实际使用的是激基复合物，由两种不同的物质组成。</p>`,
 refs:[['RP Photonics: Excimer lasers','https://www.rp-photonics.com/excimer_lasers.html'],['Svelto, Principles of Lasers（第 5 版，2010），第 10 章','']]},

 camara:{div:`<p>反应室是两种气体混合并发生反应的地方。化学反应本身产生激发态的分子。</p>
<p>它像一堆篝火，只是给出的不是热，而是整齐有序的光。它不需要插电：能量来自化学物质。</p>
<p>氟化氢激光器发射 2.7 µm 附近的红外光。它曾作为功率达兆瓦的武器接受试验。</p>`,
 est:`<p>混合区，放热反应使产物处于高振动态。典型的例子是 HF 激光器。</p>
<p class="eq">\\[ \\mathrm{F} + \\mathrm{H_2} \\to \\mathrm{HF}(v) + \\mathrm{H} \\qquad (\\Delta H \\approx -132\\,\\mathrm{kJ/mol}) \\]</p>
<p>\\( v \\) 是振动能级。该反应偏向生成 \\( v = 2 \\) 和 3，从而在振动能级之间形成反转。</p>
<p class="eq">\\[ \\nu_{\\mathrm{P}}(J) = \\nu_v - (B' + B'')J + (B' - B'')J^2 \\]</p>
<p>振转跃迁的 P 支。即使没有整体的振动反转，在部分反转的情况下也可以有增益。</p>
<ul><li>HF：2.6–3.0 µm；DF：3.6–4.2 µm。</li><li>COIL（氧碘）：1.315 µm。</li><li>腔内气压：几 mbar 到数十 mbar。</li></ul>
<p><b>常见误区：</b>以为光来自燃烧。它是产物分子振动能级之间的受激辐射。</p>`,
 refs:[['Svelto, Principles of Lasers（第 5 版，2010），第 10 章','']]},

 toberas:{div:`<p>喷管在气体到达激光区之前，把它加速到超音速。</p>
<p>气体膨胀得这么快，就会变冷，就像气雾罐喷出气体时摸上去是凉的。</p>
<p>冷的气体把低能级清空。这样就更容易让高能级上的分子比低能级上的多。</p>`,
 est:`<p>一组收缩—扩张喷管。它们使气体膨胀以降低温度和压强，并冻结振动分布。</p>
<p class="eq">\\[ \\frac{T}{T_0} = \\left[1 + \\frac{(\\gamma - 1)M^2}{2}\\right]^{-1} \\]</p>
<p>等熵膨胀：\\( T_{0} \\) 是滞止温度，\\( M \\) 是马赫数，\\( \\gamma \\) 是比热比。</p>
<p class="eq">\\[ \\frac{A}{A^*} = \\frac{1}{M}\\left[\\frac{2}{\\gamma + 1}\\left(1 + \\frac{(\\gamma - 1)M^2}{2}\\right)\\right]^{\\frac{\\gamma + 1}{2(\\gamma - 1)}} \\]</p>
<p>A* 是喉部面积，它决定出口马赫数。</p>
<ul><li>出口马赫数：2–4。</li><li>膨胀后的温度：≈ 100–400 K。</li><li>气动 CO₂ 激光器中也会用到。</li></ul>
<p><b>常见误区：</b>以为喷管只是输送气体。膨胀冷却对粒子数反转和谱线变窄都至关重要。</p>`,
 refs:[['Anderson, Gasdynamic Lasers: An Introduction (1976)','']]},

 escape:{div:`<p>排气口把用过的气体从激光腔里排出去，保持气流连续并降低压强。</p>
<p>它就像汽车的排气管：没有它，废气会堆积起来，发动机会被憋熄。</p>
<p>在化学激光器中，排出的气体有毒且有腐蚀性，比如氟化氢。必须先处理，才能排放。</p>`,
 est:`<p>扩压器和真空系统或引射器，用来恢复压强并排出反应产物。它们避免碰撞去激活和热阻塞。</p>
<p class="eq">\\[ \\dot{m} = \\rho\\,v\\,A \\]</p>
<p>必须持续排出的质量流量：密度乘以速度乘以面积。</p>
<p class="eq">\\[ \\frac{p_{\\mathrm{out}}}{p_{\\mathrm{cav}}} \\gt 1 \\qquad \\text{(扩压器中的压强恢复)} \\]</p>
<p>扩压器使超音速气流减速并升高压强，以便排出。</p>
<ul><li>腔内气压：几 mbar 到数十 mbar。</li><li>气体：HF、He、DF；需要化学洗涤。</li><li>高功率系统每秒消耗 kg 量级的反应物。</li></ul>
<p><b>常见误区：</b>把排气看成次要部分。压强一升高，冷的 HF 就会使激发态分子去激活，增益随之下降。</p>`,
 refs:[['Svelto, Principles of Lasers（第 5 版，2010），第 10 章','']]},

 canon:{div:`<p>加速器把电子发射到接近光速。这些电子就是自由电子激光器的“增益介质”。</p>
<p>它就像一条很长的发射跑道：每一段都给电子一次电推力。</p>
<p>最大的 X 射线激光器使用长达一公里以上的加速器。借助它们，可以拍摄运动中的分子。</p>`,
 est:`<p>电子枪（光阴极注入器）加上射频直线加速器。产生高能量、低发射度、高峰值电流的电子束。</p>
<p class="eq">\\[ \\gamma = \\frac{E}{m_{\\mathrm{e}}c^2} = 1 + \\frac{E_{\\mathrm{k}}}{0.511\\,\\mathrm{MeV}} \\]</p>
<p>\\( \\gamma \\) 是洛伦兹因子，\\( E \\) 是总能量，\\( E_{\\mathrm{k}} \\) 是电子的动能。</p>
<p class="eq">\\[ \\varepsilon_{\\mathrm{n}} \\le \\frac{\\gamma\\lambda}{4\\pi} \\]</p>
<p>近似判据：要获得有效增益，归一化发射度 \\( \\varepsilon_{\\mathrm{n}} \\) 必须与光束的发射度相当或更小。</p>
<ul><li>红外 FEL：10–100 MeV。</li><li>硬 X 射线 FEL：6–17.5 GeV（LCLS、European XFEL）。</li><li>峰值电流：1–5 kA；\\( \\varepsilon_{\\mathrm{n}} \\approx 0.3\\text{–}1\\,\\mathrm{mm\\cdot mrad} \\)。</li></ul>
<p><b>常见误区：</b>以为电子在原子能级之间跃迁。它们是自由的；波长由它们的能量和波荡器决定。</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang 与 Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 ondulador:{div:`<p>波荡器是一长排磁极交替排列的磁铁，让电子在穿过时左右摆动，走出“之”字形。</p>
<p>电子每改变一次方向，就发出一次光。就像回转滑雪的运动员，每过一个弯就闪一下。</p>
<p>电子越快，光的波长就越短。这样就能一直做到 X 射线。</p>`,
 est:`<p>施加正弦横向运动的周期性磁铁阵列。与光的相互作用使电子聚束（microbunching），产生相干辐射。</p>
<p class="eq">\\[ \\lambda = \\frac{\\lambda_{\\mathrm{u}}\\,(1 + K^2/2)}{2\\gamma^2} \\]</p>
<p>\\( \\lambda_{\\mathrm{u}} \\) 是波荡器周期，\\( \\gamma \\) 是洛伦兹因子，\\( K \\) 是波荡器参数。</p>
<p class="eq">\\[ K = \\frac{eB_0\\lambda_{\\mathrm{u}}}{2\\pi m_{\\mathrm{e}}c} \\approx 0.934 \\cdot B_0[\\mathrm{T}] \\cdot \\lambda_{\\mathrm{u}}[\\mathrm{cm}] \\]</p>
<p>\\( B_{0} \\) 是轴上的峰值磁场。</p>
<ul><li>\\( \\lambda_{\\mathrm{u}} \\)：1–10 cm；\\( K \\approx 1\\text{–}4 \\)。</li><li>长度：几米（红外）到 100 m 以上（X 射线）。</li><li>例：\\( \\gamma \\approx 2\\times10^{4} \\)，\\( \\lambda_{\\mathrm{u}} = 3\\,\\mathrm{cm} \\)，\\( K = 3 \\to \\lambda \\approx 0.2\\,\\mathrm{nm} \\)。</li></ul>
<p><b>常见误区：</b>忘掉 \\( 2\\gamma^2 \\) 这个因子。相对论收缩和多普勒效应把周期从厘米量级缩小到纳米量级。</p>`,
 refs:[['RP Photonics: Free electron lasers','https://www.rp-photonics.com/free_electron_lasers.html'],['Huang 与 Kim, Phys. Rev. ST Accel. Beams 10, 034801 (2007)','']]},

 dump:{div:`<p>束流收集器在电子产生光之后接收它们，并安全地让它们停下来。</p>
<p>它就像射击场尽头的挡网：在没用的东西造成伤害之前把它拦住。</p>
<p>电子携带大量能量。减速时会产生热和辐射，所以收集器被埋在混凝土里。</p>`,
 est:`<p>由低原子序数材料制成的块体，经过冷却并被屏蔽层包围。它吸收电子束的能量，并把次级辐射限制在内。</p>
<p class="eq">\\[ P = E_{\\mathrm{beam}} \\cdot \\bar{I} \\]</p>
<p>沉积功率：每个电子的能量（以 eV 计，数值上等于 V）乘以平均电流 \\( \\bar{I} \\)。</p>
<p class="eq">\\[ X_0\\text{：辐射长度；} \\quad I(x) \\propto e^{-x/X_0} \\]</p>
<p>高能电子在数量级为 \\( X_{0} \\) 的距离内通过轫致辐射损失能量，并产生簇射。</p>
<ul><li>材料：石墨、铝、铜；水冷。</li><li>\\( X_{0} \\)：石墨中 ≈ 19 cm，铜中 ≈ 1.4 cm。</li><li>功率：W 到数百 kW。</li></ul>
<p><b>常见误区：</b>以为只要把电子拦住就行。簇射会产生伽马射线和中子，需要厚重的屏蔽。</p>`,
 refs:[['RP Photonics: Beam dumps','https://www.rp-photonics.com/beam_dumps.html'],['Particle Data Group, Review of Particle Physics: Passage of particles through matter','']]},

 ktp:{div:`<p>倍频晶体把红外光转换成波长减半的光。就这样，1064 nm 的红外光变成了 532 nm 的绿光。</p>
<p>就像两个光子融合成一个能量加倍的光子。颜色变了，光束的整齐度却不受影响。</p>
<p>绿色激光笔里都有这样的晶体，常常是 KTP。所以如果缺少滤光片，它们可能会漏出一些危险的红外光。</p>`,
 est:`<p>非线性、非中心对称的晶体。通过二阶极化率 \\( \\chi^{(2)} \\) 产生二次谐波（SHG）。</p>
<p class="eq">\\[ \\Delta k = k_{2\\omega} - 2k_{\\omega} = 0 \\;\\Leftrightarrow\\; n(2\\omega) = n(\\omega) \\]</p>
<p>相位匹配：利用双折射，通过选择角度、偏振和温度来实现。</p>
<p class="eq">\\[ \\eta_{\\mathrm{SHG}} \\propto d_{\\mathrm{eff}}^2\\,L^2\\,I_{\\omega} \\cdot \\operatorname{sinc}^2(\\Delta k L/2) \\qquad L_{\\mathrm{c}} = \\pi/\\Delta k \\]</p>
<p>低转换时的效率：\\( d_{\\mathrm{eff}} \\) 是有效非线性系数，\\( L \\) 是长度，\\( I_{\\omega} \\) 是基频光强，\\( L_{\\mathrm{c}} \\) 是相干长度。</p>
<ul><li>KTP（KTiOPO₄），1064→532 nm 的 II 类匹配：\\( d_{\\mathrm{eff}} \\approx 3\\,\\mathrm{pm/V} \\)。</li><li>长度：2–10 mm。</li><li>其他：LBO、BBO、PPLN（准相位匹配）。</li></ul>
<p><b>常见误区：</b>以为转换效率会随 \\( L \\) 无限增长。若 \\( \\Delta k \\neq 0 \\)，功率以 \\( 2L_{\\mathrm{c}} \\) 为周期振荡；对于短脉冲，光谱接受带宽也会形成限制。</p>`,
 refs:[['RP Photonics: Frequency doubling','https://www.rp-photonics.com/frequency_doubling.html'],['RP Photonics: Phase matching','https://www.rp-photonics.com/phase_matching.html'],['Boyd, Nonlinear Optics（第 3 版，2008），第 2 章','']]},

 sesam:{div:`<p>可饱和吸收镜起初会吸收一点光。当光变得很强时，它就不再吸收，反射得更多。</p>
<p>就像一扇只有用力推才会打开的门。强烈的闪光能通过，弱光则被挡在外面。</p>
<p>用它可以得到皮秒或飞秒的脉冲。脉冲短到在一个脉冲持续的时间里，光前进的距离还不到一毫米。</p>`,
 est:`<p>半导体反射镜（SESAM）：带有吸收性量子阱的布拉格镜。它的损耗随能量密度下降，有利于强峰值（被动锁模）。</p>
<p class="eq">\\[ \\alpha(I) = \\frac{\\alpha_0}{1 + I/I_{\\mathrm{sat}}} \\]</p>
<p>连续光的可饱和吸收：\\( \\alpha_{0} \\) 是未饱和吸收，\\( I_{\\mathrm{sat}} \\) 是饱和光强。</p>
<p class="eq">\\[ E_{\\mathrm{p}}^2 \\gt E_{\\mathrm{sat,L}}\\,E_{\\mathrm{sat,A}}\\,\\Delta R \\]</p>
<p>抑制调Q锁模的判据：\\( E_{\\mathrm{p}} \\) 是腔内脉冲能量，\\( E_{\\mathrm{sat,L}} \\) 和 \\( E_{\\mathrm{sat,A}} \\) 分别是介质和吸收体的饱和能量，\\( \\Delta R \\) 是调制深度。</p>
<ul><li>调制深度 \\( \\Delta R \\)：0.1–10%。</li><li>饱和能量密度：10–100 µJ/cm²。</li><li>恢复时间：ps 到数十 ps。</li></ul>
<p><b>常见误区：</b>以为脉冲宽度等于恢复时间。在固体激光器中，借助色散和孤子效应可以得到更短的脉冲。</p>`,
 refs:[['RP Photonics: Semiconductor saturable absorber mirrors','https://www.rp-photonics.com/semiconductor_saturable_absorber_mirrors.html'],['RP Photonics: Mode locking','https://www.rp-photonics.com/mode_locking.html'],['Keller, Nature 424, 831 (2003)','']]},

 chipmicro:{div:`<p>微腔是做在不到一毫米的晶体里的完整激光器，反射镜直接镀在它的两个端面上。</p>
<p>它短到只容得下一个“音调”的光。就像一根很短的吉他弦，发出干净而尖细的单音。</p>
<p>这类激光器能放在指尖上。用于绿色激光笔、测距和激光雷达。</p>`,
 est:`<p>微片激光器：很薄的增益介质，膜层直接镀在其上，常与可饱和吸收体或倍频晶体键合在一起。</p>
<p class="eq">\\[ \\Delta\\nu_{\\mathrm{FSR}} = \\frac{c}{2nL} \\]</p>
<p>\\( L \\) 很小时，模式间隔超过增益带宽，只有一个纵模振荡。</p>
<p class="eq">\\[ \\tau_{\\mathrm{c}} = \\frac{2nL}{c\\delta} \\]</p>
<p>光子寿命很短。配合被动调Q，可得到亚纳秒脉冲。</p>
<ul><li>Nd:YVO₄：\\( L \\approx 0.2\\text{–}1\\,\\mathrm{mm} \\)；\\( n \\approx 2.17 \\)。</li><li>\\( L = 0.5\\,\\mathrm{mm} \\)、\\( n = 2.17 \\)：\\( \\Delta \\nu_{\\mathrm{FSR}} \\approx 140\\,\\mathrm{GHz} \\)。</li><li>Nd:YAG + Cr⁴⁺:YAG：脉冲 0.3–2 ns。</li></ul>
<p><b>常见误区：</b>以为“小”就意味着峰值功率低。µJ 量级的亚纳秒脉冲可以达到 kW 的峰值功率。</p>`,
 refs:[['RP Photonics: Microchip lasers','https://www.rp-photonics.com/microchip_lasers.html']]},

 objetivo:{div:`<p>显微物镜是一组透镜，把光束会聚成一个极小的点。</p>
<p>它和学校实验室显微镜里用的是同一种部件，只是这里反着用：用来聚焦光，而不是用来观察。</p>
<p>用它可以把激光射入只有几微米粗的光纤，或以微米级的精度切割材料。</p>`,
 est:`<p>经过像差校正、数值孔径大的透镜系统，把光束聚焦到接近衍射极限。</p>
<p class="eq">\\[ \\mathrm{NA} = n\\sin\\theta \\]</p>
<p>\\( n \\) 是透镜与样品之间介质的折射率，\\( \\theta \\) 是光锥的半角。</p>
<p class="eq">\\[ d = \\frac{1.22\\,\\lambda}{\\mathrm{NA}} \\qquad w_0 \\approx \\frac{\\lambda}{\\pi\\,\\mathrm{NA}} \\]</p>
<p>\\( d \\) 是到艾里斑第一个零点的直径（充满光瞳）。\\( w_{0} \\) 是旁轴近似下高斯光束的束腰。</p>
<p class="eq">\\[ M = \\frac{f_{\\mathrm{tube}}}{f_{\\mathrm{obj}}} \\]</p>
<p>标称放大倍数取决于厂商的筒镜焦距（例如 180 或 200 mm）。</p>
<ul><li>10×：\\( \\mathrm{NA} \\approx 0.25 \\)；40×：\\( \\mathrm{NA} \\approx 0.65 \\)；100× 浸没式：\\( \\mathrm{NA} \\approx 1.25\\text{–}1.4 \\)。</li><li>工作距离：从 0.1 mm 到 10 mm 以上。</li><li>633 nm 的单模光纤：模场直径 ≈ 4 µm。</li></ul>
<p><b>常见误区：</b>按放大倍数来挑选物镜。要耦合进光纤，关键是让焦点大小与光纤的 NA 相匹配。</p>`,
 refs:[['RP Photonics: Microscope objectives','https://www.rp-photonics.com/microscope_objectives.html']]}
};
